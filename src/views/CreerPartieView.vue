<template>
  <div class="container">
    <h1>➕ Créer une Partie</h1>
    
    <div v-if="!gameCreated">
      <p>Vous êtes sur le point de créer une nouvelle partie de Morpion.</p>
      
      <button @click="createGame" :disabled="loading" class="btn btn-primary">
        {{ loading ? 'Création en cours...' : 'Créer la Partie' }}
      </button>
      
      <div v-if="loading" class="loader"></div>
    </div>
    
    <div v-else class="game-created">
      <div class="alert alert-success">
        ✅ Partie créée avec succès !
      </div>
      
      <div class="card">
        <div class="card-title">Code de la partie</div>
        <div class="game-code">{{ gameId }}</div>
        <p style="margin-top: 15px; color: #666;">
          Communiquez ce code à votre adversaire pour qu'il puisse rejoindre la partie.
        </p>
      </div>
      
      <div class="alert alert-info">
        ⏳ En attente d'un adversaire...
      </div>
      
      <div class="loader"></div>
      
      <button @click="goToGame" class="btn btn-primary" style="margin-top: 20px;">
        🎮 Accéder à la Partie
      </button>
    </div>
    
    <div v-if="error" class="alert alert-error">
      ❌ {{ error }}
    </div>
    
    <router-link to="/" class="btn btn-secondary">
      ← Retour au Menu
    </router-link>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { apiService } from '@/services/api'

const router = useRouter()

const loading = ref(false)
const gameCreated = ref(false)
const gameId = ref('')
const error = ref('')

const createGame = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const response = await apiService.createGame()
    gameId.value = response.id
    gameCreated.value = true
  } catch (err) {
    console.error('Erreur création partie:', err)
    error.value = err.response?.data?.message || 'Erreur lors de la création de la partie'
  } finally {
    loading.value = false
  }
}

const goToGame = () => {
  router.push({ name: 'partie', params: { gameId: gameId.value } })
}
</script>

<style scoped>
.game-created {
  animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.game-code {
  font-size: 2.5rem;
  font-weight: bold;
  color: #667eea;
  letter-spacing: 3px;
  padding: 20px;
  background: #f0f4ff;
  border-radius: 10px;
  margin: 15px 0;
}
</style>
