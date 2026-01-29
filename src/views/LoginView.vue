<template>
  <div class="container">
    <h1>🎮 Morpion en Ligne</h1>
    
    <div class="card">
      <h2>Connexion</h2>
      <p style="color: #64748b; margin-bottom: 24px; font-size: 0.95rem;">
        Saisissez votre clé API pour commencer à jouer
      </p>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="apiKey">Clé API</label>
          <input
            type="text"
            id="apiKey"
            v-model="apiKey"
            class="form-control"
            placeholder="Entrez votre clé API"
            required
          />
        </div>

        <div v-if="error" class="alert alert-error">
          {{ error }}
        </div>

        <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
          {{ loading ? 'Connexion...' : 'Se connecter' }}
        </button>
      </form>

      <div class="separator">ou</div>

      <button @click="showCreateKey = true" class="btn btn-secondary btn-block">
        Créer une nouvelle clé API
      </button>

      <div v-if="showCreateKey" class="create-key-form">
        <h3 style="margin-top: 24px; margin-bottom: 16px; color: #334155; font-size: 1.2rem;">Créer une clé API</h3>
        
        <form @submit.prevent="handleCreateKey">
          <div class="form-group">
            <label for="name">Nom</label>
            <input
              type="text"
              id="name"
              v-model="newKey.name"
              class="form-control"
              placeholder="Votre nom"
              required
            />
          </div>

          <div class="form-group">
            <label for="email">Email</label>
            <input
              type="email"
              id="email"
              v-model="newKey.email"
              class="form-control"
              placeholder="votre.email@example.com"
              required
            />
          </div>

          <div v-if="createdKey" class="alert alert-success">
            <strong>Clé créée avec succès !</strong><br/>
            {{ createdKey }}
          </div>

          <button type="submit" class="btn btn-primary btn-block" :disabled="loadingCreate">
            {{ loadingCreate ? 'Création...' : 'Créer la clé' }}
          </button>
        </form>
      </div>

      <div class="info-box">
        <p><strong>💡 Astuce</strong></p>
        <p style="font-size: 0.9rem; margin-top: 8px;">
          Pour jouer seul(e), créez deux clés API différentes et ouvrez deux onglets avec chaque clé.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { apiService, storageService } from '@/services/api'

const router = useRouter()

const apiKey = ref('')
const error = ref('')
const loading = ref(false)

const showCreateKey = ref(false)
const newKey = ref({ name: '', email: '' })
const createdKey = ref('')
const loadingCreate = ref(false)

const handleLogin = async () => {
  error.value = ''
  loading.value = true

  try {
    // Configurer temporairement la clé API pour la tester
    storageService.setApiKey(apiKey.value)
    
    // Tester la clé en créant une partie de test
    await apiService.createGame()
    
    // Si on arrive ici, la clé est valide
    // Rediriger vers la page d'accueil
    router.push('/home')
  } catch (err) {
    // La clé est invalide, on la retire
    storageService.clearApiKey()
    console.error('Erreur de validation:', err)
    error.value = 'Clé API invalide. Veuillez vérifier votre clé ou en créer une nouvelle.'
  } finally {
    loading.value = false
  }
}

const handleCreateKey = async () => {
  loadingCreate.value = true
  error.value = ''
  createdKey.value = ''

  try {
    const response = await apiService.createApiKey(newKey.value.name, newKey.value.email)
    createdKey.value = response.key
    apiKey.value = response.key
    
    // Réinitialiser le formulaire
    newKey.value = { name: '', email: '' }
  } catch (err) {
    error.value = 'Erreur lors de la création de la clé API'
  } finally {
    loadingCreate.value = false
  }
}
</script>

<style scoped>
.separator {
  margin: 24px 0;
  text-align: center;
  color: #94a3b8;
  font-size: 0.9rem;
  position: relative;
}

.separator::before,
.separator::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 40%;
  height: 1px;
  background: #e2e8f0;
}

.separator::before {
  left: 0;
}

.separator::after {
  right: 0;
}

.info-box {
  margin-top: 24px;
  padding: 16px;
  background: #f0f9ff;
  border-radius: 8px;
  border-left: 3px solid #3b82f6;
  text-align: left;
}

.info-box p {
  margin: 0;
  color: #1e40af;
}

.create-key-form {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #e2e8f0;
}
</style>
