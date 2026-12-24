<script setup>
import { reactive, ref } from 'vue'
import { ArrowDownRight, CalendarDays, RefreshCw, Search, TrendingUp, X } from 'lucide-vue-next'
import { createOperation } from '../services/operationService'

const emit = defineEmits(['close', 'saved'])
defineProps({ assets: { type: Array, default: () => [] } })

const operationType = ref('Compra')
const operation = reactive({ asset: '', quantity: '', amount: '', date: '' })
const errors = reactive({})

function clearErrors() {
  Object.keys(errors).forEach((key) => delete errors[key])
}

function submit() {
  clearErrors()
  if (!operation.asset) errors.asset = 'Selecione um ativo.'
  if (!operation.quantity || Number(operation.quantity) <= 0) errors.quantity = 'Informe uma quantidade valida.'
  if (!operation.amount || Number(operation.amount) <= 0) errors.amount = 'Informe um montante valido.'
  if (!operation.date) errors.date = 'Informe a data da operacao.'
  if (Object.keys(errors).length) return
  const entry = createOperation({ ...operation, type: operationType.value })
  emit('saved', entry)
  emit('close')
}
</script>

<template>
  <div class="modal-backdrop" @click.self="$emit('close')">
    <section class="modal-card operation-modal" role="dialog" aria-modal="true">
      <div class="modal-title">
        <span class="modal-icon"><RefreshCw :size="34" /></span>
        <div><h2>Nova movimentacao</h2><p>Registre uma nova compra ou venda de ativo.</p></div>
        <button class="modal-close" @click="$emit('close')"><X :size="30" /></button>
      </div>
      <form @submit.prevent="submit" novalidate>
        <label class="form-label">Tipo de operacao</label>
        <div class="segmented">
          <button type="button" :class="{ selected: operationType === 'Compra' }" @click="operationType = 'Compra'"><TrendingUp :size="21" /> Compra</button>
          <button type="button" :class="{ selected: operationType === 'Venda' }" @click="operationType = 'Venda'"><ArrowDownRight :size="21" /> Venda</button>
        </div>
        <label class="form-label" for="operation-asset">Ativo</label>
        <label class="field modal-field" :class="{ invalid: errors.asset }">
          <Search :size="21" />
          <select id="operation-asset" v-model="operation.asset">
            <option value="">Selecione o ativo</option>
            <option v-for="asset in assets" :key="asset.ticker" :value="asset.ticker">{{ asset.ticker }} - {{ asset.name }}</option>
          </select>
        </label>
        <small v-if="errors.asset" class="error">{{ errors.asset }}</small>
        <label class="form-label" for="operation-quantity">Quantidade</label>
        <label class="field modal-field" :class="{ invalid: errors.quantity }"><CalendarDays :size="21" /><input id="operation-quantity" v-model="operation.quantity" type="number" min="1" placeholder="Ex.: 100" /></label>
        <small v-if="errors.quantity" class="error">{{ errors.quantity }}</small>
        <label class="form-label" for="operation-amount">Montante total</label>
        <label class="field modal-field" :class="{ invalid: errors.amount }"><b>$</b><input id="operation-amount" v-model="operation.amount" type="number" min="0.01" step="0.01" placeholder="R$ 0,00" /></label>
        <small v-if="errors.amount" class="error">{{ errors.amount }}</small>
        <label class="form-label" for="operation-date">Data da compra</label>
        <label class="field modal-field" :class="{ invalid: errors.date }"><CalendarDays :size="21" /><input id="operation-date" v-model="operation.date" type="date" /></label>
        <small v-if="errors.date" class="error">{{ errors.date }}</small>
        <div class="modal-actions"><button type="button" class="cancel-button" @click="$emit('close')">Cancelar</button><button type="submit" class="save-button">Salvar</button></div>
      </form>
    </section>
  </div>
</template>
