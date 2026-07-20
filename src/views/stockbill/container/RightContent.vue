<template>
  <div>
    <Transition name="fade-slide" mode="out-in">
      <div v-if="currentMenu === '1'"><list-wg /></div>
      <div v-else-if="currentMenu === '2'"><list-ww /></div>
      <div v-else-if="currentMenu === '3'"><list-zz /></div>
      <div v-else></div>
    </Transition>
  </div>
</template>
<script setup>
import ListWg from './list-wg.vue'
import ListWw from './list-ww.vue'
import ListZz from './list-zz.vue'

const props = defineProps({
  currentMenu: {
    type: String,
    default: '',
  },
})
</script>
