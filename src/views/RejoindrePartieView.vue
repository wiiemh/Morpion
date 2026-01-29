<template>
  <div class="container">
    <h1>🎯 Rejoindre une Partie</h1>
    
    <form @submit.prevent="joinGame" class="join-form">
      <div class="form-group">
        <label for="gameCode">Code de la partie</label>
        <input 
          type="text" 
          id="gameCode" 
          v-model="gameCode" 
          class="form-control"
          placeholder="Entrez le code de la partie"
          required
        >
      </div>
      
      <div v-if="error" class="alert alert-error">
        ❌ {{ error }}
      </div>
      
      <div v-if="success" class="alert alert-success">
        ✅ Vous avez rejoint la partie !
      </div>
      
      <div class="button-group">
        <button type="submit" :disabled="loading || !gameCode" class="btn btn-primary">
          {{ loading ? 'Connexion...' : 'Rejoindre' }}
        </button>
        <router-link to="/" class="btn btn-secondary">
          ← Retour
        </router-link>
      </div>
      
      <div v-if="loading" class="loader"></div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { apiService } from '@/services/api'

const router = useRouter()

const gameCode = ref('')
const loading = ref(false)
const error = ref('')
const success = ref(false)

const joinGame = async () => {
  loading.value = true
  error.value = ''
  success.value = false
  
  try {
    await apiService.joinGame(gameCode.value)
    success.value = true
    
    // Rediriger vers la partie après 1 seconde
    setTimeout(() => {
      router.push({ name: 'partie', params: { gameId: gameCode.value } })
    }, 1000)
  } catch (err) {
    console.error('Erreur rejoindre partie:', err)
    error.value = err.response?.data?.message || 'Impossible de rejoindre cette partie. Vérifiez le code.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.join-form {
  max-width: 500px;
  margin: 0 auto;
}

.button-group {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 20px;
}
</style>
