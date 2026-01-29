<template>
  <div class="container">
    <h1>🎮 Morpion en Ligne</h1>
    
    <div class="user-info">
      <p><strong>Clé API:</strong> {{ maskedApiKey }}</p>
      <p v-if="profile.name"><strong>Joueur:</strong> {{ profile.name }}</p>
    </div>
    
    <div class="menu-options">
      <button @click="createGame" class="btn btn-primary btn-block" :disabled="loading">
        {{ loading ? 'Création...' : '➕ Créer une Nouvelle Partie' }}
      </button>
      
      <router-link to="/rejoindre-partie" class="btn btn-primary btn-block">
        🎯 Rejoindre une Partie
      </router-link>
      
      <router-link to="/profil" class="btn btn-secondary btn-block">
        👤 Éditer mon Profil
      </router-link>
      
      <button @click="handleLogout" class="btn btn-secondary btn-block logout-btn">
        🚪 Se déconnecter
      </button>
    </div>
    
    <div v-if="error" class="alert alert-error" style="margin-top: 20px;">
      {{ error }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { storageService, apiService } from '@/services/api'

const router = useRouter()
const apiKey = ref('')
const profile = ref({})
const loading = ref(false)
const error = ref('')

const maskedApiKey = computed(() => {
  if (!apiKey.value) return ''
  const key = apiKey.value
  if (key.length <= 8) return key
  return key.substring(0, 4) + '...' + key.substring(key.length - 4)
})

const createGame = async () => {
  loading.value = true
  error.value = ''
  
  try {
    // Appel POST Ajax sur /api/games
    const response = await apiService.createGame()
    
    // Extraire l'id de la partie
    const gameId = response.id
    
    // Rediriger vers /games/:id
    router.push({ name: 'game', params: { id: gameId } })
  } catch (err) {
    console.error('Erreur lors de la création de la partie:', err)
    error.value = 'Impossible de créer la partie. Vérifiez votre connexion.'
  } finally {
    loading.value = false
  }
}

const handleLogout = () => {
  if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
    storageService.clearApiKey()
    router.push('/')
  }
}

onMounted(() => {
  apiKey.value = storageService.getApiKey()
  profile.value = storageService.getProfile()
})
</script>

<style scoped>
.user-info {
  background: #f8fafc;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 24px;
  border: 1px solid #e2e8f0;
  text-align: left;
}

.user-info p {
  margin: 6px 0;
  color: #475569;
  font-size: 0.95rem;
}

.menu-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.logout-btn {
  margin-top: 8px;
  border: 1.5px solid #e2e8f0;
}

.logout-btn:hover {
  border-color: #cbd5e1;
  background: #f1f5f9;
}
</style>
