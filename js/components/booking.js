export function initBooking(app) {
  const startBtn = document.getElementById('start-booking-btn');
  const modal = document.getElementById('visitor-modal');
  const closeBtn = document.getElementById('close-visitor-modal');

  startBtn?.addEventListener('click', () => {
    modal?.classList.remove('hidden');
    modal?.classList.add('flex');
    if (!app.state.visitor) {
        renderVisitorLogin(app);
    } else {
        renderCategorySelection(app);
    }
    });

    closeBtn?.addEventListener('click', () => {
    modal?.classList.add('hidden');
     modal?.classList.remove('flex');
    });
}

// 1. VISITOR LOGIN SCREEN
function renderVisitorLogin(app) {
  const container = document.getElementById('visitor-flow-container');
  if (!container) return;

  container.innerHTML = `
    <div class="text-center space-y-3">
      <h3 class="text-2xl font-bold text-slate-900">Welcome Visitor</h3>
      <p class="text-xs text-slate-500">Sign in to book tour tickets to Galeri Edukasi</p>
    </div>

    <div class="mt-6 space-y-3">
      <button id="btn-oauth-google" class="w-full py-3 px-4 border border-slate-300 rounded-xl font-medium text-xs text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-3 transition">
        <svg class="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
        Continue with Google
      </button>

      <button id="btn-oauth-apple" class="w-full py-3 px-4 bg-black text-white rounded-xl font-medium text-xs hover:bg-slate-800 flex items-center justify-center gap-3 transition">
        <svg class="w-4 h-4 fill-current" viewBox="0 0 170 170"><path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.13-1.9-14.37-6.08-3.32-2.73-7.22-7.4-11.7-14.01-6.19-9.1-10.99-19.16-14.39-30.19-3.41-11.02-5.11-21.41-5.11-31.18 0-13.92 3.52-25.56 10.57-34.92 7.05-9.36 15.82-14.16 26.31-14.4 4.88 0 10.12 1.25 15.72 3.75 5.6 2.5 9.4 3.75 11.4 3.75 1.56 0 5.23-1.22 11.01-3.66 5.78-2.44 10.87-3.56 15.27-3.36 11.58.64 20.85 4.96 27.81 12.97-10.22 6.19-15.22 14.82-15.01 25.88.22 8.61 3.52 15.93 9.9 21.96 6.38 6.03 14.12 9.48 23.22 10.35-2.22 6.64-5.12 13.06-8.7 19.26zM119.22 31.83c0-6.72 2.42-13.02 7.26-18.91 4.84-5.89 10.87-9.39 18.09-10.5 0.54 6.72-1.85 13.09-7.17 19.11-5.32 6.02-11.44 9.43-18.18 10.3z"/></svg>
        Continue with Apple ID
      </button>
    </div>

    <div class="relative my-6">
      <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-slate-200"></div></div>
      <div class="relative flex justify-center text-[10px] uppercase"><span class="bg-white px-2 text-slate-400">Or register manually</span></div>
    </div>

    <button id="btn-goto-signup" class="w-full py-3 bg-indigo-50 border border-indigo-200 text-indigo-600 rounded-xl font-semibold text-xs hover:bg-indigo-100 transition">
      New Visitor? Create Account
    </button>
  `;

  const triggerAuthMock = (provider) => {
    app.state.visitor = { name: `Visitor (${provider})`, phone: "+6281200001111", city: "Bandung" };
    renderCategorySelection(app);
  };

  document.getElementById('btn-oauth-google')?.addEventListener('click', () => triggerAuthMock('Google'));
  document.getElementById('btn-oauth-apple')?.addEventListener('click', () => triggerAuthMock('Apple'));
  document.getElementById('btn-goto-signup')?.addEventListener('click', () => renderVisitorSignup(app));
}

// 2. VISITOR SIGNUP FORM WITH INDONESIAN PROVINCE/CITY & WA OTP
function renderVisitorSignup(app) {
  const container = document.getElementById('visitor-flow-container');
  if (!container) return;

  const provinces = Object.keys(window.bookingApi.INDONESIA_LOCATIONS);

  container.innerHTML = `
    <div class="space-y-4">
      <div>
        <h3 class="text-xl font-bold text-slate-900">Visitor Registration</h3>
        <p class="text-xs text-slate-500">Provide details for ticket validation</p>
      </div>

      <form id="signup-form" class="space-y-3">
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 uppercase mb-1">Full Name</label>
          <input type="text" id="v-name" required placeholder="John Doe" class="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500">
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[11px] font-semibold text-slate-600 uppercase mb-1">Province</label>
            <select id="v-province" required class="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500">
              <option value="">Select Province</option>
              ${provinces.map(p => `<option value="${p}">${p}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-600 uppercase mb-1">City</label>
            <select id="v-city" required disabled class="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500">
              <option value="">Select City</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-[11px] font-semibold text-slate-600 uppercase mb-1">WhatsApp Number</label>
          <div class="flex gap-2">
            <input type="tel" id="v-phone" required placeholder="08123456789" class="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500">
            <button type="button" id="send-otp-btn" class="px-3 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-700">Send OTP</button>
          </div>
        </div>

        <div id="otp-section" class="hidden space-y-2 pt-2 border-t border-slate-100">
          <label class="block text-[11px] font-semibold text-slate-600 uppercase">Enter OTP (Sent to WA)</label>
          <input type="text" id="v-otp" maxlength="6" placeholder="123456" class="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 tracking-widest text-center font-bold">
          <p id="otp-hint" class="text-[10px] text-emerald-600 font-medium">Demo OTP code: 123456</p>
        </div>

        <div class="flex gap-2 pt-3">
          <button type="button" id="back-to-vlogin" class="w-1/3 py-2.5 border border-slate-300 text-slate-600 rounded-lg text-xs font-semibold">Back</button>
          <button type="submit" id="complete-signup-btn" disabled class="w-2/3 py-2.5 bg-slate-300 text-white rounded-lg text-xs font-semibold transition">Verify & Register</button>
        </div>
      </form>
    </div>
  `;

  const provSelect = document.getElementById('v-province');
  const citySelect = document.getElementById('v-city');
  const sendOtpBtn = document.getElementById('send-otp-btn');
  const otpSection = document.getElementById('otp-section');
  const submitBtn = document.getElementById('complete-signup-btn');

  provSelect?.addEventListener('change', (e) => {
    const prov = e.target.value;
    if (prov && window.bookingApi.INDONESIA_LOCATIONS[prov]) {
      citySelect.disabled = false;
      citySelect.innerHTML = '<option value="">Select City</option>' + 
        window.bookingApi.INDONESIA_LOCATIONS[prov].map(c => `<option value="${c}">${c}</option>`).join('');
    } else {
      citySelect.disabled = true;
      citySelect.innerHTML = '<option value="">Select City</option>';
    }
  });

  sendOtpBtn?.addEventListener('click', async () => {
    const phone = document.getElementById('v-phone')?.value;
    if (!phone) return alert('Please enter WhatsApp number first!');
    sendOtpBtn.textContent = 'Sending...';
    await window.bookingApi.sendWhatsAppOTP(phone);
    otpSection?.classList.remove('hidden');
    sendOtpBtn.textContent = 'Resend OTP';
    submitBtn.disabled = false;
    submitBtn.className = 'w-2/3 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition';
  });

  document.getElementById('back-to-vlogin')?.addEventListener('click', () => renderVisitorLogin(app));

  document.getElementById('signup-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const otpVal = document.getElementById('v-otp')?.value;
    if (otpVal !== "123456") {
      alert("Invalid OTP code! Use demo code: 123456");
      return;
    }

    app.state.visitor = {
      name: document.getElementById('v-name').value,
      province: provSelect.value,
      city: citySelect.value,
      phone: document.getElementById('v-phone').value
    };

    renderCategorySelection(app);
  });
}

// 3. CATEGORY SELECTION (3 CARDS)
function renderCategorySelection(app) {
  const container = document.getElementById('visitor-flow-container');
  if (!container) return;

  container.innerHTML = `
    <div class="space-y-4">
      <div class="flex justify-between items-center">
        <div>
          <h3 class="text-xl font-bold text-slate-900">Select Booking Category</h3>
          <p class="text-xs text-slate-500">Logged in as: <span class="font-semibold text-indigo-600">${app.state.visitor.name}</span></p>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-3 pt-2">
        <!-- REGULER CARD -->
        <button id="cat-reguler" class="p-4 rounded-xl border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/50 text-left transition flex items-center justify-between group">
          <div class="space-y-1">
            <span class="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded text-[10px] font-bold">Standard</span>
            <h4 class="font-bold text-slate-800 text-sm group-hover:text-indigo-600">Reguler</h4>
            <p class="text-xs text-slate-500">For individual or small groups (Max 10 people). Today visits only.</p>
          </div>
          <svg class="w-5 h-5 text-slate-400 group-hover:text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
        </button>

        <!-- COLLECTIVE CARD -->
        <button id="cat-collective" class="p-4 rounded-xl border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/50 text-left transition flex items-center justify-between group">
          <div class="space-y-1">
            <span class="px-2 py-0.5 bg-amber-100 text-amber-700 rounded text-[10px] font-bold">Group Visits</span>
            <h4 class="font-bold text-slate-800 text-sm group-hover:text-indigo-600">Collective / Rombongan</h4>
            <p class="text-xs text-slate-500">>10 people. Book for today or schedule future dates. (Majelis, Sekolah, etc.)</p>
          </div>
          <svg class="w-5 h-5 text-slate-400 group-hover:text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
        </button>

        <!-- VIP / WNA CARD -->
        <button id="cat-vip" class="p-4 rounded-xl border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/50 text-left transition flex items-center justify-between group">
          <div class="space-y-1">
            <span class="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded text-[10px] font-bold">Special Guest</span>
            <h4 class="font-bold text-slate-800 text-sm group-hover:text-indigo-600">VIP / Foreigner (WNA)</h4>
            <p class="text-xs text-slate-500">Free VIP entry for agencies/institutions or Foreign Tourist ticketing.</p>
          </div>
          <svg class="w-5 h-5 text-slate-400 group-hover:text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
        </button>
      </div>
    </div>
  `;

  document.getElementById('cat-reguler')?.addEventListener('click', () => renderRegulerFlow(app));
  document.getElementById('cat-collective')?.addEventListener('click', () => renderCollectiveFlow(app));
  document.getElementById('cat-vip')?.addEventListener('click', () => renderVipWnaFlow(app));
}

// 4A. REGULER FLOW
function renderRegulerFlow(app) {
  const container = document.getElementById('visitor-flow-container');
  if (!container) return;

  const today = new Date().toISOString().split('T')[0];

  container.innerHTML = `
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-lg font-bold text-slate-900">Reguler Booking</h3>
        <span class="text-xs bg-slate-100 px-2.5 py-1 rounded-full text-slate-600 font-semibold">Date: ${today} (Today)</span>
      </div>

      <div class="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <label class="block text-xs font-bold text-slate-700">Select Ticket Breakdown (Max total 10 people)</label>
        
        <div class="grid grid-cols-3 gap-2">
          <div>
            <span class="text-[11px] text-slate-500">Adult (Rp25k)</span>
            <input type="number" id="qty-adult" min="0" max="10" value="1" class="qty-input w-full p-2 text-xs border rounded-lg">
          </div>
          <div>
            <span class="text-[11px] text-slate-500">Kid (>4 yrs) (Rp15k)</span>
            <input type="number" id="qty-kid" min="0" max="10" value="0" class="qty-input w-full p-2 text-xs border rounded-lg">
          </div>
          <div>
            <span class="text-[11px] text-slate-500">Student (Rp15k)</span>
            <input type="number" id="qty-student" min="0" max="10" value="0" class="qty-input w-full p-2 text-xs border rounded-lg">
          </div>
        </div>

        <p id="total-people-count" class="text-xs font-semibold text-indigo-600 pt-1">Total Visitors: 1 / 10</p>
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Select Available Session</label>
        <select id="session-select" class="w-full p-2.5 text-xs border rounded-lg bg-white">
          ${window.bookingApi.SESSION_SLOTS.map(s => `<option value="${s.id}">${s.type}: ${s.time} (Boarding: ${s.boardingTime})</option>`).join('')}
        </select>
      </div>

      <div class="flex justify-between items-center pt-3 border-t">
        <div>
          <span class="text-[10px] text-slate-400 block">Total Payable</span>
          <span id="reguler-price" class="text-base font-bold text-slate-900">Rp 25.000</span>
        </div>
        <div class="flex gap-2">
          <button id="btn-back-cat" class="px-3 py-2 border rounded-lg text-xs font-semibold">Back</button>
          <button id="btn-pay-reguler" class="px-5 py-2 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700">Proceed to Payment</button>
        </div>
      </div>
    </div>
  `;

  const recalculate = () => {
    const adult = parseInt(document.getElementById('qty-adult').value || 0);
    const kid = parseInt(document.getElementById('qty-kid').value || 0);
    const student = parseInt(document.getElementById('qty-student').value || 0);
    const total = adult + kid + student;

    const countEl = document.getElementById('total-people-count');
    const priceEl = document.getElementById('reguler-price');

    if (total > 10) {
      countEl.textContent = `Total Visitors: ${total} (EXCEEDS MAX 10!)`;
      countEl.className = 'text-xs font-semibold text-rose-600 pt-1';
      document.getElementById('btn-pay-reguler').disabled = true;
    } else {
      countEl.textContent = `Total Visitors: ${total} / 10`;
      countEl.className = 'text-xs font-semibold text-indigo-600 pt-1';
      document.getElementById('btn-pay-reguler').disabled = false;
    }

    const price = (adult * 25000) + (kid * 15000) + (student * 15000);
    priceEl.textContent = `Rp ${price.toLocaleString('id-ID')}`;
  };

  document.querySelectorAll('.qty-input').forEach(i => i.addEventListener('input', recalculate));
  document.getElementById('btn-back-cat')?.addEventListener('click', () => renderCategorySelection(app));

  document.getElementById('btn-pay-reguler')?.addEventListener('click', () => {
    const adult = parseInt(document.getElementById('qty-adult').value || 0);
    const kid = parseInt(document.getElementById('qty-kid').value || 0);
    const student = parseInt(document.getElementById('qty-student').value || 0);
    const total = adult + kid + student;

    if (total === 0) return alert("Select at least 1 visitor!");

    const sessionObj = window.bookingApi.SESSION_SLOTS.find(s => s.id === document.getElementById('session-select').value);

    renderMockPayment(app, {
      category: 'Reguler',
      date: today,
      visitorCount: total,
      session: sessionObj,
      totalAmount: (adult * 25000) + (kid * 15000) + (student * 15000)
    });
  });
}

// 4B. COLLECTIVE FLOW (>10 visitors, Split session logic if >70)
function renderCollectiveFlow(app) {
  const container = document.getElementById('visitor-flow-container');
  if (!container) return;

  const today = new Date().toISOString().split('T')[0];

  container.innerHTML = `
    <div class="space-y-4">
      <h3 class="text-lg font-bold text-slate-900">Collective / Rombongan Booking</h3>

      <div class="space-y-3">
        <div>
          <label class="block text-[11px] font-semibold uppercase text-slate-600 mb-1">Group Category</label>
          <select id="col-category" class="w-full p-2.5 text-xs border rounded-lg bg-white">
            <option value="Reguler/Umum">Reguler / Umum</option>
            <option value="Majelis Taklim">Majelis Taklim</option>
            <option value="Pesantren/Madrasah">Pesantren / Madrasah</option>
            <option value="Siswa">Siswa / School Group</option>
          </select>
        </div>

        <div>
          <label class="block text-[11px] font-semibold uppercase text-slate-600 mb-1">Group / Institution Name</label>
          <input type="text" id="col-name" placeholder="e.g. Majelis Nurul Iman" class="w-full p-2.5 text-xs border rounded-lg">
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[11px] font-semibold uppercase text-slate-600 mb-1">Visit Mode</label>
            <select id="col-mode" class="w-full p-2 text-xs border rounded-lg bg-white">
              <option value="today">Today Visit</option>
              <option value="schedule">Schedule Visit</option>
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-semibold uppercase text-slate-600 mb-1">Total Visitors (>10)</label>
            <input type="number" id="col-count" min="11" value="25" class="w-full p-2 text-xs border rounded-lg">
          </div>
        </div>

        <div>
          <label class="block text-[11px] font-semibold uppercase text-slate-600 mb-1">Visit Date</label>
          <input type="date" id="col-date" value="${today}" min="${today}" class="w-full p-2 text-xs border rounded-lg">
        </div>

        <div id="split-session-info" class="hidden p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 space-y-1">
          <p class="font-bold">⚠️ Session Capacity Alert (>70 people max per slot):</p>
          <p id="split-details"></p>
          <p class="text-[11px] text-slate-600 pt-1">Need everyone in 1 session? Contact Information Center at Galeri Rasulullah (WA: +6281122334455).</p>
        </div>
      </div>

      <div class="flex justify-between items-center pt-3 border-t">
        <div>
          <span class="text-[10px] text-slate-400 block">Estimated Payable</span>
          <span id="col-price" class="text-base font-bold text-slate-900">Rp 375.000</span>
        </div>
        <div class="flex gap-2">
          <button id="btn-back-cat" class="px-3 py-2 border rounded-lg text-xs font-semibold">Back</button>
          <button id="btn-pay-col" class="px-5 py-2 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700">Proceed to Payment</button>
        </div>
      </div>
    </div>
  `;

  const checkSplit = () => {
    const count = parseInt(document.getElementById('col-count').value || 0);
    const splitBox = document.getElementById('split-session-info');
    const details = document.getElementById('split-details');
    const priceEl = document.getElementById('col-price');
    const mode = document.getElementById('col-mode').value;
    const dateInput = document.getElementById('col-date');

    if (mode === 'today') {
      dateInput.value = today;
      dateInput.disabled = true;
    } else {
      dateInput.disabled = false;
    }

    if (count > 70) {
      const sessionsNeeded = Math.ceil(count / 70);
      splitBox.classList.remove('hidden');
      details.textContent = `Your group of ${count} will be split across ${sessionsNeeded} consecutive sessions (Max 70 per session).`;
    } else {
      splitBox.classList.add('hidden');
    }

    priceEl.textContent = `Rp ${(count * 15000).toLocaleString('id-ID')}`;
  };

  document.getElementById('col-count')?.addEventListener('input', checkSplit);
  document.getElementById('col-mode')?.addEventListener('change', checkSplit);
  document.getElementById('btn-back-cat')?.addEventListener('click', () => renderCategorySelection(app));

  document.getElementById('btn-pay-col')?.addEventListener('click', () => {
    const groupName = document.getElementById('col-name').value;
    const count = parseInt(document.getElementById('col-count').value || 0);
    const mode = document.getElementById('col-mode').value;
    const visitDate = mode === 'today' ? today : document.getElementById('col-date').value;

    if (!groupName) return alert("Please enter institution name!");
    if (count <= 10) return alert("Collective category requires more than 10 visitors!");
    if (!visitDate) return alert("Please choose a valid visit date!");

    const sessionObj = window.bookingApi.SESSION_SLOTS[0];

    renderMockPayment(app, {
      category: `Collective (${document.getElementById('col-category').value})`,
      institutionName: groupName,
      date: visitDate,
      visitMode: mode,
      visitorCount: count,
      session: sessionObj,
      totalAmount: count * 15000
    });
  });
}

// 4C. VIP & WNA FLOW
function renderVipWnaFlow(app) {
  const container = document.getElementById('visitor-flow-container');
  if (!container) return;

  container.innerHTML = `
    <div class="space-y-4">
      <div class="flex gap-2 border-b">
        <button id="tab-vip" class="py-2 px-4 border-b-2 border-indigo-600 font-bold text-xs text-indigo-600">VIP / Instansi</button>
        <button id="tab-wna" class="py-2 px-4 border-b-2 border-transparent font-medium text-xs text-slate-500 hover:text-slate-800">WNA (Foreigner)</button>
      </div>

      <!-- VIP FORM -->
      <div id="form-vip" class="space-y-3">
        <div>
          <label class="block text-[11px] font-semibold uppercase text-slate-600">Instansi Name</label>
          <input type="text" id="vip-instansi" placeholder="e.g. Kementerian Perdagangan" class="w-full p-2.5 text-xs border rounded-lg">
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[11px] font-semibold uppercase text-slate-600">PIC Name</label>
            <input type="text" id="vip-pic" placeholder="PIC Name" class="w-full p-2 text-xs border rounded-lg">
          </div>
          <div>
            <label class="block text-[11px] font-semibold uppercase text-slate-600">WhatsApp Contact</label>
            <input type="tel" id="vip-wa" placeholder="0812..." class="w-full p-2 text-xs border rounded-lg">
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[11px] font-semibold uppercase text-slate-600">Amount of Visitor</label>
            <input type="number" id="vip-count" value="5" min="1" class="w-full p-2 text-xs border rounded-lg">
          </div>
          <div>
            <label class="block text-[11px] font-semibold uppercase text-slate-600">Session Window</label>
            <select id="vip-session-type" class="w-full p-2 text-xs border rounded-lg bg-white">
              <option value="Pagi (09:00 - 11:45)">Pagi (09:00 - 11:45)</option>
              <option value="Siang (13:00 - 15:00)">Siang (13:00 - 15:00)</option>
            </select>
          </div>
        </div>
        <div class="p-2.5 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-semibold">
          ✨ VIP Guests do not require ticket payment.
        </div>
      </div>

      <!-- WNA FORM (Hidden initially) -->
      <div id="form-wna" class="hidden space-y-3">
        <div>
          <label class="block text-[11px] font-semibold uppercase text-slate-600">Select Country</label>
          <select id="wna-country" class="w-full p-2.5 text-xs border rounded-lg bg-white">
            ${window.bookingApi.COUNTRY_CURRENCIES.map(c => `<option value="${c.country}" data-rate="${c.rateToIdr}" data-val="${c.ticketPriceInForeign}" data-code="${c.code}">${c.country} (${c.code})</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold uppercase text-slate-600">Amount of Foreign Visitors</label>
          <input type="number" id="wna-count" value="2" min="1" class="w-full p-2.5 text-xs border rounded-lg">
        </div>
        <div id="wna-price-box" class="p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-xs space-y-1">
          <p class="text-slate-500">Foreign Currency Value:</p>
          <p id="wna-foreign-val" class="text-base font-bold text-indigo-700">10 SGD</p>
          <p id="wna-idr-val" class="text-[11px] text-slate-600">Equivalent to IDR 118,000</p>
        </div>
      </div>

      <div class="flex justify-between items-center pt-3 border-t">
        <button id="btn-back-cat" class="px-3 py-2 border rounded-lg text-xs font-semibold">Back</button>
        <button id="btn-submit-special" class="px-5 py-2 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700">Generate Ticket</button>
      </div>
    </div>
  `;

  const tabVip = document.getElementById('tab-vip');
  const tabWna = document.getElementById('tab-wna');
  const formVip = document.getElementById('form-vip');
  const formWna = document.getElementById('form-wna');
  let activeSub = 'VIP';

  tabVip?.addEventListener('click', () => {
    activeSub = 'VIP';
    tabVip.className = 'py-2 px-4 border-b-2 border-indigo-600 font-bold text-xs text-indigo-600';
    tabWna.className = 'py-2 px-4 border-b-2 border-transparent font-medium text-xs text-slate-500 hover:text-slate-800';
    formVip.classList.remove('hidden');
    formWna.classList.add('hidden');
  });

  tabWna?.addEventListener('click', () => {
    activeSub = 'WNA';
    tabWna.className = 'py-2 px-4 border-b-2 border-indigo-600 font-bold text-xs text-indigo-600';
    tabVip.className = 'py-2 px-4 border-b-2 border-transparent font-medium text-xs text-slate-500 hover:text-slate-800';
    formWna.classList.remove('hidden');
    formVip.classList.add('hidden');
    calcWna();
  });

  const calcWna = () => {
    const sel = document.getElementById('wna-country');
    const opt = sel.options[sel.selectedIndex];
    const count = parseInt(document.getElementById('wna-count').value || 1);
    const rate = parseFloat(opt.dataset.rate);
    const foreignPrice = parseFloat(opt.dataset.val) * count;
    const totalIdr = foreignPrice * rate;

    document.getElementById('wna-foreign-val').textContent = `${foreignPrice} ${opt.dataset.code}`;
    document.getElementById('wna-idr-val').textContent = `Equivalent to IDR ${totalIdr.toLocaleString('id-ID')}`;
  };

  document.getElementById('wna-country')?.addEventListener('change', calcWna);
  document.getElementById('wna-count')?.addEventListener('input', calcWna);
  document.getElementById('btn-back-cat')?.addEventListener('click', () => renderCategorySelection(app));

  document.getElementById('btn-submit-special')?.addEventListener('click', () => {
    if (activeSub === 'VIP') {
      const inst = document.getElementById('vip-instansi').value;
      if (!inst) return alert("Please enter Instansi name!");

      renderQrPass(app, {
        ticketId: "VIP-" + Math.random().toString(36).substr(2, 6).toUpperCase(),
        category: "VIP",
        instansi: inst,
        pic: document.getElementById('vip-pic').value,
        visitorCount: document.getElementById('vip-count').value,
        session: { time: document.getElementById('vip-session-type').value, boardingTime: "15 mins prior" }
      });
    } else {
      const country = document.getElementById('wna-country').value;
      const count = parseInt(document.getElementById('wna-count').value);
      const sel = document.getElementById('wna-country');
      const opt = sel.options[sel.selectedIndex];
      const totalIdr = parseFloat(opt.dataset.val) * count * parseFloat(opt.dataset.rate);

      renderMockPayment(app, {
        category: `WNA (${country})`,
        visitorCount: count,
        session: window.bookingApi.SESSION_SLOTS[0],
        totalAmount: totalIdr
      });
    }
  });
}

// 5. MOCK PAYMENT GATEWAY SCREEN
function renderMockPayment(app, bookingPayload) {
  const container = document.getElementById('visitor-flow-container');
  if (!container) return;

  container.innerHTML = `
    <div class="space-y-4 text-center">
      <div class="inline-flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
      </div>
      <div>
        <h3 class="text-lg font-bold text-slate-900">Mock Payment Gateway</h3>
        <p class="text-xs text-slate-500">Simulating QRIS / Virtual Account Payment</p>
      </div>

      <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 text-left space-y-2 text-xs">
        <div class="flex justify-between"><span class="text-slate-500">Category:</span><span class="font-semibold">${bookingPayload.category}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Visitors:</span><span class="font-semibold">${bookingPayload.visitorCount} Person(s)</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Session:</span><span class="font-semibold">${bookingPayload.session.time}</span></div>
        <div class="flex justify-between border-t pt-2"><span class="font-bold">Total Payable:</span><span class="font-bold text-indigo-600">Rp ${bookingPayload.totalAmount.toLocaleString('id-ID')}</span></div>
      </div>

      <button id="btn-confirm-pay" class="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-emerald-600/20">
        Simulate Successful Payment
      </button>
    </div>
  `;

  document.getElementById('btn-confirm-pay')?.addEventListener('click', async () => {
    const res = await window.bookingApi.processBookingPayment(bookingPayload);
    if (res.success) {
      renderQrPass(app, res.booking);
    }
  });
}

// 6. QR TICKET CONFIRMATION PASS
function renderQrPass(app, booking) {
  const container = document.getElementById('visitor-flow-container');
  if (!container) return;

  container.innerHTML = `
    <div class="text-center space-y-4 animate-fade-in">
      <div class="inline-flex p-3 bg-emerald-100 text-emerald-600 rounded-full">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
      </div>
      <div>
        <h3 class="text-xl font-bold text-slate-900">Booking Confirmed!</h3>
        <p class="text-xs text-slate-500">Present this QR code at the entrance</p>
      </div>

      <div class="bg-white p-4 border border-slate-200 rounded-2xl shadow-inner inline-block mx-auto">
        <div id="qrcode-canvas" class="flex justify-center p-2"></div>
        <p class="text-[11px] font-mono text-slate-400 mt-2">${booking.ticketId}</p>
      </div>

      <div class="p-3 bg-slate-50 rounded-xl border text-left text-xs space-y-1.5">
        <p class="font-semibold text-slate-800">${booking.category} Ticket (${booking.visitorCount} Person)</p>
        <p class="text-slate-600">Session: <span class="font-bold text-slate-900">${booking.session.time}</span></p>
        <p class="text-indigo-600 font-semibold bg-indigo-50 p-2 rounded border border-indigo-100">
          📍 Boarding Info: QR Redeem & entry to waiting room opens at ${booking.session.boardingTime || '15 mins before session start'}.
        </p>
      </div>

      <button id="btn-finish-ticket" class="w-full py-2.5 bg-slate-900 text-white font-semibold text-xs rounded-xl">
        Done & Close
      </button>
    </div>
  `;

  setTimeout(() => {
    new QRCode(document.getElementById("qrcode-canvas"), {
      text: JSON.stringify({ id: booking.ticketId, session: booking.session.time, boarding: booking.session.boardingTime }),
      width: 140,
      height: 140
    });
  }, 100);

  document.getElementById('btn-finish-ticket')?.addEventListener('click', () => {
    document.getElementById('visitor-modal')?.classList.add('hidden');
  });
}