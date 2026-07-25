import { initLanding } from './components/landing.js';
import { initLogin } from './components/login.js';
import { initDirectory } from './components/directory.js';
import { initReport } from './components/report.js';
import { initBooking } from './components/booking.js';

const app = {
  state: {
    currentUser: null,
    visitor: null,
    reportQuestions: []
  },
  authHandler: typeof window.loginUser === 'function'
    ? window.loginUser
    : async (email, password) => {
        if (email === 'tek1@company.com' && password === '123') {
          return {
            success: true,
            user: { id: 1, name: 'Demo User', email, role: 'Manager' }
          };
        }
        return { success: false, message: 'Invalid email or password. Try demo credentials.' };
      },
  employeeLoader: typeof window.fetchEmployees === 'function' ? window.fetchEmployees : async () => [],
  reportSubmitter: typeof window.submitDailyReport === 'function' ? window.submitDailyReport : async () => ({ success: false, message: 'Report service is unavailable.' }),
  populateRememberedUser: null,
  renderDirectoryView: null,
  renderReportView: null,
  showLogin() {
    const landingScreen = document.getElementById('landing-screen');
    const loginScreen = document.getElementById('login-screen');
    landingScreen?.classList.add('hidden');
    loginScreen?.classList.remove('hidden');
    this.populateRememberedUser?.();
  },
  showAppShell() {
    const loginScreen = document.getElementById('login-screen');
    const appShell = document.getElementById('app-shell');
    loginScreen?.classList.add('hidden');
    appShell?.classList.remove('hidden');
    this.switchNav('directory', this.renderDirectoryView);
  },
  switchNav(viewName, renderFn) {
    document.querySelectorAll('.nav-link').forEach((btn) => {
      btn.classList.remove('bg-indigo-600', 'text-white');
      btn.classList.add('hover:bg-slate-800', 'text-slate-400');
    });

    const activeBtn = viewName === 'directory'
      ? document.getElementById('nav-directory')
      : document.getElementById('nav-report');

    if (activeBtn) {
      activeBtn.classList.add('bg-indigo-600', 'text-white');
      activeBtn.classList.remove('hover:bg-slate-800', 'text-slate-400');
    }

    renderFn?.();
  }
};

// Initialize modules
initLanding(app);
initLogin(app);
initDirectory(app);
initReport(app);
initBooking(app);

document.getElementById('nav-directory')?.addEventListener('click', () => app.switchNav('directory', app.renderDirectoryView));
document.getElementById('nav-report')?.addEventListener('click', () => app.switchNav('report', app.renderReportView));

window.app = app;