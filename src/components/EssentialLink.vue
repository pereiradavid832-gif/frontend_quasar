<template>
  <q-item
    clickable
    v-ripple
    :to="link"
    exact
  >

    <!-- ICONO -->
    <q-item-section avatar>
      <q-icon :name="icon" />
    </q-item-section>

    <!-- TEXTO -->
    <q-item-section>
      <q-item-label>
        {{ title }}
      </q-item-label>

      <q-item-label caption>
        {{ caption }}
      </q-item-label>
    </q-item-section>

  </q-item>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  caption: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    required: true
  },
  link: {
    type: String,
    required: true
  }
})
</script>