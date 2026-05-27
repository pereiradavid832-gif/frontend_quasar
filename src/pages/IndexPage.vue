<template>
  <q-page class="flex flex-center bg-grey-2">

    <div class="text-center">

      <!-- IMAGEN -->
      <img
        src="../assets/auto.jpg"
        alt="Sistema ESP32"
        style="width: 350px; border-radius: 15px;"
      />

      <!-- TITULO -->
      <h3 class="text-primary q-mt-md">
        Sistema de Automatización Vehicular
      </h3>

      <!-- TEXTO -->
      <p class="text-grey-8" style="max-width: 600px;">
        Proyecto basado en ESP32 controlado mediante aplicación móvil
        desarrollada en Flutter para vehículos de 4 ruedas.
      </p>

      <!-- BOTON -->
      <q-btn
        color="primary"
        label="Cargar Usuarios"
        class="q-mt-md"
      />

    </div>

  </q-page>
</template>

<script setup>
</script>