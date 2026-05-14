document.addEventListener("DOMContentLoaded", () => {
  const btnEstadisticas = document.getElementById("btn-estadisticas");
  const btnVolver = document.getElementById("volver-skins");
  const vistaSkins = document.getElementById("vista-skins");
  const vistaEstadisticas = document.getElementById("vista-estadisticas");

  btnEstadisticas.addEventListener("click", () => {
    vistaSkins.style.display = "none";
    vistaEstadisticas.style.display = "block";
    cargarEstadisticas();
  });
  btnVolver.addEventListener("click", () => {
    vistaEstadisticas.style.display = "none";
    vistaSkins.style.display = "block";
  });
});

const SKINS_STATS = [
  {
    nombre: "Midas",
    precio: 2000,
    rareza: "legendaria",
    serie: "oro",
    compradas: 520000,
    usadas: 410000,
    valoracion: 4.9,
    exclusividad: 3,
    gratis: false,
    popularidad: 98
  },
  {
    nombre: "Palito de pescado",
    precio: 1200,
    rareza: "epica",
    serie: "idolos",
    compradas: 480000,
    usadas: 390000,
    valoracion: 4.7,
    exclusividad: 1,
    gratis: false,
    popularidad: 95
  },
  {
    nombre: "Asaltante Renegada",
    precio: 1200,
    rareza: "rara",
    serie: "ninguna",
    compradas: 90000,
    usadas: 70000,
    valoracion: 4.8,
    exclusividad: 10,
    gratis: false,
    popularidad: 92
  },
  {
    nombre: "Jonesy",
    precio: 0,
    rareza: "comun",
    serie: "ninguna",
    compradas: 0,
    usadas: 250000,
    valoracion: 4.2,
    exclusividad: 0,
    gratis: true,
    popularidad: 80
  },
  {
    nombre: "Spider-Man 2099",
    precio: 1500,
    rareza: "marvel",
    serie: "marvel",
    compradas: 300000,
    usadas: 260000,
    valoracion: 4.6,
    exclusividad: 2,
    gratis: false,
    popularidad: 90
  }
];

function cargarEstadisticas() {
  generarPodio();
  generarOrdenacion();
  generarGraficas();
}

function generarPodio() {
  const filtro = document.getElementById("podio-filtro").value;
  const orden = {
    compradas: s => -s.compradas,
    usadas: s => -s.usadas,
    mejor: s => -s.valoracion,
    peor: s => s.valoracion,
    exclusivas: s => -s.exclusividad
  };
  const lista = [...SKINS_STATS].sort((a, b) => orden[filtro](a) - orden[filtro](b));
  document.getElementById("podio-lista").innerHTML = lista.map((s, i) => `
    <div class="skin-card">
      <h2>${i + 1}. ${s.nombre}</h2>
      <p>Compradas: ${s.compradas.toLocaleString()}</p>
      <p>Usadas: ${s.usadas.toLocaleString()}</p>
      <p>Valoración: ${s.valoracion} ⭐</p>
      <p>Exclusividad: ${s.exclusividad}/10</p>
    </div>
  `).join("");
}

document.getElementById("podio-filtro").addEventListener("change", generarPodio);

function generarOrdenacion() {
  const filtro = document.getElementById("ordenar-filtro").value;
  const orden = {
    az: (a, b) => a.nombre.localeCompare(b.nombre),
    za: (a, b) => b.nombre.localeCompare(a.nombre),
    precio: (a, b) => a.precio - b.precio,
    populares: (a, b) => b.popularidad - a.popularidad,
    gratis: (a, b) => (a.gratis === b.gratis ? 0 : a.gratis ? -1 : 1)
  };
  const lista = [...SKINS_STATS].sort(orden[filtro]);
  document.getElementById("ordenar-lista").innerHTML = lista.map(s => `
    <div class="skin-card">
      <h2>${s.nombre}</h2>
      <p>Precio: ${s.precio === 0 ? "Gratis" : s.precio + " paVos"}</p>
      <p>Popularidad: ${s.popularidad}%</p>
      <p>Rareza: ${s.rareza}</p>
    </div>
  `).join("");
}

document.getElementById("ordenar-filtro").addEventListener("change", generarOrdenacion);

function generarGraficas() {
  const ctxPie = document.getElementById("grafica-rareza");
  const ctxBar = document.getElementById("grafica-anual");
  const ctxLine = document.getElementById("grafica-lineas");
  if (!ctxPie || !ctxBar || !ctxLine) return;
  const rarezaUsos = {
    epica: 0,
    legendaria: 0,
    rara: 0,
    común: 0,
    marvel: 0
  };
  SKINS_STATS.forEach(s => {
    if (rarezaUsos[s.rareza] !== undefined) {
      rarezaUsos[s.rareza] += s.usadas;
    }
  });
  new Chart(ctxPie, {
    type: "pie",
    data: {
      labels: Object.keys(rarezaUsos),
      datasets: [{
        data: Object.values(rarezaUsos),
        backgroundColor: ["#B04DFF", "#FF9B3D", "#4A7CFF", "#5DBB63", "#C53334"]
      }]
    }
  });
  new Chart(ctxBar, {
    type: "bar",
    data: {
      labels: ["2017","2018","2019","2020","2021","2022","2023"],
      datasets: [{
        label: "Skins creadas",
        data: [50, 120, 200, 180, 160, 140, 100],
        backgroundColor: "#523FCF"
      }]
    }
  });
  new Chart(ctxLine, {
    type: "line",
    data: {
      labels: ["2017","2018","2019","2020","2021","2022","2023"],
      datasets: [{
        label: "Evolución skins",
        data: [50, 120, 200, 180, 160, 140, 100],
        borderColor: "#523FCF",
        fill: false
      }]
    }
  });
}