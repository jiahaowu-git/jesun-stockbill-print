<template>
  <div flex flex-nowrap h-full overflow-hidden>
    <MenuList w-250px flex-grow-0 flex-shrink-0 @change="onChange"></MenuList>
    <RightContent :current-menu="currentMenu" flex-1 pl-10px overflow-x-hidden overflow-y-auto></RightContent>
  </div>
</template>

<script setup>
import MenuList from './container/MenuList.vue'
import RightContent from './container/RightContent.vue'

const currentMenu = ref('1')

function onChange(e) {
  currentMenu.value = e
}
</script>
