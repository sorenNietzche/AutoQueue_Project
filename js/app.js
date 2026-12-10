const STORAGE_KEY = "autoqueue-demo-appointments";
const starter = [
 {id:"AQ-1001",name:"Jamie Cruz",phone:"09171234567",email:"jamie@example.com",vehicle:"Toyota Vios",plate:"ABC 1234",service:"Oil change",date:"2026-12-10",time:"09:00",status:"In Progress",bay:"Bay 1",mechanic:"Alex"},
 {id:"AQ-1002",name:"Morgan Reyes",phone:"09181234567",email:"morgan@example.com",vehicle:"Nissan Almera",plate:"XYZ 5678",service:"Brake inspection",date:"2026-12-10",time:"10:30",status:"Waiting",bay:"Bay 2",mechanic:"Sam"},
 {id:"AQ-1003",name:"Taylor Santos",phone:"09191234567",email:"taylor@example.com",vehicle:"Honda City",plate:"DEF 9012",service:"Wheel alignment",date:"2026-12-10",time:"08:00",status:"Completed",bay:"Bay 3",mechanic:"Chris"}
];
function getAppointments(){
 try { const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)); if(Array.isArray(saved)) return saved; }
 catch(e){ console.warn("Could not read saved demo appointments",e); }
 localStorage.setItem(STORAGE_KEY,JSON.stringify(starter)); return starter;
}
function saveAppointments(items){localStorage.setItem(STORAGE_KEY,JSON.stringify(items));}
function safe(text){return String(text??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function statusClass(s){return s==="Completed"?"completed":s==="In Progress"?"progress":s==="Quality Check"?"check":"waiting";}
function renderTable(items){
 const body=document.querySelector("#appointmentRows"); if(!body)return;
 body.innerHTML=items.map(a=>`<tr><td>${safe(a.id)}</td><td>${safe(a.time)}</td><td>${safe(a.name)}</td><td>${safe(a.vehicle)}<br><span class="small">${safe(a.plate)}</span></td><td>${safe(a.service)}</td><td><span class="status ${statusClass(a.status)}">${safe(a.status)}</span></td><td>${safe(a.bay||"Unassigned")}</td></tr>`).join("");
}
function refreshDashboard(){
 const items=getAppointments();
 const today=items.filter(a=>a.date==="2026-12-10");
 const set=(id,val)=>{const el=document.getElementById(id);if(el)el.textContent=val;};
 set("statTotal",today.length);set("statWaiting",today.filter(a=>a.status==="Waiting").length);
 set("statProgress",today.filter(a=>a.status==="In Progress").length);set("statDone",today.filter(a=>a.status==="Completed").length);
 renderTable(today);
}
document.addEventListener("DOMContentLoaded",()=>{
 getAppointments();refreshDashboard();
 const booking=document.querySelector("#bookingForm");
 if(booking) booking.addEventListener("submit",e=>{
  e.preventDefault();
  if(!booking.reportValidity())return;
  const fd=new FormData(booking), items=getAppointments();
  const appointment={id:"AQ-"+(1004+items.length),name:fd.get("name"),phone:fd.get("phone"),email:fd.get("email"),vehicle:fd.get("vehicle"),plate:fd.get("plate"),service:fd.get("service"),date:fd.get("date"),time:fd.get("time"),status:"Waiting",bay:"Unassigned",mechanic:"Unassigned"};
  items.push(appointment);saveAppointments(items);
  const msg=document.querySelector("#bookingMessage");
  msg.innerHTML=`<div class="success" role="status"><strong>Appointment request saved!</strong><br>Your demo reference is ${safe(appointment.id)}. Your selected slot is a request, not a confirmed real-world booking. Check with the shop for confirmation.</div>`;
  booking.reset();refreshDashboard();
 });
 const statusForm=document.querySelector("#statusForm");
 if(statusForm)statusForm.addEventListener("submit",e=>{
  e.preventDefault();const fd=new FormData(statusForm), items=getAppointments();
  const item=items.find(a=>a.id===fd.get("id"));
  const msg=document.querySelector("#statusMessage");
  if(!item){msg.innerHTML='<p class="notice">Appointment reference not found.</p>';return;}
  item.status=fd.get("status");item.bay=fd.get("bay");item.mechanic=fd.get("mechanic");saveAppointments(items);
  msg.innerHTML='<p class="success" role="status">Demo service status updated in this browser.</p>';refreshDashboard();renderMonitor();
 });
 const filter=document.querySelector("#scheduleFilter");
 if(filter)filter.addEventListener("change",()=>renderSchedule(filter.value));
 if(document.querySelector("#scheduleRows"))renderSchedule("All");
 if(document.querySelector("#monitorCards"))renderMonitor();
 const reset=document.querySelector("#resetDemo");
 if(reset)reset.addEventListener("click",()=>{localStorage.setItem(STORAGE_KEY,JSON.stringify(starter));refreshDashboard();renderSchedule("All");renderMonitor();document.querySelector("#resetMessage").textContent="Sample data restored.";});
});
function renderSchedule(filter){
 const items=getAppointments().filter(a=>filter==="All"||a.status===filter);
 const body=document.querySelector("#scheduleRows");if(!body)return;
 body.innerHTML=items.map(a=>`<tr><td>${safe(a.date)}</td><td>${safe(a.time)}</td><td>${safe(a.name)}</td><td>${safe(a.vehicle)}</td><td>${safe(a.service)}</td><td><span class="status ${statusClass(a.status)}">${safe(a.status)}</span></td><td>${safe(a.bay)}</td></tr>`).join("");
}
function renderMonitor(){
 const host=document.querySelector("#monitorCards");if(!host)return;
 host.innerHTML=getAppointments().map(a=>`<article class="card"><div class="row"><strong>${safe(a.vehicle)}</strong><span class="status ${statusClass(a.status)}">${safe(a.status)}</span></div><p>${safe(a.name)} · ${safe(a.id)}</p><p>${safe(a.service)} · ${safe(a.date)} at ${safe(a.time)}</p><div class="steps"><span class="step done">Booked</span><span class="step ${["In Progress","Quality Check","Completed"].includes(a.status)?"done":""}">Inspection</span><span class="step ${["Quality Check","Completed"].includes(a.status)?"done":""}">Repair</span><span class="step ${a.status==="Completed"?"done":""}">Release</span></div><p class="small">Bay: ${safe(a.bay)} · Mechanic: ${safe(a.mechanic)}</p></article>`).join("");
}
