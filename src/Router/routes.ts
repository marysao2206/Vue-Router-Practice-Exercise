import HomePage from '@/Views/HomePage.vue'
import AboutPage from '@/Views/AboutPage.vue'
import ContactPage from '@/Views/ContactPage.vue'
import ProjectsPage from '@/Views/ProjectsPage.vue'
import ProjectDetailPage from '@/Views/ProjectDetailPage.vue'
import NotFoundPage from '@/Views/NotFoundPage.vue'

export const routes = [
  {
    name: 'homepage',
    path: '/',
    component: HomePage,
  },
  {
    name: 'aboutpage',
    path: '/about',
    component: AboutPage,
  },
  {
    name: 'contactpage',
    path: '/contact',
    component: ContactPage,
  },
  {
    name: 'projects',
    path: '/projects',
    component: ProjectsPage,
  },
  {
    name: 'project-detail',
    path: '/projects/:id',
    component: ProjectDetailPage,
  },
  {
    name: '404',
    path: '/:pathMatch(.*)*',
    component: NotFoundPage,
  },
]
