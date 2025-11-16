<script setup>
import { ref } from 'vue';

const form = ref({
  nome: '',
  bairro: '',
  whatsapp: ''
});

const bairros = ['Centro', 'Pindorama', 'Mão Santa', 'Frei Higino', 'São Benedito', 'Outro'];
const formError = ref('');
const formSuccess = ref('');

const handleSubmit = () => {
  formError.value = '';
  formSuccess.value = '';

  if (!form.value.nome || !form.value.bairro || !form.value.whatsapp) {
    formError.value = 'Todos os campos são obrigatórios.';
    return;
  }

  // Simulação de envio
  console.log('Dados do formulário:', form.value);
  formSuccess.value = `Obrigado por se cadastrar, ${form.value.nome}! Você receberá as notificações em breve.`;
  
  // Limpar formulário
  form.value = { nome: '', bairro: '', whatsapp: '' };
};
</script>

<template>
  <div class="bg-white py-16">
    <div class="container mx-auto px-6">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-2">Cadastre-se no LimpaCity</h1>
        <p class="text-center text-gray-600 mb-12">É rápido, fácil e gratuito. Comece a receber os alertas da coleta de lixo.</p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <!-- Formulário -->
          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div>
              <label for="nome" class="block text-sm font-medium text-gray-700">Nome Completo</label>
              <input type="text" id="nome" v-model="form.nome" placeholder="Digite seu nome completo"
                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500">
            </div>
            <div>
              <label for="bairro" class="block text-sm font-medium text-gray-700">Bairro</label>
              <select id="bairro" v-model="form.bairro"
                class="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500">
                <option disabled value="">Selecione seu Bairro</option>
                <option v-for="bairro in bairros" :key="bairro" :value="bairro">{{ bairro }}</option>
              </select>
            </div>
            <div>
              <label for="whatsapp" class="block text-sm font-medium text-gray-700">WhatsApp</label>
              <input type="tel" id="whatsapp" v-model="form.whatsapp" placeholder="(99) 9 9999-9999"
                class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500">
            </div>
            <div v-if="formError" class="text-red-600 text-sm">{{ formError }}</div>
            <div v-if="formSuccess" class="text-green-600 text-sm">{{ formSuccess }}</div>
            <button type="submit"
              class="w-full bg-teal-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-600 transition-colors duration-300 text-lg">
              Cadastrar Agora
            </button>
          </form>

          <!-- Box de Informação -->
          <div class="bg-teal-50 border border-teal-200 text-teal-800 p-6 rounded-lg">
            <h3 class="font-bold text-lg mb-4">Como funciona:</h3>
            <ul class="space-y-3 text-sm list-disc list-inside">
              <li>Você receberá uma notificação 1h30 antes da coleta.</li>
              <li>As mensagens são enviadas via WhatsApp.</li>
              <li>O serviço é totalmente gratuito.</li>
              <li>Você pode cancelar a qualquer momento.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>