<script setup>
  defineProps(["imagemCard", "tituloCard", "infoCard"])

</script>

<template>
    <div class="bg-[#00B7A7] m-1 p-7 rounded-[20px] shadow-xl/25">
        <div class="flex items-center">
            <img class="w-15" :src="imagemCard" alt="">
            <span class="text-white font-bold">{{ tituloCard}}</span>
        </div>
        <p class="text-white">
            {{ infoCard }}
        </p>
    </div>
</template>
