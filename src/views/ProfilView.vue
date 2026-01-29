<template>
  <div class="container">
    <h1>👤 Mon Profil</h1>
    
    <form @submit.prevent="saveProfile" class="profile-form">
      <div class="form-group">
        <label for="name">Nom</label>
        <input 
          type="text" 
          id="name" 
          v-model="form.name" 
          class="form-control"
          required
        >
      </div>
      
      <div class="form-group">
        <label for="email">Email</label>
        <input 
          type="email" 
          id="email" 
          v-model="form.email" 
          class="form-control"
          required
        >
      </div>
      
      <div class="form-group">
        <label for="apiKey">API Key</label>
        <input 
          type="text" 
          id="apiKey" 
          v-model="form.apiKey" 
          class="form-control"
          required
        >
      </div>
      
      <div v-if="message" :class="['alert', messageType === 'success' ? 'alert-success' : 'alert-error']">
        {{ message }}
      </div>
      
      <div class="button-group">
        <button type="submit" class="btn btn-primary">
          💾 Sauvegarder
        </button>
        <router-link to="/" class="btn btn-secondary">
          ← Retour
        </router-link>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { storageService } from '@/services/api'

const form = ref({
  name: '',
  email: '',
  apiKey: ''
})

const message = ref('')
const messageType = ref('success')

onMounted(() => {
  const profile = storageService.getProfile()
  form.value = {
    name: profile.name || '',
    email: profile.email || '',
    apiKey: storageService.getApiKey()
  }
})

const saveProfile = () => {
  try {
    storageService.setProfile({
      name: form.value.name,
      email: form.value.email
    })
    storageService.setApiKey(form.value.apiKey)
    
    message.value = 'Profil sauvegardé avec succès !'
    messageType.value = 'success'
    
    setTimeout(() => {
      message.value = ''
    }, 3000)
  } catch (error) {
    message.value = 'Erreur lors de la sauvegarde du profil'
    messageType.value = 'error'
  }
}
</script>

<style scoped>
.profile-form {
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
