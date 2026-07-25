export function initLogin(app) {
  const loginForm = document.getElementById('login-form');
  const loginError = document.getElementById('login-error');
  const loginBtn = document.getElementById('login-btn');
  const togglePasswordBtn = document.getElementById('toggle-password-btn');
  const passwordInput = document.getElementById('password');
  const rememberMeCheckbox = document.getElementById('remember-me');
  const logoutBtn = document.getElementById('logout-btn');
  const userDisplayName = document.getElementById('user-display-name');
  const loginScreen = document.getElementById('login-screen');
  const appShell = document.getElementById('app-shell');

  function populateRememberedUser() {
    const savedEmail = localStorage.getItem('ops_remembered_email');
    const emailInput = document.getElementById('email');
    if (savedEmail && emailInput && rememberMeCheckbox) {
      emailInput.value = savedEmail;
      rememberMeCheckbox.checked = true;
    }
  }

  app.populateRememberedUser = populateRememberedUser;

  togglePasswordBtn?.addEventListener('click', () => {
    const isPassword = passwordInput?.getAttribute('type') === 'password';
    passwordInput?.setAttribute('type', isPassword ? 'text' : 'password');
  });

  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError?.classList.add('hidden');
    if (loginBtn) loginBtn.innerHTML = '<span>Signing in...</span>';

    const emailInput = document.getElementById('email');
    const email = emailInput ? emailInput.value : '';
    const password = passwordInput ? passwordInput.value : '';

    const result = await app.authHandler(email, password);

    if (result.success) {
      app.state.currentUser = result.user;

      if (rememberMeCheckbox?.checked) {
        localStorage.setItem('ops_remembered_email', email);
      } else {
        localStorage.removeItem('ops_remembered_email');
      }

      if (userDisplayName) userDisplayName.textContent = app.state.currentUser.name;
      app.showAppShell();
    } else {
      if (loginError) {
        loginError.textContent = result.message;
        loginError.classList.remove('hidden');
      }
      if (loginBtn) loginBtn.innerHTML = '<span>Sign In</span>';
    }
  });

  logoutBtn?.addEventListener('click', () => {
    app.state.currentUser = null;
    appShell?.classList.add('hidden');
    loginScreen?.classList.remove('hidden');
    loginForm?.reset();
    app.populateRememberedUser();
    if (loginBtn) loginBtn.innerHTML = '<span>Sign In</span>';
  });
}
