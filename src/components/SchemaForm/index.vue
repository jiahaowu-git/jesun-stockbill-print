<template>
  <el-form ref="formRef" :model="formModel" :v-bind="$attrs">
    <el-form-item
      v-for="(item, key, index) in schema"
      :key="key"
      :prop="key"
      :label="item.title"
      :rules="item.rules ? item.rules : []"
      v-bind="item.props ? item.props : {}"
    >
      <!-- input -->
      <el-input
        v-if="item?.type === 'string'"
        v-model="formModel[key]"
        v-bind="item['ui:props'] ? item['ui:props'] : {}"
      ></el-input>

      <!-- select -->
      <el-select
        v-if="item?.type === 'enum'"
        v-model="formModel[key]"
        v-bind="item['ui:props'] ? item['ui:props'] : {}"
        v-on="item['listeners'] || {}"
        @change="($event) => compChange($event, key, item)"
      >
        <el-option
          v-for="option in item['enmu:options']"
          :key="option.key"
          :label="option.label"
          :value="option.value"
        />
      </el-select>

      <!-- daterange -->
      <el-date-picker
        v-else-if="item?.type === 'date'"
        v-model="formModel[key]"
        v-bind="item['ui:props'] ? item['ui:props'] : {}"
      ></el-date-picker>

      <!-- datetimerange -->
    </el-form-item>

    <el-form-item>
      <el-button type="primary" @click="onSearch">搜索</el-button>
      <el-button plain @click="onReset">重置</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup>
import dayjs from 'dayjs'

const props = defineProps({
  schema: {
    type: Object,
    default: () => {},
  },
})

const custEmits = computed(() => {})

const emits = defineEmits(['search', 'reset', 'renderSuccess', 'compChange'])

watch(
  () => props.schema,
  (newVal, oldVal) => {
    onSearch()
  },
  {
    deep: true,
    immediate: false,
  }
)

// 表单实例
const formRef = ref(null)

// 表单模型
const formModel = ref({})

/** 初始化表单 */
function initForm() {
  createFormModel()
  emits('renderSuccess', unref(formModel))
}

/** 创建表单模型 */
function createFormModel() {
  for (let key in props.schema) {
    formModel.value[key] = props.schema[key]?.defaultValue
  }
}

/** 搜索 */
function onSearch() {
  // 校验表单
  formRef.value?.validate((valid) => {
    if (valid) {
      emits('search', unref(formModel))
    }
    return false
  })
}

/** 重置 */
function onReset() {
  // 重置表单模型
  createFormModel()
  // 重置表单
  formRef.value?.resetFields()
  emits('reset')
}

function compChange(e, schemaKey, schemaItem) {
  emits('compChange', {
    changeValue: e,
    schemaKey,
    schemaItem,
  })
}

// 调用初始化
initForm()
// onMounted(() => {
//   createFormModel()
// })
</script>
