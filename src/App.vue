<template>
  <RouterView />
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { setTawkVisible } from './lib/tawk'

// Tawk.to live chat: on the three audience pages (companies = home, schools, hospitals).
const CHAT_PAGES = new Set(['home', 'schools', 'hospitals'])
const route = useRoute()
watch(() => route.name, (name) => setTawkVisible(CHAT_PAGES.has(String(name))), { immediate: true })
</script>
