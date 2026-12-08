const $ = (s) => document.querySelector(s);
let token = localStorage.getItem("cms_token");
let currentUser = JSON.parse(localStorage.getItem("cms_user") || "null");
let activeModule = null;
let records = [];
let editingId = null;

const icons = {
  students:"♙",teachers:"♟",departments:"▤",programs:"▣",subjects:"▧",classes:"▦",
  admissions:"✚",attendance:"✓",timetables:"◷",exams:"✎",results:"▥",assignments:"▤",
  fees:"＄",transactions:"◈",employees:"♧",payroll:"＄",leave_requests:"◷",
  library_books:"▤",library_loans:"↗",vehicles:"▰",hostel_rooms:"⌂",inventory:"▣",
  notices:"▤",complaints:"◎"
};

function api(path, options={}) {
  return fetch(path, {
    ...options,
    headers: {
      "Content-Type":"application/json",
      ...(token ? {Authorization:`Bearer ${token}`} : {}),
      ...(options.headers || {})
    }
  }).then(async r => {
    const data = await r.json().catch(()=>({}));
    if (!r.ok) throw new Error(data.error || "Request failed");
    return data;
  });
}
function toast(message) {
  const el=$("#toast"); el.textContent=message; el.classList.add("show");
  setTimeout(()=>el.classList.remove("show"),2600);
}
function initials(name="Admin"){return name.split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase();}
function showApp(){
  $("#loginView").classList.add("hidden"); $("#appView").classList.remove("hidden");
  const name=currentUser?.name || currentUser?.full_name || "Administrator";
  $("#sideUser").textContent=name; $("#sideRole").textContent=(currentUser?.role||"admin").replaceAll("_"," ");
  $("#welcomeName").textContent=name.split(" ")[0]; $("#userInitials").textContent=initials(name); $("#topInitials").textContent=initials(name);
  $("#today").textContent=new Intl.DateTimeFormat("en",{dateStyle:"medium"}).format(new Date());
  buildNav(); loadDashboard();
}
function buildNav(){
  const nav=$("#moduleNav"); nav.innerHTML="";
  window.CMS_MODULES.forEach(m=>{
    const b=document.createElement("button"); b.className="nav-item"; b.dataset.module=m.id;
    b.innerHTML=`<span>${icons[m.id]||"◦"}</span>${m.name}`;
    b.addEventListener("click",()=>openModule(m.id)); nav.appendChild(b);
  });
}
function activateNav(page){
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page||b.dataset.module===page));
}
function openPage(name){
  $("#dashboardPage").classList.toggle("hidden",name!=="dashboard");
  $("#modulePage").classList.add("hidden");
  $("#pageTitle").textContent=name==="dashboard"?"Dashboard":name;
  activateNav(name);
}
async function loadDashboard(){
  openPage("dashboard");
  try{
    const d=await api("/api/dashboard/summary");
    const cards=[
      ["Students",d.counts.students,"♙"],["Teachers",d.counts.teachers,"♟"],
      ["Departments",d.counts.departments,"▤"],["Admissions",d.counts.admissions,"✚"],
      ["Fee billed",Number(d.fees.billed).toLocaleString(),"＄"],["Fee collected",Number(d.fees.collected).toLocaleString(),"◈"],
      ["Attendance records",d.counts.attendance,"✓"],["Notices",d.counts.notices,"▧"]
    ];
    $("#statsGrid").innerHTML=cards.map(c=>`<div class="stat-card"><div class="stat-top"><span>${c[0]}</span><span class="stat-icon">${c[2]}</span></div><div class="stat-value">${c[1]??0}</div><div class="stat-foot">Current database totals</div></div>`).join("");
    $("#recentStudents").innerHTML=d.recentStudents.length?d.recentStudents.map(s=>`<tr><td>${esc((s.first_name||"")+" "+(s.last_name||""))}</td><td>${esc(s.admission_no||"—")}</td><td>${esc(s.program||"—")}</td><td>${String(s.created_at||"").slice(0,10)}</td></tr>`).join(""):`<tr><td colspan="4" class="empty">No student records yet.</td></tr>`;
  }catch(e){$("#statsGrid").innerHTML=`<div class="stat-card"><div class="stat-top">Database connection</div><div class="stat-value">Not ready</div><div class="stat-foot">${esc(e.message)}</div></div>`;}
}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
async function openModule(id){
  activeModule=window.CMS_MODULES.find(m=>m.id===id); if(!activeModule)return;
  $("#dashboardPage").classList.add("hidden"); $("#modulePage").classList.remove("hidden");
  $("#pageTitle").textContent=activeModule.name; $("#moduleDescription").textContent=`Create, view, update and remove ${activeModule.name.toLowerCase()} records.`;
  activateNav(id); $("#searchInput").value="";
  $("#recordHead").innerHTML=`<tr>${activeModule.fields.map(f=>`<th>${esc(f.replaceAll("_"," "))}</th>`).join("")}<th>Actions</th></tr>`;
  await loadRecords();
}
async function loadRecords(){
  if(!activeModule)return;
  try{records=await api(`/api/data/${activeModule.id}`); renderRecords();}
  catch(e){records=[];renderRecords();toast(e.message);}
}
function renderRecords(){
  const q=$("#searchInput").value.toLowerCase();
  const filtered=records.filter(r=>JSON.stringify(r).toLowerCase().includes(q));
  $("#recordBody").innerHTML=filtered.length?filtered.map(r=>`<tr>${activeModule.fields.map(f=>`<td>${esc(r[f]??"—")}</td>`).join("")}<td><div class="row-actions"><button class="small-btn" data-edit="${r.id}">Edit</button><button class="small-btn danger" data-delete="${r.id}">Delete</button></div></td></tr>`).join(""):`<tr><td colspan="${activeModule.fields.length+1}" class="empty">No records found. Use “Add record” to create one.</td></tr>`;
  $("#tableFooter").textContent=`Showing ${filtered.length} of ${records.length} records (maximum 500 loaded).`;
  document.querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>openRecordDialog(Number(b.dataset.edit))));
  document.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>deleteRecord(Number(b.dataset.delete))));
}
function openRecordDialog(id=null){
  editingId=id; const record=records.find(r=>r.id===id)||{};
  $("#dialogTitle").textContent=id?"Edit record":"Add record"; $("#formError").textContent="";
  $("#formFields").innerHTML=activeModule.fields.map(f=>{
    const value=record[f]??"";
    const type=f.includes("date")||f.endsWith("_on")?"date":f.includes("amount")||f.includes("salary")||f.includes("marks")||f.includes("quantity")||f.includes("capacity")||f.includes("hours")||f==="fine"?"number":"text";
    return `<label>${esc(f.replaceAll("_"," ").replace(/\b\w/g,c=>c.toUpperCase()))}<input name="${f}" type="${type}" ${type==="number"?'step="any"':''} value="${esc(value)}"></label>`;
  }).join("");
  $("#recordDialog").showModal();
}
async function saveRecord(event){
  event.preventDefault(); const data={};
  new FormData($("#recordForm")).forEach((v,k)=>{if(v!=="")data[k]=v;});
  try{
    await api(`/api/data/${activeModule.id}${editingId?"/"+editingId:""}`,{method:editingId?"PUT":"POST",body:JSON.stringify(data)});
    $("#recordDialog").close(); toast(editingId?"Record updated":"Record created"); await loadRecords();
  }catch(e){$("#formError").textContent=e.message;}
}
async function deleteRecord(id){
  if(!confirm("Delete this record? This action cannot be undone."))return;
  try{await api(`/api/data/${activeModule.id}/${id}`,{method:"DELETE"});toast("Record deleted");await loadRecords();}
  catch(e){toast(e.message);}
}

$("#loginForm").addEventListener("submit",async e=>{
  e.preventDefault(); $("#loginError").textContent="";
  const data=Object.fromEntries(new FormData(e.currentTarget).entries());
  try{
    const result=await api("/api/auth/login",{method:"POST",body:JSON.stringify(data)});
    token=result.token;currentUser=result.user;localStorage.setItem("cms_token",token);localStorage.setItem("cms_user",JSON.stringify(currentUser));showApp();
  }catch(err){$("#loginError").textContent=err.message;}
});
$("#logoutBtn").addEventListener("click",()=>{localStorage.removeItem("cms_token");localStorage.removeItem("cms_user");token=null;currentUser=null;$("#appView").classList.add("hidden");$("#loginView").classList.remove("hidden");});
document.querySelector('[data-page="dashboard"]').addEventListener("click",loadDashboard);
$("#addRecordBtn").addEventListener("click",()=>openRecordDialog());
$("#recordForm").addEventListener("submit",saveRecord);
$("#closeDialog").addEventListener("click",()=>$("#recordDialog").close());
$("#cancelDialog").addEventListener("click",()=>$("#recordDialog").close());
$("#searchInput").addEventListener("input",renderRecords);
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>openModule(b.dataset.goto)));
$("#aiForm").addEventListener("submit",async e=>{
  e.preventDefault();$("#aiAnswer").textContent="Thinking...";
  try{const d=await api("/api/ai/assistant",{method:"POST",body:JSON.stringify({message:$("#aiPrompt").value})});$("#aiAnswer").textContent=d.answer;}
  catch(err){$("#aiAnswer").textContent=err.message;}
});
if(token&&currentUser)showApp();
