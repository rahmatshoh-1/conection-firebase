import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Login from '../views/Login.vue'
import SignUp from '../views/SignUp.vue'
import { FirebaseError } from 'firebase/app'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/:pathMatch(.*)*',
      redirect:'/login'
    },
    {
      path: '/',
      redirect:'/login'
    },
    {
      path: '/login',
      name: 'Login',
      component: Login,
    },
    {
      path: '/sign-up',
      name: 'SignUp',
      component: SignUp,
    },
    {
      path: '/home',
      name: 'home',
      component: HomeView,
       // кто угодно может прочитать сообщение
      meta: { requiresAuth: true  },
    },
  ],
})
router.beforeEach((to,from,next)=>{
  const currentUser = Firebase.auth().currentUser;
  const requiresAuth = to.matched.some(record=>record.meta.requiresAuth);
  if(requiresAuth && !currentUser) next('login');
  else if(!requiresAuth && currentUser) next('home');
  else next()

})
export default router
