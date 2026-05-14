import { defineStore } from "pinia";
import { UserService } from "../services/UserService";

export const useUserStore = defineStore("user", {
  state: () => ({
    reservas: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchReservas() {
      this.loading = true;
      this.error = null;
      try {
        const res = await UserService.getAll();
        this.reservas = res.data || [];
      } catch (err) {
        console.error("Error cargando reservas:", err);
        this.error = "No se pudieron cargar las reservas";
      }
      this.loading = false;
    },
    async addReserva(reserva) {
      try {
        const res = await UserService.create(reserva);
        if (res?.data) this.reservas.push(res.data);
      } catch (err) {
        console.error("Error creando reserva:", err);
      }
    },
    async deleteReserva(id) {
      try {
        await UserService.delete(id);
        this.reservas = this.reservas.filter(r => r.id !== id);
      } catch (err) {
        console.error("Error eliminando reserva:", err);
      }
    },
    async updateReserva(id, data) {
      try {
        const res = await UserService.update(id, data);
        const i = this.reservas.findIndex(r => r.id === id);
        if (i !== -1 && res?.data) this.reservas[i] = res.data;
      } catch (err) {
        console.error("Error actualizando reserva:", err);
      }
    }
  }
});