<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <div class="bg-gray-100 py-16">
    <div class="container mx-auto px-6 text-center">
      <h2 class="text-3xl font-bold text-gray-800 mb-4">Pronto para fazer a diferença em seu bairro?</h2>
      <p class="text-gray-600 mb-8">Junte-se a nós e ajude a construir uma comunidade mais limpa e consciente.</p>
      <div class="flex justify-center space-x-4">
        <RouterLink to="/cadastre-se" class="bg-teal-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-teal-600 transition-transform transform hover:scale-105">
          Cadastre-se &gt;
        </RouterLink>
        <RouterLink to="/sobre" class="bg-transparent border-2 border-teal-500 text-teal-500 font-bold py-3 px-6 rounded-lg hover:bg-teal-500 hover:text-white transition-colors">
          Conheça o Projeto
        </RouterLink>
      </div>
    </div>
  </div>
</template>