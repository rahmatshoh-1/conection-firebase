<script setup>
    import { ref } from 'vue';
    import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
    const email = ref('');
    const password = ref('');
    const errorMessage = ref('')
    const loading = ref(false)

    const auth = getAuth();
    const signUp = async() => {
      
        if (!email.value) {
          errorMessage.value = 'Поле email не должно быть пустым'
          return
        }
        if (password.value.length < 6) {
          errorMessage.value = 'Минимальный символ пароля 6'
          return
        }
      
      loading.value = true
        try{
          const userCredential  =  await createUserWithEmailAndPassword(auth, email.value, password.value)
          console.log('User created:', userCredential.user)
          alert('User создан:', userCredential.user)
          errorMessage.value = '' 
          email.value = ''
          password.value = ''
          
        }catch(error){
          errorMessage.value = error.message 
          alert('Ошибка:', errorMessage.value)
        }
        finally {
          loading.value = false
        }
    }
   
</script>
<template>
<div class="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 bg-gray-900 text-white">
  <div class="sm:mx-auto sm:w-full sm:max-w-sm">
    <img src="/logo.svg" alt="Your Company" class="mx-auto h-10 w-auto" />
    <h2 class="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">Страница Регистрация</h2>
  </div>

  <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
    <form class="space-y-6">
      <div>
        <label for="email" class="block text-sm/6 font-medium text-gray-100">Адрес электронной почты</label>
        <div class="mt-2">
            <p>{{ email }}</p>
          <input id="email" v-model="email" type="email" name="email" required autocomplete="email" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-red-500 sm:text-sm/6" />
        </div>
      </div>

      <div>
        <label for="password" class="block text-sm/6 font-medium text-gray-100">Пароль</label>
        <div class="mt-2">
            <p>{{ password }}</p>

          <input id="password" v-model="password" type="password" name="password" required autocomplete="current-password" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-red-500 sm:text-sm/6" />
        </div>
      </div>

      <div>
        <button :disabled="loading" @click.prevent="signUp" :class="[
          'flex w-full justify-center rounded-md px-3 bg-red-500 py-1.5 text-sm/6 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500',
          loading ? 'cursor-not-allowed bg-red-200' : 'cursor-pointer hover:bg-red-500'
        ]">
          {{ loading ? 'Регистрация...' : 'Регистрироваться' }}
        </button>
      </div>
    </form>
      <p v-if="errorMessage" class="text-red-500">{{ errorMessage }}</p>
    <p class="mt-10 text-center text-sm/6 text-gray-400">
      Вы заегистрированы ?
      <RouterLink to="/login" class="font-semibold text-red-400 hover:text-red-300">Войти</RouterLink>
    </p>
  </div>
</div>
</template>