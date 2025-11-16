import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './HomeView.vue'
import CadastroView from './CadastroView.vue'
import EducacaoView from './EducacaoView.vue'
import SobreView from './SobreView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomeView
    },
    {
      path: '/cadastre-se',
      name: 'Cadastro',
      component: CadastroView
    },
    {
      path: '/educacao-ambiental',
      name: 'Educacao',
      component: EducacaoView
    },
    {
      path: '/sobre',
      name: 'Sobre',
      component: SobreView
    }
  ]
})

export default router