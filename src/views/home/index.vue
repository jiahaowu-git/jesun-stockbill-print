<template>
  <div bg-stone-50 h-39px leading-39px flex justify-start items-center border-1 border-gray-200>
    <span class="tab" :class="{ current: currentTab === 'payable' }" @click="handleChangeCurrentTab('payable')">应付单列表</span>
    <!-- <span class="tab" :class="{ current: currentTab === 'poorder' }" @click="handleChangeCurrentTab('poorder')">采购订单列表</span> -->
  </div>

  <div mt-10px>
    <transition name="fade-slide" mode="out-in">
      <Payable v-if="currentTab === 'payable'"></Payable>
      <Poorder v-else-if="currentTab === 'poorder'"></Poorder>
      <div v-else></div>
    </transition>
  </div>
</template>

<script setup>
import Payable from './container/Payable/index.vue'
import Poorder from './container/Poorder/index.vue'

const currentTab = ref('payable')

function handleChangeCurrentTab(e) {
  currentTab.value = e
}
</script>

<style lang="scss" scoped>
.tab {
  &.current {
    color: $primary-color;
    background-color: #fff;
  }
  margin-top: 1px;
  border-right: 1px solid #dcdfe6;
  padding-left: 15px;
  padding-right: 15px;
  cursor: pointer;
  &:last-child {
    border-right: none;
  }
  transition: all 0.3s ease;
  &:hover {
    color: $primary-color;
  }
}
</style>
