<script setup>
import { LogOut } from 'lucide-vue-next'

defineProps({
  authenticated: Boolean
})

defineEmits(['logout'])
</script>

<template>
  <header :class="authenticated ? 'dashboard-header' : 'public-header'">
    <RouterLink class="brand" to="/">Carteira</RouterLink>
    <div v-if="authenticated" class="profile-menu">
      <button class="avatar" title="Perfil">JF</button>
      <button class="profile-chevron" title="Sair" @click="$emit('logout')">
        <LogOut :size="17" />
      </button>
    </div>
  </header>
</template>
