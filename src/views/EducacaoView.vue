<template>
  <div class="bg-white py-16">
    <div class="container mx-auto px-6">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">Aprenda sobre a separação correta de resíduos</h1>
        <p class="text-center text-gray-600 mb-12">Pequenas ações geram grandes mudanças. Entenda como você pode ajudar.</p>

        <!-- Tipos de Resíduos -->
        <section class="mb-12">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">Tipos de Resíduos</h2>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-green-100 p-6 rounded-lg">
              <h3 class="font-bold text-xl text-green-800 mb-2">Lixo Orgânico</h3>
              <p class="text-green-700">Restos de alimentos, cascas de frutas, legumes, borra de café, etc. Podem ser usados para compostagem.</p>
            </div>
            <div class="bg-blue-100 p-6 rounded-lg">
              <h3 class="font-bold text-xl text-blue-800 mb-2">Lixo Reciclável</h3>
              <p class="text-blue-700">Papel, plástico, metal e vidro. Devem ser limpos e secos antes do descarte para facilitar a reciclagem.</p>
            </div>
          </div>
        </section>

        <!-- Como Separar -->
        <section class="mb-12">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">Como separar corretamente</h2>
          <div class="space-y-4">
            <div class="flex items-start"><span class="bg-teal-500 text-white rounded-full w-8 h-8 text-center leading-8 font-bold mr-4">1</span><p>Tenha duas lixeiras: uma para orgânicos e outra para recicláveis. Isso simplifica o processo diário.</p></div>
            <div class="flex items-start"><span class="bg-teal-500 text-white rounded-full w-8 h-8 text-center leading-8 font-bold mr-4">2</span><p>Lave as embalagens recicláveis (potes, garrafas) para remover restos de alimentos e evitar mau cheiro.</p></div>
            <div class="flex items-start"><span class="bg-teal-500 text-white rounded-full w-8 h-8 text-center leading-8 font-bold mr-4">3</span><p>Descarte o lixo nos dias corretos de coleta para cada tipo, conforme os avisos que você receberá.</p></div>
          </div>
        </section>

        <!-- Guia Rápido -->
        <section class="mb-12">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">Guia Rápido de Reciclagem</h2>
          <div class="grid md:grid-cols-2 gap-8">
            <div>
              <h3 class="font-bold text-lg text-green-600 mb-3">✅ Pode Reciclar</h3>
              <ul class="list-disc list-inside space-y-1 text-gray-700">
                <li>Garrafas PET, potes de plástico, embalagens de limpeza</li>
                <li>Latas de alumínio e aço</li>
                <li>Jornais, revistas, caixas de papelão</li>
                <li>Garrafas e potes de vidro</li>
              </ul>
            </div>
            <div>
              <h3 class="font-bold text-lg text-red-600 mb-3">❌ Não Pode Reciclar</h3>
              <ul class="list-disc list-inside space-y-1 text-gray-700">
                <li>Fotografias, fitas adesivas, papel carbono</li>
                <li>Esponjas de aço, clipes, grampos</li>
                <li>Espelhos, lâmpadas, cerâmica</li>
                <li>Pilhas e baterias (descarte especial)</li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Compostagem -->
        <section>
          <h2 class="text-2xl font-bold text-gray-800 mb-6">Compostagem Doméstica</h2>
          <p class="text-gray-600 mb-6">Transforme seu lixo orgânico em adubo rico em nutrientes para suas plantas. É uma ótima forma de reduzir o lixo enviado para aterros.</p>
          <div class="grid md:grid-cols-3 gap-4 text-center">
            <div class="border p-4 rounded-lg"><h4 class="font-bold">Benefícios</h4><p class="text-sm text-gray-600">Reduz o lixo, cria adubo natural.</p></div>
            <div class="border p-4 rounded-lg"><h4 class="font-bold">O que compostar</h4><p class="text-sm text-gray-600">Cascas de frutas, vegetais, borra de café.</p></div>
            <div class="border p-4 rounded-lg"><h4 class="font-bold">Tempo</h4><p class="text-sm text-gray-600">Leva de 2 a 3 meses para o composto ficar pronto.</p></div>
          </div>
        </section>

      </div>
    </div>
  </div>
</template>