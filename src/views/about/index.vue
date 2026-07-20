<template>
  <div flex justify-center items-center h-full relative>
    <div max-w-280px>
      <div flex justify-left items-center color-blue-700 mb-22px>
        <icon-icon-park-outline:info text-28px font-semibold />
        <span text-18px ml-12px font-semibold>{{ appTitle }}</span>
      </div>
      <ul flex flex-col justify-left items-left text-14px color-black>
        <li>版本: {{ packageJson?.version }}</li>
        <li mt-8px>作者: {{ packageJson?.author }}</li>
        <li v-for="(item, key) in infoList" :key="key" mt-8px>{{ `${key}: ${item}` }}</li>
      </ul>
    </div>
  </div>
</template> 

<script setup>
// import { ipcRenderer } from 'electron'
import packageJson from '../../../package.json'
import { getProcessVersions, getOSVersion } from '@/utils/tools'

const appTitle = import.meta.env.VITE_APP_TITLE

const infoList = ref({})
const versions = getProcessVersions()
infoList.value = {
  Electron: versions?.electron,
  Chrome: versions?.chrome,
  'Node.js': versions?.node,
  V8: versions?.v8,
  OS: getOSVersion(),
}
</script>
