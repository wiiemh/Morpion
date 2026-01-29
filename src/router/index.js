import { createRouter, createWebHistory } from 'vue-router'
import { storageService } from '@/services/api'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: () => import('../views/LoginView.vue')
    },
    {
      path: '/home',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/profil',
      name: 'profil',
      component: () => import('../views/ProfilView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/creer-partie',
      name: 'creer-partie',
      component: () => import('../views/CreerPartieView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/rejoindre-partie',
      name: 'rejoindre-partie',
      component: () => import('../views/RejoindrePartieView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/games/:id',
      name: 'game',
      component: () => import('../views/PartieView.vue'),
      props: true,
      meta: { requiresAuth: true }
    },
    {
      path: '/partie/:gameId',
      redirect: to => {
        return { name: 'game', params: { id: to.params.gameId } }
      }
    }
  ]
})

// Navigation guard pour vérifier l'API Key
router.beforeEach((to, from, next) => {
  const apiKey = storageService.getApiKey()
  
  if (to.meta.requiresAuth && !apiKey) {
    // Si la route nécessite une authentification et qu'il n'y a pas d'API Key
    next({ name: 'login' })
  } else if (to.name === 'login' && apiKey) {
    // Si l'utilisateur a déjà une API Key et essaie d'accéder à la page de login
    next({ name: 'home' })
  } else {
    next()
  }
})

export default router
