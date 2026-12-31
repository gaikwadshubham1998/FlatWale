const API_BASE = (window.FLATWALE_CONFIG && window.FLATWALE_CONFIG.apiBaseUrl)
  ? window.FLATWALE_CONFIG.apiBaseUrl
  : (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? (window.location.port === '5500' ? 'http://localhost:8080' : window.location.origin)
      : (window.location.hostname.endsWith('onrender.com') ? window.location.origin : 'https://flatwale-platform.onrender.com'));
const AUTH_KEY='flatwale-admin-auth';
const form=document.getElementById('adminLoginForm');
const status=document.getElementById('adminLoginStatus');
const button=document.getElementById('loginButton');

if(sessionStorage.getItem(AUTH_KEY)) {
  window.location.replace('admin.html');
}

form.addEventListener('submit',async event=>{
  event.preventDefault();
  const username=document.getElementById('adminUsername').value.trim();
  const password=document.getElementById('adminPassword').value;
  const authorization=`Basic ${btoa(`${username}:${password}`)}`;
  button.disabled=true;
  status.textContent='Signing in...';
  status.className='admin-login-status';
  try {
    const response=await fetch(`${API_BASE}/api/auth/login`,{
      headers:{Authorization:authorization}
    });
    if(!response.ok)throw new Error(response.status===401 ? 'Incorrect username or password.' : `Login failed (${response.status})`);
    await response.json();
    sessionStorage.setItem(AUTH_KEY,authorization);
    sessionStorage.setItem('flatwale-admin-user',username);
    status.textContent='Login successful. Opening admin dashboard...';
    status.className='admin-login-status is-success';
    window.location.replace('admin.html');
  } catch(error) {
    status.textContent=error.message;
    status.className='admin-login-status is-error';
  } finally {
    button.disabled=false;
  }
});

const resetForm = document.getElementById('adminResetForm');
const resetStatus = document.getElementById('adminResetStatus');
const resetBtn = document.getElementById('resetSubmitBtn');

document.getElementById('toggleResetFormBtn').addEventListener('click', () => {
  form.hidden = true;
  resetForm.hidden = false;
  resetStatus.textContent = '';
});

document.getElementById('backToLoginBtn').addEventListener('click', () => {
  resetForm.hidden = true;
  form.hidden = false;
  status.textContent = '';
});

resetForm.addEventListener('submit', async event => {
  event.preventDefault();
  const username = document.getElementById('resetUsername').value.trim();
  const masterPassword = document.getElementById('resetMasterPassword').value;
  const newPassword = document.getElementById('resetNewPassword').value;
  const confirmPassword = document.getElementById('resetConfirmPassword').value;

  if (newPassword !== confirmPassword) {
    resetStatus.textContent = 'New password and confirmation do not match.';
    resetStatus.className = 'admin-login-status is-error';
    return;
  }

  resetBtn.disabled = true;
  resetStatus.textContent = 'Verifying master password...';
  resetStatus.className = 'admin-login-status';

  try {
    const res = await fetch(`${API_BASE}/api/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, masterPassword, newPassword, confirmPassword })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || data.message || `Reset failed (${res.status})`);
    resetStatus.textContent = data.message || 'Password reset! Signing you in...';
    resetStatus.className = 'admin-login-status is-success';
    document.getElementById('adminUsername').value = username;
    document.getElementById('adminPassword').value = newPassword;
    setTimeout(() => {
      resetForm.hidden = true;
      form.hidden = false;
      resetForm.reset();
    }, 1200);
  } catch (err) {
    resetStatus.textContent = err.message;
    resetStatus.className = 'admin-login-status is-error';
  } finally {
    resetBtn.disabled = false;
  }
});
