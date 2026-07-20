<template>
  <el-card class="menulist-card" :body-style="{ height: '100%' }">
    <div class="menulist-container" h-full overflow-y-auto overflow-x-hidden>
      <el-menu default-active="1">
        <template v-for="a in dataMenu" :key="a.id">
          <el-sub-menu v-if="a.children && a.children.length" :index="a.id">
            <template #title>
              <Icon v-if="a.icon" :icon="a.icon" :inline="true" text-16px mr-4px></Icon>
              <span :title="a.title">{{ a.title }}</span>
            </template>

            <el-menu-item-group v-for="b in a.children" :key="b.id" :title="b.groupName">
              <el-menu-item v-for="c in b.list" :key="c.id" :index="c.id" @click="handleClick(c.id)">
                <Icon v-if="c.icon" :icon="c.icon" :inline="true" text-16px mr-4px></Icon>
                <span :title="c.title">{{ c.title }}</span>
              </el-menu-item>
            </el-menu-item-group>
          </el-sub-menu>
          <el-menu-item v-else :index="a.id" @click="handleClick(a.id)">
            <Icon v-if="a.icon" :icon="a.icon" :inline="true" text-16px mr-4px></Icon>
            <span :title="a.title">{{ a.title }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </div>
  </el-card>
</template>
<script setup>
import { Icon } from '@iconify/vue'

const emits = defineEmits(['change'])

// 菜单列表
const dataMenu = ref([
  {
    id: '1',
    title: '外购入库单查询',
    icon: 'icon-park-twotone:find',
  },
  {
    id: '2',
    title: '委外入库单查询',
    icon: 'icon-park-twotone:find',
  },
  // {
  //   id: '3',
  //   title: '产品入库单查询',
  //   icon: 'icon-park-twotone:find',
  // },
])

function handleClick(e) {
  emits('change', e)
}
</script>

<style lang="scss" scoped>
.menulist-container {
  :deep(.el-menu) {
    border-right: none;
  }
  :deep(.el-sub-menu .el-menu-item) {
    height: 35px;
    line-height: 32px;
  }
  .el-menu-item {
    span {
      max-width: 110px;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
}
</style>
