// 替換為你的 Google Apps Script Web App URL
const GAS_URL = "https://script.google.com/macros/s/AKfycbz4btQCfPwZnLudAgsv6hHnvlLanOxHeJYA0TSQvQmI44U6qwUf4XR-Gs5MWQOnzzPauQ/exec";

export const fetchDatabase = async () => {
  try {
    const response = await fetch(GAS_URL);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
};

export const syncDatabase = async (fullState) => {
  try {
    const response = await fetch(GAS_URL, {
      method: "POST",
      body: JSON.stringify(fullState),
      headers: { "Content-Type": "text/plain;charset=utf-8" },
    });
    return await response.json();
  } catch (error) {
    console.error("Error syncing data:", error);
    return { success: false };
  }
};
