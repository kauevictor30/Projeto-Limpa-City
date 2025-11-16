<script setup>
import { RouterLink } from 'vue-router';
import FeatureCard from './FeatureCard.vue';
import CtaBanner from './CtaBanner.vue';

// Ícones SVG (placeholders)
const AwarenessIcon = { template: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18.375a6.375 6.375 0 006.375-6.375h-12.75A6.375 6.375 0 0012 18.375zM12 3.75v9" /></svg>` };
const ManagementIcon = { template: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375l-1.5-1.5-6.375 6.375-6.375-6.375-1.5 1.5L12 14.25l8.25-7.875zM12 15.75h.008v.008H12v-.008z" /></svg>` };
const ConnectionIcon = { template: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" /></svg>` };

const features = [
  {
    icon: AwarenessIcon,
    title: 'Conscientização Coletiva',
    description: 'Eduque-se sobre a importância da coleta seletiva e do descarte correto, fortalecendo a comunidade.'
  },
  {
    icon: ManagementIcon,
    title: 'Gestão Sustentável',
    description: 'Receba alertas precisos e evite o acúmulo de lixo nas ruas, contribuindo para uma cidade mais limpa.'
  },
  {
    icon: ConnectionIcon,
    title: 'Conexão Simples',
    description: 'Tudo o que você precisa é o WhatsApp. Sem apps complicados, apenas notificações diretas e úteis.'
  }
];
</script>

<template>
  <div>
    <!-- Seção Hero -->
    <section class="relative bg-gray-700 text-white py-20 md:py-32 bg-cover bg-center" style="background-image: url('https://images.unsplash.com/photo-1599946343388-22a351a32473?q=80&w=2070&auto=format&fit=crop');">
      <div class="absolute inset-0 bg-black opacity-50"></div>
      <div class="container mx-auto px-6 text-center relative z-10">
        <h1 class="text-4xl md:text-6xl font-bold leading-tight mb-4">Transforme seu bairro em um lugar mais limpo e sustentável.</h1>
        <p class="text-lg md:text-xl mb-8">Receba notificações automáticas via WhatsApp sobre os horários da coleta de lixo e nunca mais perca o dia da coleta.</p>
        <div class="flex justify-center space-x-4">
          <RouterLink to="/cadastre-se" class="bg-teal-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-600 transition-transform transform hover:scale-105">
            Cadastre-se
          </RouterLink>
          <RouterLink to="/sobre" class="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-gray-800 transition-colors">
            Saiba mais
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Seção de Recursos -->
    <section class="py-20 bg-white">
      <div class="container mx-auto px-6">
        <h2 class="text-3xl font-bold text-center text-gray-800 mb-12">Como a LimpaCity funciona?</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard v-for="feature in features" :key="feature.title" :icon="feature.icon" :title="feature.title" :description="feature.description" />
        </div>
      </div>
    </section>

    <!-- Seção CTA Banner -->
    <CtaBanner />
  </div>
</template>