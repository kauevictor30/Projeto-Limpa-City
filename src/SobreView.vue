<script setup>
// Ícones SVG (placeholders)
const CommunicationIcon = { template: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-6.75 3h9m-9 3h9M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>` };
const CommunityIcon = { template: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.962a3.75 3.75 0 015.25 0m-5.25 0a3.75 3.75 0 00-5.25 0M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" /></svg>` };
const TechIcon = { template: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" /></svg>` };
const QualityLifeIcon = { template: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>` };

const objectives = [
  { icon: CommunicationIcon, title: "Melhorar a Comunicação", text: "Criar um canal direto e eficiente entre a gestão de resíduos e os moradores." },
  { icon: CommunityIcon, title: "Conscientizar a Comunidade", text: "Educar sobre a importância da coleta seletiva e do descarte correto." },
  { icon: TechIcon, title: "Inovar com Tecnologia", text: "Utilizar a tecnologia para resolver problemas urbanos cotidianos de forma simples." },
  { icon: QualityLifeIcon, title: "Melhorar a Qualidade de Vida", text: "Contribuir para bairros mais limpos, organizados e sustentáveis." },
];

const team = ["Estudante 1", "Estudante 2", "Estudante 3", "Estudante 4"];
</script>

<template>
  <div class="bg-white py-16">
    <div class="container mx-auto px-6">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-2">Conheça o LimpaCity</h1>
        <p class="text-center text-gray-600 mb-12">Nossa missão é usar a tecnologia para criar cidades mais limpas e comunidades mais conscientes.</p>

        <!-- Nossa História -->
        <section class="mb-12">
          <h2 class="text-2xl font-bold text-gray-800 mb-4">Nossa História</h2>
          <div class="space-y-4 text-gray-700">
            <p>O LimpaCity nasceu de uma observação simples: muitos moradores perdiam o horário da coleta de lixo, resultando em ruas sujas e problemas de saúde pública. Vimos a oportunidade de usar uma ferramenta que todos têm em mãos, o WhatsApp, para criar uma solução direta e eficaz.</p>
            <p>O projeto foi desenvolvido por estudantes de Análise e Desenvolvimento de Sistemas, com o objetivo de aplicar o conhecimento acadêmico em um problema real da comunidade, promovendo a sustentabilidade e a cidadania.</p>
          </div>
        </section>

        <!-- Nossos Objetivos -->
        <section class="mb-12">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">Nossos Objetivos</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div v-for="obj in objectives" :key="obj.title" class="flex items-start p-4 border rounded-lg">
              <component :is="obj.icon" class="w-10 h-10 text-teal-500 mr-4 flex-shrink-0" />
              <div>
                <h3 class="font-bold text-lg">{{ obj.title }}</h3>
                <p class="text-gray-600 text-sm">{{ obj.text }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Equipe -->
        <section class="mb-12">
          <h2 class="text-2xl font-bold text-gray-800 mb-4">Equipe de Desenvolvimento</h2>
          <ul class="flex flex-wrap gap-x-6 gap-y-2">
            <li v-for="member in team" :key="member" class="font-medium text-gray-700">{{ member }}</li>
          </ul>
        </section>

        <!-- Parceiros -->
        <section class="mb-12">
          <h2 class="text-2xl font-bold text-gray-800 mb-4">Parceiros</h2>
          <p class="text-gray-700">Este projeto conta com o apoio da prefeitura municipal e de empresas locais comprometidas com a sustentabilidade e o bem-estar da nossa cidade.</p>
        </section>

        <!-- Informações do Projeto -->
        <footer class="text-center border-t pt-8 mt-12 text-sm text-gray-500">
          <p><span class="font-semibold">Instituição:</span> Instituto Federal do Piauí (IFPI)</p>
          <p><span class="font-semibold">Curso:</span> Análise e Desenvolvimento de Sistemas</p>
          <p><span class="font-semibold">Área:</span> Projeto Integrador</p>
        </footer>

      </div>
    </div>
  </div>
</template>