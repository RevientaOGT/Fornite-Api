function guardarLS(clave, valor) {
  localStorage.setItem(clave, JSON.stringify(valor));
}

function leerLS(clave) {
  return JSON.parse(localStorage.getItem(clave));
}

function alerta(msg) {
  const a = document.getElementById("alerta");
  const t = document.getElementById("alerta_texto");
  if (!a || !t) return;
  t.textContent = msg;
  a.style.display = "block";
  setTimeout(() => a.style.display = "none", 3000);
}

function activarValidacionPassword(idInput) {
  const input = document.getElementById(idInput);
  if (!input) return;
  input.addEventListener("input", () => {
    const v = input.value;
    marcar("regla-longitud", v.length >= 8 && v.length <= 16);
    marcar("regla-mayuscula", /[A-Z]/.test(v));
    marcar("regla-minuscula", /[a-z]/.test(v));
    marcar("regla-numero", /[0-9]/.test(v));
    marcar("regla-especial", /[^A-Za-z0-9]/.test(v));
  });
}

function marcar(id, ok) {
  const el = document.getElementById(id);
  if (!el) return;
  if (ok) el.classList.add("ok");
  else el.classList.remove("ok");
}

function togglePassword(id, el) {
  const input = document.getElementById(id);
  if (!input) return;
  input.type = input.type === "password" ? "text" : "password";
  el.textContent = input.type === "password" ? "Ver" : "Ocultar";
}

function iniciarSesion() {
  const email = document.getElementById("login-email").value.trim();
  const pass = document.getElementById("password").value.trim();
  const usuarios = leerLS("usuarios") || [];
  const u = usuarios.find(x => x.email === email && x.pass === pass);
  if (!u) {
    alerta("Credenciales incorrectas");
    return;
  }
  guardarLS("usuario_activo", u.email);
  location.href = "home.html";
}

function registrarUsuario() {
  const email = document.getElementById("registro-email").value.trim();
  const pass = document.getElementById("registro-password").value.trim();
  if (!email || !pass) {
    alerta("Completa todos los campos");
    return;
  }
  const usuarios = leerLS("usuarios") || [];
  if (usuarios.some(x => x.email === email)) {
    alerta("El correo ya está registrado");
    return;
  }
  guardarLS("registro_temp", { email, pass });
  location.href = "registro-datos.html";
}

function guardarDatosRegistro() {
  const temp = leerLS("registro_temp");
  if (!temp) {
    alerta("Error interno");
    return;
  }
  const nombre = document.getElementById("registro-nombre").value.trim();
  const apellidos = document.getElementById("registro-apellidos").value.trim();
  const alias = document.getElementById("registro-alias").value.trim();
  if (!nombre || !apellidos || !alias) {
    alerta("Completa todos los campos");
    return;
  }
  const usuarios = leerLS("usuarios") || [];
  usuarios.push({
    email: temp.email,
    pass: temp.pass,
    nombre,
    apellidos,
    alias
  });
  guardarLS("usuarios", usuarios);
  guardarLS("usuario_activo", temp.email);
  localStorage.removeItem("registro_temp");
  location.href = "registro-ok.html";
}

function cargarPerfil() {
  const email = leerLS("usuario_activo");
  const usuarios = leerLS("usuarios") || [];
  const u = usuarios.find(x => x.email === email);
  if (!u) return;
  document.getElementById("perfil_nombre").value = u.nombre;
  document.getElementById("perfil_apellido1").value = u.apellidos;
  document.getElementById("perfil_alias").value = u.alias;
  document.getElementById("perfil_email").value = u.email;
}

function confirmarGuardarPerfil() {
  const email = leerLS("usuario_activo");
  const usuarios = leerLS("usuarios") || [];
  const u = usuarios.find(x => x.email === email);
  if (!u) return;
  u.nombre = document.getElementById("perfil_nombre").value.trim();
  u.apellidos = document.getElementById("perfil_apellido1").value.trim();
  u.alias = document.getElementById("perfil_alias").value.trim();
  guardarLS("usuarios", usuarios);
  const msg = document.getElementById("msg_ok");
  msg.textContent = "Cambios guardados correctamente";
  msg.style.display = "block";
  setTimeout(() => msg.style.display = "none", 3000);
}

function cambiarPassword() {
  const email = leerLS("usuario_activo");
  const usuarios = leerLS("usuarios") || [];
  const u = usuarios.find(x => x.email === email);
  if (!u) return;
  const nueva = document.getElementById("seguridad_pass").value.trim();
  if (!nueva) {
    alerta("Introduce una contraseña");
    return;
  }
  u.pass = nueva;
  guardarLS("usuarios", usuarios);
  alerta("Contraseña actualizada");
}

const LUGARES_Y_SITIOS = {
  "Hospital": [
    "Urgencias",
    "Radiología",
    "Pediatría",
    "Planta de habitaciones",
    "Rehabilitación",
    "Cafetería"
  ],
  "Estación de Tren": [
    "Andenes",
    "Información",
    "Sala de espera",
    "Taquillas",
    "Zona de restauración",
    "Acceso PMR"
  ],
  "Aeropuerto": [
    "Puertas de embarque",
    "Facturación",
    "Seguridad",
    "Parking",
    "Restaurantes",
    "Zona de tiendas"
  ],
  "Centro comercial": [
    "Parking",
    "Tiendas",
    "Restaurantes",
    "Escaleras mecanicas",
    "Ascensor",
    "Baños"
  ]
};

function guardarFechaHora() {
  const fecha = document.getElementById("fecha").value;
  const hora = document.getElementById("hora").value;
  if (!fecha || !hora) {
    alerta("Selecciona fecha y hora");
    return;
  }
  guardarLS("reserva_temp", { fecha, hora });
  location.href = "reservas-lugar.html";
}

function guardarLugar() {
  const lugar = document.getElementById("reservas_lugar").value;
  if (!lugar) {
    alerta("Selecciona un lugar");
    return;
  }
  const temp = leerLS("reserva_temp") || {};
  temp.lugar = lugar;
  temp.sitios = [];
  guardarLS("reserva_temp", temp);
  location.href = "reservas-sitios.html";
}

function cargarSitiosPorLugar() {
  const temp = leerLS("reserva_temp");
  if (!temp || !temp.lugar) return;
  const lugar = temp.lugar;
  const sitios = LUGARES_Y_SITIOS[lugar] || [];
  const cont = document.getElementById("contenedorSitios");
  if (!cont) return;
  cont.innerHTML = sitios
    .map(s => `
      <label class="sitio-item">
        <input type="checkbox" value="${s}" class="check-sitio">
        ${s}
      </label>
    `)
    .join("");
  const checks = [...document.querySelectorAll(".check-sitio")];
  checks.forEach(chk => {
    chk.addEventListener("change", () => {
      const seleccionados = checks.filter(c => c.checked);
      if (seleccionados.length > 3) {
        chk.checked = false;
        alerta("Solo puedes seleccionar un máximo de 3 sitios");
      }
    });
  });
}

function guardarSitios() {
  const checks = [...document.querySelectorAll("#contenedorSitios input:checked")];
  if (checks.length === 0) {
    alerta("Selecciona al menos un recorrido");
    return;
  }
  if (checks.length > 3) {
    alerta("Solo puedes seleccionar 3 sitios");
    return;
  }
  const sitios = checks.map(x => x.value);
  const temp = leerLS("reserva_temp") || {};
  temp.sitios = sitios;
  guardarLS("reserva_temp", temp);
  location.href = "ruta-final.html";
}

function cargarResumen() {
  const temp = leerLS("reserva_temp");
  if (!temp) return;
  const div = document.getElementById("resumen");
  div.innerHTML = `
    <p><b>Fecha:</b> ${temp.fecha}</p>
    <p><b>Hora:</b> ${temp.hora}</p>
    <p><b>Lugarr:</b> ${temp.lugar}</p>
    <p><b>Recorrido:</b> ${temp.sitios.join(", ")}</p>
  `;
}

function confirmarReserva() {
  const email = leerLS("usuario_activo");
  const reservas = leerLS("reservas") || [];
  const temp = leerLS("reserva_temp");
  reservas.push({
    usuario: email,
    ...temp
  });
  guardarLS("reservas", reservas);
  localStorage.removeItem("reserva_temp");
  location.href = "mis-reservas.html";
}

function cargarReservas() {
  const email = leerLS("usuario_activo");
  const reservas = leerLS("reservas") || [];
  const mias = reservas.filter(r => r.usuario === email);
  const div = document.getElementById("lista_reservas");
  if (mias.length === 0) {
    div.innerHTML = "<p>No tienes reservas.</p>";
    return;
  }
  div.innerHTML = mias
    .map((r, i) => `
      <div class="reserva-item">
        <p><b>${r.fecha}</b> - ${r.hora} - ${r.lugar}</p>
        <p>${r.sitios.join(", ")}</p>
        <button onclick="editarReserva(${i})">Editar</button>
        <button onclick="borrarReserva(${i})">Borrar</button>
      </div>
    `)
    .join("");
}

function editarReserva(i) {
  guardarLS("editar_index", i);
  location.href = "editar-reserva.html";
}

function borrarReserva(i) {
  const email = leerLS("usuario_activo");
  let reservas = leerLS("reservas") || [];
  reservas = reservas.filter((r, idx) => !(idx === i && r.usuario === email));
  guardarLS("reservas", reservas);
  location.reload();
}

function cargarEdicionReserva() {
  const email = leerLS("usuario_activo");
  const reservas = leerLS("reservas") || [];
  const i = leerLS("editar_index");
  const mias = reservas.filter(x => x.usuario === email);
  const r = mias[i];
  if (!r) return;
  document.getElementById("edit_fecha").value = r.fecha;
  document.getElementById("edit_hora").value = r.hora;
  document.getElementById("edit_lugar").value = r.lugar;
}

function guardarEdicionReserva() {
  const email = leerLS("usuario_activo");
  const reservas = leerLS("reservas") || [];
  const i = leerLS("editar_index");
  const mias = reservas.filter(r => r.usuario === email);
  const globalIndex = reservas.indexOf(mias[i]);
  reservas[globalIndex].fecha = document.getElementById("edit_fecha").value;
  reservas[globalIndex].hora = document.getElementById("edit_hora").value;
  guardarLS("reservas", reservas);
  location.href = "mis-reservas.html";
}

function cerrarSesion() {
  localStorage.removeItem("usuario_activo");
  location.href = "index.html";
}