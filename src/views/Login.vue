<script setup>
    import { useRouter, useRoute } from 'vue-router'
    import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
    import { ref } from 'vue';

    const router = useRouter()
    const route = useRoute()
    const errorMessage = ref('') 
    const loading  = ref(false)
    const auth = getAuth();

    const email = ref('')
    const password = ref('')
    
    
    const signIn = async()=>{
        loading.value = true
        errorMessage.value = ''
        try{
        const userCredential = await signInWithEmailAndPassword(auth, email.value, password.value)
        const user = userCredential.user;
        console.log(user)
         router.replace('/home')
         alert('Вы вошли в систему')
        }catch(error){
            errorMessage.value = error.message;
        }finally{
          loading.value = false
        }
    }
 
</script>

<template>
<div class="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 bg-gray-900">
  <div class="sm:mx-auto sm:w-full sm:max-w-sm">
    <img src="/logo.svg" alt="Your Company" class="mx-auto h-10 w-auto" />
    <h2 class="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">Страница входа {{ $route.fullPath }}</h2>
  </div>

  <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
    <form class="space-y-6">
      <div>
        <label for="email" class="block text-sm/6 font-medium text-gray-100">Адрес электронной почты</label>
        <div class="mt-2">
          <input v-model="email" id="email" type="email" name="email" required autocomplete="email" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-red-500 sm:text-sm/6" />
        </div>
      </div>

      <div>
        <label for="password" class="block text-sm/6 font-medium text-gray-100">Пароль</label>
        <div class="mt-2">
          <input v-model="password" id="password" type="password" name="password" required autocomplete="current-password" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-red-500 sm:text-sm/6" />
        </div>
      </div>

      <div>
        <button type="submit" @click.prevent="signIn" class="flex w-full justify-center rounded-md bg-red-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 cursor-pointer">Войти</button>
      </div>
    </form>
    <p v-if="errorMessage" class="text-red-400 text-sm">
      {{ errorMessage }}
    </p>
    <p class="mt-10 text-center text-sm/6 text-gray-400">
      Вы не заегистрированы ?
      <RouterLink to="/sign-up" class="font-semibold text-red-400 hover:text-red-300">Регистрация</RouterLink>
    </p>
  </div>
</div>

</template>