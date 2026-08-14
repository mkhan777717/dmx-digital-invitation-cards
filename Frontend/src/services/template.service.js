import api from "./api";

export const templateService = {
  async getTemplates() {
    try {
      const response = await api.get("/templates");
      return response.data.data;
    } catch (err) {
      console.error("Failed to fetch templates:", err);
      throw err;
    }
  },

  async getTemplateById(id) {
    try {
      const response = await api.get(`/template/${id}`);
      return response.data.data;
    } catch (err) {
      console.error(`Failed to fetch template ${id}:`, err);
      throw err;
    }
  }
};
