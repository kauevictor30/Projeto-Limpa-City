<script setup>
    import CardsComponents from '../components/sobreComponents/CardsComponents.vue'
    import Alvo from '../assets/Alvo.svg'
    import Coracao from '../assets/Coracao.svg'
    import Lampada from '../assets/Lampada.svg'
    import Pessoas from '../assets/Pessoas.svg'
</script>

<template>
    <head>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
        rel="stylesheet">
    </head>
    <main class="px-[104px] pt-[38px]">
        <div class="py-[30px] rounded-[20px] shadow-xl/30 bg-[#fff]">
            <div class="m-[85px]">
                <h1 class="text-center font-bold text-[40px] text-shadow-[0_4px_4px_rgb(0_0_0_/_0.25)]">Nossa História</h1>
                <div>
                    <p class="text-center text-[18px] text-gray-700">O LimpaCity iniciou-se como um projeto de extensão da disciplina de Práticas Interdisciplinares do curso de Análise e Desenvolvimento de Sistemas da Uninassau Parnaíba. Desenvolvido por estudantes comprometidos com a transformação social, o projeto visa atuar em bairros que necessitam de maior atenção quanto às condições de saneamento básico e preservação ambiental.</p>
                    <p class="text-center text-[18px] text-gray-700" >Observamos que muitos moradores enfrentam dificuldades em acompanhar os horários corretos da coleta de lixo, resultando em acúmulo de resíduos nas ruas, problemas de saúde pública e degradação ambiental. A partir dessa realidade, desenvolvemos uma solução tecnológica simples, acessível e eficaz.</p>
                    <p class="text-center text-[18px] text-gray-700">Nossa plataforma permite que moradores se cadastrem facilmente e recebam notificações automáticas via WhatsApp sobre os horários de coleta em seus bairros. Além disso, promovemos educação ambiental e incentivamos práticas sustentáveis na comunidade.</p>
                </div>
            </div>
        </div>
        <div class="grid grid-cols-2 grid-rows-2 gap-4 py-10">

            <CardsComponents :imagem-card="Alvo" titulo-card="Melhorar a Comunicação" info-card="Facilitar a comunicação entre população e serviço de coleta, reduzindo problemas relacionados ao descarte fora do horário."/>
            
            <CardsComponents :imagem-card="Pessoas" titulo-card="Conscientizar a Comunidade" info-card="Promover a conscientização ambiental através de informações educativas sobre separação correta de resíduos e práticas sustentáveis."/>

            <CardsComponents :imagem-card="Lampada" titulo-card="Inovar com Tecnologia" info-card="Utilizar a tecnologia como ponte entre gestão pública e moradores, tornando os serviços mais eficientes e acessíveis."/>

            <CardsComponents :imagem-card="Coracao" titulo-card="Melhorar a Qualidade de Vida" info-card="Contribuir para cidades mais limpas, saudáveis e sustentáveis, reduzindo riscos à saúde pública e ao meio ambiente."/>
            
        </div>
        <div class="rounded-[20px] shadow-xl/30 bg-[#fff]">
            <div class="m-[30px]">
                <h1 class="p-4 text-center font-bold text-[40px] text-[#017373] text-shadow-[0_4px_4px_rgb(0_0_0_/_0.25)]">Equipe de Desenvolvimento</h1>
                <div>
                    <p class="text-center ">O LimpaCity foi desenvolvido por estudantes do curso de Análise e Desenvolvimento de Sistemas da Uninassau Parnaíba, sob orientação da disciplina de Práticas Interdisciplinares:</p>
                </div>
                <div class="flex justify-center">
                    <div class="m-10 font-bold">
                        <p>Adiel Alves Sousa</p>
                        <p>Guilherme Nascimento da Silva</p>
                        <p>Maria Lara de Miranda Rodrigues</p>
                        <p>Matheus de Carvalho Aragão</p>
                        <p>Miguel de Sousa da Silva</p>
                        <p>Thiago Pereira Sousa</p>
                    </div>
                    <div class="m-10 font-bold">
                        <p>Adriano Lima De Pinho</p>
                        <p>Kauê Victor Dos Santos Lima</p>
                        <p>Maria Tainá de Miranda Feitosa</p>
                        <p>Mateus Pacífico Alves de Castro</p>
                        <p>Sara Beatriz Silva Oliveira</p>
                    </div>
                </div>
            </div>
        </div>
        <div class="rounded-[20px] shadow-xl/30 bg-[#048C80]">
            <div class="m-[30px]">
                <h1 class="text-sm p-4 text-center font-bold text-[40px] text-[#fff] text-shadow-[0_4px_4px_rgb(0_0_0_/_0.25)]">Parceiros</h1>
                <div class="justify-center">
                    <p class="text-justify w-[80%] m-auto text-shadow-[0_4px_4px_rgb(0_0_0_/_0.25)] text-[#fff]">O projeto conta com o apoio da Prefeitura Municipal, Secretaria de Meio Ambiente e cooperativas de reciclagem como a SN Ambiental, que trabalham em conjunto para tornar nossa cidade mais limpa e sustentável.</p>
                    <p class="text-center p-10 text-[#fff] text-shadow-[0_4px_4px_rgb(0_0_0_/_0.25)]">Instituição: Uninassau Parnaíba | Curso: Análise e Desenvolvimento de Sistemas | Área Temática: Tecnologia Ambiental</p>
                </div>
            </div>
        </div>
    </main>


</template>

<style scoped>
    main {
        background: #F1E7DD;
        font-family: "Montserrat";      
    }

</style>