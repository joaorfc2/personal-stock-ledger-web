<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { CalendarDays, Eye, EyeOff, LockKeyhole, Mail, User } from 'lucide-vue-next'
import Header from '../components/Header.vue'
import { registerAccount } from '../services/authService'

const router = useRouter()
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const form = reactive({ name: '', birthDate: '', email: '', password: '', confirmPassword: '' })
const errors = reactive({})

function submit() {
  Object.keys(errors).forEach((key) => delete errors[key])
  if (form.name.trim().length < 3) errors.name = 'Informe seu nome completo.'
  if (!form.birthDate) errors.birthDate = 'Informe sua data de nascimento.'
  else if (new Date(`${form.birthDate}T00:00:00`) > new Date()) errors.birthDate = 'Data de nascimento invalida.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Informe um e-mail valido.'
  if (form.password.length < 6) errors.password = 'A senha deve ter pelo menos 6 caracteres.'
  if (form.confirmPassword !== form.password) errors.confirmPassword = 'As senhas nao coincidem.'
  if (Object.keys(errors).length) return
  try {
    registerAccount(form)
    router.push({ name: 'dashboard' })
  } catch (error) {
    errors.email = error.message
  }
}
</script>

<template>
  <div class="app-shell">
    <Header :authenticated="false" />
    <main class="public-page create-page">
      <section class="hero-copy create-copy">
        <p class="eyebrow">CADASTRO</p>
        <h1>Comece a controlar<br />sua carteira de<br />investimentos</h1>
        <p class="hero-description">Preencha os dados abaixo para criar<br />sua conta e ter acesso a todas as<br />funcionalidades.</p>
        <div class="laptop-art" aria-hidden="true"><div class="plant"><span></span><i></i><b></b></div><div class="laptop"><div class="laptop-screen"><div class="mini-chart"><i v-for="n in 7" :key="n" :style="{ height: `${18 + n * 8}px` }"></i></div></div><div class="laptop-base"></div></div></div>
      </section>
      <section class="auth-card create-card">
        <h2>Criar conta</h2>
        <p class="card-subtitle">Informe seus dados para começar</p>
        <form @submit.prevent="submit" novalidate>
          <label class="form-label" for="name">Nome completo</label><label class="field" :class="{ invalid: errors.name }"><User :size="21" /><input id="name" v-model="form.name" placeholder="Digite seu nome completo" /></label><small v-if="errors.name" class="error">{{ errors.name }}</small>
          <label class="form-label" for="birth">Nascimento</label><label class="field" :class="{ invalid: errors.birthDate }"><CalendarDays :size="21" /><input id="birth" v-model="form.birthDate" type="date" /></label><small v-if="errors.birthDate" class="error">{{ errors.birthDate }}</small>
          <label class="form-label" for="account-email">E-mail</label><label class="field" :class="{ invalid: errors.email }"><Mail :size="21" /><input id="account-email" v-model="form.email" type="email" placeholder="Digite seu e-mail" /></label><small v-if="errors.email" class="error">{{ errors.email }}</small>
          <label class="form-label" for="account-password">Senha</label><label class="field" :class="{ invalid: errors.password }"><LockKeyhole :size="21" /><input id="account-password" v-model="form.password" :type="showPassword ? 'text' : 'password'" placeholder="Digite sua senha" /><button type="button" class="field-icon" @click="showPassword = !showPassword"><EyeOff v-if="!showPassword" :size="20" /><Eye v-else :size="20" /></button></label><small v-if="errors.password" class="error">{{ errors.password }}</small>
          <label class="form-label" for="confirm-password">Confirmar senha</label><label class="field" :class="{ invalid: errors.confirmPassword }"><LockKeyhole :size="21" /><input id="confirm-password" v-model="form.confirmPassword" :type="showConfirmPassword ? 'text' : 'password'" placeholder="Confirme sua senha" /><button type="button" class="field-icon" @click="showConfirmPassword = !showConfirmPassword"><EyeOff v-if="!showConfirmPassword" :size="20" /><Eye v-else :size="20" /></button></label><small v-if="errors.confirmPassword" class="error">{{ errors.confirmPassword }}</small>
          <button class="primary-button" type="submit">Criar conta</button>
        </form>
        <div class="divider"><span></span><b>ou</b><span></span></div>
        <button class="google-button" type="button"><b class="google-g">G</b> Cadastrar com Google</button>
        <p class="switch-copy">Já tem uma conta? <RouterLink to="/login">Entrar</RouterLink></p>
      </section>
    </main>
  </div>
</template>
