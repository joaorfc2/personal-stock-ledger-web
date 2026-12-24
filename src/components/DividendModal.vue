<script setup>
import { reactive } from 'vue'
import { CalendarDays, Gift, Search, X } from 'lucide-vue-next'
import { createDividend } from '../services/dividendService'

const emit = defineEmits(['close', 'saved'])
defineProps({ assets: { type: Array, default: () => [] } })

const dividend = reactive({ asset: '', amount: '', date: '' })
const errors = reactive({})

function submit() {
  Object.keys(errors).forEach((key) => delete errors[key])
  if (!dividend.asset) errors.asset = 'Selecione um ativo.'
  if (!dividend.amount || Number(dividend.amount) <= 0) errors.amount = 'Informe um valor valido.'
  if (!dividend.date) errors.date = 'Informe a data de recebimento.'
  if (Object.keys(errors).length) return
  const entry = createDividend(dividend)
  emit('saved', entry)
  emit('close')
}
</script>

<template>
  <div class="modal-backdrop" @click.self="$emit('close')">
    <section class="modal-card dividend-modal" role="dialog" aria-modal="true">
      <div class="modal-title">
        <span class="modal-icon"><Gift :size="34" /></span>
        <div><h2>Novo dividendo</h2><p>Registre um novo pagamento de dividendos.</p></div>
        <button class="modal-close" @click="$emit('close')"><X :size="30" /></button>
      </div>
      <form @submit.prevent="submit" novalidate>
        <label class="form-label" for="dividend-asset">Ativo</label>
        <label class="field modal-field" :class="{ invalid: errors.asset }">
          <Search :size="21" />
          <select id="dividend-asset" v-model="dividend.asset">
            <option value="">Selecione o ativo</option>
            <option v-for="asset in assets" :key="asset.ticker" :value="asset.ticker">{{ asset.ticker }} - {{ asset.name }}</option>
          </select>
        </label>
        <small v-if="errors.asset" class="error">{{ errors.asset }}</small>
        <label class="form-label" for="dividend-amount">Valor do dividendo</label>
        <label class="field modal-field" :class="{ invalid: errors.amount }"><b>$</b><input id="dividend-amount" v-model="dividend.amount" type="number" min="0.01" step="0.01" placeholder="R$ 0,00" /></label>
        <small v-if="errors.amount" class="error">{{ errors.amount }}</small>
        <label class="form-label" for="dividend-date">Data de recebimento</label>
        <label class="field modal-field" :class="{ invalid: errors.date }"><CalendarDays :size="21" /><input id="dividend-date" v-model="dividend.date" type="date" /></label>
        <small v-if="errors.date" class="error">{{ errors.date }}</small>
        <div class="modal-actions"><button type="button" class="cancel-button" @click="$emit('close')">Cancelar</button><button type="submit" class="save-button">Salvar</button></div>
      </form>
    </section>
  </div>
</template>
