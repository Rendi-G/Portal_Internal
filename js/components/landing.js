export function initLanding(app) {
  const landingScreen = document.getElementById('landing-screen');
  const loginScreen = document.getElementById('login-screen');
  const goToLoginBtn = document.getElementById('go-to-login-btn');
  const backToLandingBtn = document.getElementById('back-to-landing-btn');

  goToLoginBtn?.addEventListener('click', () => {
    landingScreen?.classList.add('hidden');
    loginScreen?.classList.remove('hidden');
    app.showLogin();
  });

  backToLandingBtn?.addEventListener('click', () => {
    loginScreen?.classList.add('hidden');
    landingScreen?.classList.remove('hidden');
  });
}
