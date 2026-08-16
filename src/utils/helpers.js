// 修正：使用更安全的 UUID 生成方式
export const generateId = () => {
  return typeof crypto !== 'undefined' && crypto.randomUUID 
    ? crypto.randomUUID() 
    : Date.now().toString(36) + Math.random().toString(36).substring(2);
};

// 修正：將圖片上傳至 ImgBB (解決 Google Sheets 儲存格容量限制)
export const uploadImageToImgBB = async (file) => {
  const API_KEY = "YOUR_IMGBB_API_KEY"; // 替換為你的 ImgBB API Key
  const formData = new FormData();
  formData.append("image", file);

  try {
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${API_KEY}`, {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    return data.data.url; // 回傳圖片的公開網址
  } catch (error) {
    console.error("Image upload failed:", error);
    return null;
  }
};
