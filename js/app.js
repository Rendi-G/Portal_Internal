// js/app.js
const authHandler = typeof window.loginUser === 'function'
  ? window.loginUser
  : async (email, password) => (
      email === 'tek1@company.com' && password === '123'
        ? { success: true, user: { id: 1, name: 'Demo User', email, role: 'Manager' } }
        : { success: false, message: 'Invalid email or password (Try: user@saas.com / password123)' }
    );
const employeeLoader = typeof window.fetchEmployees === 'function'
  ? window.fetchEmployees
  : async () => [];
const reportSubmitter = typeof window.submitDailyReport === 'function'
  ? window.submitDailyReport
  : async () => ({ success: false, message: 'Report service is unavailable.' });

// DOM Elements
const loginScreen = document.getElementById('login-screen');
const appShell = document.getElementById('app-shell');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const loginBtn = document.getElementById('login-btn');
const mainContent = document.getElementById('main-content');
const navDirectory = document.getElementById('nav-directory');
const navReport = document.getElementById('nav-report');
const logoutBtn = document.getElementById('logout-btn');

// App State
let activeView = 'directory';
let currentUser = null;
let reportQuestions = [];

const ROLE_CHECKLISTS = {
  'House Keeping': [
    'Received morning briefing?',
    'Lobby & public area sanitized?',
    'Restroom supplies replenished?',
    'Waste disposal completed?'
  ],
  'Security': [
    'Attended shift turnover briefing?',
    'Perimeter & gate check completed?',
    'CCTV cameras operational?',
    'Visitor log up to date?'
  ],
  'Guide': [
    'Attended daily briefing?',
    'Tour equipment & audio sets checked?',
    'Guest headcount verified?',
    'First aid kit packed?'
  ],
  'Teknis': [
    'Attended briefing & safety alignment?',
    'Generator & backup power inspected?',
    'AC & ventilation checked?',
    'Tool inventory verified?'
  ],
  'SPV': [
    'Conducted morning briefing for all teams?',
    'Shift schedule & attendance verified?',
    'Facility safety walkover completed?',
    'Escalated issues logged?'
  ]
};

// ----------------------------------------------------
// 1. LOGIN HANDLER (Screen A)
// ----------------------------------------------------
function bindLoginHandler() {
  if (!loginForm || !loginBtn || !loginError) return;

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.classList.add('hidden');
    loginBtn.innerHTML = '<span>Signing in...</span>';

    const emailInput = document.getElementById('email') || document.getElementById('email-input');
    const passwordInput = document.getElementById('password') || document.getElementById('password-input');

    const email = emailInput ? emailInput.value : '';
    const password = passwordInput ? passwordInput.value : '';

    const result = await authHandler(email, password);

    if (result.success) {
      currentUser = result.user;
      loginScreen.classList.add('hidden');
      appShell.classList.remove('hidden');
      renderDirectoryView();
    } else {
      loginError.textContent = result.message;
      loginError.classList.remove('hidden');
      loginBtn.innerHTML = '<span>Sign In</span>';
    }
  });
}

function bindLogoutHandler() {
  if (!logoutBtn) return;

  logoutBtn.addEventListener('click', () => {
    currentUser = null;
    appShell.classList.add('hidden');
    loginScreen.classList.remove('hidden');
    loginForm.reset();
    loginBtn.innerHTML = '<span>Sign In</span>';
  });
}

function bindNavigationHandlers() {
  if (navDirectory) {
    navDirectory.addEventListener('click', () => switchNav('directory', renderDirectoryView));
  }
  if (navReport) {
    navReport.addEventListener('click', () => switchNav('report', renderReportView));
  }
}

bindLoginHandler();
bindLogoutHandler();
bindNavigationHandlers();

/*
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault(); // Prevents Chrome page refresh on submit
  loginError.classList.add('hidden');
  loginBtn.innerHTML = `<span>Signing in...</span>`;

  // Safely grab input values regardless of ID naming
  const emailInput = document.getElementById('email') || document.getElementById('email-input');
  const passwordInput = document.getElementById('password') || document.getElementById('password-input');

  const email = emailInput ? emailInput.value : '';
  const password = passwordInput ? passwordInput.value : '';

  const result = await loginUser(email, password);

  if (result.success) {
    loginScreen.classList.add('hidden');
    appShell.classList.remove('hidden');
    renderDirectoryView(); // Load Screen B by default
  } else {
    loginError.textContent = result.message;
    loginError.classList.remove('hidden');
    loginBtn.innerHTML = `<span>Sign In</span>`;
  }
});

/*
logoutBtn.addEventListener('click', () => {
  appShell.classList.add('hidden');
  loginScreen.classList.remove('hidden');
  loginForm.reset();
  loginBtn.innerHTML = `<span>Sign In</span>`;
});

// Navigation Switcher
navDirectory.addEventListener('click', () => switchNav('directory', renderDirectoryView));
avReport.addEventListener('click', () => switchNav('report', renderReportView));
*/

function switchNav(viewName, renderFn) {
  activeView = viewName;
  document.querySelectorAll('.nav-link').forEach(btn => {
    btn.classList.remove('bg-indigo-600', 'text-white');
    btn.classList.add('hover:bg-slate-800', 'text-slate-400');
  });
  
  const activeBtn = viewName === 'directory' ? navDirectory : navReport;
  if (activeBtn) {
    activeBtn.classList.add('bg-indigo-600', 'text-white');
    activeBtn.classList.remove('hover:bg-slate-800', 'text-slate-400');
  }
  
  renderFn();
}

// ----------------------------------------------------
// 2. SCREEN B: EMPLOYEE DIRECTORY & PROFILE SEARCH
// ----------------------------------------------------
async function renderDirectoryView() {
  mainContent.innerHTML = `
    <div class="max-w-5xl mx-auto space-y-6 animate-fade-in">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-2xl font-bold text-slate-900">Employee Directory</h2>
          <p class="text-sm text-slate-500">View team status and contact information</p>
        </div>
        <div class="relative">
          <input type="text" id="search-input" placeholder="Search employee or role..." 
            class="pl-10 pr-4 py-2 bg-white rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none w-full sm:w-64">
          <svg class="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        </div>
      </div>

      <!-- Employee Grid Container -->
      <div id="employee-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div class="col-span-full py-12 text-center text-slate-400">Loading directory...</div>
      </div>
    </div>
  `;

  // Attach search listener
  document.getElementById('search-input')?.addEventListener('input', (e) => {
    loadEmployees(e.target.value);
  });

  loadEmployees();
}

async function loadEmployees(query = "") {
  const grid = document.getElementById('employee-grid');
  if (!grid) return;

  const employees = await employeeLoader(query);

  if (employees.length === 0) {
    grid.innerHTML = `<div class="col-span-full py-8 text-center text-slate-400">No employees found.</div>`;
    return;
  }

  grid.innerHTML = employees.map(emp => `
    <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm interactive-card flex items-start gap-4">
      <img src="${emp.avatar}" alt="${emp.name}" class="w-12 h-12 rounded-full object-cover border border-slate-100 shadow-sm">
      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between">
          <h3 class="font-semibold text-slate-900 text-sm truncate">${emp.name}</h3>
          <span class="text-[10px] font-medium px-2 py-0.5 rounded-full ${
            emp.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' :
            emp.status === 'On Field' ? 'bg-amber-50 text-amber-600 border border-amber-200' :
            'bg-slate-100 text-slate-500 border border-slate-200'
          }">${emp.status}</span>
        </div>
        <p class="text-xs text-slate-500 mt-0.5">${emp.role}</p>
        <a href="https://wa.me/${emp.phone.replace(/[^0-9]/g, '')}" target="_blank" 
          class="inline-flex items-center gap-1.5 text-xs text-indigo-600 font-medium mt-3 hover:underline">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          Contact via WhatsApp
        </a>
      </div>
    </div>
  `).join('');
}

// ----------------------------------------------------
// 3. SCREEN C: DAILY REPORT, CAMERA & STORAGE VIEW
// ----------------------------------------------------
function renderReportView() {
  const userRole = currentUser?.role || 'House Keeping';
  const questions = ROLE_CHECKLISTS[userRole] || ROLE_CHECKLISTS['House Keeping'];
  reportQuestions = questions;
  const checklistHTML = questions.map((q, idx) => `
    <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 checklist-card" data-index="${idx}">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p class="text-xs font-semibold text-slate-800">${idx + 1}. ${q}</p>

        <div class="flex items-center space-x-2 shrink-0">
          <label class="px-3 py-1 bg-white border border-slate-300 rounded-lg text-xs font-medium cursor-pointer hover:border-indigo-500 has-[:checked]:bg-emerald-50 has-[:checked]:border-emerald-500 has-[:checked]:text-emerald-700 transition">
            <input type="radio" name="q_${idx}_status" value="Yes" required class="hidden status-radio">
            <span>Yes</span>
          </label>
          <label class="px-3 py-1 bg-white border border-slate-300 rounded-lg text-xs font-medium cursor-pointer hover:border-indigo-500 has-[:checked]:bg-rose-50 has-[:checked]:border-rose-500 has-[:checked]:text-rose-700 transition">
            <input type="radio" name="q_${idx}_status" value="No" class="hidden status-radio">
            <span>No</span>
          </label>
        </div>
      </div>

      <div>
        <input
          type="text"
          name="q_${idx}_notes"
          required
          placeholder="Enter details (e.g. briefing topic or reason why pending)..."
          class="w-full px-3 py-2 text-xs bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
      </div>

      <div class="flex items-center justify-between pt-1">
        <input type="file" id="q_${idx}_file" accept="image/*" capture="environment" class="hidden item-file-input">

        <button type="button" class="trigger-photo-btn px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-[11px] font-medium text-slate-600 hover:bg-slate-100 flex items-center gap-1.5 transition">
          <svg class="w-3.5 h-3.5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          <span>Attach Photo Proof</span>
        </button>

        <span class="file-name-indicator text-[10px] text-slate-400 truncate max-w-[180px]">No photo attached</span>
      </div>
    </div>
  `).join('');

  mainContent.innerHTML = `
    <div class="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h2 class="text-2xl font-bold text-slate-900">Submit Daily Report</h2>
        <p class="text-sm text-slate-500">Log activity, attach proof media, and trigger manager alert</p>
      </div>

      <!-- Main Form Card -->
      <div class="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
        <form id="report-form" class="space-y-5">
          
          <div class="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Role-Based Checklist</p>
                <p class="text-sm font-semibold text-slate-800">${userRole}</p>
              </div>
            </div>
            <div class="space-y-3">
              ${checklistHTML}
            </div>
          </div>

          <!-- Textarea with Live Character Counter -->
          <div>
            <div class="flex justify-between items-center mb-1">
              <label class="block text-xs font-semibold text-slate-600 uppercase">Shift Summary / Tasks Completed</label>
              <span id="char-count" class="text-xs text-slate-400 font-mono">0 / 500 chars</span>
            </div>
            <textarea 
              id="report-notes" 
              rows="4" 
              maxlength="500" 
              required 
              placeholder="Describe work completed today, issues faced, or notes for management..."
              class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm transition"
            ></textarea>
          </div>

          <!-- Attachments: Camera Button & Drag and Drop Drop-Zone -->
          <div>
            <label class="block text-xs font-semibold text-slate-600 uppercase mb-2">Attach Media / Proof File</label>

            <!-- Hidden Inputs -->
            <input type="file" id="report-file" class="hidden" accept="image/*,application/pdf">
            <input type="file" id="camera-file" class="hidden" accept="image/*" capture="environment">

            <!-- Mobile Actions Bar (Camera vs Gallery) -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <!-- Take Photo Button (Direct Camera Trigger) -->
              <button 
                type="button" 
                id="camera-btn"
                class="flex items-center justify-center gap-2 py-3 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-medium text-xs rounded-xl border border-indigo-200 transition"
              >
                <svg class="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>Take Photo (Camera)</span>
              </button>

              <!-- Upload File Button -->
              <button 
                type="button" 
                id="browse-btn"
                class="flex items-center justify-center gap-2 py-3 px-4 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium text-xs rounded-xl border border-slate-200 transition"
              >
                <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                <span>Upload Image or PDF</span>
              </button>
            </div>

            <!-- Drag and Drop Drop-Zone -->
            <div 
              id="drop-zone" 
              class="border-2 border-dashed border-slate-300 rounded-xl p-5 text-center hover:border-indigo-400 transition cursor-pointer bg-slate-50 relative group"
            >
              <div class="space-y-1 pointer-events-none">
                <p class="text-xs font-medium text-slate-700" id="file-label">Or drag & drop file here</p>
                <p class="text-[10px] text-slate-400">PNG, JPG, PDF up to 20MB (Stored on Pi Drive: /mnt/storage)</p>
              </div>
            </div>

            <!-- Instant Image / File Preview Box -->
            <div id="file-preview-container" class="hidden mt-3 p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-3 overflow-hidden">
                  <img id="image-preview" class="w-12 h-12 object-cover rounded-lg border border-slate-200 hidden" alt="Preview" />
                  <div id="pdf-icon" class="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 font-bold text-xs hidden">PDF</div>
                  <div class="truncate">
                    <p id="preview-filename" class="text-xs font-semibold text-slate-800 truncate">filename.jpg</p>
                    <p id="preview-filesize" class="text-[10px] text-slate-400">0 KB</p>
                  </div>
                </div>
                <button id="remove-file-btn" type="button" class="text-xs text-rose-600 hover:text-rose-800 font-medium px-2 py-1 bg-rose-50 rounded-lg transition">Remove</button>
              </div>
            </div>
          </div>

          <div id="report-status" class="hidden p-4 rounded-xl text-xs font-medium"></div>

          <button type="submit" id="submit-report-btn" 
            class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl shadow-md transition flex items-center justify-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
            <span>Submit Report & Notify Manager</span>
          </button>
        </form>
      </div>

      <!-- Live Storage Drive View (/mnt/storage) -->
      <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-sm font-bold text-slate-800">Storage Drive (/mnt/storage)</h3>
            <p class="text-xs text-slate-400">Live storage volume connected to Raspberry Pi</p>
          </div>
          <span class="text-[10px] px-2.5 py-1 bg-emerald-50 text-emerald-700 font-medium rounded-full border border-emerald-200/60 flex items-center gap-1.5">
            <span class="status-dot status-dot-active"></span> Online
          </span>
        </div>

        <div class="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
          <div class="p-3 bg-slate-50/50 flex items-center justify-between hover:bg-slate-50 transition">
            <div class="flex items-center space-x-3">
              <div class="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-xs font-bold">PDF</div>
              <div>
                <p class="text-xs font-medium text-slate-700">Daily_Site_Report_2026-07-24.pdf</p>
                <p class="text-[10px] text-slate-400">Uploaded by Budi • 1.2 MB</p>
              </div>
            </div>
            <span class="text-[10px] font-mono text-slate-400">10:30 AM</span>
          </div>

          <div class="p-3 bg-slate-50/50 flex items-center justify-between hover:bg-slate-50 transition">
            <div class="flex items-center space-x-3">
              <div class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center text-xs font-bold">IMG</div>
              <div>
                <p class="text-xs font-medium text-slate-700">Field_Inspection_Photo_04.jpg</p>
                <p class="text-[10px] text-slate-400">Uploaded by Siti • 3.4 MB</p>
              </div>
            </div>
            <span class="text-[10px] font-mono text-slate-400">Yesterday</span>
          </div>
        </div>
      </div>
    </div>
  `;

  // Attach interactive Listeners
  initReportFormEvents();
}

function initReportFormEvents() {
  const notesArea = document.getElementById('report-notes');
  const charCounter = document.getElementById('char-count');
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('report-file');
  const cameraInput = document.getElementById('camera-file');
  const cameraBtn = document.getElementById('camera-btn');
  const browseBtn = document.getElementById('browse-btn');
  const previewContainer = document.getElementById('file-preview-container');
  const imagePreview = document.getElementById('image-preview');
  const pdfIcon = document.getElementById('pdf-icon');
  const filenameText = document.getElementById('preview-filename');
  const filesizeText = document.getElementById('preview-filesize');
  const removeFileBtn = document.getElementById('remove-file-btn');
  const reportForm = document.getElementById('report-form');

  let currentSelectedFile = null;

  // 1. Live Character Counter Listener
  notesArea?.addEventListener('input', (e) => {
    const len = e.target.value.length;
    if (charCounter) charCounter.textContent = `${len} / 500 chars`;
  });

  // 2. Mobile Camera & File Triggers
  cameraBtn?.addEventListener('click', () => cameraInput.click());
  browseBtn?.addEventListener('click', () => fileInput.click());
  dropZone?.addEventListener('click', () => fileInput.click());

  // 3. File Input Handlers
  cameraInput?.addEventListener('change', (e) => {
    if (e.target.files.length > 0) handleFileSelect(e.target.files[0]);
  });

  fileInput?.addEventListener('change', (e) => {
    if (e.target.files.length > 0) handleFileSelect(e.target.files[0]);
  });

  // 4. Trigger photo button click
  document.querySelectorAll('.trigger-photo-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.checklist-card');
      card?.querySelector('.item-file-input')?.click();
    });
  });

  // 5. Show selected image filename indicator
  document.querySelectorAll('.item-file-input').forEach(input => {
    input.addEventListener('change', (e) => {
      const card = e.target.closest('.checklist-card');
      const label = card?.querySelector('.file-name-indicator');

      if (e.target.files.length > 0) {
        label.textContent = `📷 ${e.target.files[0].name}`;
        label.className = 'file-name-indicator text-[10px] text-indigo-600 font-semibold truncate max-w-[180px]';
      } else {
        label.textContent = 'No photo attached';
        label.className = 'file-name-indicator text-[10px] text-slate-400 truncate max-w-[180px]';
      }
    });
  });

  // 6. Drag-and-Drop Handlers
  ['dragenter', 'dragover'].forEach(eventName => {
    dropZone?.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropZone.classList.add('border-indigo-500', 'bg-indigo-50/30');
    });
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropZone?.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropZone.classList.remove('border-indigo-500', 'bg-indigo-50/30');
    });
  });

  dropZone?.addEventListener('drop', (e) => {
    const files = e.dataTransfer.files;
    if (files.length > 0) handleFileSelect(files[0]);
  });

  // 7. Instant File Preview Handler
  function handleFileSelect(file) {
    if (!previewContainer || !filenameText || !filesizeText) return;

    currentSelectedFile = file;
    previewContainer.classList.remove('hidden');
    filenameText.textContent = file.name;
    filesizeText.textContent = `${(file.size / 1024).toFixed(1)} KB`;

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        imagePreview.src = ev.target.result;
        imagePreview.classList.remove('hidden');
        pdfIcon.classList.add('hidden');
      };
      reader.readAsDataURL(file);
    } else {
      imagePreview.classList.add('hidden');
      pdfIcon.classList.remove('hidden');
    }
  }

  // 8. Remove File Handler
  removeFileBtn?.addEventListener('click', () => {
    fileInput.value = '';
    cameraInput.value = '';
    currentSelectedFile = null;
    previewContainer.classList.add('hidden');
  });

  // 9. Submit Form Handler
  reportForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('submit-report-btn');
    const status = document.getElementById('report-status');

    btn.disabled = true;
    btn.innerHTML = `<span>Saving to Mock DB...</span>`;
    status.classList.add('hidden');

    const checklistAnswers = Array.from(document.querySelectorAll('input[type="radio"]:checked')).map((input) => ({
      name: input.name,
      value: input.value
    }));

    const checklistNotes = Array.from(document.querySelectorAll('input[name^="q_"]')).reduce((acc, input) => {
      if (input.name.includes('_notes')) {
        acc[input.name] = input.value;
      }
      return acc;
    }, {});

    const structuredReportPayload = reportQuestions.map((q, idx) => {
      const statusEl = document.querySelector(`input[name="q_${idx}_status"]:checked`);
      const notesEl = document.querySelector(`input[name="q_${idx}_notes"]`);
      const fileEl = document.getElementById(`q_${idx}_file`);

      return {
        question_id: idx + 1,
        question: q,
        status: statusEl ? statusEl.value : null,
        reason_description: notesEl ? notesEl.value : '',
        photo_file: fileEl && fileEl.files.length > 0 ? fileEl.files[0] : null
      };
    });

    console.log('Submitted Shift Audit Data:', structuredReportPayload);

    const reportData = {
      notes: notesArea.value,
      file: currentSelectedFile,
      checklist: checklistAnswers,
      checklistNotes,
      structuredChecklist: structuredReportPayload,
      submittedBy: currentUser?.name || 'Unknown'
    };

    const res = await reportSubmitter(reportData);

    btn.disabled = false;
    btn.innerHTML = `
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
      <span>Submit Report & Notify Manager</span>
    `;

    if (res.success) {
      status.className = "p-4 rounded-xl text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200";
      status.textContent = res.message;
      status.classList.remove('hidden');
      reportForm.reset();
      currentSelectedFile = null;
      previewContainer.classList.add('hidden');
      if (charCounter) charCounter.textContent = '0 / 500 chars';
    }
  });
}