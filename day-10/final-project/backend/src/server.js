require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : true }));
app.use(express.json());

const asyncRoute = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const allowed = {
  facilities: ['name', 'location', 'facility_type', 'status'],
  inspections: ['facility_id', 'inspection_date', 'cleanliness_score', 'remarks', 'status'],
  complaints: ['facility_id', 'complaint_title', 'description', 'status']
};
const configs = {
  facilities: { required: ['name','location','facility_type'], order: 'created_at DESC' },
  inspections: { required: ['facility_id','inspection_date','cleanliness_score'], order: 'inspection_date DESC, id DESC' },
  complaints: { required: ['facility_id','complaint_title'], order: 'created_at DESC' }
};
const enums = {
  facilities: { status: ['Active','Inactive','Under Maintenance'] },
  inspections: { status: ['Pending','Passed','Needs Attention'] },
  complaints: { status: ['Open','In Progress','Resolved'] }
};

app.get('/api/health', asyncRoute(async (_req,res) => {
  await pool.query('SELECT 1');
  res.json({ status: 'ok', message: 'Facility Management API is running' });
}));

app.get('/api/dashboard', asyncRoute(async (_req,res) => {
  const [[facilities]] = await pool.query('SELECT COUNT(*) total FROM facilities');
  const [[inspections]] = await pool.query('SELECT COUNT(*) total, AVG(cleanliness_score) averageScore FROM inspections');
  const [[complaints]] = await pool.query("SELECT COUNT(*) total, SUM(status <> 'Resolved') openCount FROM complaints");
  const [recent] = await pool.query(`
    SELECT i.id, i.inspection_date, i.cleanliness_score, i.status, f.name facility_name
    FROM inspections i JOIN facilities f ON f.id=i.facility_id
    ORDER BY i.inspection_date DESC, i.id DESC LIMIT 5`);
  res.json({
    facilities: Number(facilities.total),
    inspections: Number(inspections.total),
    averageScore: Number(inspections.averageScore || 0),
    complaints: Number(complaints.total),
    openComplaints: Number(complaints.openCount || 0),
    recentInspections: recent
  });
}));

function makeCrud(table) {
  const fields = allowed[table], config = configs[table];
  app.get(`/api/${table}`, asyncRoute(async (req,res) => {
    const search = String(req.query.search || '').trim();
    let sql = `SELECT ${table}.*${table === 'inspections' ? ', facilities.name AS facility_name' : table === 'complaints' ? ', facilities.name AS facility_name' : ''} FROM ${table}`;
    if (table !== 'facilities') sql += ' JOIN facilities ON facilities.id = ' + table + '.facility_id';
    const params = [];
    if (search) {
      if (table === 'facilities') { sql += ' WHERE name LIKE ? OR location LIKE ? OR facility_type LIKE ?'; params.push(...Array(3).fill(`%${search}%`)); }
      else { sql += table === 'inspections' ? ' WHERE facilities.name LIKE ? OR inspections.remarks LIKE ?' : ' WHERE facilities.name LIKE ? OR complaints.complaint_title LIKE ?'; params.push(`%${search}%`,`%${search}%`); }
    }
    sql += ` ORDER BY ${config.order}`;
    const [rows] = await pool.query(sql, params); res.json(rows);
  }));
  app.get(`/api/${table}/:id`, asyncRoute(async (req,res) => {
    const [rows] = await pool.query(`SELECT * FROM ${table} WHERE id=?`, [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Record not found' });
    res.json(rows[0]);
  }));
  app.post(`/api/${table}`, asyncRoute(async (req,res) => {
    const data = {};
    for (const f of fields) if (req.body[f] !== undefined) data[f] = req.body[f];
    const missing = config.required.filter(f => data[f] === undefined || data[f] === '');
    if (missing.length) return res.status(400).json({ error: `Required fields: ${missing.join(', ')}` });
    if (table === 'inspections' && (!Number.isInteger(Number(data.cleanliness_score)) || Number(data.cleanliness_score)<0 || Number(data.cleanliness_score)>100))
      return res.status(400).json({ error: 'cleanliness_score must be between 0 and 100' });
    for (const [field, values] of Object.entries(enums[table])) if (data[field] && !values.includes(data[field]))
      return res.status(400).json({ error: `Invalid ${field}` });
    const cols = Object.keys(data);
    const [result] = await pool.query(`INSERT INTO ${table} (${cols.join(',')}) VALUES (${cols.map(()=>'?').join(',')})`, cols.map(c=>data[c]));
    const [rows] = await pool.query(`SELECT * FROM ${table} WHERE id=?`, [result.insertId]);
    res.status(201).json(rows[0]);
  }));
  app.put(`/api/${table}/:id`, asyncRoute(async (req,res) => {
    const data = {};
    for (const f of fields) if (req.body[f] !== undefined) data[f] = req.body[f];
    if (!Object.keys(data).length) return res.status(400).json({ error: 'No editable fields supplied' });
    if (table === 'inspections' && data.cleanliness_score !== undefined && (!Number.isInteger(Number(data.cleanliness_score)) || Number(data.cleanliness_score)<0 || Number(data.cleanliness_score)>100))
      return res.status(400).json({ error: 'cleanliness_score must be between 0 and 100' });
    for (const [field, values] of Object.entries(enums[table])) if (data[field] && !values.includes(data[field]))
      return res.status(400).json({ error: `Invalid ${field}` });
    const cols = Object.keys(data);
    const [result] = await pool.query(`UPDATE ${table} SET ${cols.map(c=>`${c}=?`).join(',')} WHERE id=?`, [...cols.map(c=>data[c]), req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Record not found' });
    const [rows] = await pool.query(`SELECT * FROM ${table} WHERE id=?`, [req.params.id]); res.json(rows[0]);
  }));
  app.delete(`/api/${table}/:id`, asyncRoute(async (req,res) => {
    const [result] = await pool.query(`DELETE FROM ${table} WHERE id=?`, [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Record not found' });
    res.json({ message: 'Deleted successfully' });
  }));
}
Object.keys(allowed).forEach(makeCrud);

app.use((err,_req,res,_next) => {
  console.error(err);
  if (err.code === 'ER_NO_REFERENCED_ROW_2') return res.status(400).json({ error: 'Selected facility does not exist' });
  res.status(500).json({ error: 'Server error. Check backend terminal and database configuration.' });
});

const port = Number(process.env.PORT || 5000);
app.listen(port, () => console.log(`API running on http://localhost:${port}`));
