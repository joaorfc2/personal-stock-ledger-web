<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowUpRight, Gift, House, Plus, RefreshCw, TrendingUp } from 'lucide-vue-next'
import Header from '../components/Header.vue'
import OperationModal from '../components/OperationModal.vue'
import DividendModal from '../components/DividendModal.vue'
import { logout } from '../services/authService'
import { mockDividends } from '../mocks/dividends'
import { mockOperations } from '../mocks/operations'

const router = useRouter()
const modal = ref(null)
const toast = ref('')
const activeTab = ref('inicio')
const assets = ref([
  { ticker: 'PETR4', name: 'Petrobras PN', shares: 800, average: 34.32, current: 38.10, value: 30480 },
  { ticker: 'VALE3', name: 'Vale ON', shares: 250, average: 62.18, current: 68.45, value: 17112.5 },
  { ticker: 'ITUB4', name: 'Itau Unibanco PN', shares: 180, average: 31.28, current: 35.60, value: 6408 },
  { ticker: 'WEGE3', name: 'WEG ON', shares: 300, average: 38.70, current: 42.15, value: 12645 }
])

const totalPatrimony = computed(() => assets.value.reduce((total, asset) => total + asset.value, 0))
const dividendTotal = computed(() => mockDividends.reduce((total, dividend) => total + dividend.amount, 0))

function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}

function formatDate(value) {
  if (!value) return ''
  const [year, month, day] = value.split('-')
  return `${day}/${month}/${year}`
}

function notify(message) {
  toast.value = typeof message === 'string' ? message : 'Registro salvo com sucesso.'
  window.setTimeout(() => { toast.value = '' }, 3000)
}

function handleOperation(entry) {
  const asset = assets.value.find((item) => item.ticker === entry.asset)
  if (!asset) return
  const quantity = Number(entry.quantity)
  if (entry.type === 'Compra') {
    const totalShares = asset.shares + quantity
    asset.average = ((asset.shares * asset.average) + Number(entry.amount)) / totalShares
    asset.shares = totalShares
  } else if (quantity <= asset.shares) {
    asset.shares -= quantity
  }
  asset.value = asset.shares * asset.current
  notify('Operacao registrada com sucesso.')
}

function handleDividend() {
  notify('Dividendo registrado com sucesso.')
}

function signOut() {
  logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <main class="dashboard">
    <Header :authenticated="true" @logout="signOut" />
    <section class="dashboard-hero">
      <div class="dashboard-copy">
        <p class="eyebrow">CAPITAL TOTAL INVESTIDO</p>
        <h2>{{ formatCurrency(totalPatrimony) }}</h2>
        <h3>Controle total da sua carteira<br />de investimentos</h3>
        <p>Acompanhe suas ações, compras, vendas e dividendos de forma simples e organizada.</p>
      </div>
      <div class="dashboard-laptop" aria-hidden="true"><div class="dashboard-plant"><span></span><i></i><b></b></div><div class="dashboard-computer"><div class="computer-screen"><div class="computer-chart"><i v-for="n in 7" :key="n" :style="{ height: `${20 + n * 10}px` }"></i></div></div><div class="computer-base"></div></div></div>
    </section>
    <nav class="dashboard-nav">
      <div class="nav-links">
        <button :class="{ active: activeTab === 'inicio' }" @click="activeTab = 'inicio'"><House :size="20" /> Inicio</button>
        <button :class="{ active: activeTab === 'operacoes' }" @click="activeTab = 'operacoes'"><RefreshCw :size="20" /> Operacoes</button>
        <button :class="{ active: activeTab === 'dividendos' }" @click="activeTab = 'dividendos'"><Gift :size="20" /> Dividendos</button>
      </div>
      <div class="nav-actions">
        <button class="secondary-action" @click="modal = 'dividend'"><Gift :size="20" /> Novo dividendo</button>
        <button class="operation-action" @click="modal = 'operation'"><Plus :size="20" /> Nova operacao</button>
      </div>
    </nav>
    <section v-if="activeTab === 'inicio'" class="dashboard-content">
      <div class="welcome-card">
        <p>Olá, João!</p>
        <span>Seu patrimônio total</span>
        <strong>{{ formatCurrency(totalPatrimony) }}</strong>
        <b class="gain"><ArrowUpRight :size="20" /> +2,5%</b>
        <div class="summary-grid">
          <article><span>Ativos em carteira</span><b>{{ assets.length }} <TrendingUp :size="24" /></b></article>
          <article><span>Dividendos recebidos</span><b>{{ formatCurrency(dividendTotal) }} <Gift :size="25" /></b></article>
        </div>
      </div>
      <div class="chart-card">
        <div class="chart-heading"><h3>Evolucao do patrimonio</h3><button>6 meses <span>⌄</span></button></div>
        <div class="line-chart">
          <div class="chart-y"><span>15k</span><span>10k</span><span>5k</span><span>0</span></div>
          <div class="chart-area">
            <div class="grid-line"></div><div class="grid-line"></div><div class="grid-line"></div>
            <svg viewBox="0 0 600 155" preserveAspectRatio="none" aria-hidden="true"><polyline points="20,125 130,105 240,88 350,73 460,55 580,38" fill="none" stroke="#12a66a" stroke-width="4" /><g fill="#12a66a"><circle cx="20" cy="125" r="7" /><circle cx="130" cy="105" r="7" /><circle cx="240" cy="88" r="7" /><circle cx="350" cy="73" r="7" /><circle cx="460" cy="55" r="7" /><circle cx="580" cy="38" r="7" /></g></svg>
            <div class="chart-months"><span>Jan</span><span>Fev</span><span>Mar</span><span>Abr</span><span>Mai</span><span>Jun</span></div>
          </div>
        </div>
      </div>
      <aside class="tip-card"><div class="bulb">💡</div><div><h3>Dica do dia</h3><p>Diversifique sua carteira para reduzir riscos e aproveitar mais oportunidades.</p></div></aside>
    </section>
    <section v-else-if="activeTab === 'operacoes'" class="list-view">
      <article class="list-card">
        <div class="list-heading"><h2><TrendingUp :size="28" /> Minhas Operacoes</h2><button>Todos os ativos <span>⌄</span></button></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Ativo</th><th>Tipo</th><th>Quantidade</th><th>Valor Total</th><th>Data da Operacao</th><th>Acoes</th></tr></thead>
            <tbody>
              <tr v-for="operation in mockOperations" :key="operation.id">
                <td>{{ operation.asset }}</td>
                <td><span class="operation-badge" :class="operation.type === 'Venda' ? 'sale' : 'buy'">{{ operation.type }}</span></td>
                <td>{{ operation.quantity }}</td>
                <td>{{ formatCurrency(operation.amount) }}</td>
                <td>{{ formatDate(operation.date) }}</td>
                <td><button class="row-menu" title="Mais acoes">•••</button></td>
              </tr>
            </tbody>
          </table>
        </div>
        <footer class="table-footer"><span>Mostrando 1 a {{ mockOperations.length }} de {{ mockOperations.length }} registros</span><div class="pagination"><button>‹</button><button class="current">1</button><button>›</button></div></footer>
      </article>
    </section>
    <section v-else class="list-view">
      <article class="list-card">
        <div class="list-heading"><h2><Gift :size="28" /> Meus Dividendos</h2><button>Ultimos 6 meses <span>⌄</span></button></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Ativo</th><th>Valor</th><th>Data do Recebimento</th></tr></thead>
            <tbody>
              <tr v-for="dividend in mockDividends" :key="dividend.id"><td>{{ dividend.asset }}</td><td>{{ formatCurrency(dividend.amount) }}</td><td>{{ formatDate(dividend.date) }}</td></tr>
            </tbody>
          </table>
        </div>
        <footer class="table-footer"><span>Mostrando 1 a {{ mockDividends.length }} de {{ mockDividends.length }} registros</span><div class="pagination"><button>‹</button><button class="current">1</button><button>›</button></div></footer>
      </article>
    </section>
    <OperationModal v-if="modal === 'operation'" :assets="assets" @close="modal = null" @saved="handleOperation" />
    <DividendModal v-if="modal === 'dividend'" :assets="assets" @close="modal = null" @saved="handleDividend" />
    <div v-if="toast" class="toast">{{ toast }}</div>
  </main>
</template>
