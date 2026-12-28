import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

interface Inspection { id:number; facility_id:number; facility_name:string; inspection_date:string; cleanliness_score:number; remarks:string; status:string; }
interface Facility { id:number; name:string; }
@Component({selector:'app-root',standalone:true,imports:[CommonModule,FormsModule],template:`
<div class="page">
 <header><div><small>FACILITYFLOW · ANGULAR MODULE</small><h1>Inspection management</h1><p>Angular page connected to the shared Express REST API.</p></div><button (click)="load()">↻ Refresh</button></header>
 <div class="notice" *ngIf="message">{{message}}</div>
 <section class="stats"><article><small>Total inspections</small><strong>{{rows.length}}</strong></article><article><small>Pending review</small><strong>{{count('Pending')}}</strong></article><article><small>Needs attention</small><strong>{{count('Needs Attention')}}</strong></article></section>
 <section class="panel"><h2>Record an inspection</h2><form (ngSubmit)="create()">
  <label>Facility<select name="facility" [(ngModel)]="form.facility_id" required><option [ngValue]="0">Select facility</option><option *ngFor="let f of facilities" [ngValue]="f.id">{{f.name}}</option></select></label>
  <label>Date<input type="date" name="date" [(ngModel)]="form.inspection_date" required></label>
  <label>Cleanliness score<input type="number" min="0" max="100" name="score" [(ngModel)]="form.cleanliness_score" required></label>
  <label>Remarks<input name="remarks" [(ngModel)]="form.remarks" placeholder="Inspection notes"></label>
  <button class="primary" type="submit">Save inspection</button>
 </form></section>
 <section class="panel"><div class="table-head"><h2>Inspection history</h2><input [(ngModel)]="search" placeholder="Search facility or status"></div>
 <div class="table-scroll"><table><thead><tr><th>Facility</th><th>Date</th><th>Score</th><th>Remarks</th><th>Status</th><th>Change status</th></tr></thead><tbody>
 <tr *ngFor="let r of filtered()"><td>{{r.facility_name}}</td><td>{{r.inspection_date | date:'mediumDate'}}</td><td>{{r.cleanliness_score}}%</td><td>{{r.remarks || '—'}}</td><td><span class="pill">{{r.status}}</span></td><td><select [ngModel]="r.status" (ngModelChange)="updateStatus(r,$event)" [name]="'status'+r.id"><option>Pending</option><option>Passed</option><option>Needs Attention</option></select></td></tr>
 <tr *ngIf="!filtered().length"><td colspan="6">No inspections found.</td></tr>
 </tbody></table></div></section>
 <footer>Angular + TypeScript + HttpClient + Express REST API</footer>
</div>`,
styles:[` :host{display:block;font-family:Arial,sans-serif;color:#202b40}.page{max-width:1100px;margin:35px auto;padding:0 20px}header{display:flex;justify-content:space-between;align-items:center;margin-bottom:25px}small{color:#78859a;letter-spacing:1px;font-size:11px}h1{margin:8px 0;font-size:28px}header p{color:#78859a;margin:0}button{border:0;border-radius:7px;padding:11px 15px;background:#536fe0;color:white;cursor:pointer}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;margin-bottom:18px}.stats article,.panel{background:white;border:1px solid #e7ebf2;border-radius:12px;padding:19px}.stats strong{display:block;font-size:25px;margin-top:8px}.panel{margin:15px 0}h2{font-size:16px;margin:0 0 16px}form{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;align-items:end}label{display:grid;gap:7px;font-size:12px;color:#69768a}input,select{padding:10px;border:1px solid #dce2eb;border-radius:7px;min-width:0;background:white}.primary{height:37px}.table-head{display:flex;justify-content:space-between;align-items:center}.table-head input{width:220px}table{border-collapse:collapse;width:100%;font-size:12px;text-align:left}th,td{padding:13px 10px;border-top:1px solid #edf0f4}th{color:#78859a;text-transform:uppercase;font-size:10px}.pill{background:#edf1ff;color:#526bd0;padding:5px 8px;border-radius:20px}.notice{background:#fff3e7;padding:10px;border-radius:7px;margin-bottom:12px;font-size:12px}.table-scroll{overflow:auto}footer{text-align:center;color:#98a1b0;font-size:11px;padding:25px}@media(max-width:750px){form{grid-template-columns:1fr 1fr}.stats{grid-template-columns:1fr}header{align-items:flex-start;gap:12px;flex-direction:column}.table-head{align-items:flex-start;gap:10px;flex-direction:column}}`]
})
export class AppComponent implements OnInit {
 private http=inject(HttpClient);
 private base='http://localhost:5000/api';
 rows:Inspection[]=[]; facilities:Facility[]=[]; search=''; message='';
 form={facility_id:0,inspection_date:new Date().toISOString().slice(0,10),cleanliness_score:80,remarks:'',status:'Pending'};
 ngOnInit(){this.load()}
 load(){this.http.get<Inspection[]>(this.base+'/inspections').subscribe({next:r=>{this.rows=r;this.message='API data loaded successfully.'},error:e=>this.message='Could not load API. Start the backend and check port 5000.'});this.http.get<Facility[]>(this.base+'/facilities').subscribe({next:r=>this.facilities=r,error:()=>{}})}
 count(status:string){return this.rows.filter(r=>r.status===status).length}
 filtered(){return this.rows.filter(r=>(r.facility_name+' '+r.status+' '+r.remarks).toLowerCase().includes(this.search.toLowerCase()))}
 create(){if(!this.form.facility_id){this.message='Select a facility first.';return}this.http.post<Inspection>(this.base+'/inspections',this.form).subscribe({next:()=>{this.message='Inspection saved.';this.form={...this.form,remarks:''};this.load()},error:e=>this.message=e.error?.error||'Unable to save inspection.'})}
 updateStatus(row:Inspection,status:string){this.http.put(this.base+'/inspections/'+row.id,{status}).subscribe({next:()=>{this.message='Inspection status updated.';this.load()},error:()=>this.message='Could not update status.'})}
}
