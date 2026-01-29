import axios from 'axios'

// Instance Axios configurable dynamiquement avec l'API Key
const createAxiosInstance = (apiKey) => {
  return axios.create({
    baseURL: 'https://morpion-api.edu.netlor.fr',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `key=${apiKey}`
    }
  })
}

// Instance par défaut (sera reconfigurée avec l'API Key de l'utilisateur)
let instance = axios.create({
  baseURL: 'https://morpion-api.edu.netlor.fr',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Fonction pour configurer l'instance avec une API Key
export const setApiKey = (apiKey) => {
  instance = createAxiosInstance(apiKey)
}

// Fonction pour obtenir l'instance courante
export const getAxiosInstance = () => instance

export default instance
