let INITIAL_SERIES = {};
let INITIAL_RARITIES = {};
let CURRENT_LIST = [];

const REAL_PRICES = [800, 1200, 1500, 2000];

async function getAllSkins() {
  try {
    const res = await fetch("https://fortnite-api.com/v2/cosmetics/br");
    const json = await res.json();
    if (!json.data) return [];
    return json.data.filter(item => item.type?.value === "outfit");
  } catch (e) {
    console.error("Error cargando cosméticos:", e);
    return [];
  }
}

const RARITY_COLORS = {
  legendary: "#FF9B3D",
  epic: "#B04DFF",
  rare: "#4A7CFF",
  uncommon: "#5DBB63"
};

const SERIES_COLORS = {
  marvel: "#C53334",
  icon: "#52E0FF",
  frozen: "#7FDBFF",
  gaming: "#3D7CFF",
  dc: "#5475A8",
  starwars: "#1E3A8A",
  lava: "#FF6A00",
  shadow: "#3A3A3A",
  slurp: "#00CFCF",
  dark: "#D100FF"
};

const RARITY_PRICES = {
  legendary: 2000,
  epic: 1500,
  rare: 1200,
  uncommon: 800
};

const SERIES_PRICES = {
  marvel: 1500,
  icon: 1500,
  frozen: 1500,
  gaming: 1500,
  dc: 1500,
  starwars: 1500,
  lava: 1500,
  shadow: 1500,
  slurp: 1500,
  dark: 1500
};

function getSeriesKey(skin) {
  if (!skin.series) return null;
  const raw = `${skin.series.backendValue || ""} ${skin.series.value || ""} ${skin.series.displayValue || ""}`.toLowerCase();
  if (raw.includes("marvel")) return "marvel";
  if (raw.includes("icon")) return "icon";
  if (raw.includes("frozen")) return "frozen";
  if (raw.includes("gaming")) return "gaming";
  if (raw.includes("dc")) return "dc";
  if (raw.includes("star")) return "starwars";
  if (raw.includes("lava")) return "lava";
  if (raw.includes("shadow")) return "shadow";
  if (raw.includes("slurp")) return "slurp";
  if (raw.includes("dark")) return "dark";
  return null;
}

function renderSkinCard(skin, container, color) {
  let img =
    skin.images?.icon ||
    skin.images?.smallIcon ||
    "https://image.fnbr.co/outfit/5dcd2f1b7fbc5b0a3f2b1c2c/icon.png";
  const season = skin.introduction?.chapter
    ? `C${skin.introduction.chapter} S${skin.introduction.season}`
    : "No disponible";
  const serie = getSeriesKey(skin);
  const price =
    SERIES_PRICES[serie] ||
    RARITY_PRICES[skin.rarity?.value] ||
    0;
  container.innerHTML = `
    <div class="skin-card">
      <div class="skin-row">
        <div class="skin-box" style="background:${color}">
          <img src="${img}" class="skin-icon">
        </div>
        <div class="skin-info">
          <h2 class="skin-title">${skin.name}</h2>
          <p>Precio: ${price} paVos</p>
          <p>Temporada: ${season}</p>
        </div>
      </div>
    </div>
  `;
}

async function cargarSkins() {
  const all = await getAllSkins();
  const seriesTargets = {
    marvel: "series-marvel",
    icon: "series-icon",
    frozen: "series-frozen",
    gaming: "series-gaming",
    dc: "series-dc",
    starwars: "series-starwars",
    lava: "series-lava",
    shadow: "series-shadow",
    slurp: "series-slurp",
    dark: "series-dark"
  };
  for (const key in seriesTargets) {
    const cont = document.getElementById(seriesTargets[key]);
    const skins = all.filter(s => getSeriesKey(s) === key).slice(0, 5);
    INITIAL_SERIES[key] = skins;
    skins.forEach(s => {
      const div = document.createElement("div");
      renderSkinCard(s, div, SERIES_COLORS[key]);
      cont.appendChild(div);
    });
  }
  const rarityTargets = {
    legendary: "rarity-legendary",
    epic: "rarity-epic",
    rare: "rarity-rare",
    uncommon: "rarity-uncommon"
  };
  for (const key in rarityTargets) {
    const cont = document.getElementById(rarityTargets[key]);
    const skins = all.filter(s => s.rarity?.value === key).slice(0, 5);
    INITIAL_RARITIES[key] = skins;

    skins.forEach(s => {
      const div = document.createElement("div");
      renderSkinCard(s, div, RARITY_COLORS[key]);
      cont.appendChild(div);
    });
  }
  CURRENT_LIST = [
    ...Object.values(INITIAL_SERIES).flat(),
    ...Object.values(INITIAL_RARITIES).flat()
  ];
  const minSlider = document.getElementById("price-min");
  const maxSlider = document.getElementById("price-max");
  minSlider.min = 0;
  minSlider.max = REAL_PRICES.length - 1;
  maxSlider.min = 0;
  maxSlider.max = REAL_PRICES.length - 1;
  minSlider.value = 0;
  maxSlider.value = REAL_PRICES.length - 1;
  updatePriceLabels();
}

function applySearch(list) {
  const text = document.getElementById("skin-search").value.toLowerCase().trim();
  if (!text) return list;
  return list.filter(s => s.name.toLowerCase().includes(text));
}

function applySeriesRarityFilter(list) {
  const type = document.getElementById("skin-filter").value;
  const value = document.getElementById("skin-filter-value").value;
  if (type === "all") return list;
  if (type === "series") {
    if (value === "default") return Object.values(INITIAL_SERIES).flat();
    return INITIAL_SERIES[value] || [];
  }
  if (type === "rarity") {
    if (value === "default") return Object.values(INITIAL_RARITIES).flat();
    return INITIAL_RARITIES[value] || [];
  }
  return list;
}

function updatePriceLabels() {
  let minIndex = parseInt(document.getElementById("price-min").value);
  let maxIndex = parseInt(document.getElementById("price-max").value);
  if (minIndex > maxIndex) {
    const temp = minIndex;
    minIndex = maxIndex;
    maxIndex = temp;
    document.getElementById("price-min").value = minIndex;
    document.getElementById("price-max").value = maxIndex;
  }
  document.getElementById("price-min-label").textContent = REAL_PRICES[minIndex] + " paVos";
  document.getElementById("price-max-label").textContent = REAL_PRICES[maxIndex] + " paVos";
}

function applyExactPriceFilter(list) {
  const minIndex = parseInt(document.getElementById("price-min").value);
  const maxIndex = parseInt(document.getElementById("price-max").value);
  const minPrice = REAL_PRICES[minIndex];
  const maxPrice = REAL_PRICES[maxIndex];
  if (minIndex === maxIndex) {
    return list.filter(s => {
      const serie = getSeriesKey(s);
      const price = SERIES_PRICES[serie] || RARITY_PRICES[s.rarity?.value];
      return price === minPrice;
    });
  }
  return list.filter(s => {
    const serie = getSeriesKey(s);
    const price = SERIES_PRICES[serie] || RARITY_PRICES[s.rarity?.value];
    return price >= minPrice && price <= maxPrice;
  });
}

function hideInitialSections() {
  document.querySelectorAll(".default-skins").forEach(sec => {
    sec.style.display = "none";
  });
}

function showInitialSections() {
  document.querySelectorAll(".default-skins").forEach(sec => {
    sec.style.display = "grid";
  });
}

function updateResults() {
  hideInitialSections();
  const cont = document.getElementById("skins-filtradas");
  cont.innerHTML = "";
  let list = CURRENT_LIST.slice();
  list = applySeriesRarityFilter(list);
  list = applySearch(list);
  list = applyExactPriceFilter(list);
  list.forEach(skin => {
    const div = document.createElement("div");
    const serie = getSeriesKey(skin);
    const color =
      SERIES_COLORS[serie] ||
      RARITY_COLORS[skin.rarity?.value] ||
      "#4b5563";
    renderSkinCard(skin, div, color);
    cont.appendChild(div);
  });
}

function updateFilterValues(type) {
  const select = document.getElementById("skin-filter-value");
  select.innerHTML = "";
  select.style.display = "block";
  const optDefault = document.createElement("option");
  optDefault.value = "default";
  optDefault.textContent = "Por defecto";
  select.appendChild(optDefault);
  const SERIES = {
    marvel: "Marvel",
    icon: "Idolos",
    frozen: "Congelada",
    gaming: "Videojuegos",
    dc: "DC",
    starwars: "Star Wars",
    lava: "Lava",
    shadow: "Sombra",
    slurp: "Sorbete",
    dark: "Oscura"
  };
  const RARITIES = {
    legendary: "Legendaria",
    epic: "Épica",
    rare: "Rara",
    uncommon: "Poco común"
  };
  const source = type === "series" ? SERIES : RARITIES;
  for (const key in source) {
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = source[key];
    select.appendChild(opt);
  }
}

function initSeriesRarityFilter() {
  const filterType = document.getElementById("skin-filter");
  const filterValue = document.getElementById("skin-filter-value");
  filterType.addEventListener("change", () => {
    const type = filterType.value;
    if (type === "all") {
      filterValue.style.display = "none";
      updateResults();
      return;
    }
    updateFilterValues(type);
    updateResults();
  });
  filterValue.addEventListener("change", updateResults);
}

function initButtons() {
  document.getElementById("apply-filters").addEventListener("click", updateResults);
  document.getElementById("reset-filters").addEventListener("click", () => {
    document.getElementById("skin-search").value = "";
    document.getElementById("skin-filter").value = "all";
    document.getElementById("skin-filter-value").style.display = "none";
    document.getElementById("price-min").value = 0;
    document.getElementById("price-max").value = REAL_PRICES.length - 1;
    updatePriceLabels();
    document.getElementById("skins-filtradas").innerHTML = "";
    showInitialSections();
  });
}

function initLiveSearch() {
  document.getElementById("skin-search").addEventListener("input", updateResults);
  document.getElementById("price-min").addEventListener("input", () => {
    updatePriceLabels();
    updateResults();
  });
  document.getElementById("price-max").addEventListener("input", () => {
    updatePriceLabels();
    updateResults();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  cargarSkins();
  initButtons();
  initLiveSearch();
  initSeriesRarityFilter();
});