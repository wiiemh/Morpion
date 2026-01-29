<template>
  <div class="container">
    <h1>🎮 Partie en Cours</h1>
    
    <!-- État de connexion -->
    <div v-if="connecting" class="alert alert-info">
      <div class="loader"></div>
      <p>Connexion à la partie...</p>
    </div>
    
    <!-- Erreur -->
    <div v-if="error" class="alert alert-error">
     {{ error }}
      <router-link to="/" class="btn btn-secondary" style="margin-top: 15px;">
        ← Retour au Menu
      </router-link>
    </div>
    
    <!-- Partie en cours -->
    <div v-if="game && !gameEnded" class="game-container">
      <!-- Informations des joueurs -->
      <div class="game-info">
        <div class="player-info">
          <div>
            <strong>Vous:</strong> 
            <span class="symbole" :class="playerSymbol">{{ playerSymbol }}</span>
          </div>
          <div>
            <strong>Adversaire:</strong> 
            <span class="symbole" :class="opponentSymbol">{{ opponentSymbol }}</span>
          </div>
        </div>
        
        <!-- Indicateur de tour -->
        <div 
          class="turn-indicator"
          :class="isMyTurn ? 'active' : 'inactive'"
        >
          {{ isMyTurn ? '🎯 C\'est votre tour !' : '⏳ Tour de l\'adversaire...' }}
        </div>
        
        <!-- État de la partie -->
        <div v-if="!game.started" class="alert alert-warning">
          ⏳ En attente de l'adversaire...
        </div>
      </div>
      
      <!-- Grille de jeu -->
      <div class="grille">
        <div 
          v-for="(cell, index) in game.board" 
          :key="index"
          class="case"
          :class="[
            cell || '',
            { 'filled': cell, 'disabled': !canPlay(index) }
          ]"
          @click="playMove(index)"
        >
          {{ cell }}
        </div>
      </div>
    </div>
    
    <!-- Fin de partie -->
    <div v-if="gameEnded" class="game-ended">
      <div 
        class="result-banner"
        :class="resultClass"
      >
        {{ resultMessage }}
      </div>
      
      <div class="final-board">
        <h3>Grille finale</h3>
        <div class="grille">
          <div 
            v-for="(cell, index) in game.board" 
            :key="index"
            class="case filled"
            :class="cell || ''"
          >
            {{ cell }}
          </div>
        </div>
      </div>
      
      <router-link to="/" class="btn btn-primary" style="margin-top: 30px;">
        🏠 Retour au Menu Principal
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { apiService, WebSocketService, storageService } from '@/services/api'

const route = useRoute()
const gameId = route.params.id || route.params.gameId

const game = ref(null)
const connecting = ref(true)
const error = ref('')
const gameEnded = ref(false)
const ws = new WebSocketService()

const playerSymbol = ref('')
const opponentSymbol = ref('')
const currentPlayer = ref('')

// Charger la partie initiale
const loadGame = async () => {
  try {
    const gameData = await apiService.getGame(gameId)
    game.value = gameData
    
    // Déterminer le symbole du joueur
    const apiKey = storageService.getApiKey()
    if (gameData.player1?.apiKey === apiKey) {
      playerSymbol.value = 'X'
      opponentSymbol.value = 'O'
    } else {
      playerSymbol.value = 'O'
      opponentSymbol.value = 'X'
    }
    
    currentPlayer.value = gameData.currentPlayer
    
    // Vérifier si la partie est terminée
    if (gameData.winner || gameData.draw) {
      gameEnded.value = true
    }
    
    connecting.value = false
  } catch (err) {
    console.error('Erreur chargement partie:', err)
    error.value = 'Impossible de charger la partie'
    connecting.value = false
  }
}

// Connecter au WebSocket
const connectWebSocket = async () => {
  try {
    await ws.connect(gameId)
    
    ws.on('update', (data) => {
      console.log('Mise à jour reçue:', data)
      
      if (data.type === 'game_update') {
        game.value = data.game
        currentPlayer.value = data.game.currentPlayer
        
        if (data.game.winner || data.game.draw) {
          gameEnded.value = true
        }
      }
    })
  } catch (err) {
    console.error('Erreur connexion WebSocket:', err)
    // On continue même si le WebSocket ne fonctionne pas
  }
}

// Vérifier si on peut jouer sur une case
const canPlay = (index) => {
  if (!game.value || !game.value.started) return false
  if (game.value.board[index]) return false
  if (!isMyTurn.value) return false
  return true
}

// Jouer un coup
const playMove = async (position) => {
  if (!canPlay(position)) return
  
  try {
    const result = await apiService.playMove(gameId, position)
    game.value = result
    currentPlayer.value = result.currentPlayer
    
    if (result.winner || result.draw) {
      gameEnded.value = true
    }
  } catch (err) {
    console.error('Erreur coup:', err)
    error.value = 'Impossible de jouer ce coup'
    setTimeout(() => error.value = '', 3000)
  }
}

// Est-ce mon tour ?
const isMyTurn = computed(() => {
  if (!game.value || !game.value.started) return false
  return currentPlayer.value === playerSymbol.value
})

// Message de résultat
const resultMessage = computed(() => {
  if (!game.value) return ''
  
  if (game.value.draw) {
    return '🤝 Match Nul !'
  }
  
  if (game.value.winner === playerSymbol.value) {
    return '🎉 Victoire ! Félicitations !'
  }
  
  return '😢 Défaite... Retentez votre chance !'
})

// Classe CSS du résultat
const resultClass = computed(() => {
  if (!game.value) return ''
  
  if (game.value.draw) return 'nul'
  if (game.value.winner === playerSymbol.value) return 'victoire'
  return 'defaite'
})

onMounted(async () => {
  await loadGame()
  await connectWebSocket()
})

onUnmounted(() => {
  ws.disconnect()
})
</script>

<style scoped>
.game-container {
  animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.symbole {
  font-size: 1.5rem;
  font-weight: bold;
  margin-left: 5px;
}

.symbole.X {
  color: #667eea;
}

.symbole.O {
  color: #764ba2;
}

.final-board {
  margin: 30px 0;
}

.final-board h3 {
  color: #555;
  margin-bottom: 20px;
}
</style>
