import api from "./api";

export const invitationService = {
  async getInvitations() {
    try {
      const response = await api.get("/invitation");
      return response.data.data;
    } catch (err) {
      console.error("Error fetching invitations:", err);
      throw err;
    }
  },

  async getInvitationById(id) {
    try {
      // Backend does not have a GET /invitation/:id route yet, so we filter from all.
      const response = await api.get("/invitation");
      const invitations = response.data.data;
      const invite = invitations.find((i) => i._id === id);
      if (!invite) throw new Error("Invitation not found");
      return invite;
    } catch (err) {
      console.error(`Error fetching invitation ${id}:`, err);
      throw err;
    }
  },

  async createInvitation(templateId, occasion, eventDetails, images, music) {
    try {
      const response = await api.post("/invitation", {
        templateId,
        occasion,
        eventDetails,
        images: images || [],
        music: music || null,
        status: "Draft",
        paymentStatus: "Pending",
        deployedUrl: ""
      });
      return response.data.data;
    } catch (err) {
      console.error("Error creating invitation:", err);
      throw err;
    }
  },

  async updateInvitation(id, updates) {
    try {
      const response = await api.put(`/invitation/${id}`, updates);
      return response.data.data;
    } catch (err) {
      console.error(`Error updating invitation ${id}:`, err);
      throw err;
    }
  },

  async deleteInvitation(id) {
    try {
      const response = await api.delete(`/invitation/${id}`);
      return response.data;
    } catch (err) {
      console.error(`Error deleting invitation ${id}:`, err.response.data);
      throw err;
    }
  },

  async processPayment(id) {
    try {
      const updates = {
        paymentStatus: "Paid",
        status: "Published",
        deployedUrl: `/invitations/${id}`
      };
      const response = await api.put(`/invitation/${id}/payment`, updates);
      return response.data.data;
    } catch (err) {
      console.error(`Error processing payment for ${id}:`, err);
      throw err;
    }
  }
};
