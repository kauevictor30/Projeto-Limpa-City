<template>
  <div class="min-h-screen bg-gray-50 font-sans">
    <header class="bg-teal-800 text-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div class="flex items-center space-x-2">
          <svg class="w-8 h-8 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.75L6.75 13.5l1.41-1.41L11 15.33l4.84-4.84 1.41 1.41L11 17.75z"/>
          </svg>
          <span class="text-xl font-bold">Limpa City</span>
        </div>

        <nav class="hidden md:flex space-x-6 items-center text-sm font-medium">
          <a href="#" class="hover:text-emerald-400 transition">Início</a>
          <a href="#" class="hover:text-emerald-400 transition">Educação Ambiental</a>
          <a href="#" class="hover:text-emerald-400 transition">Sobre o Projeto</a>
          <a href="#" class="bg-emerald-400 text-teal-800 py-2 px-4 rounded-full font-semibold flex items-center group transition duration-300 hover:bg-emerald-300">
            Cadastre-se <span class="ml-2 transition-transform group-hover:translate-x-1">&rarr;</span>
          </a>
        </nav>
      </div>
    </header>

    <main class="py-16 px-4 sm:px-6 lg:px-8 flex justify-center items-start">
      <div class="w-full max-w-xl">
        
        <div class="text-center mb-8">
          <h1 class="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-2">
            Cadastre-se no LimpaCity
          </h1>
          <p class="text-gray-600 text-sm">
            Preencha o formulário abaixo, e comece a receber notificações sobre a coleta de lixo.
          </p>
        </div>

        <div class="bg-white p-6 sm:p-10 shadow-xl rounded-2xl border border-gray-100">
          <form @submit.prevent="handleSubmit">
            
            <div class="mb-6">
              <label for="nome" class="flex items-center text-sm font-semibold text-gray-700 mb-1">
                <svg class="w-5 h-5 mr-2 text-teal-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                Nome Completo
              </label>
              <input type="text" id="nome" placeholder="Digite seu nome completo" class="w-full border-0 focus:ring-0 bg-gray-100 p-3 rounded-lg text-gray-800 placeholder-gray-400 transition duration-150">
            </div>

            <div class="mb-6">
              <label for="bairro" class="flex items-center text-sm font-semibold text-gray-700 mb-1">
                <svg class="w-5 h-5 mr-2 text-teal-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                Bairro
              </label>
              <div class="relative">
                <select id="bairro" class="appearance-none w-full border-0 focus:ring-0 bg-gray-100 p-3 rounded-lg text-gray-800 pr-10 cursor-pointer transition duration-150">
                  <option disabled selected>Selecione seu Bairro</option>
                  <option>Parnaíba (Centro)</option>
                  <option>Freitas</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>

            <div class="mb-8">
              <label for="whatsapp" class="flex items-center text-sm font-semibold text-gray-700 mb-1">
                <svg class="w-5 h-5 mr-2 text-teal-600" fill="currentColor" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2.5 15.5c-.3 0-.6-.1-.8-.3l-2.4-1.4c-.4-.2-.5-.7-.3-1.1s.7-.5 1.1-.3l2.4 1.4c.1.1.2.2.2.4s-.1.3-.2.4l-2 1.2c-.3.2-.7.2-1 0zm-2-1.2l-2 1.2c-.3.2-.7.2-1 0l-2-1.2c-.3-.2-.4-.7-.2-1.1s.7-.5 1.1-.3l2.4 1.4c.1.1.2.2.2.4s-.1.3-.2.4l-2 1.2c-.3.2-.7.2-1 0zm-2.5-1.5c-.3 0-.6-.1-.8-.3l-2.4-1.4c-.4-.2-.5-.7-.3-1.1s.7-.5 1.1-.3l2.4 1.4c.1.1.2.2.2.4s-.1.3-.2.4l-2 1.2c-.3.2-.7.2-1 0zm-2-1.2l-2 1.2c-.3.2-.7.2-1 0l-2-1.2c-.3-.2-.4-.7-.2-1.1s.7-.5 1.1-.3l2.4 1.4c.1.1.2.2.2.4s-.1.3-.2.4l-2 1.2c-.3.2-.7.2-1 0z"/></svg>
                WhatsApp
              </label>
              <input type="text" id="whatsapp" value="(99) 9.9999-9999" class="w-full border-0 focus:ring-0 bg-gray-100 p-3 rounded-lg text-gray-800 transition duration-150">
              <p class="text-xs text-gray-500 mt-1">
                Enviaremos notificações para este número
              </p>
            </div>

            <div class="bg-teal-50 border border-teal-200 text-teal-700 p-4 rounded-lg mb-8">
              <h4 class="flex items-center font-bold mb-2">
                <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>
                Como funciona:
              </h4>
              <ul class="text-sm list-none space-y-1 ml-0 pl-0">
                <li class="pl-0">- Você receberá uma notificação 1h30 antes da coleta</li>
                <li class="pl-0">- As mensagens são enviadas via WhatsApp</li>
                <li class="pl-0">- O serviço é totalmente gratuito</li>
                <li class="pl-0">- Você pode cancelar a qualquer momento</li>
              </ul>
            </div>

            <button type="submit" class="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-lg shadow-md transition duration-200">
              Cadastrar Agora
            </button>
          </form>
        </div>
      </div>
    </main>
    
    <footer class="bg-teal-800 text-white py-12 mt-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div>
          <div class="flex items-center space-x-2 mb-4">
            <svg class="w-10 h-10 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.75L6.75 13.5l1.41-1.41L11 15.33l4.84-4.84 1.41 1.41L11 17.75z"/>
            </svg>
            <span class="text-2xl font-bold">Limpa <span class="text-emerald-400">City</span></span>
          </div>
          <p class="text-sm text-gray-300 pr-4">
            Promovendo saneamento básico e preservação ambiental urbana através da tecnologia. Juntos por uma cidade mais limpa e sustentável.
          </p>
        </div>
        
        <div>
          <h4 class="text-lg font-bold border-b-2 border-emerald-400 pb-2 mb-4">
            LINKS RÁPIDOS
          </h4>
          <ul class="space-y-2 text-gray-300">
            <li><a href="#" class="hover:text-emerald-400 transition">Início</a></li>
            <li><a href="#" class="hover:text-emerald-400 transition">Cadastro</a></li>
            <li><a href="#" class="hover:text-emerald-400 transition">Educação ambiental</a></li>
            <li><a href="#" class="hover:text-emerald-400 transition">Sobre</a></li>
          </ul>
        </div>
        
        <div>
          <h4 class="text-lg font-bold border-b-2 border-emerald-400 pb-2 mb-4">
            CONTATO
          </h4>
          <ul class="space-y-2 text-gray-300">
            <li>Instagram</li>
            <li>Número Telefone</li>
            <li>Parnaíba, PI</li>
          </ul>
        </div>
        
      </div>
    </footer>
  </div>
</template>

<script setup>
// Lógica Vue 3 com setup script
// Você pode adicionar reatividade (ref), estado e métodos aqui
const handleSubmit = () => {
  // Lógica de submissão do formulário
  console.log('Formulário enviado!');
  // Implemente aqui a chamada API ou a navegação
}
</script>

<style scoped>
</style>