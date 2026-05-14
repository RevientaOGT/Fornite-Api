export async function getSkins() {
  const url = "https://fortnite-api.com/v2/cosmetics/br";
  try {
    const response = await fetch(url);
    const json = await response.json();
    return json.data;
  } catch (error) {
    console.error("Error al pedir la API:", error);
    return [];
  }
}