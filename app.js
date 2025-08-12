// Configura tu proyecto de Supabase
const { createClient } = supabase;
const supabaseUrl = "https://tmqdovrymvjiurrhwkav.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRtcWRvdnJ5bXZqaXVycmh3a2F2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NDk0NzAyMiwiZXhwIjoyMDcwNTIzMDIyfQ.cA_Nrrw3ED5iMvoNcwgE3dbUua_UOfI-oA81Yuk9ldI";
const supabaseClient = createClient(supabaseUrl, supabaseKey);

// LOGIN
async function login() {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error) {
    alert("Error al iniciar sesión: " + error.message);
    return;
  }

  // Obtener rol del usuario
  const { data: perfil } = await supabaseClient
    .from("users")
    .select("role")
    .eq("email", email)
    .single();

  if (perfil.role === "admin") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "alumno.html";
  }
}

// REGISTRO
async function register() {
  const nombre = document.getElementById("reg-nombre").value;
  const email = document.getElementById("reg-email").value;
  const password = document.getElementById("reg-password").value;
  const role = document.getElementById("reg-role").value;

  const { data, error } = await supabaseClient.auth.signUp({
    email, password
  });

  if (error) {
    alert("Error al registrarse: " + error.message);
    return;
  }

  // Insertar datos en tabla users
  await supabaseClient.from("users").insert([
    { email, nombre, role }
  ]);

  alert("Cuenta creada. Ya puedes iniciar sesión.");
}
