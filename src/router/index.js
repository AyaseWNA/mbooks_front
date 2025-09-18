import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import BookManagement from '../views/BookManagement.vue'
import Register from '../views/register.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/books',
    name: 'BookManagement',
    component: BookManagement
  },
  {
    path: '/register',
    name: 'Register',
    component: Register
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router