<template>
  <WinBarTop />
  <div v-loading="appStore.appLoading" class="main">
    <el-config-provider :locale="locale">
      <router-view v-slot="{ Component }">
        <component :is="Component" />
      </router-view>
    </el-config-provider>
  </div>
</template>

<script setup>
import { ElConfigProvider } from 'element-plus'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import WinBarTop from '@/components/WinBarTop/index.vue'
import useStore from '@/store'

const { appStore } = useStore()

const locale = zhCn
</script>

<style lang="scss">
#app {
  height: 100%;
  .n-config-provider {
    height: inherit;
  }
}

.main {
  // background-color: #fff;
  height: calc(100vh - 50px);
  // margin-top: 10px;
  width: 100%;
  padding: 10px;
  box-sizing: border-box;
  overflow-x: hidden;
  overflow-y: auto;
}
</style>
