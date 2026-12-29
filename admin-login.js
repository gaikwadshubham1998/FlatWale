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
