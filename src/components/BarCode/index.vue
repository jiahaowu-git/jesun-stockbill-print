<template>
  <div>
    <svg id="barcode"></svg>
  </div>
</template>

<script setup>
import JsBarcode from 'jsbarcode'

const props = defineProps({
  code: {
    type: String,
    default: '',
  },
  options: {
    type: Object,
    default: () => {},
  },
})

onMounted(() => {
  nextTick(() => {
    JsBarcode('#barcode', props.code, props.options)
  })
})
</script>
