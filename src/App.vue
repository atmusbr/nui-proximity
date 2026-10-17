<script setup>
import { ref } from "vue";
import ProximityMarkers from "@components/ProximityMarkers.vue";
import { useNuiEvent } from "@composables/useNuiEvent";

const payload = ref([]);

useNuiEvent("update", (data) => {
  payload.value = Array.isArray(data) ? data : [];
});
</script>

<template>
  <ProximityMarkers :items="payload" />
</template>
