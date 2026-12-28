import { useEffect, useMemo, useState } from 'react';
import { LayoutDashboard, Building2, ClipboardCheck, MessageSquareWarning, Plus, Search, Trash2, Pencil, RefreshCw, Menu, X } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { api, send } from './api';

type Facility = { id:number; name:string; location:string; facility_type:string; status:string };
type Inspection = { id:number; facility_id:number; facility_name?:string; inspection_date:string; cleanliness_score:number; remarks:string; status:string };
type Complaint = { id:number; facility_id:number; facility_name?:string; complaint_title:string; description:string; status:string; created_at:string };
type Dashboard = { facilities:number; inspections:number; averageScore:number; complaints:number; openComplaints:number; recentInspections:Inspection[] };
type Page = 'Dashboard'|'Facilities'|'Inspections'|'Complaints';
const blankFacility = {name:'',location:'',facility_type:'Office',status:'Active'};
const blankInspection = {facility_id:'',inspection_date:new Date().toISOString().slice(0,10),cleanliness_score:'80',remarks:'',status:'Pending'};
const blankComplaint = {facility_id:'',complaint_title:'',description:'',status:'Open'};

export default function App() {
 const [page,setPage]=useState<Page>('Dashboard'), [menu,setMenu]=useState(false);
 const [dashboard,setDashboard]=useState<Dashboard|null>(null), [facilities,setFacilities]=useState<Facility[]>([]);
 const [inspections,setInspections]=useState<Inspection[]>([]), [complaints,setComplaints]=useState<Complaint[]>([]);
 const [search,setSearch]=useState(''), [error,setError]=useState(''), [busy,setBusy]=useState(false);
 const [facilityForm,setFacilityForm]=useState(blankFacility), [inspectionForm,setInspectionForm]=useState(blankInspection), [complaintForm,setComplaintForm]=useState(blankComplaint);
 const [editing,setEditing]=useState<{type:string,id:number}|null>(null);
 const [showForm,setShowForm]=useState(false);
 async function load() {
  setBusy(true); setError('');
  try {
   const [d,f,i,c]=await Promise.all([api<Dashboard>('/dashboard'),api<Facility[]>('/facilities'),api<Inspection[]>('/inspections'),api<Complaint[]>('/complaints')]);
   setDashboard(d); setFacilities(f); setInspections(i); setComplaints(c);
  } catch(e){setError((e as Error).message)} finally{setBusy(false)}
 }
 useEffect(()=>{load()},[]);
 const filteredFacilities=useMemo(()=>facilities.filter(x=>`${x.name} ${x.location} ${x.facility_type}`.toLowerCase().includes(search.toLowerCase())),[facilities,search]);
 const filteredInspections=useMemo(()=>inspections.filter(x=>`${x.facility_name} ${x.remarks} ${x.status}`.toLowerCase().includes(search.toLowerCase())),[inspections,search]);
 const filteredComplaints=useMemo(()=>complaints.filter(x=>`${x.facility_name} ${x.complaint_title} ${x.status}`.toLowerCase().includes(search.toLowerCase())),[complaints,search]);
 function startAdd(){setEditing(null);setFacilityForm(blankFacility);setInspectionForm({...blankInspection,facility_id:facilities[0]?.id.toString()||''});setComplaintForm({...blankComplaint,facility_id:facilities[0]?.id.toString()||''});setShowForm(true)}
 function startEdit(type:string,row:any){setEditing({type,id:row.id}); if(type==='facility')setFacilityForm({name:row.name,location:row.location,facility_type:row.facility_type,status:row.status}); if(type==='inspection')setInspectionForm({facility_id:String(row.facility_id),inspection_date:String(row.inspection_date).slice(0,10),cleanliness_score:String(row.cleanliness_score),remarks:row.remarks||'',status:row.status}); if(type==='complaint')setComplaintForm({facility_id:String(row.facility_id),complaint_title:row.complaint_title,description:row.description||'',status:row.status}); setShowForm(true)}
 async function remove(type:string,id:number){if(!confirm('Delete this record?'))return;try{await api(`/${type}/${id}`,send('DELETE'));await load()}catch(e){setError((e as Error).message)}}
 async function save(e:React.FormEvent){
  e.preventDefault();setError('');
  try{
   const type=editing?.type || (page==='Facilities'?'facility':page==='Inspections'?'inspection':'complaint');
   const path=type==='facility'?'facilities':type==='inspection'?'inspections':'complaints';
   const body=type==='facility'?facilityForm:type==='inspection'?{...inspectionForm,facility_id:Number(inspectionForm.facility_id),cleanliness_score:Number(inspectionForm.cleanliness_score)}:{...complaintForm,facility_id:Number(complaintForm.facility_id)};
   await api(`/${path}${editing?`/${editing.id}`:''}`,send(editing?'PUT':'POST',body));setShowForm(false);setEditing(null);await load();
  }catch(e){setError((e as Error).message)}
 }
 const nav=[['Dashboard',LayoutDashboard],['Facilities',Building2],['Inspections',ClipboardCheck],['Complaints',MessageSquareWarning]] as const;
 const activeType=editing?.type || (page==='Facilities'?'facility':page==='Inspections'?'inspection':'complaint');
 return <div className="shell">
  <aside className={`sidebar ${menu?'open':''}`}><div className="brand"><span className="brand-icon">F</span><span>Facility<span className="brand-light">Flow</span></span><button className="mobile-close" onClick={()=>setMenu(false)}><X size={18}/></button></div><div className="side-label">WORKSPACE</div>{nav.map(([name,Icon])=><button key={name} className={`nav ${page===name?'active':''}`} onClick={()=>{setPage(name);setSearch('');setShowForm(false);setMenu(false)}}><Icon size={18}/>{name}</button>)}<div className="side-bottom"><div className="avatar">AD</div><div><b>Administrator</b><small>Facility manager</small></div></div></aside>
  <main className="main"><header><button className="hamburger" onClick={()=>setMenu(true)}><Menu/></button><div><div className="eyebrow">FACILITY MANAGEMENT</div><h1>{page}</h1></div><div className="header-actions"><span className="live-dot">● System online</span><button className="icon-btn" onClick={load} title="Refresh"><RefreshCw size={17}/></button></div></header>
   <section className="content">{error&&<div className="alert">{error}<button onClick={()=>setError('')}>Dismiss</button></div>}
   {page==='Dashboard'&&<><div className="welcome"><div><div className="eyebrow">OVERVIEW</div><h2>Good day, Administrator 👋</h2><p>Here’s what’s happening across your facilities.</p></div><button className="primary" onClick={()=>{setPage('Facilities');startAdd()}}><Plus size={16}/> Add facility</button></div>
    <div className="stats"><Stat label="Total facilities" value={dashboard?.facilities??'—'} icon={<Building2/>} tone="blue"/><Stat label="Inspections" value={dashboard?.inspections??'—'} icon={<ClipboardCheck/>} tone="purple"/><Stat label="Average cleanliness" value={dashboard?`${Math.round(dashboard.averageScore)}%`:'—'} icon={<span>✦</span>} tone="green"/><Stat label="Open complaints" value={dashboard?.openComplaints??'—'} icon={<MessageSquareWarning/>} tone="orange"/></div>
    <div className="panels"><div className="panel"><div className="panel-head"><div><h3>Recent inspections</h3><p>Latest facility inspection activity</p></div><button className="text-btn" onClick={()=>setPage('Inspections')}>View all →</button></div><div className="table-wrap"><table><thead><tr><th>Facility</th><th>Date</th><th>Score</th><th>Status</th></tr></thead><tbody>{(dashboard?.recentInspections||[]).map(r=><tr key={r.id}><td><b>{r.facility_name}</b></td><td>{String(r.inspection_date).slice(0,10)}</td><td>{r.cleanliness_score}%</td><td><Status value={r.status}/></td></tr>)}{!dashboard?.recentInspections.length&&<tr><td colSpan={4}>No inspections yet.</td></tr>}</tbody></table></div></div>
    <div className="panel"><div className="panel-head"><div><h3>Facility snapshot</h3><p>Current facility status</p></div></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={[{name:'Active',count:facilities.filter(f=>f.status==='Active').length},{name:'Inactive',count:facilities.filter(f=>f.status==='Inactive').length},{name:'Maintenance',count:facilities.filter(f=>f.status==='Under Maintenance').length}]}><XAxis dataKey="name" tick={{fontSize:11}}/><YAxis allowDecimals={false} tick={{fontSize:11}}/><Tooltip/><Bar dataKey="count" fill="#4d70df" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></div></div></div>
   </>}
   {page!=='Dashboard'&&<><div className="list-toolbar"><div className="search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={`Search ${page.toLowerCase()}...`}/></div><button className="primary" onClick={startAdd}><Plus size={16}/> Add {page.slice(0,-1).toLowerCase()}</button></div>
    <div className="panel"><div className="table-wrap"><table><thead>{page==='Facilities'?<tr><th>Facility</th><th>Location</th><th>Type</th><th>Status</th><th>Actions</th></tr>:page==='Inspections'?<tr><th>Facility</th><th>Date</th><th>Cleanliness</th><th>Remarks</th><th>Status</th><th>Actions</th></tr>:<tr><th>Facility</th><th>Complaint</th><th>Description</th><th>Status</th><th>Actions</th></tr>}</thead><tbody>
    {page==='Facilities'&&filteredFacilities.map(r=><tr key={r.id}><td><b>{r.name}</b></td><td>{r.location}</td><td>{r.facility_type}</td><td><Status value={r.status}/></td><td><Actions edit={()=>startEdit('facility',r)} del={()=>remove('facilities',r.id)}/></td></tr>)}
    {page==='Inspections'&&filteredInspections.map(r=><tr key={r.id}><td><b>{r.facility_name}</b></td><td>{String(r.inspection_date).slice(0,10)}</td><td>{r.cleanliness_score}%</td><td>{r.remarks||'—'}</td><td><Status value={r.status}/></td><td><Actions edit={()=>startEdit('inspection',r)} del={()=>remove('inspections',r.id)}/></td></tr>)}
    {page==='Complaints'&&filteredComplaints.map(r=><tr key={r.id}><td><b>{r.facility_name}</b></td><td>{r.complaint_title}</td><td>{r.description||'—'}</td><td><Status value={r.status}/></td><td><Actions edit={()=>startEdit('complaint',r)} del={()=>remove('complaints',r.id)}/></td></tr>)}
    {((page==='Facilities'&&!filteredFacilities.length)||(page==='Inspections'&&!filteredInspections.length)||(page==='Complaints'&&!filteredComplaints.length))&&<tr><td colSpan={6} className="empty">No records found. Add your first record.</td></tr>}
    </tbody></table></div></div></>}
   {showForm&&<div className="modal-backdrop" onClick={()=>setShowForm(false)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><div className="eyebrow">{editing?'UPDATE RECORD':'NEW RECORD'}</div><h2>{editing?'Edit':'Add'} {activeType}</h2></div><button className="icon-btn" onClick={()=>setShowForm(false)}><X/></button></div><form onSubmit={save}>
    {activeType==='facility'?<><Field label="Facility name"><input required value={facilityForm.name} onChange={e=>setFacilityForm({...facilityForm,name:e.target.value})}/></Field><Field label="Location"><input required value={facilityForm.location} onChange={e=>setFacilityForm({...facilityForm,location:e.target.value})}/></Field><Field label="Facility type"><select value={facilityForm.facility_type} onChange={e=>setFacilityForm({...facilityForm,facility_type:e.target.value})}><option>Office</option><option>Education</option><option>Hospital</option><option>Warehouse</option><option>Other</option></select></Field><Field label="Status"><select value={facilityForm.status} onChange={e=>setFacilityForm({...facilityForm,status:e.target.value})}><option>Active</option><option>Inactive</option><option>Under Maintenance</option></select></Field></>:<><Field label="Facility"><select required value={activeType==='inspection'?inspectionForm.facility_id:complaintForm.facility_id} onChange={e=>activeType==='inspection'?setInspectionForm({...inspectionForm,facility_id:e.target.value}):setComplaintForm({...complaintForm,facility_id:e.target.value})}><option value="">Select facility</option>{facilities.map(f=><option key={f.id} value={f.id}>{f.name}</option>)}</select></Field>
    {activeType==='inspection'?<><Field label="Inspection date"><input type="date" required value={inspectionForm.inspection_date} onChange={e=>setInspectionForm({...inspectionForm,inspection_date:e.target.value})}/></Field><Field label="Cleanliness score (0–100)"><input type="number" min="0" max="100" required value={inspectionForm.cleanliness_score} onChange={e=>setInspectionForm({...inspectionForm,cleanliness_score:e.target.value})}/></Field><Field label="Remarks"><textarea value={inspectionForm.remarks} onChange={e=>setInspectionForm({...inspectionForm,remarks:e.target.value})}/></Field><Field label="Status"><select value={inspectionForm.status} onChange={e=>setInspectionForm({...inspectionForm,status:e.target.value})}><option>Pending</option><option>Passed</option><option>Needs Attention</option></select></Field></>:<><Field label="Complaint title"><input required value={complaintForm.complaint_title} onChange={e=>setComplaintForm({...complaintForm,complaint_title:e.target.value})}/></Field><Field label="Description"><textarea value={complaintForm.description} onChange={e=>setComplaintForm({...complaintForm,description:e.target.value})}/></Field><Field label="Status"><select value={complaintForm.status} onChange={e=>setComplaintForm({...complaintForm,status:e.target.value})}><option>Open</option><option>In Progress</option><option>Resolved</option></select></Field></>}</>}
    <div className="form-actions"><button type="button" className="secondary" onClick={()=>setShowForm(false)}>Cancel</button><button className="primary" type="submit">{editing?'Save changes':'Create record'}</button></div></form></div></div>}
   <footer>FacilityFlow · Internship project · <span>{busy?'Syncing…':'Connected to API'}</span></footer>
   </section>
  </main>
 </div>
}
function Stat({label,value,icon,tone}:{label:string;value:any;icon:any;tone:string}){return <div className="stat"><div className={`stat-icon ${tone}`}>{icon}</div><div><small>{label}</small><strong>{value}</strong></div></div>}
function Status({value}:{value:string}){return <span className={`status ${value.toLowerCase().replaceAll(' ','-')}`}>{value}</span>}
function Actions({edit,del}:{edit:()=>void;del:()=>void}){return <div className="actions"><button title="Edit" onClick={edit}><Pencil size={15}/></button><button title="Delete" onClick={del}><Trash2 size={15}/></button></div>}
function Field({label,children}:{label:string;children:any}){return <label className="field"><span>{label}</span>{children}</label>}
