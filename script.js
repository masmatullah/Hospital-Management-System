/* ════════════════════════════════════════════════════════
   MEDICORE HMS — app.js
   Complete Hospital Management System Logic
   ════════════════════════════════════════════════════════ */

'use strict';

/* ══════════════════════════════════════════════════════════
   1. STATE & DATA STORE
══════════════════════════════════════════════════════════ */
const HMS = {
  theme:       'light',
  accentColor: '#0EA5E9',
  currentSection: 'dashboard',
  charts:      {},
  calendarDate: new Date(),
  selectedPatientId: null,
  patientPage: 1,
  patientsPerPage: 8,
  filteredPatients: [],
};

/* ─── SEED DATA ─────────────────────────────────────────── */
const DEPARTMENTS = ['Cardiology','Neurology','Orthopedics','Pediatrics','Oncology','Emergency','General'];
const WARDS       = ['ICU','General A','General B','Pediatric','Maternity','Surgical','Oncology'];
const BLOOD_GROUPS= ['A+','A-','B+','B-','AB+','AB-','O+','O-'];
const TEST_CATS   = ['Hematology','Biochemistry','Microbiology','Radiology','Pathology','Immunology'];
const DIAGNOSES   = [
  'Hypertension','Type 2 Diabetes','Acute MI','Stroke','Pneumonia',
  'Appendicitis','Fracture – Femur','Breast Cancer','Epilepsy','COPD',
  'Anemia','Septicemia','Kidney Failure','Liver Cirrhosis','Dengue Fever',
  'COVID-19','Malaria','Tuberculosis','Asthma','Arthritis'
];
const FIRST_NAMES = ['James','Maria','Robert','Emily','David','Sarah','Michael','Jessica','William','Linda','Ahmed','Fatima','Chen','Priya','Yusuf'];
const LAST_NAMES  = ['Johnson','Garcia','Williams','Brown','Martinez','Davis','Anderson','Taylor','Thomas','Hernandez','Khan','Patel','Zhang','Sharma','Ali'];
const DR_NAMES    = [
  {name:'Dr. Marcus Reid',    spec:'Cardiology',   exp:14, license:'MD-MA-00391', phone:'+1 617-555-0201', avail:'on-duty'},
  {name:'Dr. Aisha Nwosu',    spec:'Neurology',    exp:9,  license:'MD-MA-00482', phone:'+1 617-555-0202', avail:'on-duty'},
  {name:'Dr. Jason Park',     spec:'Orthopedics',  exp:11, license:'MD-MA-00563', phone:'+1 617-555-0203', avail:'on-call'},
  {name:'Dr. Leila Moreno',   spec:'Pediatrics',   exp:7,  license:'MD-MA-00644', phone:'+1 617-555-0204', avail:'on-duty'},
  {name:'Dr. Samuel Osei',    spec:'Oncology',     exp:16, license:'MD-MA-00725', phone:'+1 617-555-0205', avail:'off-duty'},
  {name:'Dr. Rebecca Chen',   spec:'Cardiology',   exp:18, license:'MD-MA-19823', phone:'+1 617-555-0144', avail:'on-duty'},
  {name:'Dr. Kevin Walsh',    spec:'Emergency',    exp:12, license:'MD-MA-00887', phone:'+1 617-555-0207', avail:'on-duty'},
  {name:'Dr. Amara Diallo',   spec:'General',      exp:5,  license:'MD-MA-00968', phone:'+1 617-555-0208', avail:'on-call'},
  {name:'Dr. Tariq Hussain',  spec:'Neurology',    exp:10, license:'MD-MA-01049', phone:'+1 617-555-0209', avail:'on-duty'},
  {name:'Dr. Claire Fontaine',spec:'Oncology',     exp:13, license:'MD-MA-01120', phone:'+1 617-555-0210', avail:'on-call'},
];
const STAFF_DATA = [
  {name:'Nurse Linda Parks',    role:'Head Nurse',       dept:'ICU',          shift:'Morning'},
  {name:'Nurse Carlos Vega',    role:'Registered Nurse', dept:'General A',    shift:'Night'},
  {name:'Nurse Priya Singh',    role:'Registered Nurse', dept:'Pediatric',    shift:'Morning'},
  {name:'Pharmacist John Liu',  role:'Chief Pharmacist', dept:'Pharmacy',     shift:'Day'},
  {name:'Lab Tech Sara Mills',  role:'Lab Technician',   dept:'Laboratory',   shift:'Morning'},
  {name:'Lab Tech Omar Farouk', role:'Lab Technician',   dept:'Laboratory',   shift:'Evening'},
  {name:'Admin Grace Lee',      role:'Receptionist',     dept:'Front Desk',   shift:'Morning'},
  {name:'Admin Tom Hayes',      role:'Billing Manager',  dept:'Finance',      shift:'Day'},
  {name:'Tech Raj Kapoor',      role:'IT Support',       dept:'IT',           shift:'Day'},
  {name:'Physio Ana Costa',     role:'Physiotherapist',  dept:'Rehab',        shift:'Morning'},
  {name:'Nurse Mohammed Ali',   role:'Registered Nurse', dept:'Surgical',     shift:'Evening'},
  {name:'Dietitian Eva Brown',  role:'Dietitian',        dept:'Nutrition',    shift:'Day'},
];
const DRUGS_DATA = [
  {name:'Amoxicillin 500mg',   cat:'Antibiotics', stock:850,  unit:'Tablets',    expiry:'2026-08-15', supplier:'PharmaCo Ltd'},
  {name:'Metformin 1000mg',    cat:'Cardiology',  stock:620,  unit:'Tablets',    expiry:'2026-11-20', supplier:'MedSupply Inc'},
  {name:'Paracetamol 500mg',   cat:'Analgesics',  stock:1200, unit:'Tablets',    expiry:'2027-01-10', supplier:'GlobalPharma'},
  {name:'Ibuprofen 400mg',     cat:'Analgesics',  stock:740,  unit:'Tablets',    expiry:'2026-09-05', supplier:'PharmaCo Ltd'},
  {name:'Atorvastatin 20mg',   cat:'Cardiology',  stock:410,  unit:'Tablets',    expiry:'2026-12-01', supplier:'CardioMeds'},
  {name:'Salbutamol Inhaler',  cat:'Neurology',   stock:95,   unit:'Vials',      expiry:'2026-06-30', supplier:'RespiCare'},
  {name:'Morphine 10mg/ml',    cat:'Analgesics',  stock:48,   unit:'Ampoules',   expiry:'2026-04-22', supplier:'MedSupply Inc'},
  {name:'Ondansetron 4mg',     cat:'Neurology',   stock:320,  unit:'Tablets',    expiry:'2026-10-18', supplier:'GlobalPharma'},
  {name:'Doxorubicin 50mg',    cat:'Oncology',    stock:22,   unit:'Vials',      expiry:'2025-12-31', supplier:'OncoPharma'},
  {name:'Insulin Glargine',    cat:'Cardiology',  stock:180,  unit:'Vials',      expiry:'2026-07-14', supplier:'DiabetaCare'},
  {name:'Vitamin D3 1000IU',   cat:'Vitamins',    stock:900,  unit:'Capsules',   expiry:'2027-03-01', supplier:'VitaHealth'},
  {name:'Ciprofloxacin 500mg', cat:'Antibiotics', stock:55,   unit:'Tablets',    expiry:'2026-05-10', supplier:'PharmaCo Ltd'},
];
const LAB_TESTS = [
  {id:'LAB-001',patient:'James Johnson',  test:'Complete Blood Count',  cat:'Hematology',   doctor:'Dr. Marcus Reid',    date:'2025-06-13', priority:'routine', status:'completed', result:'Normal'},
  {id:'LAB-002',patient:'Maria Garcia',   test:'Lipid Profile',         cat:'Biochemistry', doctor:'Dr. Rebecca Chen',   date:'2025-06-13', priority:'urgent',  status:'processing',result:'Pending'},
  {id:'LAB-003',patient:'Robert Williams',test:'MRI Brain',             cat:'Radiology',    doctor:'Dr. Aisha Nwosu',    date:'2025-06-13', priority:'stat',    status:'processing',result:'Pending'},
  {id:'LAB-004',patient:'Emily Brown',    test:'Urine Culture',         cat:'Microbiology', doctor:'Dr. Leila Moreno',   date:'2025-06-12', priority:'routine', status:'completed', result:'Abnormal'},
  {id:'LAB-005',patient:'David Martinez', test:'Chest X-Ray',           cat:'Radiology',    doctor:'Dr. Kevin Walsh',    date:'2025-06-12', priority:'urgent',  status:'completed', result:'Normal'},
  {id:'LAB-006',patient:'Sarah Davis',    test:'Liver Function Test',   cat:'Biochemistry', doctor:'Dr. Samuel Osei',    date:'2025-06-11', priority:'routine', status:'completed', result:'Abnormal'},
  {id:'LAB-007',patient:'Ahmed Khan',     test:'Blood Culture',         cat:'Microbiology', doctor:'Dr. Kevin Walsh',    date:'2025-06-13', priority:'stat',    status:'pending',   result:'—'},
  {id:'LAB-008',patient:'Fatima Patel',   test:'Thyroid Function',      cat:'Immunology',   doctor:'Dr. Amara Diallo',   date:'2025-06-11', priority:'routine', status:'completed', result:'Normal'},
];
const INVOICES = [
  {id:'INV-2025-001',patient:'James Johnson',   services:'Consultation, ECG, Lab Tests', amount:1850, insurance:1200, date:'2025-06-10', status:'paid'},
  {id:'INV-2025-002',patient:'Maria Garcia',    services:'Surgery, ICU (3 days)',        amount:18400,insurance:14000,date:'2025-06-08', status:'partial'},
  {id:'INV-2025-003',patient:'Robert Williams', services:'MRI, Neurology Consult',       amount:3200, insurance:0,    date:'2025-06-09', status:'pending'},
  {id:'INV-2025-004',patient:'Emily Brown',     services:'Maternity, Delivery',          amount:6500, insurance:5000, date:'2025-06-07', status:'paid'},
  {id:'INV-2025-005',patient:'David Martinez',  services:'Emergency, X-Ray, Meds',      amount:2100, insurance:1800, date:'2025-06-11', status:'paid'},
  {id:'INV-2025-006',patient:'Sarah Davis',     services:'Oncology, Chemotherapy',      amount:12000,insurance:9000, date:'2025-06-05', status:'partial'},
  {id:'INV-2025-007',patient:'Ahmed Khan',      services:'ICU, Ventilator (2 days)',     amount:9400, insurance:7000, date:'2025-06-12', status:'pending'},
  {id:'INV-2025-008',patient:'Fatima Patel',    services:'General Consultation',        amount:350,  insurance:350,  date:'2025-06-13', status:'paid'},
];
const ALERTS_DATA = [
  {type:'critical',icon:'fa-heart-pulse',     title:'Critical BP – Bed ICU-3',     msg:'Patient James Johnson: BP 190/120 mmHg. Immediate attention required.',    time:'2 min ago'},
  {type:'critical',icon:'fa-droplet',         title:'Blood Bank Low – O-',         msg:'O- blood supply at critical level (2 units remaining).',                   time:'15 min ago'},
  {type:'warning', icon:'fa-pills',           title:'Drug Expiry Alert',           msg:'Morphine 10mg/ml (48 units) expires in 3 months. Reorder recommended.',    time:'1 hr ago'},
  {type:'warning', icon:'fa-bed',             title:'ICU at 95% Capacity',         msg:'Only 1 ICU bed available. Consider transfer protocol.',                    time:'2 hrs ago'},
  {type:'info',    icon:'fa-flask',           title:'Lab Results Ready',           msg:'7 lab results pending review. Oldest from 12 hours ago.',                  time:'3 hrs ago'},
  {type:'info',    icon:'fa-file-invoice',    title:'Overdue Invoices',            msg:'INV-2025-003 and INV-2025-007 are past due by 4 days.',                    time:'5 hrs ago'},
];
const WARD_FLOORS = [
  {
    name:'Floor 1 — ICU & Emergency', totalBeds:20,
    beds:[
      {num:'ICU-1', status:'critical', patient:'J. Johnson'},  {num:'ICU-2', status:'occupied', patient:'M. Garcia'},
      {num:'ICU-3', status:'critical', patient:'R. Williams'}, {num:'ICU-4', status:'occupied', patient:'E. Brown'},
      {num:'ICU-5', status:'available',patient:''},            {num:'ICU-6', status:'occupied', patient:'D. Martinez'},
      {num:'EM-1',  status:'occupied', patient:'S. Davis'},    {num:'EM-2',  status:'available',patient:''},
      {num:'EM-3',  status:'critical', patient:'A. Khan'},     {num:'EM-4',  status:'available',patient:''},
      {num:'EM-5',  status:'occupied', patient:'F. Patel'},    {num:'EM-6',  status:'maintenance',patient:'Maintenance'},
      {num:'EM-7',  status:'occupied', patient:'C. Zhang'},    {num:'EM-8',  status:'available', patient:''},
      {num:'EM-9',  status:'occupied', patient:'P. Sharma'},   {num:'EM-10', status:'available', patient:''},
    ]
  },
  {
    name:'Floor 2 — General A & B', totalBeds:40,
    beds:[
      {num:'GA-1', status:'occupied',  patient:'Y. Ali'},      {num:'GA-2', status:'available', patient:''},
      {num:'GA-3', status:'occupied',  patient:'L. Park'},     {num:'GA-4', status:'occupied',  patient:'T. Chen'},
      {num:'GA-5', status:'available', patient:''},            {num:'GA-6', status:'occupied',  patient:'K. Singh'},
      {num:'GA-7', status:'occupied',  patient:'O. Hassan'},   {num:'GA-8', status:'maintenance',patient:'Maintenance'},
      {num:'GB-1', status:'available', patient:''},            {num:'GB-2', status:'occupied',  patient:'N. Lopez'},
      {num:'GB-3', status:'occupied',  patient:'H. Kim'},      {num:'GB-4', status:'available', patient:''},
      {num:'GB-5', status:'occupied',  patient:'A. Gupta'},    {num:'GB-6', status:'occupied',  patient:'B. Müller'},
    ]
  },
  {
    name:'Floor 3 — Pediatrics & Maternity', totalBeds:30,
    beds:[
      {num:'PD-1', status:'occupied',  patient:'Baby Smith'},  {num:'PD-2', status:'occupied',  patient:'Baby Jones'},
      {num:'PD-3', status:'available', patient:''},            {num:'PD-4', status:'occupied',  patient:'T. Wilson'},
      {num:'PD-5', status:'occupied',  patient:'Baby Ross'},   {num:'PD-6', status:'available', patient:''},
      {num:'MT-1', status:'occupied',  patient:'S. White'},    {num:'MT-2', status:'occupied',  patient:'J. Black'},
      {num:'MT-3', status:'available', patient:''},            {num:'MT-4', status:'occupied',  patient:'A. Green'},
      {num:'MT-5', status:'available', patient:''},            {num:'MT-6', status:'occupied',  patient:'P. Blue'},
    ]
  },
  {
    name:'Floor 4 — Surgical & Oncology', totalBeds:30,
    beds:[
      {num:'SU-1', status:'occupied',  patient:'M. Brown'},    {num:'SU-2', status:'available', patient:''},
      {num:'SU-3', status:'occupied',  patient:'C. Davis'},    {num:'SU-4', status:'critical',  patient:'F. Taylor'},
      {num:'SU-5', status:'occupied',  patient:'G. Moore'},    {num:'SU-6', status:'available', patient:''},
      {num:'OC-1', status:'occupied',  patient:'H. Adams'},    {num:'OC-2', status:'occupied',  patient:'I. Baker'},
      {num:'OC-3', status:'available', patient:''},            {num:'OC-4', status:'occupied',  patient:'J. Clark'},
      {num:'OC-5', status:'occupied',  patient:'K. Lewis'},    {num:'OC-6', status:'available', patient:''},
    ]
  },
];

/* ── Generate Patients ──────────────────────────────────── */
function generatePatients(count = 60) {
  const patients = [];
  const statuses = ['inpatient','inpatient','inpatient','outpatient','outpatient','critical','discharged'];
  const statusWeights = [40, 25, 15, 10, 5, 3, 2];
  for (let i = 0; i < count; i++) {
    const first  = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
    const last   = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
    const deptIdx= Math.floor(Math.random() * DEPARTMENTS.length);
    const drIdx  = Math.floor(Math.random() * DR_NAMES.length);
    const age    = Math.floor(Math.random() * 70) + 8;
    const daysAgo= Math.floor(Math.random() * 30);
    const admDate= new Date(); admDate.setDate(admDate.getDate() - daysAgo);
    const st     = statuses[Math.floor(Math.random() * statuses.length)];
    patients.push({
      id:        `MH-${String(i + 1001).padStart(5,'0')}`,
      name:      `${first} ${last}`,
      first, last,
      age,
      gender:    Math.random() > 0.5 ? 'Male' : 'Female',
      blood:     BLOOD_GROUPS[Math.floor(Math.random() * BLOOD_GROUPS.length)],
      dept:      DEPARTMENTS[deptIdx],
      ward:      WARDS[Math.floor(Math.random() * WARDS.length)],
      doctor:    DR_NAMES[drIdx].name,
      admission: admDate.toISOString().split('T')[0],
      diagnosis: DIAGNOSES[Math.floor(Math.random() * DIAGNOSES.length)],
      status:    st,
      phone:     `+1 617-555-${String(Math.floor(Math.random() * 9000) + 1000)}`,
      color:     randomColor(),
    });
  }
  return patients;
}

/* ── Generate Appointments ──────────────────────────────── */
function generateAppointments(count = 30) {
  const types = ['Consultation','Follow-up','Surgery','Procedure','Emergency'];
  const priorities = ['normal','normal','normal','urgent','critical'];
  const appts = [];
  const today = new Date();
  for (let i = 0; i < count; i++) {
    const daysOffset = Math.floor(Math.random() * 7) - 2;
    const d = new Date(today); d.setDate(d.getDate() + daysOffset);
    const h = Math.floor(Math.random() * 10) + 8;
    const m = Math.random() > 0.5 ? '00' : '30';
    const first = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
    const last  = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
    const pr    = priorities[Math.floor(Math.random() * priorities.length)];
    appts.push({
      id:       `APT-${String(i+1).padStart(3,'0')}`,
      patient:  `${first} ${last}`,
      doctor:   DR_NAMES[Math.floor(Math.random() * DR_NAMES.length)].name,
      type:     types[Math.floor(Math.random() * types.length)],
      date:     d.toISOString().split('T')[0],
      time:     `${String(h).padStart(2,'0')}:${m}`,
      priority: pr,
      status:   Math.random() > 0.3 ? 'scheduled' : 'completed',
    });
  }
  return appts.sort((a,b) => a.time.localeCompare(b.time));
}

/* Initialize seed data */
HMS.patients     = generatePatients(60);
HMS.appointments = generateAppointments(30);
HMS.doctors      = DR_NAMES.map((d,i) => ({...d, id:`DR-${String(i+1).padStart(3,'0')}`, patients: Math.floor(Math.random()*18)+3, rating:(Math.random()*1.5+3.5).toFixed(1), color:randomColor()}));
HMS.drugs        = DRUGS_DATA.map(d => ({...d}));
HMS.labTests     = LAB_TESTS.map(t => ({...t}));
HMS.invoices     = INVOICES.map(v => ({...v}));
HMS.filteredPatients = [...HMS.patients];

/* ══════════════════════════════════════════════════════════
   2. UTILITIES
══════════════════════════════════════════════════════════ */
function randomColor() {
  const colors = ['#0EA5E9','#6366F1','#10B981','#F59E0B','#F43F5E','#8B5CF6','#14B8A6','#F97316','#3B82F6','#EC4899'];
  return colors[Math.floor(Math.random() * colors.length)];
}
function initials(name) {
  return name.split(' ').map(w => w[0]).join('').substring(0,2).toUpperCase();
}
function fmt(n) {
  return '$' + Number(n).toLocaleString('en-US', {minimumFractionDigits:0, maximumFractionDigits:0});
}
function fmtDate(str) {
  if (!str) return '—';
  return new Date(str).toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'});
}
function timeNow() {
  return new Date().toLocaleTimeString('en-US', {hour:'2-digit', minute:'2-digit'});
}
function animateCount(id, target, duration=1200, prefix='', suffix='') {
  const el = document.getElementById(id);
  if (!el) return;
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 4);
    el.textContent = prefix + Math.round(target * ease).toLocaleString() + suffix;
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = prefix + target.toLocaleString() + suffix;
  }
  requestAnimationFrame(step);
}
function statusPill(status) {
  const s = (status || '').toLowerCase().replace(/\s+/g,'-');
  const labels = {
    inpatient:'Inpatient', outpatient:'Outpatient', critical:'Critical',
    discharged:'Discharged', 'on-duty':'On Duty', 'on-call':'On Call',
    'off-duty':'Off Duty', completed:'Completed', pending:'Pending',
    processing:'Processing', normal:'Normal', routine:'Routine',
    urgent:'Urgent', stat:'STAT', paid:'Paid', partial:'Partial',
    overdue:'Overdue', good:'Good', low:'Low', scheduled:'Scheduled',
    active:'Active',
  };
  return `<span class="status-pill pill-${s}">${labels[s] || status}</span>`;
}

/* ══════════════════════════════════════════════════════════
   3. TOAST SYSTEM
══════════════════════════════════════════════════════════ */
function toast(type, title, msg) {
  const icons = {success:'fa-circle-check', error:'fa-circle-xmark', info:'fa-circle-info', warning:'fa-triangle-exclamation'};
  const id = `toast-${Date.now()}`;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.id = id;
  el.innerHTML = `
    <div class="toast-icon"><i class="fa ${icons[type]||'fa-bell'}"></i></div>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${msg}</div>
    </div>
    <button class="toast-close" onclick="removeToast('${id}')"><i class="fa fa-times"></i></button>
    <div class="toast-progress"></div>`;
  document.getElementById('toastStack').appendChild(el);
  setTimeout(() => removeToast(id), 4200);
}
function removeToast(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('removing');
  setTimeout(() => el.remove(), 280);
}

/* ══════════════════════════════════════════════════════════
   4. NAVIGATION
══════════════════════════════════════════════════════════ */
function navigate(section, linkEl) {
  // Deactivate all sections and nav links
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  const sec = document.getElementById(`sec-${section}`);
  if (sec) sec.classList.add('active');

  // Activate nav link
  if (linkEl) linkEl.classList.add('active');
  else {
    const link = document.querySelector(`[data-section="${section}"]`);
    if (link) link.classList.add('active');
  }

  // Update breadcrumb
  const titles = {
    dashboard:'Dashboard', patients:'Patients', doctors:'Medical Staff',
    appointments:'Appointments', wards:'Wards & Beds', pharmacy:'Pharmacy',
    lab:'Laboratory', billing:'Billing & Finance', analytics:'Analytics',
    staff:'Staff Management', settings:'Settings'
  };
  document.getElementById('breadcrumbPage').textContent = titles[section] || section;
  HMS.currentSection = section;

  // Section-specific renders
  switch(section) {
    case 'analytics':    renderAnalytics(); break;
    case 'patients':     renderPatients(); break;
    case 'doctors':      renderDoctors(); break;
    case 'appointments': renderCalendar(); renderAppointments(); break;
    case 'wards':        renderWards(); break;
    case 'pharmacy':     renderPharmacy(); break;
    case 'lab':          renderLab(); break;
    case 'billing':      renderBilling(); break;
    case 'staff':        renderStaff(); break;
  }

  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('mobile-open');
}

function toggleSidebar() {
  document.body.classList.toggle('sidebar-collapsed');
}
function toggleMobileSidebar() {
  document.getElementById('sidebar').classList.toggle('mobile-open');
}

/* ══════════════════════════════════════════════════════════
   5. MODALS
══════════════════════════════════════════════════════════ */
function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('open'); document.body.style.overflow = ''; }
}
// Close on backdrop click
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-backdrop')) closeModal(e.target.id);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.modal-backdrop.open').forEach(m => closeModal(m.id));
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    document.getElementById('globalSearchInput')?.focus();
  }
});

/* ══════════════════════════════════════════════════════════
   6. DASHBOARD
══════════════════════════════════════════════════════════ */
function initDashboard() {
  // Greeting
  const h = new Date().getHours();
  const g = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  const el = document.getElementById('dashGreeting');
  if (el) el.textContent = `${g}, Dr. Chen`;

  // KPI counts
  const totalPatients = HMS.patients.filter(p => p.status !== 'discharged').length;
  const bedsOccupied  = WARD_FLOORS.reduce((s,f) => s + f.beds.filter(b => b.status === 'occupied' || b.status === 'critical').length, 0);
  const doctorsOnDuty = HMS.doctors.filter(d => d.avail === 'on-duty').length;
  const todayAppts    = HMS.appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length;
  const emergencies   = HMS.patients.filter(p => p.status === 'critical').length;
  const surgeries     = Math.floor(Math.random() * 4) + 3;

  animateCount('kpiPatients',  totalPatients);
  animateCount('kpiBeds',      bedsOccupied);
  animateCount('kpiDoctors',   doctorsOnDuty);
  animateCount('kpiAppts',     todayAppts);
  animateCount('kpiEmergency', emergencies);
  animateCount('kpiSurgeries', surgeries);

  document.getElementById('emergencyCount').textContent = `${emergencies} critical case${emergencies !== 1 ? 's' : ''}`;

  // Render charts
  renderPatientFlowChart('week');
  renderBedOccupancyChart();
  renderRevenueChart();

  // Schedule
  renderDashSchedule();
  renderDeptLoad();
  renderDashPatientTable();
  renderCriticalAlerts();
}

function renderDashSchedule() {
  const list = document.getElementById('dashScheduleList');
  if (!list) return;
  const today = new Date().toISOString().split('T')[0];
  const todayAppts = HMS.appointments.filter(a => a.date === today).slice(0, 7);
  if (!todayAppts.length) { list.innerHTML = `<div style="text-align:center;padding:20px;color:var(--text-muted);font-size:.82rem;">No appointments today</div>`; return; }
  const prColors = { normal:'var(--accent)', urgent:'var(--amber)', critical:'var(--rose)' };
  list.innerHTML = todayAppts.map(a => `
    <div class="schedule-item" style="border-left-color:${prColors[a.priority]||'var(--accent)'}">
      <div class="sch-time">${a.time}</div>
      <div class="sch-info">
        <div class="sch-patient">${a.patient}</div>
        <div class="sch-doctor">${a.type} · ${a.doctor.replace('Dr. ','Dr. ').split(' ').slice(0,2).join(' ')}</div>
      </div>
      <div class="sch-status">${statusPill(a.priority === 'critical' ? 'critical' : a.status === 'completed' ? 'completed' : 'scheduled')}</div>
    </div>`).join('');
}

function renderDeptLoad() {
  const list = document.getElementById('deptLoadList');
  if (!list) return;
  const deptCounts = {};
  DEPARTMENTS.forEach(d => deptCounts[d] = 0);
  HMS.patients.filter(p => p.status !== 'discharged').forEach(p => { deptCounts[p.dept] = (deptCounts[p.dept] || 0) + 1; });
  const maxCount = Math.max(...Object.values(deptCounts));
  const colors = ['#0EA5E9','#6366F1','#10B981','#F59E0B','#F43F5E','#8B5CF6','#14B8A6'];
  list.innerHTML = DEPARTMENTS.map((d,i) => {
    const pct = maxCount > 0 ? Math.round((deptCounts[d] / maxCount) * 100) : 0;
    return `
      <div class="dept-row">
        <div class="dept-row-top">
          <span class="dept-name">${d}</span>
          <span class="dept-count">${deptCounts[d]} patients</span>
        </div>
        <div class="dept-bar-bg">
          <div class="dept-bar-fill" style="width:${pct}%;background:${colors[i%colors.length]}"></div>
        </div>
      </div>`;
  }).join('');
}

function renderDashPatientTable() {
  const tbody = document.getElementById('dashPatientTable');
  if (!tbody) return;
  const recent = [...HMS.patients].filter(p => p.status !== 'discharged')
    .sort((a,b) => new Date(b.admission) - new Date(a.admission)).slice(0, 6);
  tbody.innerHTML = recent.map(p => `
    <tr>
      <td>
        <div class="patient-cell">
          <div class="patient-avatar" style="background:${p.color}">${initials(p.name)}</div>
          <div>
            <div class="patient-name">${p.name}</div>
            <div class="patient-id">${p.id}</div>
          </div>
        </div>
      </td>
      <td><span style="font-family:'DM Mono',monospace;font-size:.8rem">${p.id}</span></td>
      <td>${p.ward}</td>
      <td>${p.doctor.split(' ').slice(0,2).join(' ')}</td>
      <td>${fmtDate(p.admission)}</td>
      <td>${statusPill(p.status)}</td>
      <td>
        <button class="btn btn-ghost btn-sm" onclick="viewPatient('${p.id}')">
          <i class="fa fa-eye"></i>
        </button>
      </td>
    </tr>`).join('');
}

function renderCriticalAlerts() {
  const list = document.getElementById('criticalAlertsList');
  const badge = document.getElementById('alertCountBadge');
  if (!list) return;
  if (badge) badge.textContent = `${ALERTS_DATA.length} alerts`;
  list.innerHTML = ALERTS_DATA.map(a => `
    <div class="alert-item ${a.type}">
      <div class="alert-icon ${a.type}"><i class="fa ${a.icon}"></i></div>
      <div style="flex:1;min-width:0">
        <div class="alert-title">${a.title}</div>
        <div class="alert-msg">${a.msg}</div>
        <div class="alert-time">${a.time}</div>
      </div>
    </div>`).join('');
}

/* ══════════════════════════════════════════════════════════
   7. CHARTS
══════════════════════════════════════════════════════════ */
const chartDefaults = () => ({
  responsive: true,
  maintainAspectRatio: true,
  plugins: { legend: { labels: { color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim(), font: { family: 'DM Sans', size: 12 }, boxWidth: 10, padding: 12 } } },
  scales: {
    x: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim(), font: { family: 'DM Sans' } } },
    y: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim(), font: { family: 'DM Sans' } } }
  }
});

function destroyChart(key) {
  if (HMS.charts[key]) { HMS.charts[key].destroy(); delete HMS.charts[key]; }
}

function renderPatientFlowChart(mode) {
  destroyChart('patientFlow');
  const ctx = document.getElementById('patientFlowChart');
  if (!ctx) return;
  const weekLabels  = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const monthLabels = ['Week 1','Week 2','Week 3','Week 4'];
  const labels      = mode === 'week' ? weekLabels : monthLabels;
  const admData     = mode === 'week' ? [12,18,14,22,19,8,11] : [87,94,76,103];
  const disData     = mode === 'week' ? [8,14,11,18,16,6,9]   : [74,81,69,88];
  const opts = chartDefaults();
  HMS.charts.patientFlow = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label:'Admissions', data:admData, backgroundColor:'rgba(14,165,233,0.85)', borderRadius:5, borderSkipped:false },
        { label:'Discharges', data:disData, backgroundColor:'rgba(16,185,129,0.75)', borderRadius:5, borderSkipped:false },
      ]
    },
    options: { ...opts, plugins: { ...opts.plugins }, scales: { ...opts.scales, y: { ...opts.scales.y, beginAtZero:true } } }
  });
}

function switchPatientChart(mode, btn) {
  document.querySelectorAll('.chart-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderPatientFlowChart(mode);
}

function renderBedOccupancyChart() {
  destroyChart('bedOccupancy');
  const ctx = document.getElementById('bedOccupancyChart');
  if (!ctx) return;
  const wardNames = ['ICU','General A','General B','Pediatric','Maternity','Surgical'];
  const occupied  = [19,13,10,8,9,11];
  const available = [1,5,7,6,5,4];
  const total = occupied.reduce((a,b)=>a+b,0) + available.reduce((a,b)=>a+b,0);
  const occ   = occupied.reduce((a,b)=>a+b,0);
  const pct   = Math.round((occ / total) * 100);
  const pctEl = document.getElementById('bedPct');
  if (pctEl) pctEl.textContent = pct + '%';

  const colors = ['#0EA5E9','#6366F1','#10B981','#F59E0B','#F43F5E','#8B5CF6'];
  HMS.charts.bedOccupancy = new Chart(ctx, {
    type: 'doughnut',
    data: { labels: wardNames, datasets:[{ data: occupied, backgroundColor: colors, borderWidth:0, hoverOffset:6 }] },
    options: { responsive:true, cutout:'70%', plugins:{ legend:{ display:false }, tooltip:{ callbacks:{ label: c => ` ${c.label}: ${c.raw} beds` } } } }
  });

  const legend = document.getElementById('bedLegend');
  if (legend) {
    legend.innerHTML = wardNames.map((n,i) => `
      <div class="legend-item">
        <div class="legend-dot" style="background:${colors[i]}"></div>
        <span class="legend-name">${n}</span>
        <span class="legend-val">${occupied[i]}</span>
      </div>`).join('');
  }
}

function renderRevenueChart() {
  destroyChart('revenue');
  const ctx = document.getElementById('revenueChart');
  if (!ctx) return;
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const revenue = [142000,158000,134000,171000,189000,195000,0,0,0,0,0,0];
  const expenses= [98000,112000,95000,118000,128000,134000,0,0,0,0,0,0];
  const ytd = revenue.reduce((a,b)=>a+b,0);
  const revTotal = document.getElementById('revTotal');
  if (revTotal) revTotal.textContent = fmt(ytd);
  const opts = chartDefaults();
  HMS.charts.revenue = new Chart(ctx, {
    type: 'line',
    data: {
      labels: months,
      datasets:[
        { label:'Revenue',  data:revenue,  borderColor:'#10B981', backgroundColor:'rgba(16,185,129,0.08)', tension:0.4, fill:true, pointBackgroundColor:'#10B981', pointRadius:4, borderWidth:2 },
        { label:'Expenses', data:expenses, borderColor:'#F43F5E', backgroundColor:'rgba(244,63,94,0.06)',  tension:0.4, fill:true, pointBackgroundColor:'#F43F5E', pointRadius:4, borderWidth:2 },
      ]
    },
    options: { ...opts, scales: { ...opts.scales, y: { ...opts.scales.y, ticks: { ...opts.scales.y.ticks, callback: v => v===0?'':fmt(v) } } } }
  });
}

/* ══════════════════════════════════════════════════════════
   8. PATIENTS
══════════════════════════════════════════════════════════ */
function renderPatients() {
  HMS.filteredPatients = [...HMS.patients];
  applyPatientFilters();
}

function applyPatientFilters() {
  const query  = (document.getElementById('patientSearchInput')?.value || '').toLowerCase();
  const dept   = document.getElementById('patientDeptFilter')?.value || '';
  const statusFilter = HMS._patientStatusFilter || '';

  let list = HMS.patients.filter(p => {
    const matchQ = !query || p.name.toLowerCase().includes(query) || p.id.toLowerCase().includes(query) || p.doctor.toLowerCase().includes(query) || p.diagnosis.toLowerCase().includes(query);
    const matchD = !dept || p.dept === dept;
    const matchS = !statusFilter || p.status === statusFilter;
    return matchQ && matchD && matchS;
  });

  HMS.filteredPatients = list;
  HMS.patientPage = 1;
  renderPatientTable();
}

function filterPatients(status) {
  HMS._patientStatusFilter = status === 'all' ? '' : status;
  ['all','in','out','crit'].forEach(s => document.getElementById(`pf-${s}`)?.classList.remove('active'));
  const mapId = {all:'all',inpatient:'in',outpatient:'out',critical:'crit'};
  document.getElementById(`pf-${mapId[status]||'all'}`)?.classList.add('active');
  applyPatientFilters();
}

function searchPatients(val) { applyPatientFilters(); }

function renderPatientTable() {
  const tbody = document.getElementById('patientTableBody');
  const countEl = document.getElementById('patientCount');
  if (!tbody) return;
  if (countEl) countEl.textContent = HMS.filteredPatients.length;

  const start = (HMS.patientPage - 1) * HMS.patientsPerPage;
  const page  = HMS.filteredPatients.slice(start, start + HMS.patientsPerPage);

  if (!page.length) {
    tbody.innerHTML = `<tr><td colspan="10" style="text-align:center;padding:32px;color:var(--text-muted)"><i class="fa fa-inbox" style="font-size:1.5rem;display:block;margin-bottom:8px;opacity:.4"></i>No patients found</td></tr>`;
  } else {
    tbody.innerHTML = page.map(p => `
      <tr>
        <td>
          <div class="patient-cell">
            <div class="patient-avatar" style="background:${p.color}">${initials(p.name)}</div>
            <div>
              <div class="patient-name">${p.name}</div>
              <div class="patient-id">${p.blood} · ${p.phone}</div>
            </div>
          </div>
        </td>
        <td><span style="font-family:'DM Mono',monospace;font-size:.78rem">${p.id}</span></td>
        <td>${p.age}y / ${p.gender[0]}</td>
        <td>${p.dept}</td>
        <td>${p.ward}</td>
        <td>${p.doctor.split(' ').slice(0,2).join(' ')}</td>
        <td>${fmtDate(p.admission)}</td>
        <td style="max-width:160px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.diagnosis}</td>
        <td>${statusPill(p.status)}</td>
        <td>
          <div style="display:flex;gap:4px">
            <button class="icon-btn-sm" onclick="viewPatient('${p.id}')" title="View"><i class="fa fa-eye"></i></button>
            <button class="icon-btn-sm danger" onclick="deletePatient('${p.id}')" title="Discharge"><i class="fa fa-door-open"></i></button>
          </div>
        </td>
      </tr>`).join('');
  }

  renderPatientPagination();
}

function renderPatientPagination() {
  const pg = document.getElementById('patientPagination');
  if (!pg) return;
  const total = Math.ceil(HMS.filteredPatients.length / HMS.patientsPerPage);
  if (total <= 1) { pg.innerHTML = ''; return; }
  let html = `<span class="page-info">${HMS.filteredPatients.length} patients</span>`;
  html += `<button class="page-btn" onclick="setPatientPage(${HMS.patientPage-1})" ${HMS.patientPage===1?'disabled':''}>‹</button>`;
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || Math.abs(i - HMS.patientPage) <= 1) {
      html += `<button class="page-btn ${i===HMS.patientPage?'active':''}" onclick="setPatientPage(${i})">${i}</button>`;
    } else if (Math.abs(i - HMS.patientPage) === 2) {
      html += `<span style="color:var(--text-muted);padding:0 4px">…</span>`;
    }
  }
  html += `<button class="page-btn" onclick="setPatientPage(${HMS.patientPage+1})" ${HMS.patientPage===total?'disabled':''}>›</button>`;
  pg.innerHTML = html;
}

function setPatientPage(p) {
  const total = Math.ceil(HMS.filteredPatients.length / HMS.patientsPerPage);
  if (p < 1 || p > total) return;
  HMS.patientPage = p;
  renderPatientTable();
}

function viewPatient(id) {
  const p = HMS.patients.find(x => x.id === id);
  if (!p) return;
  HMS.selectedPatientId = id;
  document.getElementById('patientDetailTitle').innerHTML = `<i class="fa fa-user-injured"></i> ${p.name} — ${p.id}`;
  document.getElementById('patientDetailBody').innerHTML = `
    <div class="patient-detail-grid">
      <div class="detail-section">
        <div class="detail-section-title">Personal Information</div>
        <div class="detail-row"><span class="detail-label">Full Name</span><span class="detail-value">${p.name}</span></div>
        <div class="detail-row"><span class="detail-label">Patient ID</span><span class="detail-value" style="font-family:'DM Mono',monospace">${p.id}</span></div>
        <div class="detail-row"><span class="detail-label">Age</span><span class="detail-value">${p.age} years</span></div>
        <div class="detail-row"><span class="detail-label">Gender</span><span class="detail-value">${p.gender}</span></div>
        <div class="detail-row"><span class="detail-label">Blood Group</span><span class="detail-value">${p.blood}</span></div>
        <div class="detail-row"><span class="detail-label">Phone</span><span class="detail-value">${p.phone}</span></div>
      </div>
      <div class="detail-section">
        <div class="detail-section-title">Clinical Details</div>
        <div class="detail-row"><span class="detail-label">Department</span><span class="detail-value">${p.dept}</span></div>
        <div class="detail-row"><span class="detail-label">Ward</span><span class="detail-value">${p.ward}</span></div>
        <div class="detail-row"><span class="detail-label">Attending Doctor</span><span class="detail-value">${p.doctor}</span></div>
        <div class="detail-row"><span class="detail-label">Admission Date</span><span class="detail-value">${fmtDate(p.admission)}</span></div>
        <div class="detail-row"><span class="detail-label">Diagnosis</span><span class="detail-value">${p.diagnosis}</span></div>
        <div class="detail-row"><span class="detail-label">Status</span><span class="detail-value">${statusPill(p.status)}</span></div>
      </div>
      <div class="detail-section" style="grid-column:span 2">
        <div class="detail-section-title">Vitals (Last Recorded)</div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:8px">
          ${[['BP','120/80 mmHg','#0EA5E9'],['Heart Rate','78 bpm','#F43F5E'],['Temperature','98.6°F','#F59E0B'],['SpO₂','98%','#10B981']].map(([l,v,c])=>`
            <div style="background:var(--bg-canvas);border-radius:8px;padding:12px;text-align:center">
              <div style="font-family:'DM Mono',monospace;font-size:1.2rem;font-weight:500;color:${c}">${v}</div>
              <div style="font-size:.72rem;color:var(--text-muted);margin-top:4px">${l}</div>
            </div>`).join('')}
        </div>
      </div>
    </div>`;
  openModal('patientDetailModal');
}

function deletePatient(id) {
  const idx = HMS.patients.findIndex(p => p.id === id);
  if (idx < 0) return;
  HMS.patients[idx].status = 'discharged';
  toast('info', 'Patient Discharged', `${HMS.patients[idx].name} has been marked as discharged.`);
  applyPatientFilters();
}

function dischargePatient() {
  if (HMS.selectedPatientId) { deletePatient(HMS.selectedPatientId); closeModal('patientDetailModal'); }
}

function addNewPatient() {
  const first = document.getElementById('np-first')?.value.trim();
  const last  = document.getElementById('np-last')?.value.trim();
  if (!first || !last) { toast('error','Missing Fields','Please enter first and last name.'); return; }

  const newP = {
    id:        `MH-${String(HMS.patients.length + 1001).padStart(5,'0')}`,
    name:      `${first} ${last}`, first, last,
    age:       document.getElementById('np-dob')?.value ? Math.floor((new Date() - new Date(document.getElementById('np-dob').value)) / 31557600000) : 30,
    gender:    document.getElementById('np-gender')?.value || 'Male',
    blood:     document.getElementById('np-blood')?.value || 'O+',
    dept:      document.getElementById('np-dept')?.value || 'General',
    ward:      document.getElementById('np-ward')?.value || 'General A',
    doctor:    document.getElementById('np-doctor')?.value || DR_NAMES[0].name,
    admission: new Date().toISOString().split('T')[0],
    diagnosis: document.getElementById('np-diagnosis')?.value || 'Under evaluation',
    status:    document.getElementById('np-type')?.value || 'inpatient',
    phone:     document.getElementById('np-phone')?.value || '+1 617-555-0000',
    color:     randomColor(),
  };

  HMS.patients.unshift(newP);
  document.getElementById('patientBadge').textContent = HMS.patients.filter(p=>p.status!=='discharged').length;
  closeModal('newPatientModal');
  toast('success','Patient Registered', `${newP.name} has been registered as ${newP.id}.`);

  ['np-first','np-last','np-dob','np-phone','np-diagnosis'].forEach(id => {
    const el = document.getElementById(id); if(el) el.value = '';
  });

  if (HMS.currentSection === 'patients') { HMS.filteredPatients = [...HMS.patients]; renderPatientTable(); }
}

/* ══════════════════════════════════════════════════════════
   9. DOCTORS
══════════════════════════════════════════════════════════ */
function renderDoctors() {
  const grid = document.getElementById('doctorGrid');
  if (!grid) return;
  const availColors = { 'on-duty':'var(--green)', 'on-call':'var(--amber)', 'off-duty':'var(--text-muted)' };
  grid.innerHTML = HMS.doctors.map(d => `
    <div class="doctor-card">
      <div class="dc-avatar" style="background:${d.color}">
        ${initials(d.name)}
        <div class="dc-status" style="background:${availColors[d.avail]||'var(--text-muted)'}"></div>
      </div>
      <div class="dc-name">${d.name}</div>
      <div class="dc-spec">${d.spec} · ${d.exp} yrs exp</div>
      <div class="dc-stats">
        <div class="dc-stat">
          <div class="dc-stat-val">${d.patients}</div>
          <div class="dc-stat-lbl">Patients</div>
        </div>
        <div class="dc-stat">
          <div class="dc-stat-val">⭐ ${d.rating}</div>
          <div class="dc-stat-lbl">Rating</div>
        </div>
      </div>
      ${statusPill(d.avail)}
      <div class="dc-actions" style="margin-top:12px">
        <button class="btn btn-ghost btn-sm" onclick="toast('info','${d.name}','Phone: ${d.phone}')">
          <i class="fa fa-phone"></i> Call
        </button>
        <button class="btn btn-primary btn-sm" onclick="openModal('newApptModal')">
          <i class="fa fa-calendar-plus"></i> Book
        </button>
      </div>
    </div>`).join('');
}

function addNewDoctor() {
  const name = document.getElementById('nd-name')?.value.trim();
  const spec = document.getElementById('nd-spec')?.value.trim();
  if (!name || !spec) { toast('error','Missing Fields','Please enter name and specialization.'); return; }
  HMS.doctors.push({
    name, spec,
    id:      `DR-${String(HMS.doctors.length+1).padStart(3,'0')}`,
    license: document.getElementById('nd-license')?.value || 'MD-XXXXX',
    exp:     parseInt(document.getElementById('nd-exp')?.value) || 1,
    avail:   document.getElementById('nd-avail')?.value || 'on-duty',
    phone:   document.getElementById('nd-phone')?.value || '+1 617-555-0000',
    patients:0, rating:'4.5', color:randomColor(),
  });
  closeModal('newDoctorModal');
  toast('success','Doctor Added', `${name} has been added to the medical staff.`);
  ['nd-name','nd-spec','nd-license','nd-exp','nd-phone'].forEach(id => { const el=document.getElementById(id); if(el) el.value=''; });
  renderDoctors();
  populateDoctorDropdowns();
}

/* ══════════════════════════════════════════════════════════
   10. APPOINTMENTS
══════════════════════════════════════════════════════════ */
function renderCalendar() {
  const cal = document.getElementById('miniCalendar');
  if (!cal) return;
  const d = HMS.calendarDate;
  const y = d.getFullYear(), m = d.getMonth();
  const today = new Date();
  const firstDay = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m+1, 0).getDate();
  const apptDates = new Set(HMS.appointments.map(a => a.date));

  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const dayLabels = ['Su','Mo','Tu','We','Th','Fr','Sa'];

  let html = `
    <div class="cal-header">
      <button class="cal-nav-btn" onclick="shiftCalendar(-1)"><i class="fa fa-chevron-left"></i></button>
      <div class="cal-month">${monthNames[m]} ${y}</div>
      <button class="cal-nav-btn" onclick="shiftCalendar(1)"><i class="fa fa-chevron-right"></i></button>
    </div>
    <div class="cal-grid">
      ${dayLabels.map(l=>`<div class="cal-day-label">${l}</div>`).join('')}
      ${Array(firstDay).fill('<div></div>').join('')}
      ${Array.from({length:daysInMonth},(_,i)=>{
        const day = i+1;
        const dateStr = `${y}-${String(m+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
        const isToday = day===today.getDate() && m===today.getMonth() && y===today.getFullYear();
        const hasAppt = apptDates.has(dateStr);
        return `<div class="cal-day${isToday?' today':''}${hasAppt?' has-appt':''}" onclick="selectCalendarDay('${dateStr}')">${day}</div>`;
      }).join('')}
    </div>`;
  cal.innerHTML = html;
}

function shiftCalendar(dir) {
  HMS.calendarDate = new Date(HMS.calendarDate.getFullYear(), HMS.calendarDate.getMonth() + dir, 1);
  renderCalendar();
}

function selectCalendarDay(dateStr) {
  HMS.selectedCalDate = dateStr;
  const hdr = document.getElementById('apptDayHeader');
  if (hdr) hdr.textContent = `Appointments — ${fmtDate(dateStr)}`;
  renderAppointments(dateStr);
}

function renderAppointments(filterDate) {
  const list = document.getElementById('appointmentList');
  if (!list) return;
  const today = new Date().toISOString().split('T')[0];
  const date  = filterDate || today;
  let appts = HMS.appointments.filter(a => a.date === date).sort((a,b)=>a.time.localeCompare(b.time));

  if (!appts.length) {
    list.innerHTML = `<div style="text-align:center;padding:40px;color:var(--text-muted)"><i class="fa fa-calendar-xmark" style="font-size:2rem;display:block;margin-bottom:10px;opacity:.4"></i>No appointments for this date</div>`;
    return;
  }

  const prColors = { normal:'var(--text-muted)', urgent:'var(--amber)', critical:'var(--rose)' };
  list.innerHTML = appts.map(a => {
    const [hh,mm] = a.time.split(':');
    const h = parseInt(hh), period = h >= 12 ? 'PM' : 'AM', h12 = h > 12 ? h-12 : h||12;
    return `
      <div class="appt-item">
        <div class="appt-time-col">
          <div class="appt-time">${String(h12).padStart(2,'0')}:${mm}</div>
          <div class="appt-period">${period}</div>
        </div>
        <div class="appt-divider"></div>
        <div class="appt-info">
          <div class="appt-patient-name">${a.patient}</div>
          <div class="appt-type-row">
            <span>${a.type}</span>
            <span style="color:${prColors[a.priority]}">● ${a.priority}</span>
          </div>
        </div>
        <div class="appt-doctor-chip">
          <div class="patient-avatar" style="background:${randomColor()};width:24px;height:24px;font-size:.6rem">${initials(a.doctor)}</div>
          ${a.doctor.split(' ').slice(0,2).join(' ')}
        </div>
        ${statusPill(a.status)}
        <div class="appt-actions">
          <button class="icon-btn-sm" title="Edit"><i class="fa fa-pen"></i></button>
          <button class="icon-btn-sm danger" onclick="cancelAppointment('${a.id}')" title="Cancel"><i class="fa fa-trash"></i></button>
        </div>
      </div>`;
  }).join('');
}

function cancelAppointment(id) {
  HMS.appointments = HMS.appointments.filter(a => a.id !== id);
  toast('warning','Appointment Cancelled','The appointment has been removed.');
  document.getElementById('apptBadge').textContent = HMS.appointments.filter(a=>a.priority==='urgent'||a.priority==='critical').length;
  renderAppointments(HMS.selectedCalDate);
  renderCalendar();
}

function addNewAppointment() {
  const patient = document.getElementById('na-patient')?.value.trim();
  const date    = document.getElementById('na-date')?.value;
  const time    = document.getElementById('na-time')?.value;
  if (!patient || !date || !time) { toast('error','Missing Fields','Patient, date and time are required.'); return; }
  HMS.appointments.push({
    id:       `APT-${String(HMS.appointments.length+1).padStart(3,'0')}`,
    patient,
    doctor:   document.getElementById('na-doctor')?.value || DR_NAMES[0].name,
    type:     document.getElementById('na-type')?.value || 'Consultation',
    date, time,
    priority: document.getElementById('na-priority')?.value || 'normal',
    status:   'scheduled',
  });
  closeModal('newApptModal');
  toast('success','Appointment Scheduled',`${patient} booked for ${fmtDate(date)} at ${time}.`);
  ['na-patient','na-date','na-time','na-notes'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  renderCalendar();
  renderAppointments(HMS.selectedCalDate);
}

/* ══════════════════════════════════════════════════════════
   11. WARDS
══════════════════════════════════════════════════════════ */
function renderWards() {
  const statsRow = document.getElementById('wardsStatsRow');
  const floorsEl = document.getElementById('wardFloors');
  if (!statsRow || !floorsEl) return;

  const allBeds   = WARD_FLOORS.flatMap(f => f.beds);
  const occupied  = allBeds.filter(b => b.status === 'occupied').length;
  const critical  = allBeds.filter(b => b.status === 'critical').length;
  const available = allBeds.filter(b => b.status === 'available').length;
  const maintenance = allBeds.filter(b => b.status === 'maintenance').length;
  const total = allBeds.length;

  statsRow.innerHTML = [
    {label:'Total Beds',  val:total,     sub:'across all floors',     color:'var(--blue)'},
    {label:'Occupied',    val:occupied,  sub:`${Math.round(occupied/total*100)}% occupancy rate`, color:'var(--blue)'},
    {label:'Critical',    val:critical,  sub:'high monitoring required', color:'var(--rose)'},
    {label:'Available',   val:available, sub:'ready for admission',    color:'var(--green)'},
  ].map(s => `
    <div class="ward-stat-card">
      <div class="wsc-label">${s.label}</div>
      <div class="wsc-value" style="color:${s.color}">${s.val}</div>
      <div class="wsc-sub">${s.sub}</div>
    </div>`).join('');

  const bedIcons = { occupied:'🛏️', available:'✅', critical:'🚨', maintenance:'🔧' };
  floorsEl.innerHTML = WARD_FLOORS.map(f => {
    const occ = f.beds.filter(b=>b.status==='occupied'||b.status==='critical').length;
    const avl = f.beds.filter(b=>b.status==='available').length;
    return `
      <div class="ward-floor">
        <div class="floor-header">
          <div class="floor-name">${f.name}</div>
          <div class="floor-stats">
            <span class="floor-stat">Occupied: <span>${occ}</span></span>
            <span class="floor-stat">Available: <span>${avl}</span></span>
          </div>
        </div>
        <div class="bed-grid">
          ${f.beds.map(b => `
            <div class="bed-cell ${b.status}" title="${b.num} — ${b.status}${b.patient?': '+b.patient:''}">
              <span class="bed-icon">${bedIcons[b.status]||'🛏️'}</span>
              <span class="bed-num">${b.num}</span>
              <span class="bed-patient">${b.patient||'Available'}</span>
            </div>`).join('')}
        </div>
      </div>`;
  }).join('');
}

/* ══════════════════════════════════════════════════════════
   12. PHARMACY
══════════════════════════════════════════════════════════ */
function renderPharmacy() {
  renderPharmaSummary();
  renderDrugTable(HMS.drugs);
}

function renderPharmaSummary() {
  const el = document.getElementById('pharmaSummaryCards');
  if (!el) return;
  const low   = HMS.drugs.filter(d => d.stock < 60).length;
  const expSoon = HMS.drugs.filter(d => { const diff = (new Date(d.expiry)-new Date())/86400000; return diff > 0 && diff < 90; }).length;
  const cards = [
    {icon:'fa-pills',       val:HMS.drugs.length, lbl:'Total Drugs',    color:'var(--blue)',   bg:'var(--blue-bg)'},
    {icon:'fa-box-open',    val:HMS.drugs.reduce((s,d)=>s+d.stock,0).toLocaleString(), lbl:'Total Units', color:'var(--green)', bg:'var(--green-bg)'},
    {icon:'fa-triangle-exclamation', val:low, lbl:'Low Stock',  color:'var(--rose)',  bg:'var(--rose-bg)'},
    {icon:'fa-calendar-xmark', val:expSoon, lbl:'Expiring Soon', color:'var(--amber)', bg:'var(--amber-bg)'},
  ];
  el.innerHTML = cards.map(c => `
    <div class="pharma-card">
      <div class="pharma-card-icon" style="background:${c.bg};color:${c.color}"><i class="fa ${c.icon}"></i></div>
      <div class="pharma-card-val" style="color:${c.color}">${c.val}</div>
      <div class="pharma-card-lbl">${c.lbl}</div>
    </div>`).join('');
}

function renderDrugTable(list) {
  const tbody = document.getElementById('drugTableBody');
  if (!tbody) return;
  const getStatus = d => {
    if (d.stock === 0) return 'overdue';
    if (d.stock < 60) return 'low';
    const daysToExpiry = (new Date(d.expiry) - new Date()) / 86400000;
    if (daysToExpiry < 0) return 'overdue';
    if (daysToExpiry < 90) return 'warning';
    return 'good';
  };
  const statusMap = { good:'Good', low:'Low Stock', warning:'Expiring Soon', overdue:'Critical' };
  tbody.innerHTML = list.map(d => {
    const st = getStatus(d);
    return `
      <tr>
        <td><strong>${d.name}</strong></td>
        <td>${d.cat}</td>
        <td><span style="font-family:'DM Mono',monospace;font-weight:600">${d.stock.toLocaleString()}</span></td>
        <td>${d.unit}</td>
        <td>${fmtDate(d.expiry)}</td>
        <td>${d.supplier}</td>
        <td>${statusPill(st)}</td>
        <td>
          <div style="display:flex;gap:4px">
            <button class="icon-btn-sm" onclick="dispenseDrug('${d.name}')" title="Dispense"><i class="fa fa-plus"></i></button>
            <button class="icon-btn-sm danger" title="Reorder" onclick="toast('info','Reorder Placed','Reorder for ${d.name} has been placed.')"><i class="fa fa-rotate-right"></i></button>
          </div>
        </td>
      </tr>`;
  }).join('');
}

function dispenseDrug(name) {
  const d = HMS.drugs.find(x => x.name === name);
  if (!d || d.stock <= 0) { toast('error','Out of Stock',`${name} is currently out of stock.`); return; }
  d.stock = Math.max(0, d.stock - 1);
  toast('success','Dispensed',`1 unit of ${name} dispensed.`);
  renderDrugTable(HMS.drugs);
  renderPharmaSummary();
}

function searchDrugs(val) {
  const cat = document.getElementById('drugCatFilter')?.value || '';
  const q   = val.toLowerCase();
  const list = HMS.drugs.filter(d => {
    const matchQ = !q || d.name.toLowerCase().includes(q) || d.supplier.toLowerCase().includes(q);
    const matchC = !cat || d.cat === cat;
    return matchQ && matchC;
  });
  renderDrugTable(list);
}

function addNewDrug() {
  const name  = document.getElementById('ad-name')?.value.trim();
  const stock = parseInt(document.getElementById('ad-stock')?.value);
  if (!name || !stock) { toast('error','Missing Fields','Drug name and stock quantity are required.'); return; }
  HMS.drugs.push({
    name,
    cat:      document.getElementById('ad-cat')?.value || 'Other',
    stock,
    unit:     document.getElementById('ad-unit')?.value || 'Tablets',
    expiry:   document.getElementById('ad-expiry')?.value || '',
    supplier: document.getElementById('ad-supplier')?.value || 'Unknown',
  });
  closeModal('addDrugModal');
  toast('success','Drug Added',`${name} has been added to inventory.`);
  ['ad-name','ad-stock','ad-expiry','ad-supplier'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  renderPharmacy();
}

/* ══════════════════════════════════════════════════════════
   13. LABORATORY
══════════════════════════════════════════════════════════ */
function renderLab() {
  renderLabKPIs();
  renderLabTable(HMS.labTests);
}

function renderLabKPIs() {
  const el = document.getElementById('labKpiRow');
  if (!el) return;
  const total    = HMS.labTests.length;
  const pending  = HMS.labTests.filter(t=>t.status==='pending').length;
  const proc     = HMS.labTests.filter(t=>t.status==='processing').length;
  const done     = HMS.labTests.filter(t=>t.status==='completed').length;
  const cards = [
    {icon:'fa-flask',       val:total,   lbl:'Total Tests',    color:'var(--blue)',   bg:'var(--blue-bg)'},
    {icon:'fa-hourglass',   val:pending, lbl:'Pending',        color:'var(--amber)',  bg:'var(--amber-bg)'},
    {icon:'fa-spinner',     val:proc,    lbl:'Processing',     color:'var(--violet)', bg:'var(--violet-bg)'},
    {icon:'fa-circle-check',val:done,    lbl:'Completed Today',color:'var(--green)',  bg:'var(--green-bg)'},
  ];
  el.innerHTML = cards.map(c => `
    <div class="pharma-card">
      <div class="pharma-card-icon" style="background:${c.bg};color:${c.color}"><i class="fa ${c.icon}"></i></div>
      <div class="pharma-card-val" style="color:${c.color}">${c.val}</div>
      <div class="pharma-card-lbl">${c.lbl}</div>
    </div>`).join('');
}

function renderLabTable(list) {
  const tbody = document.getElementById('labTableBody');
  if (!tbody) return;
  tbody.innerHTML = list.map(t => `
    <tr>
      <td><span style="font-family:'DM Mono',monospace;font-size:.78rem">${t.id}</span></td>
      <td>${t.patient}</td>
      <td><strong>${t.test}</strong></td>
      <td>${t.cat}</td>
      <td>${t.doctor.split(' ').slice(0,2).join(' ')}</td>
      <td>${fmtDate(t.date)}</td>
      <td>${statusPill(t.priority)}</td>
      <td>${statusPill(t.status)}</td>
      <td>
        ${t.result === 'Abnormal' ? `<span style="color:var(--rose);font-weight:700">⚠ Abnormal</span>` :
          t.result === 'Normal'   ? `<span style="color:var(--green);font-weight:700">✓ Normal</span>` :
          `<span style="color:var(--text-muted)">—</span>`}
      </td>
    </tr>`).join('');
}

function addNewLabTest() {
  const patient = document.getElementById('nl-patient')?.value.trim();
  const test    = document.getElementById('nl-test')?.value.trim();
  if (!patient || !test) { toast('error','Missing Fields','Patient name and test name are required.'); return; }
  const newTest = {
    id:       `LAB-${String(HMS.labTests.length+1).padStart(3,'0')}`,
    patient, test,
    cat:      document.getElementById('nl-cat')?.value || 'Hematology',
    priority: document.getElementById('nl-priority')?.value || 'routine',
    doctor:   document.getElementById('nl-doctor')?.value || DR_NAMES[0].name,
    date:     new Date().toISOString().split('T')[0],
    status:   'pending',
    result:   '—',
  };
  HMS.labTests.unshift(newTest);
  document.getElementById('labBadge').textContent = HMS.labTests.filter(t=>t.priority==='stat'||t.priority==='urgent').length;
  closeModal('newLabModal');
  toast('success','Test Requested',`${test} for ${patient} has been queued.`);
  ['nl-patient','nl-test'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  renderLab();
}

/* ══════════════════════════════════════════════════════════
   14. BILLING
══════════════════════════════════════════════════════════ */
function renderBilling() {
  renderBillingKPIs();
  renderInvoiceTable();
  renderPaymentMethodChart();
  renderPendingPayments();
}

function renderBillingKPIs() {
  const el = document.getElementById('billingKpiRow');
  if (!el) return;
  const total    = HMS.invoices.reduce((s,i)=>s+i.amount,0);
  const collected= HMS.invoices.filter(i=>i.status==='paid').reduce((s,i)=>s+i.amount,0);
  const pending  = HMS.invoices.filter(i=>i.status==='pending').reduce((s,i)=>s+i.amount,0);
  const partial  = HMS.invoices.filter(i=>i.status==='partial').reduce((s,i)=>s+i.amount-i.insurance,0);
  const cards = [
    {icon:'fa-dollar-sign',         val:fmt(total),     lbl:'Total Billed',     color:'var(--blue)',   bg:'var(--blue-bg)'},
    {icon:'fa-circle-check',        val:fmt(collected), lbl:'Collected',         color:'var(--green)',  bg:'var(--green-bg)'},
    {icon:'fa-clock',               val:fmt(pending),   lbl:'Pending',           color:'var(--amber)',  bg:'var(--amber-bg)'},
    {icon:'fa-triangle-exclamation',val:fmt(partial),   lbl:'Outstanding Balance',color:'var(--rose)',  bg:'var(--rose-bg)'},
  ];
  el.innerHTML = cards.map(c => `
    <div class="pharma-card">
      <div class="pharma-card-icon" style="background:${c.bg};color:${c.color}"><i class="fa ${c.icon}"></i></div>
      <div class="pharma-card-val" style="color:${c.color};font-size:1.1rem">${c.val}</div>
      <div class="pharma-card-lbl">${c.lbl}</div>
    </div>`).join('');
}

function renderInvoiceTable() {
  const tbody = document.getElementById('invoiceTableBody');
  if (!tbody) return;
  tbody.innerHTML = HMS.invoices.map(inv => {
    const balance = inv.amount - inv.insurance;
    return `
      <tr>
        <td><span style="font-family:'DM Mono',monospace;font-size:.78rem">${inv.id}</span></td>
        <td>${inv.patient}</td>
        <td style="max-width:160px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${inv.services}</td>
        <td><strong>${fmt(inv.amount)}</strong></td>
        <td>${fmt(inv.insurance)}</td>
        <td style="color:${balance>0?'var(--rose)':'var(--green)'};font-weight:700">${fmt(balance)}</td>
        <td>${fmtDate(inv.date)}</td>
        <td>${statusPill(inv.status)}</td>
      </tr>`;
  }).join('');
}

function renderPaymentMethodChart() {
  destroyChart('paymentMethod');
  const ctx = document.getElementById('paymentMethodChart');
  if (!ctx) return;
  HMS.charts.paymentMethod = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Insurance','Cash','Card','Transfer'],
      datasets:[{ data:[42,28,18,12], backgroundColor:['#0EA5E9','#10B981','#F59E0B','#8B5CF6'], borderWidth:0, hoverOffset:5 }]
    },
    options: { responsive:true, cutout:'65%', plugins:{ legend:{ labels:{ color:'var(--text-secondary)', font:{ family:'DM Sans', size:11 }, boxWidth:9, padding:10 } }, tooltip:{ callbacks:{ label:c=>` ${c.label}: ${c.raw}%` } } } }
  });
}

function renderPendingPayments() {
  const el = document.getElementById('pendingPaymentsList');
  if (!el) return;
  const pending = HMS.invoices.filter(i => i.status !== 'paid').slice(0, 5);
  el.innerHTML = pending.map(i => {
    const days = Math.floor((new Date() - new Date(i.date)) / 86400000);
    return `
      <div class="pending-item">
        <div>
          <div class="pending-name">${i.patient}</div>
          <div class="pending-days">${days} days overdue</div>
        </div>
        <div class="pending-amt">${fmt(i.amount - i.insurance)}</div>
      </div>`;
  }).join('');
}

function addNewInvoice() {
  const patient = document.getElementById('ni-patient')?.value.trim();
  const amount  = parseFloat(document.getElementById('ni-amount')?.value);
  if (!patient || !amount) { toast('error','Missing Fields','Patient name and amount are required.'); return; }
  HMS.invoices.unshift({
    id:        `INV-2025-${String(HMS.invoices.length+1).padStart(3,'0')}`,
    patient,
    services:  document.getElementById('ni-services')?.value || 'Consultation',
    amount,
    insurance: parseFloat(document.getElementById('ni-insurance')?.value) || 0,
    date:      new Date().toISOString().split('T')[0],
    status:    document.getElementById('ni-status')?.value || 'pending',
  });
  closeModal('newInvoiceModal');
  toast('success','Invoice Created',`Invoice for ${patient} created: ${fmt(amount)}.`);
  ['ni-patient','ni-services','ni-amount','ni-insurance'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  renderBilling();
}

/* ══════════════════════════════════════════════════════════
   15. ANALYTICS
══════════════════════════════════════════════════════════ */
function renderAnalytics() {
  renderDemographicsChart();
  renderAgeChart();
  renderDiagnosisChart();
  renderAdmissionTrendChart();
  renderLosChart();
}

function renderDemographicsChart() {
  destroyChart('demographics');
  const ctx = document.getElementById('demographicsChart');
  if (!ctx) return;
  const depts = DEPARTMENTS;
  const male   = depts.map(d => HMS.patients.filter(p=>p.dept===d && p.gender==='Male').length);
  const female = depts.map(d => HMS.patients.filter(p=>p.dept===d && p.gender==='Female').length);
  const opts = chartDefaults();
  HMS.charts.demographics = new Chart(ctx, {
    type:'bar',
    data:{
      labels:depts,
      datasets:[
        {label:'Male',   data:male,   backgroundColor:'rgba(59,130,246,0.8)',  borderRadius:4},
        {label:'Female', data:female, backgroundColor:'rgba(236,72,153,0.75)', borderRadius:4},
      ]
    },
    options:{...opts, scales:{...opts.scales, y:{...opts.scales.y, beginAtZero:true}}}
  });
}

function renderAgeChart() {
  destroyChart('ageChart');
  const ctx = document.getElementById('ageChart');
  if (!ctx) return;
  const groups = ['0–17','18–30','31–45','46–60','61–75','75+'];
  const data = [
    HMS.patients.filter(p=>p.age<18).length,
    HMS.patients.filter(p=>p.age>=18&&p.age<=30).length,
    HMS.patients.filter(p=>p.age>=31&&p.age<=45).length,
    HMS.patients.filter(p=>p.age>=46&&p.age<=60).length,
    HMS.patients.filter(p=>p.age>=61&&p.age<=75).length,
    HMS.patients.filter(p=>p.age>75).length,
  ];
  HMS.charts.ageChart = new Chart(ctx, {
    type:'bar',
    data:{
      labels:groups,
      datasets:[{label:'Patients',data,backgroundColor:['#0EA5E9','#6366F1','#10B981','#F59E0B','#F43F5E','#8B5CF6'],borderRadius:5}]
    },
    options:{...chartDefaults(), plugins:{legend:{display:false}}}
  });
}

function renderDiagnosisChart() {
  destroyChart('diagnosisChart');
  const ctx = document.getElementById('diagnosisChart');
  if (!ctx) return;
  const diagCounts = {};
  HMS.patients.forEach(p=>{ diagCounts[p.diagnosis]=(diagCounts[p.diagnosis]||0)+1; });
  const sorted = Object.entries(diagCounts).sort((a,b)=>b[1]-a[1]).slice(0,8);
  HMS.charts.diagnosisChart = new Chart(ctx, {
    type:'doughnut',
    data:{
      labels:sorted.map(s=>s[0]),
      datasets:[{data:sorted.map(s=>s[1]),backgroundColor:['#0EA5E9','#6366F1','#10B981','#F59E0B','#F43F5E','#8B5CF6','#14B8A6','#F97316'],borderWidth:0,hoverOffset:6}]
    },
    options:{
      responsive:true, cutout:'60%',
      plugins:{
        legend:{labels:{color:'var(--text-secondary)',font:{family:'DM Sans',size:10},boxWidth:8,padding:8}},
        tooltip:{callbacks:{label:c=>` ${c.label}: ${c.raw} patients`}}
      }
    }
  });
}

function renderAdmissionTrendChart() {
  destroyChart('admissionTrend');
  const ctx = document.getElementById('admissionTrendChart');
  if (!ctx) return;
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const data   = [54,62,48,71,85,78,90,83,72,95,88,60];
  const opts = chartDefaults();
  HMS.charts.admissionTrend = new Chart(ctx, {
    type:'line',
    data:{
      labels:months,
      datasets:[{
        label:'Admissions', data,
        borderColor:'#0EA5E9', backgroundColor:'rgba(14,165,233,0.08)',
        tension:0.4, fill:true, pointBackgroundColor:'#0EA5E9', pointRadius:4, borderWidth:2
      }]
    },
    options:{...opts, scales:{...opts.scales, y:{...opts.scales.y, beginAtZero:true}}}
  });
}

function renderLosChart() {
  destroyChart('losChart');
  const ctx = document.getElementById('losChart');
  if (!ctx) return;
  HMS.charts.losChart = new Chart(ctx, {
    type:'radar',
    data:{
      labels:DEPARTMENTS,
      datasets:[{
        label:'Avg LOS (days)',
        data:[4.2,6.1,5.8,3.4,12.3,2.1,3.8],
        borderColor:'#6366F1', backgroundColor:'rgba(99,102,241,0.15)',
        pointBackgroundColor:'#6366F1', borderWidth:2, pointRadius:4
      }]
    },
    options:{
      responsive:true,
      plugins:{legend:{labels:{color:'var(--text-secondary)',font:{family:'DM Sans',size:11}}}},
      scales:{r:{grid:{color:'rgba(148,163,184,0.15)'},ticks:{color:'var(--text-muted)',font:{family:'DM Sans',size:10}},pointLabels:{color:'var(--text-secondary)',font:{family:'DM Sans',size:11}}}}
    }
  });
}

/* ══════════════════════════════════════════════════════════
   16. STAFF
══════════════════════════════════════════════════════════ */
function renderStaff() {
  const grid = document.getElementById('staffGrid');
  if (!grid) return;
  const shiftColors = { Morning:'var(--green)', Day:'var(--blue)', Evening:'var(--amber)', Night:'var(--violet)' };
  grid.innerHTML = STAFF_DATA.map((s, i) => `
    <div class="staff-card">
      <div class="staff-avatar" style="background:${randomColor()}">${initials(s.name)}</div>
      <div>
        <div class="staff-name">${s.name}</div>
        <div class="staff-role">${s.role}</div>
        <div class="staff-dept">${s.dept} · <span style="color:${shiftColors[s.shift]||'var(--text-muted)'}">${s.shift} Shift</span></div>
      </div>
    </div>`).join('');
}

/* ══════════════════════════════════════════════════════════
   17. SETTINGS
══════════════════════════════════════════════════════════ */
function showSettingsTab(tab, btn) {
  document.querySelectorAll('.settings-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.settings-nav-btn').forEach(b => b.classList.remove('active'));
  const el = document.getElementById(`stab-${tab}`);
  if (el) el.classList.add('active');
  if (btn) btn.classList.add('active');
}

function saveSettings() {
  toast('success','Settings Saved','Your changes have been saved successfully.');
}

function toggleTheme() {
  HMS.theme = HMS.theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', HMS.theme);
  const icon = document.getElementById('themeIcon');
  if (icon) { icon.className = `fa fa-${HMS.theme === 'dark' ? 'sun' : 'moon'}`; }
  // Redraw charts on theme change
  const section = HMS.currentSection;
  if (section === 'dashboard') { renderPatientFlowChart('week'); renderBedOccupancyChart(); renderRevenueChart(); }
  if (section === 'analytics') renderAnalytics();
  if (section === 'billing')   renderPaymentMethodChart();
  toast('info', HMS.theme === 'dark' ? 'Dark Mode' : 'Light Mode', 'Theme has been updated.');
}

function setTheme(theme, btn) {
  document.querySelectorAll('.theme-opt').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  HMS.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = `fa fa-${theme === 'dark' ? 'sun' : 'moon'}`;
  toast('info', `${theme.charAt(0).toUpperCase()+theme.slice(1)} Mode`, 'Theme updated.');
}

function setAccent(color, btn) {
  document.querySelectorAll('.swatch').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.documentElement.style.setProperty('--accent', color);
  document.documentElement.style.setProperty('--accent-dark', color);
  HMS.accentColor = color;
  toast('info','Accent Updated','Color scheme has been changed.');
}

function exportReport() {
  toast('info','Exporting Report','Generating PDF report for today — please wait.');
  setTimeout(() => toast('success','Report Ready','Daily Hospital Report has been generated.'), 1800);
}

/* ══════════════════════════════════════════════════════════
   18. GLOBAL SEARCH
══════════════════════════════════════════════════════════ */
function globalSearch(val) {
  if (!val || val.length < 2) return;
  const q = val.toLowerCase();
  const matchP = HMS.patients.filter(p => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
  if (matchP.length > 0) {
    HMS._patientStatusFilter = '';
    navigate('patients', document.querySelector('[data-section="patients"]'));
    document.getElementById('patientSearchInput').value = val;
    applyPatientFilters();
  }
}

/* ══════════════════════════════════════════════════════════
   19. DATE / CLOCK
══════════════════════════════════════════════════════════ */
function updateTopbarDate() {
  const el = document.getElementById('topbarDate');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}) + ' · ' + now.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'});
}

/* ══════════════════════════════════════════════════════════
   20. POPULATE DOCTOR DROPDOWNS
══════════════════════════════════════════════════════════ */
function populateDoctorDropdowns() {
  const dropdownIds = ['np-doctor','na-doctor','nl-doctor'];
  dropdownIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = HMS.doctors.map(d => `<option value="${d.name}">${d.name} (${d.spec})</option>`).join('');
  });
}

/* ══════════════════════════════════════════════════════════
   21. REAL-TIME SIMULATION (live alerts / patient flow)
══════════════════════════════════════════════════════════ */
function startLiveSimulation() {
  // Simulate random critical events every 45 seconds
  setInterval(() => {
    const events = [
      ['warning','New Lab Result','CBC result for patient MH-01003 flagged as abnormal.'],
      ['info',   'Appointment Starting','Dr. Marcus Reid has patient in Room 204.'],
      ['success','Patient Discharged','MH-01008 has been successfully discharged.'],
      ['warning','Low Drug Alert','Morphine stock below minimum threshold.'],
      ['info',   'ICU Update','Patient in ICU-3 vitals are stable.'],
    ];
    const [type, title, msg] = events[Math.floor(Math.random() * events.length)];
    toast(type, title, msg);
  }, 45000);
}

/* ══════════════════════════════════════════════════════════
   22. INIT
══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  // Date & clock
  updateTopbarDate();
  setInterval(updateTopbarDate, 30000);

  // Populate doctor dropdowns
  populateDoctorDropdowns();

  // Init first patient filter button
  document.getElementById('pf-all')?.classList.add('active');

  // Init dashboard
  initDashboard();

  // Start live simulation
  startLiveSimulation();

  // Keyboard shortcut ⌘K
  document.getElementById('globalSearchInput')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') globalSearch(e.target.value);
  });

  console.log('%c🏥 MediCore HMS Loaded', 'color:#0EA5E9;font-weight:bold;font-size:16px;');
  console.log('%cHospital Management System v3.2 — All modules active', 'color:#10B981;font-size:12px;');

  // Welcome toast
  setTimeout(() => {
    toast('success', 'Good Morning, Dr. Chen', 'MediCore HMS is ready. 3 critical alerts need your attention.');
  }, 800);
});