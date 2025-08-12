// Inicializa Supabase con tus datos
const supabaseUrl = "https://tmqdovrymvjiurrhwkav.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRtcWRvdnJ5bXZqaXVycmh3a2F2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5NDcwMjIsImV4cCI6MjA3MDUyMzAyMn0.kVVhF8fwMOhAm30hkGXCncekZKNszYvDB6m8FCTQq-Y";
const supabase = supabase.createClient(supabaseUrl, supabaseKey);

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const goRegister = document.getElementById("goRegister");
  const goLogin = document.getElementById("goLogin");
  const regMessage = document.getElementById('regMessage');
  const registerCard = document.getElementById('registerCard');
  const loginCard = document.getElementById('loginCard');
  const loginMessage = document.getElementById('loginMessage');

  // Mostrar formulario registro
  goRegister.addEventListener("click", (e) => {
    e.preventDefault();
    loginCard.classList.add("hidden");
    registerCard.classList.remove("hidden");
  });

  // Mostrar formulario login
  goLogin.addEventListener("click", (e) => {
    e.preventDefault();
    registerCard.classList.add("hidden");
    loginCard.classList.remove("hidden");
  });

  function showMessage(el, text, type = 'success') {
    el.textContent = text;
    el.className = 'form-message ' + (type === 'error' ? 'error' : 'success');
    el.style.display = 'block';
    el.style.opacity = '1';

    setTimeout(() => {
      el.style.opacity = '0';
      setTimeout(() => {
        el.className = 'form-message';
        el.style.display = 'none';
      }, 300);
    }, 3000);
  }

  // Registro con Supabase
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const password = document.getElementById('regPassword').value;

    if (!email || !password) {
      showMessage(regMessage, 'Llena todos los campos.', 'error');
      return;
    }

    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
      showMessage(regMessage, error.message, 'error');
    } else {
      showMessage(regMessage, 'Cuenta creada. Revisa tu correo para confirmar.');
      registerForm.reset();

      setTimeout(() => {
        registerCard.classList.add('hidden');
        loginCard.classList.remove('hidden');
        document.getElementById('email').value = email;
        document.getElementById('password').focus();
        showMessage(loginMessage, 'Cuenta creada. Inicia sesión con tu correo.');
      }, 2000);
    }
  });

  // Login con Supabase
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;

    if (!email || !password) {
      showMessage(loginMessage, 'Ingresa correo y contraseña.', 'error');
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      showMessage(loginMessage, error.message, 'error');
    } else {
      showMessage(loginMessage, `¡Bienvenido!`);
      // Aquí redirige a tu dashboard o página principal
      setTimeout(() => {
        alert('Login exitoso con Supabase (demo). Aquí redirigirías al dashboard.');
      }, 700);
    }
  });

});
