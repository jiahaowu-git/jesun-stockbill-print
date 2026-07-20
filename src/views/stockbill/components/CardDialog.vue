<template>
  <el-dialog
    v-model="state.visible"
    :v-bind="$attrs"
    title="物料周转标识卡"
    :center="true"
    :align-center="true"
    @closed="onClosed"
    @open="onOpen"
  >
    <div v-loading="loading" text-center>
      <!-- 条码内容区 -->
      <div v-show="!loading" id="printHtml" min-h-200px>
        <div class="c_1">
          <div flex>
            <span class="c_title_1" w-320px>物料周转标识卡</span>
          </div>
          <div flex>
            <span class="c_qrcode_1" w-120px>
              <QrcodeVue v-if="codeUrl" :value="codeUrl" :size="108" leavel="H"></QrcodeVue>
            </span>
            <span class="c_barcode_1" w-200px>
              <BarCode v-if="codeNo" :code="codeNo" :options="barCodeOptions1"></BarCode>
            </span>
          </div>
          <div flex>
            <span w-80px>计划跟踪号</span>
            <span w-240px>{{ cardState.mto_no }}</span>
          </div>
          <div flex>
            <span w-80px>产品名称</span>
            <span w-240px>
              <div origin-top-left leading-1em :style="scaleBoxStyle1">{{ cardState.material_name }}</div>
            </span>
          </div>
          <div flex>
            <span w-80px>规格型号</span>
            <span w-240px>
              <div origin-top-left leading-1em :style="scaleBoxStyle2">
                {{ cardState.material_model }}
              </div>
            </span>
          </div>
          <div flex>
            <span w-80px>货号</span>
            <span w-80px><el-input v-model="cardState.huohao" resize="none" autosize type="textarea" /></span>
            <span w-80px>PO号</span>
            <span w-80px><el-input v-model="cardState.po" resize="none" autosize type="textarea" /></span>
          </div>
          <div flex>
            <span w-80px>数量</span>
            <!-- <span w-80px>{{ cardState.shuliang }}</span> -->
            <span w-80px><el-input v-model="cardState.shuliang" resize="none" autosize type="textarea" /></span>
            <span w-80px>箱数</span>
            <span w-80px><el-input v-model="cardState.xiangshu" resize="none" autosize type="textarea" /></span>
          </div>
          <div flex>
            <span w-80px>QC</span>
            <span w-240px>QC01/02</span>
          </div>
          <div flex>
            <span w-80px>数量/托</span>
            <span w-80px><el-input v-model="cardState.tuo" resize="none" autosize type="textarea" /></span>
            <span w-80px>检验</span>
            <span w-80px>合格</span>
          </div>
          <div flex>
            <span w-80px>供应商</span>
            <span w-240px><el-input v-model="cardState.gongyingshang" resize="none" autosize type="textarea" /></span>
          </div>
          <div flex>
            <span w-80px>日期</span>
            <span w-240px>{{ dayjs().format('YYYY/M/D') }}</span>
          </div>
        </div>
      </div>

      <!-- 打印 -->
      <!-- <div mt-25px>
        <el-button type="primary" v-print="print">打印</el-button>
      </div> -->
    </div>

    <template #footer>
      <el-button type="primary" v-print="print">打印</el-button>
      <el-button type="default" @click="() => emits('update:show', false)">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { reqStockBillWG, reqStockBillWW, reqStockBillZZ } from '../api'
import QrcodeVue from 'qrcode.vue'
import BarCode from '@/components/BarCode/index.vue'
import { ElLoading } from 'element-plus'
import dayjs from 'dayjs'
import { byteLength } from '@/utils'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  cardFid: {
    type: Number,
    default: null,
  },
  cardFentryid: {
    type: Number,
    default: null,
  },
  // wg - 外购, ww - 委外, zz - 产品
  cardType: {
    type: String,
    default: '',
  },
})

const emits = defineEmits(['update:show'])

const state = reactive({
  visible: false,
})

const defaultCardState = {
  source_bill_no: '',
  mto_no: '',
  material_name: '',
  material_model: '',
  huohao: '',
  po: '',
  shuliang: '',
  xiangshu: '',
  qc: '',
  jianyan: '',
  tuo: '',
  gongyingshang: '',
  riqi: '',
}
const cardState = ref({ ...defaultCardState })

const loading = ref(true)

const codeUrl = ref('')
const codeNo = ref('')
const barCodeOptions1 = reactive({
  text: '',
  displayValue: true,
  fontSize: 13,
  textMargin: 0,
  height: 80,
  width: 1.5,
})

const barCodeOptions2 = reactive({
  text: '',
  displayValue: true,
  fontSize: 13,
  textMargin: 0,
  height: 16,
  width: 1,
})

const scaleBoxStyle1 = computed(() => {
  const nums = byteLength(cardState.value?.material_name || '')
  if (nums < 50) return {}
  const multiple = Math.ceil(nums / 25)
  return {
    zoom: `${1 - Math.floor(multiple / 2) * 0.2}`,
  }
})

const scaleBoxStyle2 = computed(() => {
  const nums = byteLength(cardState.value?.material_model || '')
  if (nums < 50) return {}
  const multiple = Math.ceil(nums / 25)
  return {
    zoom: `${1 - Math.floor(multiple / 2) * 0.2}`,
  }
})

watch(
  () => props.show,
  (newVal, oldVal) => {
    state.visible = newVal
  },
  {
    immediate: true,
    deep: false,
  }
)

const printLoading = ref(null)

const print = ref({
  id: 'printHtml', //这里的id就是上面我们的打印区域id，实现指哪打哪
  popTitle: '&nbsp;', // 打印配置页上方的标题
  extraHead: '', // 最上方的头部文字，附加在head标签上的额外标签，使用逗号分割
  preview: false, // 是否启动预览模式，默认是false
  previewTitle: '', // 打印预览的标题
  previewPrintBtnLabel: '预览结束，开始打印', // 打印预览的标题下方的按钮文本，点击可进入打印
  zIndex: 20005, // 预览窗口的z-index，默认是20002，最好比默认值更高
  beforeOpenCallback() {
    handlePrintStart()
  }, // 开始打印之前的callback
  openCallback() {
    console.log('执行打印了！')
  }, // 调用打印时的callback
  closeCallback() {
    handlePrintEnd()
  }, // 关闭打印的callback(无法区分确认or取消)
})

/** 打开的回调 */
function onOpen() {
  if (!props.cardFid) {
    return false
  }
  getCardInfo()
}

/** 关闭结束的回调 */
function onClosed() {
  // 重置条码信息
  cardState.value = { ...defaultCardState }
  codeNo.value = ''
  codeUrl.value = ''
  emits('update:show', false)
}

/**
 * 获取card信息
 */
async function getCardInfo() {
  loading.value = true

  // 判断要查询的类型
  if (props.cardType === 'wg') {
    const { data } = await reqStockBillWG(props.cardFid, props.cardFentryid).catch((err) => err)
    setCardInfo(data)
  } else if (props.cardType === 'ww') {
    const { data } = await reqStockBillWW(props.cardFid, props.cardFentryid).catch((err) => err)
    setCardInfo(data)
  } else if (props.cardType === 'zz') {
    const { data } = await reqStockBillZZ(props.cardFid, props.cardFentryid).catch((err) => err)
    setCardInfo(data)
  } else {
    console.log('其他类型')
  }

  loading.value = false
}

/**
 * 设置card信息
 */
function setCardInfo(infoData) {
  cardState.value['source_bill_no'] = infoData['FSourceBillNo'] || ''
  cardState.value['mto_no'] = infoData['FMTONo'] || ''
  cardState.value['material_name'] = infoData['FItemID'] || ''
  cardState.value['material_model'] = infoData['Fmodel'] || ''
  cardState.value['gongyingshang'] = infoData['FSupplyID'] || ''

  codeUrl.value = `单据编号：${infoData.FBillNo}`
  codeNo.value = infoData.FBillNo
}

/** 打印开始 */
function handlePrintStart() {
  printLoading.value = ElLoading.service({
    lock: true,
    text: '打印中',
    background: 'rgba(0, 0, 0, 0.7)',
  })
}

/** 打印结束 */
function handlePrintEnd() {
  printLoading.value?.close()
  printLoading.value = null
}
</script>
<style lang="scss" scoped>
.c_1 {
  display: inline-block;
  border: 1px solid black;
  span {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1px;
    min-height: 33px;
    line-height: 1.1em;
    color: black;
    font-size: 15px;
    // font-weight: 600;
    border: 1px solid black;
  }
}

.c_2 {
  display: inline-block;
  border: 1px solid black;
  span {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1px;
    min-height: 31px;
    line-height: 1.1em;
    color: black;
    font-size: 14px;
    // font-weight: 600;
    border: 1px solid black;
  }
}

#printHtml {
  :deep(.el-textarea) {
    border: none;
    box-shadow: none;
    padding: 0;
  }
  :deep(.el-textarea__inner) {
    color: black;
    background-color: transparent;
    border: none;
    box-shadow: none;
    padding: 0;
    line-height: 1.1em;
    font-size: 15px;
    text-align: center;
    // font-weight: 600;
    &::-webkit-scrollbar {
      display: none;
    }
  }
}

.c_title_1 {
  font-size: 20px !important;
  height: 40px;
}
.c_qrcode_1 {
  height: 120px !important;
}
.c_barcode_1 {
  height: 120px !important;
}

@media print {
  @page {
    size: 100mm 150mm;
    margin: 5mm;
  }
}
</style>
