import axios from "axios";

const FORTNITE_API_URL = "https://fortnite-api.com/v2/cosmetics"; 
const API_KEY = "TU_API_KEY_AQUI";

export async function getSkinDestacada() {
  try {
    const res = await axios.get(FORTNITE_API_URL, {
      headers: { "x-api-key": API_KEY }
    });
    const items = res.data?.data?.items;
    if (!items || items.length === 0) return null;
    const skin = items[0];
    return {
      name: skin.name,
      price: skin.price || "N/A",
      rarity: skin.rarity || "Desconocida",
      images: {
        icon: skin.images?.icon || ""
      }
    };
  } catch (error) {
    console.error("Error en getSkinDestacada:", error);
    return null;
  }
}