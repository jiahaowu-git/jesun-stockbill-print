<template>
  <div flex justify-start w-300px>
    <el-input v-model="billNo" placeholder="请输入应付单单据编号" clearable @keyup.enter="handleConfirm" />
    <el-button type="primary" ml-15px @click="handleConfirm">打印</el-button>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'

const emits = defineEmits(['confirm'])

const billNo = ref('')

function handleConfirm() {
  if (!billNo.value) {
    ElMessage({
      message: '请填写 应付单-单据编号',
      type: 'warning',
    })
    return
  }

  emits('confirm', unref(billNo))
}

function onReset() {
  billNo.value = ''
}

defineExpose({
  onReset,
})
</script>
