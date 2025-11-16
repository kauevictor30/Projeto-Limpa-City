<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import Logo from '@/assets/logo-limpa-city.svg';

const isMenuOpen = ref(false);

const navLinks = [
  { name: 'Início', path: '/' },
  { name: 'Educação Ambiental', path: '/educacao-ambiental' },
  { name: 'Sobre o Projeto', path: '/sobre' },
];
</script>

<template>
  <nav class="bg-white shadow-md sticky top-0 z-50">
    <div class="container mx-auto px-6 py-3">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <RouterLink to="/">
          <img :src="Logo" alt="Limpa City Logo" class="h-8" />
        </RouterLink>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-6">
          <RouterLink v-for="link in navLinks" :key="link.name" :to="link.path"
            class="text-gray-600 hover:text-teal-500 transition-colors duration-300">
            {{ link.name }}
          </RouterLink>
          <RouterLink to="/cadastre-se"
            class="bg-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition-colors duration-300">
            Cadastre-se &gt;
          </RouterLink>
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden">
          <button @click="isMenuOpen = !isMenuOpen" class="text-gray-600 focus:outline-none">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div v-if="isMenuOpen" class="md:hidden mt-4">
        <RouterLink v-for="link in navLinks" :key="link.name" :to="link.path" @click="isMenuOpen = false"
          class="block py-2 px-4 text-sm text-gray-600 hover:bg-teal-50 rounded-lg">{{ link.name }}</RouterLink>
        <RouterLink to="/cadastre-se" @click="isMenuOpen = false"
          class="block mt-2 bg-teal-500 text-white font-bold py-2 px-4 rounded-lg text-center hover:bg-teal-600 transition-colors duration-300">
          Cadastre-se &gt;</RouterLink>
      </div>
    </div>
  </nav>
</template>