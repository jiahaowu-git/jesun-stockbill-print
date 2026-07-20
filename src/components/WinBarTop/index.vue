<template>
  <div
    v-if="isShowTopBar"
    class="topbar"
    color-neutral-200
    bg-black
    text-14px
    h-40px
    box-border
    p-2px
    shadow-md
    flex
    justify-left
    items-stretch
    z-9999999
    relative
    select-none
  >
    <div class="topbar-logo" flex-grow-0 flex-shrink-0 mx-10px flex justify-center items-center>
      <img src="@/assets/images/icon.png" w-25px h-25px cursor-pointer />
    </div>

    <!-- 按钮 -->
    <div class="topbar-menus" flex-grow-0 flex-shrink-0 flex justify-start items-stretch h-full>
      <div
        v-for="menu in menus"
        :key="menu.id"
        class="menu-btn"
        min-w-60px
        bg-black
        cursor-pointer
        flex
        justify-center
        items-center
        hover:bg-neutral-600
        transition-bg
        duration-300
        ease-in-out
        relative
      >
        {{ menu.title }}
        <div
          v-if="menu.children && menu.children.length"
          class="child-menus"
          absolute
          top-full
          left-0
          bg-neutral-600
          border-1
          shadow-md
          p-6px
          w-220px
          rounded-b-5px
          z--1
        >
          <span
            v-for="childMenu in menu.children"
            :key="childMenu.id"
            class="child-menu-btn"
            block
            w-full
            h-35px
            text-center
            whitespace-nowrap
            p-6px
            flex
            justify-between
            items-center
            hover:bg-blue-600
            transition-bg
            duration-300
            ease-in-out
            border-t-0
            border-l-0
            border-r-0
            border-b-1
            border-solid
            border-dark-800
            last:border-b-0
            @click="handleMenuClick(childMenu)"
          >
            <span>{{ childMenu.title }}</span>
            <span v-if="childMenu.shortcut">{{ childMenu.shortcut }}</span>
          </span>
        </div>
      </div>
    </div>

    <!-- 标题 -->
    <div
      class="topbar-title"
      flex-grow
      flex-shrink
      flex
      justify-center
      items-center
      @dblclick.self="handleWindowMaxOrUnmax()"
      @mousedown.self="handleMouseDown"
      @mousemove.self="handleMouseMove"
      @mouseup.self="handleMouseUp"
      @mouseout.self="handleMouseOut"
    >
      {{ route?.meta?.title }}
    </div>

    <!--  -->
    <div class="topbar-tools" flex-grow-0 flex-shrink-0 flex justify-start items-stretch h-full>
      <div
        class="tool-btn"
        min-w-50px
        cursor-pointer
        flex
        justify-center
        items-center
        hover:bg-neutral-600
        transition-bg
        duration-300
        ease-in-out
        @click="handleWindowMin"
      >
        <icon-icon-park-outline:minus />
      </div>
      <div
        class="tool-btn"
        min-w-50px
        cursor-pointer
        flex
        justify-center
        items-center
        hover:bg-neutral-600
        transition-bg
        duration-300
        ease-in-out
        @click="handleWindowMaxOrUnmax()"
      >
        <icon-icon-park-outline:square v-show="!appStore.fullScreen" />
        <icon-icon-park-outline:copy v-show="appStore.fullScreen" />
      </div>
      <div
        class="tool-btn"
        min-w-50px
        cursor-pointer
        flex
        justify-center
        items-center
        hover:bg-red-600
        transition-bg
        duration-300
        ease-in-out
        @click="handleWindowClose"
      >
        <icon-icon-park-outline:close />
      </div>
    </div>
  </div>
</template>

<script setup>
import useStore from '@/store'
import { useRouter, useRoute } from 'vue-router'
import { ipcRenderer } from 'electron'
import { debounce, throttle } from '@/utils'

const { appStore } = useStore()

const router = useRouter()
const route = useRoute()

const isShowTopBar = computed(() => {
  return !route?.name?.includes(['About'])
})

const menus = ref([
  {
    id: 'projects',
    level: 1,
    title: '项目',
    children: [
      // {
      //   id: 'payable',
      //   level: 2,
      //   title: '应付单打印',
      //   routeName: 'Home',
      // },
      // {
      //   id: 'prdmo',
      //   level: 2,
      //   title: '任务单查询',
      //   routeName: 'PrdMo',
      // },
      {
        id: 'prdmo',
        level: 2,
        title: '入库单查询',
        routeName: 'StockBill',
      },
    ],
  },
  {
    id: 'props',
    level: 1,
    title: '操作',
    children: [
      {
        id: 'refresh',
        level: 2,
        title: '刷新',
        shortcut: 'Crtrl + R',
      },
      {
        id: 'close',
        level: 2,
        title: '退出',
      },
    ],
  },
  {
    id: 'other',
    level: 1,
    title: '其它',
    children: [
      {
        id: 'about',
        level: 2,
        title: '关于',
      },
    ],
  },
])

/** 菜单点击事件 */
function handleMenuClick(e) {
  if (e.routeName) {
    if (e.routeName === route?.name) return
    router.push({
      name: e.routeName,
    })
  } else if (e.id === 'refresh') {
    handleWindowReload()
  } else if (e.id === 'close') {
    handleWindowClose()
  } else if (e.id === 'about') {
    handleWindowAbout()
  } else {
    return false
  }
}

/** 窗口最小化 */
function handleWindowMin() {
  ipcRenderer.send('window-min')
}

/** 窗口关闭 */
function handleWindowClose() {
  ipcRenderer.send('window-close')
}

/** 窗口最大或还原 */
function handleWindowMaxOrUnmax() {
  if (appStore.fullScreen) {
    ipcRenderer.send('window-unmax')
    appStore.setFullScreen(false)
  } else {
    ipcRenderer.send('window-max')
    appStore.setFullScreen(true)
  }
}

/** 关于窗口 */
function handleWindowAbout() {
  // ipcRenderer.send('window-about')
  let windowsHref = window.location.href
  const locationURL = windowsHref.substring(0, windowsHref.indexOf('#') + 1) + '/about'
  ipcRenderer.send('new-window', {
    route: '/about',
    url: locationURL,
    windowOptions: {},
  })
}

/** 刷新窗口 */
function handleWindowReload() {
  ipcRenderer.send('window-reload')
}

/** 鼠标按下 */
function handleMouseDown() {
  if (appStore.canMoving) return
  if (appStore.fullScreen) return
  appStore.setCanMoving(true)
  const XY = ipcRenderer.sendSync('window-move-start')
  appStore.setMoveXY(JSON.parse(XY))
}

/** 鼠标移动 */
function handleMouseMove(e) {
  if (!appStore.canMoving) return
  const params = {
    x: e.screenX - appStore.moveXY.x,
    y: e.screenY - appStore.moveXY.y,
  }
  ipcRenderer.send('window-move', JSON.stringify(params))
}

/** 鼠标抬起 */
function handleMouseUp() {
  appStore.setCanMoving(false)
}

/** 鼠标 移出事件 */
function handleMouseOut() {
  appStore.setCanMoving(false)
}

// 按键1
let code1 = null
// 按键2
let code2 = null

/** 按键按下事件 */
const keydownEvent = (e) => {
  let evn = e || event
  let key = evn.keyCode || evn.which || evn.charCode
  if (key === 17) {
    code1 = 'ctrl'
  }
  if (key === 82) {
    code2 = 'r'
  }
  if (code1 === 'ctrl' && code2 === 'r') {
    handleWindowReload()
  }
}

/** 按键抬起事件 */
const keyupEvent = (e) => {
  code1 = null
  code2 = null
}

onMounted(() => {
  document.addEventListener('keydown', keydownEvent)
  document.addEventListener('keyup', keyupEvent)
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', keydownEvent)
  document.removeEventListener('keyup', keyupEvent)
})
</script>

<style lang="scss" scoped>
// .topbar-title {
//   -webkit-app-region: drag;
// }
// .topbar-logo {
//   -webkit-app-region: drag;
// }

.child-menus {
  // display: none;
  display: none;
}
.menu-btn:hover {
  .child-menus {
    display: block;
    animation: fade-in 0.4s ease;
  }
}

@keyframes fade-in {
  0% {
    transform: translateX(-20%) scale(0.3);
    transform-origin: left top;
    opacity: 0;
  }
  100% {
    transform: translateX(0) scale(1);
    opacity: 1;
  }
}
@keyframes fade-out {
  0% {
    transform: translateX(0) scale(1);
    transform-origin: left top;
    opacity: 1;
  }
  100% {
    transform: translateX(-20%) scale(0.5);
    opacity: 0;
  }
}
</style>
