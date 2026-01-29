import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/profil',
      name: 'profil',
      component: () => import('../views/ProfilView.vue')
    },
    {
      path: '/creer-partie',
      name: 'creer-partie',
      component: () => import('../views/CreerPartieView.vue')
    },
    {
      path: '/rejoindre-partie',
      name: 'rejoindre-partie',
      component: () => import('../views/RejoindrePartieView.vue')
    },
    {
      path: '/partie/:gameId',
      name: 'partie',
      component: () => import('../views/PartieView.vue'),
      props: true
    }
  ]
})

export default router
