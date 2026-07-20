<template>
  <div flex justify-start w-500px>
    <el-date-picker
      v-model="daterange"
      type="daterange"
      range-separator="至"
      start-placeholder="开始日期"
      end-placeholder="结束日期"
      value-format="YYYY-MM-DD"
      clearable
    />
    <el-button type="primary" ml-15px @click="handleConfirm">打印</el-button>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'

const emits = defineEmits(['confirm'])

const daterange = ref(null)

function handleConfirm() {
  if (!daterange.value) {
    ElMessage({
      message: '请填写 应付单-单据编号',
      type: 'warning',
    })
    return
  }

  emits('confirm', unref(daterange))
}

function onReset() {
  daterange.value = null
}

defineExpose({
  onReset,
})
</script>
