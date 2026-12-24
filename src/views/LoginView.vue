<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-vue-next'
import Header from '../components/Header.vue'
import { login } from '../services/authService'

const router = useRouter()
const showPassword = ref(false)
const toast = ref('')
const form = reactive({ email: '', password: '' })
const errors = reactive({})

function submit() {
  Object.keys(errors).forEach((key) => delete errors[key])
  if (!form.email) errors.email = 'Informe seu e-mail.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'E-mail invalido.'
  if (!form.password) errors.password = 'Informe sua senha.'
  if (Object.keys(errors).length) return
  try {
    login(form.email, form.password)
    router.push({ name: 'dashboard' })
  } catch (error) {
    errors.password = error.message
  }
}
</script>

<template>
  <div class="app-shell">
    <Header :authenticated="false" />
    <main class="public-page login-page">
      <section class="hero-copy">
        <p class="eyebrow">CONTROLE TOTAL</p>
        <h1>Controle total<br />da sua carteira<br />de investimentos</h1>
        <p class="hero-description">Acompanhe suas ações, compras,<br />vendas e dividendos de forma simples<br />e organizada.</p>
        <div class="laptop-art" aria-hidden="true"><div class="plant"><span></span><i></i><b></b></div><div class="laptop"><div class="laptop-screen"><div class="mini-chart"><i v-for="n in 7" :key="n" :style="{ height: `${18 + n * 8}px` }"></i></div></div><div class="laptop-base"></div></div></div>
      </section>
      <section class="auth-card">
        <h2>Acesse sua conta</h2>
        <p class="card-subtitle">Entre com seus dados para continuar</p>
        <form @submit.prevent="submit" novalidate>
          <label class="field" :class="{ invalid: errors.email }"><Mail :size="22" /><input v-model="form.email" type="email" placeholder="E-mail" /></label>
          <small v-if="errors.email" class="error">{{ errors.email }}</small>
          <label class="field" :class="{ invalid: errors.password }"><LockKeyhole :size="22" /><input v-model="form.password" :type="showPassword ? 'text' : 'password'" placeholder="Senha" /><button type="button" class="field-icon" @click="showPassword = !showPassword"><EyeOff v-if="!showPassword" :size="21" /><Eye v-else :size="21" /></button></label>
          <small v-if="errors.password" class="error">{{ errors.password }}</small>
          <button class="primary-button" type="submit">Entrar</button>
        </form>
        <div class="divider"><span></span><b>ou</b><span></span></div>
        <button class="google-button" type="button"><b class="google-g">G</b> Entrar com Google</button>
        <p class="switch-copy">Não tem uma conta? <RouterLink to="/register">Criar uma conta</RouterLink></p>
      </section>
    </main>
  </div>
</template>
