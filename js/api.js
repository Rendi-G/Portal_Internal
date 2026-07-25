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

// 5. Add location data and booking mock engine
const INDONESIA_LOCATIONS = {
  "Jawa Barat": ["Bandung", "Kab. Bandung", "Sumedang", "Bogor", "Bekasi", "Depok"],
  "DKI Jakarta": ["Jakarta Pusat", "Jakarta Selatan", "Jakarta Timur", "Jakarta Barat", "Jakarta Utara"],
  "Jawa Tengah": ["Semarang", "Surakarta", "Magelang", "Banyumas"],
  "Jawa Timur": ["Surabaya", "Malang", "Kediri", "Batu"]
};

const COUNTRY_CURRENCIES = [
  { country: "Malaysia", code: "MYR", rateToIdr: 3500, ticketPriceInForeign: 15 },
  { country: "Singapore", code: "SGD", rateToIdr: 11800, ticketPriceInForeign: 5 },
  { country: "Saudi Arabia", code: "SAR", rateToIdr: 4200, ticketPriceInForeign: 12 },
  { country: "United States", code: "USD", rateToIdr: 15800, ticketPriceInForeign: 3 },
  { country: "United Kingdom", code: "GBP", rateToIdr: 20100, ticketPriceInForeign: 2.5 }
];

const SESSION_SLOTS = [
  // Morning Sessions (09:00 - 11:45, 15m intervals)
  { id: 'pagi_1', time: '09:00 - 09:15', type: 'Pagi', boardingTime: '08:45', maxCapacity: 70 },
  { id: 'pagi_2', time: '09:15 - 09:30', type: 'Pagi', boardingTime: '09:00', maxCapacity: 70 },
  { id: 'pagi_3', time: '09:30 - 09:45', type: 'Pagi', boardingTime: '09:15', maxCapacity: 70 },
  { id: 'pagi_4', time: '09:45 - 10:00', type: 'Pagi', boardingTime: '09:30', maxCapacity: 70 },
  { id: 'pagi_5', time: '10:00 - 10:15', type: 'Pagi', boardingTime: '09:45', maxCapacity: 70 },
  { id: 'pagi_6', time: '10:15 - 10:30', type: 'Pagi', boardingTime: '10:00', maxCapacity: 70 },
  // Afternoon Sessions (13:00 - 15:00)
  { id: 'siang_1', time: '13:00 - 13:15', type: 'Siang', boardingTime: '12:45', maxCapacity: 70 },
  { id: 'siang_2', time: '13:15 - 13:30', type: 'Siang', boardingTime: '13:00', maxCapacity: 70 },
  { id: 'siang_3', time: '13:30 - 13:45', type: 'Siang', boardingTime: '13:15', maxCapacity: 70 },
  { id: 'siang_4', time: '13:45 - 14:00', type: 'Siang', boardingTime: '13:30', maxCapacity: 70 }
];

const BOOKING_DB = {
  currentUser: null,
  visitorUser: null,
  bookings: []
};

function sendWhatsAppOTP(phone) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, otp: "123456" });
    }, 800);
  });
}

function processBookingPayment(bookingData) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const ticketId = "TKT-" + Math.random().toString(36).substr(2, 8).toUpperCase();
      const confirmedBooking = { ...bookingData, ticketId, status: "PAID", bookedAt: new Date().toISOString() };
      BOOKING_DB.bookings.push(confirmedBooking);
      resolve({ success: true, booking: confirmedBooking });
    }, 1200);
  });
}

window.bookingApi = {
  INDONESIA_LOCATIONS,
  COUNTRY_CURRENCIES,
  SESSION_SLOTS,
  sendWhatsAppOTP,
  processBookingPayment
};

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