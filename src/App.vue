<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
     <nav class="gap-4 flex justify-center items-center text-white border-b py-4">
        <RouterLink to="/login">Войти</RouterLink>
        <RouterLink to="/sign-up">Регистрация</RouterLink>
      </nav>
  </header>

  <RouterView />
</template>
