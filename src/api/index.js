import axios from 'axios'

const instance = axios.create({
  baseURL: 'https://morpion-api.edu.netlor.fr',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'key=2R),-RB)bQhk'
  }
})

export default instance
