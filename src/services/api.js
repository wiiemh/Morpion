import { getAxiosInstance, setApiKey as setAxiosApiKey } from '@/api/index.js'

const API_BASE_URL = 'https://morpion-api.edu.netlor.fr/api'
const WS_URL = 'wss://morpion-api.edu.netlor.fr/websockets'

// Instance Axios
const apiClient = getAxiosInstance()

// Stockage local de l'API Key
const STORAGE_KEY = 'morpion_api_key'
const PROFILE_KEY = 'morpion_profile'

export const storageService = {
  getApiKey() {
    return localStorage.getItem(STORAGE_KEY) || ''
  },
  
  setApiKey(key) {
    localStorage.setItem(STORAGE_KEY, key)
    // Configurer l'instance Axios avec la nouvelle clé
    setAxiosApiKey(key)
  },
  
  clearApiKey() {
    localStorage.removeItem(STORAGE_KEY)
  },
  
  getProfile() {
    const profile = localStorage.getItem(PROFILE_KEY)
    return profile ? JSON.parse(profile) : { name: 'Joueur', email: '' }
  },
  
  setProfile(profile) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
  }
}

export const apiService = {
  // Créer une API Key
  async createApiKey(name, email) {
    const tempClient = getAxiosInstance()
    const response = await tempClient.post('/api/apikeys', { name, email })
    return response.data
  },
  
  // Créer une nouvelle partie
  async createGame() {
    const apiKey = storageService.getApiKey()
    const response = await getAxiosInstance().post('/api/games', {}, {
      headers: { 'Authorization': `key=${apiKey}` }
    })
    return response.data
  },
  
  // Rejoindre une partie
  async joinGame(gameId) {
    const apiKey = storageService.getApiKey()
    const response = await getAxiosInstance().post(`/api/games/${gameId}/join`, {}, {
      headers: { 'Authorization': `key=${apiKey}` }
    })
    return response.data
  },
  
  // Récupérer les détails d'une partie
  async getGame(gameId) {
    const apiKey = storageService.getApiKey()
    const response = await getAxiosInstance().get(`/api/games/${gameId}`, {
      headers: { 'Authorization': `key=${apiKey}` }
    })
    return response.data
  },
  
  // Jouer un coup
  async playMove(gameId, position) {
    const apiKey = storageService.getApiKey()
    const response = await getAxiosInstance().post(`/api/games/${gameId}/move`, 
      { position },
      { headers: { 'Authorization': `key=${apiKey}` } }
    )
    return response.data
  }
}

export class WebSocketService {
  constructor() {
    this.ws = null
    this.listeners = {}
  }
  
  connect(gameId) {
    return new Promise((resolve, reject) => {
      const apiKey = storageService.getApiKey()
      this.ws = new WebSocket(`${WS_URL}?gameId=${gameId}&apiKey=${apiKey}`)
      
      this.ws.onopen = () => {
        console.log('WebSocket connecté')
        resolve()
      }
      
      this.ws.onerror = (error) => {
        console.error('Erreur WebSocket:', error)
        reject(error)
      }
      
      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          console.log('Message WebSocket reçu:', data)
          
          // Notifier tous les listeners
          Object.values(this.listeners).forEach(callback => {
            callback(data)
          })
        } catch (error) {
          console.error('Erreur parsing message WebSocket:', error)
        }
      }
      
      this.ws.onclose = () => {
        console.log('WebSocket déconnecté')
      }
    })
  }
  
  on(event, callback) {
    this.listeners[event] = callback
  }
  
  off(event) {
    delete this.listeners[event]
  }
  
  disconnect() {
    if (this.ws) {
      this.ws.close()
      this.ws = null
      this.listeners = {}
    }
  }
}

export default {
  apiService,
  storageService,
  WebSocketService
}
