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

export function initReport(app) {
  app.renderReportView = () => renderReportView(app);
}

function renderReportView(app) {
  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

  const userRole = app.state.currentUser?.role || 'House Keeping';
  const questions = ROLE_CHECKLISTS[userRole] || ROLE_CHECKLISTS['House Keeping'];
  app.state.reportQuestions = questions;

  const checklistHTML = questions.map((q, idx) => `
    <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 checklist-card" data-index="${idx}">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p class="text-xs font-semibold text-slate-800">${idx + 1}. ${q}</p>

        <div class="flex items-center space-x-2 shrink-0">
          <label class="px-3 py-1 bg-white border border-slate-300 rounded-lg text-xs font-medium cursor-pointer hover:border-indigo-500 has-[:checked]:bg-emerald-50 has-[:checked]:border-emerald-500 has-[:checked]:text-emerald-700 transition">
            <input type="radio" name="q_${idx}_status" value="Yes" class="hidden status-radio">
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
          placeholder="Optional details (e.g. briefing topic or pending reason)..."
          class="w-full px-3 py-2 text-xs bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
      </div>

      <div class="flex items-center justify-between pt-1">
        <input type="file" id="q_${idx}_file" accept="image/*" capture="environment" class="hidden item-file-input">

        <button type="button" class="trigger-photo-btn px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-[11px] font-medium text-slate-600 hover:bg-slate-100 flex items-center gap-1.5 transition">
          <svg class="w-3.5 h-3.5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          <span class="btn-text">Attach Photo Proof (Max 1)</span>
        </button>

        <span class="file-name-indicator text-[10px] text-slate-400 truncate max-w-[180px]">No photo attached</span>
      </div>
    </div>
  `).join('');

  mainContent.innerHTML = `
    <div class="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h2 class="text-2xl font-bold text-slate-900">Submit Daily Report</h2>
        <p class="text-sm text-slate-500">Log activity, attach optional proof media, and trigger manager alert</p>
      </div>

      <div class="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
        <form id="report-form" class="space-y-5">
          <div class="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Role Checklist</p>
                <p class="text-sm font-semibold text-slate-800">${userRole}</p>
              </div>
            </div>
            <div class="space-y-3">
              ${checklistHTML}
            </div>
          </div>

          <div>
            <div class="flex justify-between items-center mb-1">
              <label class="block text-xs font-semibold text-slate-600 uppercase">Shift Summary / Notes</label>
              <span id="char-count" class="text-xs text-slate-400 font-mono">0 / 500 chars</span>
            </div>
            <textarea
              id="report-notes"
              rows="4"
              maxlength="500"
              placeholder="Describe work completed today or issues faced (optional)..."
              class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm transition"
            ></textarea>
          </div>

          <div id="report-status" class="hidden p-4 rounded-xl text-xs font-medium"></div>

          <button type="submit" id="submit-report-btn"
            class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl shadow-md transition flex items-center justify-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
            <span>Submit Report & Notify Manager</span>
          </button>
        </form>
      </div>
    </div>
  `;

  initReportFormEvents(app);
}

function initReportFormEvents(app) {
  const notesArea = document.getElementById('report-notes');
  const charCounter = document.getElementById('char-count');
  const reportForm = document.getElementById('report-form');

  notesArea?.addEventListener('input', (e) => {
    if (charCounter) charCounter.textContent = `${e.target.value.length} / 500 chars`;
  });

  document.querySelectorAll('.trigger-photo-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.checklist-card');
      card?.querySelector('.item-file-input')?.click();
    });
  });

  document.querySelectorAll('.item-file-input').forEach(input => {
    input.addEventListener('change', (e) => {
      const card = e.target.closest('.checklist-card');
      const label = card?.querySelector('.file-name-indicator');
      const btnText = card?.querySelector('.btn-text');

      if (e.target.files.length > 0) {
        const singleFile = e.target.files[0];
        if (label) {
          label.textContent = `📷 ${singleFile.name}`;
          label.className = 'file-name-indicator text-[10px] text-indigo-600 font-semibold truncate max-w-[180px]';
        }
        if (btnText) btnText.textContent = 'Change Photo';
      } else {
        if (label) {
          label.textContent = 'No photo attached';
          label.className = 'file-name-indicator text-[10px] text-slate-400 truncate max-w-[180px]';
        }
        if (btnText) btnText.textContent = 'Attach Photo Proof (Max 1)';
      }
    });
  });

  reportForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('submit-report-btn');
    const status = document.getElementById('report-status');

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>Saving Report...</span>';
    }
    if (status) status.classList.add('hidden');

    const structuredReportPayload = app.state.reportQuestions.map((q, idx) => {
      const statusEl = document.querySelector(`input[name="q_${idx}_status"]:checked`);
      const notesEl = document.querySelector(`input[name="q_${idx}_notes"]`);
      const fileEl = document.getElementById(`q_${idx}_file`);

      return {
        question_id: idx + 1,
        question: q,
        status: statusEl ? statusEl.value : 'Not Specified',
        reason_description: notesEl ? notesEl.value : '',
        photo_file: fileEl && fileEl.files.length > 0 ? fileEl.files[0] : null
      };
    });

    const reportData = {
      notes: notesArea?.value || '',
      structuredChecklist: structuredReportPayload,
      submittedBy: app.state.currentUser?.name || 'Unknown'
    };

    const res = await app.reportSubmitter(reportData);

    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
        <span>Submit Report & Notify Manager</span>
      `;
    }

    if (res.success && status) {
      status.className = 'p-4 rounded-xl text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200';
      status.textContent = res.message;
      status.classList.remove('hidden');
      reportForm?.reset();

      document.querySelectorAll('.file-name-indicator').forEach(label => {
        label.textContent = 'No photo attached';
        label.className = 'file-name-indicator text-[10px] text-slate-400 truncate max-w-[180px]';
      });
      document.querySelectorAll('.btn-text').forEach(btnLabel => {
        btnLabel.textContent = 'Attach Photo Proof (Max 1)';
      });

      if (charCounter) charCounter.textContent = '0 / 500 chars';
    }
  });
}
