// js/api.js
const USE_MOCK_DATA = true;

const USERS = [
  { email: 'spv@company.com', password: '123', name: 'Pak Budi', role: 'SPV' },
  { email: 'hk1@company.com', password: '123', name: 'Siti (HK)', role: 'House Keeping' },
  { email: 'hk2@company.com', password: '123', name: 'Agus (HK)', role: 'House Keeping' },
  { email: 'sec1@company.com', password: '123', name: 'Rudi (Sec)', role: 'Security' },
  { email: 'sec2@company.com', password: '123', name: 'Bambang (Sec)', role: 'Security' },
  { email: 'guide1@company.com', password: '123', name: 'Maya (Guide)', role: 'Guide' },
  { email: 'guide2@company.com', password: '123', name: 'Dian (Guide)', role: 'Guide' },
  { email: 'tek1@company.com', password: '123', name: 'Eko (Teknis)', role: 'Teknis' },
  { email: 'tek2@company.com', password: '123', name: 'Hendra (Teknis)', role: 'Teknis' },
  { email: 'admin@company.com', password: '123', name: 'Admin', role: 'SPV' },
];

// 1. Mock In-Memory Database
const MOCK_DB = {
  currentUser: null,
  employees: [
    { id: 1, name: "Budi Santoso", role: "Site Manager", status: "Active", phone: "+6281234567890", avatar: "https://i.pravatar.cc/150?img=11" },
    { id: 2, name: "Siti Rahma", role: "Quality Control", status: "On Field", phone: "+6289876543210", avatar: "https://i.pravatar.cc/150?img=5" },
    { id: 3, name: "Ahmad Dahlan", role: "Technician", status: "On Leave", phone: "+6285512345678", avatar: "https://i.pravatar.cc/150?img=68" }
  ],
  reports: []
};

// 2. Authentication API (Screen A)
function loginUser(email, password) {
  return new Promise(async (resolve) => {
    await new Promise(r => setTimeout(r, 600));

    const user = USERS.find(u => u.email === email && u.password === password);

    if (user) {
      MOCK_DB.currentUser = { id: Date.now(), name: user.name, email: user.email, role: user.role };
      resolve({ success: true, user: MOCK_DB.currentUser });
    } else {
      resolve({ success: false, message: 'Invalid email or password' });
    }
  });
}

// 3. Employee Directory API (Screen B)
function fetchEmployees(searchQuery = "") {
  return new Promise(async (resolve) => {
    await new Promise(r => setTimeout(r, 400));

    if (!searchQuery) resolve(MOCK_DB.employees);
    else resolve(MOCK_DB.employees.filter(emp => 
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchQuery.toLowerCase())
    ));
  });
}

// 4. Daily Report & Storage API (Screen C)
function submitDailyReport(reportData) {
  return new Promise(async (resolve) => {
    await new Promise(r => setTimeout(r, 800));

    const newReport = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      ...reportData,
      fileName: reportData.file ? reportData.file.name : null
    };

    MOCK_DB.reports.unshift(newReport);
    console.log("Mock DB updated with new report:", newReport);

    resolve({ 
      success: true, 
      message: "Report logged successfully! (WhatsApp alert queued via WAHA mock)" 
    });
  });
}

window.dashboardApi = { loginUser, fetchEmployees, submitDailyReport };
window.loginUser = loginUser;
window.fetchEmployees = fetchEmployees;
window.submitDailyReport = submitDailyReport;

/*
async function loginUser(email, password) {
  await new Promise(r => setTimeout(r, 600)); // Simulate server delay
  
  if (email === "user@saas.com" && password === "password123") {
    MOCK_DB.currentUser = { id: 1, name: "Demo User", email, role: "Manager" };
    return { success: true, user: MOCK_DB.currentUser };
  }
  return { success: false, message: "Invalid email or password (Try: user@saas.com / password123)" };
}

/*
// 3. Employee Directory API (Screen B)
async function fetchEmployees(searchQuery = "") {
  await new Promise(r => setTimeout(r, 400));
  
  if (!searchQuery) return MOCK_DB.employees;
  return MOCK_DB.employees.filter(emp => 
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchQuery.toLowerCase())
  );
}

/*
// 4. Daily Report & Storage API (Screen C)
async function submitDailyReport(reportData) {
  await new Promise(r => setTimeout(r, 800));
  
  const newReport = {
    id: Date.now(),
    date: new Date().toISOString().split('T')[0],
    ...reportData,
    fileName: reportData.file ? reportData.file.name : null
  };
  
  MOCK_DB.reports.unshift(newReport);
  console.log("Mock DB updated with new report:", newReport);
  
  return { 
    success: true, 
    message: "Report logged successfully! (WhatsApp alert queued via WAHA mock)" 
  };
}

window.dashboardApi = { loginUser, fetchEmployees, submitDailyReport };*/