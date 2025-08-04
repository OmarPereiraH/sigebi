<template>
  <div class="p-8">
    <h1 class="text-2xl font-bold mb-4">Registro de Servicios de Internet</h1>
    <Internetform/>
  </div>
  
</template>

<script>
import Internetform from '~/components/internetform.vue';// Usa @/ o ~/ según tu configuración

export default {
  layout: "admin", // lyaout es una plantilla que se puede usar en diferentes pantallas
  components: {
    Internetform  
  },
  methods: {
    handleFormData(data) {
      console.log('Datos recibidos en la vista:', data);
      // Enviar los datos a una API.
    }
  }
};
</script>