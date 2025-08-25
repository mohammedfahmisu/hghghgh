function login(){
  const user=document.getElementById('username').value;
  const pass=document.getElementById('password').value;
  if(user==='admin' && pass==='admin123'){
    document.getElementById('login-screen').style.display='none';
    document.getElementById('app').style.display='flex';
  } else {
    document.getElementById('login-error').innerText='❌ بيانات الدخول غير صحيحة';
  }
}
function showTab(tabId){
  document.querySelectorAll('.tab').forEach(tab=>tab.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
}
