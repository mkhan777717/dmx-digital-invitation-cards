import axios from "axios";
import api from "./api"; // To get credentials/headers, but we'll use a different base URL

const UPLOAD_URL = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '/upload') : "http://localhost:5000/upload";

export const uploadService = {
  async uploadImage(file) {
    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await axios.post(`${UPLOAD_URL}/image`, formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      return response.data.image; // { url, publicId }
    } catch (err) {
      console.error("Upload failed:", err);
      throw err;
    }
  }
};
