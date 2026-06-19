import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../Views/HomePage.vue'
import AboutPage from '../Views/AboutPage.vue'
import ContactPage from '../Views/ContactPage.vue'
import ProjectsPage from '../Views/ProjectsPage.vue'
import ProjectDetailPage from '../Views/ProjectDetailPage.vue'
import NotFoundPage from '../Views/NotFoundPage.vue'

const routes = [
  {
    path: '/',
    component: HomePage,
  },
  {
    path: '/about',
    component: AboutPage,
  },
  {
    path: '/contact',
    component: ContactPage,
  },
  {
    path: '/projects',
    component: ProjectsPage,
  },
  {
    path: '/projects/:id',
    component: ProjectDetailPage,
  },
  {
    path: '/:pathMatch(.*)*',
    component: NotFoundPage,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router