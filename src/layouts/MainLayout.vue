<template>
  <q-layout view="lHh Lpr lFf">

    <!-- HEADER -->
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>

        <q-btn
          flat
          dense
          round
          icon="menu"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title>
          Sistema ESP32
        </q-toolbar-title>

      </q-toolbar>
    </q-header>

    <!-- DRAWER -->
    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>

        <q-item-label header>
          Menú Principal
        </q-item-label>

        <EssentialLink
          v-for="link in linksList"
          :key="link.title"
          v-bind="link"
        />

      </q-list>
    </q-drawer>

    <!-- CONTENIDO -->
    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import EssentialLink from 'components/EssentialLink.vue'

const leftDrawerOpen = ref(false)

function toggleLeftDrawer () {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

const linksList = [
  {
    title: 'Inicio',
    caption: 'Página principal',
    icon: 'home',
    link: '/'
  },
  {
    title: 'Usuarios',
    caption: 'Gestión de usuarios',
    icon: 'people',
    link: '/usuarios'
  },
  {
    title: 'Vehículos',
    caption: 'Control vehicular',
    icon: 'directions_car',
    link: '/vehiculos'
  },
  {
    title: 'Configuración',
    caption: 'Sistema',
    icon: 'settings',
    link: '/configuracion'
  }
]
</script>