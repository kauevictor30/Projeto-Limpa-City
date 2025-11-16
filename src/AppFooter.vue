<script setup>
import { RouterLink } from 'vue-router';
import Logo from '@/assets/logo-limpa-city.svg';
</script>

<template>
  <footer class="bg-gray-800 text-white">
    <div class="container mx-auto px-6 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Coluna 1: Logo e Slogan -->
        <div class="space-y-4">
          <img :src="Logo" alt="Limpa City Logo" class="h-10" />
          <p class="text-gray-400">Transformando bairros, uma notificação de cada vez.</p>
        </div>

        <!-- Coluna 2: Links Rápidos -->
        <div>
          <h3 class="text-lg font-bold mb-4">Links Rápidos</h3>
          <ul class="space-y-2">
            <li><RouterLink to="/" class="text-gray-400 hover:text-white">Início</RouterLink></li>
            <li><RouterLink to="/cadastre-se" class="text-gray-400 hover:text-white">Cadastro</RouterLink></li>
            <li><RouterLink to="/educacao-ambiental" class="text-gray-400 hover:text-white">Educação Ambiental</RouterLink></li>
            <li><RouterLink to="/sobre" class="text-gray-400 hover:text-white">Sobre</RouterLink></li>
          </ul>
        </div>

        <!-- Coluna 3: Contato -->
        <div>
          <h3 class="text-lg font-bold mb-4">Contato</h3>
          <ul class="space-y-2 text-gray-400">
            <li class="flex items-center">
              <span class="mr-2">Instagram:</span> <a href="#" class="hover:text-white">@limpacity</a>
            </li>
            <li class="flex items-center">
              <span class="mr-2">Telefone:</span> <span>(86) 99999-9999</span>
            </li>
            <li class="flex items-center">
              <span class="mr-2">Local:</span> <span>Parnaíba, PI</span>
            </li>
          </ul>
        </div>
      </div>
      <div class="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        &copy; {{ new Date().getFullYear() }} Limpa City. Todos os direitos reservados.
      </div>
    </div>
  </footer>
</template>