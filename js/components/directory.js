export function initDirectory(app) {
  app.renderDirectoryView = () => renderDirectoryView(app);
}

async function renderDirectoryView(app) {
  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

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

      <div id="employee-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div class="col-span-full py-12 text-center text-slate-400">Loading directory...</div>
      </div>
    </div>
  `;

  document.getElementById('search-input')?.addEventListener('input', (e) => {
    loadEmployees(app, e.target.value);
  });

  loadEmployees(app);
}

async function loadEmployees(app, query = '') {
  const grid = document.getElementById('employee-grid');
  if (!grid) return;

  const employees = await app.employeeLoader(query);

  if (employees.length === 0) {
    grid.innerHTML = '<div class="col-span-full py-8 text-center text-slate-400">No employees found.</div>';
    return;
  }

  grid.innerHTML = employees.map(emp => `
    <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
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
        <a href="https://wa.me/${String(emp.phone || '').replace(/[^0-9]/g, '')}" target="_blank"
          class="inline-flex items-center gap-1.5 text-xs text-indigo-600 font-medium mt-3 hover:underline">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          Contact via WhatsApp
        </a>
      </div>
    </div>
  `).join('');
}
