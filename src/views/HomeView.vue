<template>
  <div class="container">
    <h1>🎮 Morpion en Ligne</h1>
    
    <div class="menu-options">
      <router-link to="/creer-partie" class="btn btn-primary btn-block">
        ➕ Créer une Nouvelle Partie
      </router-link>
      
      <router-link to="/rejoindre-partie" class="btn btn-primary btn-block">
        🎯 Rejoindre une Partie
      </router-link>
      
      <router-link to="/profil" class="btn btn-secondary btn-block">
        👤 Éditer mon Profil
      </router-link>
    </div>
    
    <div class="card" style="margin-top: 30px;">
      <p><strong>API Key:</strong> {{ apiKey }}</p>
      <p v-if="profile.name"><strong>Profil:</strong> {{ profile.name }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { storageService } from '@/services/api'

const apiKey = ref('')
const profile = ref({})

onMounted(() => {
  apiKey.value = storageService.getApiKey()
  profile.value = storageService.getProfile()
})
</script>

<style scoped>
.menu-options {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.card {
  text-align: left;
}

.card p {
  margin: 8px 0;
  color: #555;
}
</style>
