const API_URL = "https://demohotelsapi.pythonanywhere.com/hotels/";

export async function getHotels() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch hotels");
  }

  const result = await response.json();

  return result.data;
}