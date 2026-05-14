<script setup>
import { onMounted } from "vue";
import { useUserStore } from "../stores/UserStore";

const store = useUserStore();

onMounted(() => {
  store.fetchReservas();
});
</script>

<template>
  <div>
    <h1>Mis reservas</h1>
    <div v-for="r in store.reservas" :key="r.id">
      <p>{{r.lugar}} - {{r.fecha}} {{r.hora}}</p>
      <button @click="store.deleteReserva(r.id)">Eliminar</button>
    </div>
  </div>
</template>