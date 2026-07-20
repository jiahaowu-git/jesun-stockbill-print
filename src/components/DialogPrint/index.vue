<template>
  <el-dialog :model-value="visible" title="打印信息确认" top="10vh" :width="820" :append-to-body="true" draggable :show-close="false" :close-on-click-modal="false" :close-on-press-escape="false" :center="true" @open="handleOpen" @closed="handleClosed">
    <!-- 内容区域 -->
    <div overflow-y-auto style="max-height: calc(80vh - 150px);">
      <!-- 打印区域 -->
      <div id="printHtml" style="color:#000;margin:0;">
        <div v-for="(printData, index) in printDataArr" :key="index">
          <!-- 应付单列表 -->
          <div v-if="printData.payable" style="page-break-after: always;">
            <div style="font-size:18px;text-align:center;font-weight:550;">应付单列表</div>
            <div style="margin-bottom: 5px;margin-top: 10px;">供应商：{{ printData.payable[0]['PAYABLE.SUPPLIER'] }}</div>
            <el-table :data="printData.payable" show-summary :summary-method="getSummaries2" border size="default" class="table2" :cell-style="{fontSize: '12px', padding: '4px 0px'}" :header-cell-style="{ color: '#333', backgroundColor: '#e8eaec', fontSize: '12px' }" style="width:100%;">
              <!-- <el-table-column type="index" width="50" align="center"></el-table-column> -->
              <el-table-column prop="PAYABLE.FBILLNO" label="单据编号" width="95" show-overflow-tooltip />
              <el-table-column prop="PAYABLE.FDATE" label="业务日期" width="65">
                <template #default="scope">
                  {{ dayjs(scope.row['PAYABLE.FDATE']).format('YYYY/M/D') }}
                </template>
              </el-table-column>
              <el-table-column prop="FORDERNUMBER" label="采购订单号" width="70" show-overflow-tooltip />
              <el-table-column prop="MATERIAL_NAME" label="物料名称" max-width="80" show-overflow-tooltip />
              <el-table-column prop="MATERIAL_SPECIFICATION" label="规格型号" min-width="90" show-overflow-tooltip />
              <el-table-column prop="PRICEUNIT" label="计价单位" width="30" show-overflow-tooltip />
              <el-table-column prop="FPRICEQTY" label="计价数量" width="60" show-overflow-tooltip />
              <el-table-column prop="FTAXPRICE" label="含税单价" min-width="55" show-overflow-tooltip />
              <el-table-column prop="FNOTAXAMOUNTFOR" label="不含税金额" min-width="70" show-overflow-tooltip />
              <el-table-column prop="FALLAMOUNTFOR" label="价税合计" min-width="60" show-overflow-tooltip />
              <el-table-column prop="STOCK" label="仓库" width="50" show-overflow-tooltip />
            </el-table>
            <div v-if="printData.payable && printData.payable.length" style="overflow:hidden;font-size:12px;margin-top:10px;display:flex;justify-content:space-between;">
              <div style="min-width:25%;">制单人：{{ printData.payable[0]['PAYABLE.CREATOR'] }}</div>
              <div style="min-width:25%;">审核人：{{ printData.payable[0]['PAYABLE.APPROVER'] }}</div>
              <div style="min-width:25%;">一级审核人：{{ printData.payable[0]['PAYABLE.FAPPROVER1_NAME'] }}</div>
              <div style="min-width:25%;">二级审核人：{{ printData.payable[0]['PAYABLE.FAPPROVER2_NAME'] }}</div>
            </div>
          </div>

          <div class="white-block" />

          <!-- 采购订单 -->
          <div v-if="printData.poorder">
            <div v-for="(item, index) in printData.poorder" :key="index" calss="poorder-item" style="margin-bottom:25px;page-break-after:always;">
              <div style="font-size:18px;text-align:center;font-weight:550;">采购订单</div>
              <div style="overflow:hidden;font-size:12px;margin-top:20px;">
                <div style="float:left;width:40%;margin-bottom:15px">单据编号：{{ item.FBILLNO }}</div>
                <div style="float:left;width:40%;margin-bottom:15px">采购组织：{{ item.PURCHASEORG }}</div>
                <div style="float:left;width:20%;margin-bottom:15px">结算币别：{{ item.P_CURRENCY }}</div>
                <div style="float:left;width:40%;margin-bottom:15px">供应商：{{ item.SUPPLIER }}</div>
                <div style="float:left;width:40%;margin-bottom:15px">采购部门：{{ item.PURCHASEDEPT }}</div>
                <div style="float:left;width:20%;margin-bottom:15px">付款条件：{{ item.P_PAYCONDITON }}</div>
                <div style="float:left;width:40%;margin-bottom:15px">生产单号：</div>
                <div style="float:left;width:40%;margin-bottom:15px">采购员：{{ item.PURCHASER }}</div>
                <div style="float:left;width:20%;margin-bottom:15px">价税合计：{{ item.P_FALLAMOUNTFOR.toFixed(2) }}</div>
              </div>
              <el-table v-if="item.entryList" :data="item.entryList" show-summary :summary-method="getSummaries" border size="small" fit flexible class="table1" :cell-style="{fontSize: '12px', padding: '4px 0px', lineHeight: '1.15em'}" style="max-width:100%;">
                <el-table-column prop="MATERIAL_NAME" label="物料名称" width="110px"></el-table-column>
                <el-table-column prop="FMTONO" label="计划跟踪号" width="110px"></el-table-column>
                <el-table-column prop="FSPECIFICATION" label="规格型号"></el-table-column>
                <el-table-column prop="UNIT_NAME" label="单位" width="50px"></el-table-column>
                <el-table-column prop="FQTY" label="数量" width="60px"></el-table-column>
                <el-table-column prop="DELIVERYDATE" label="交货日期" width="70px"></el-table-column>
                <el-table-column prop="FTAXPRICE" label="含税单价" width="65px"></el-table-column>
                <el-table-column prop="FALLAMOUNT" label="价税合计" width="85px"></el-table-column>
              </el-table>
              <div style="overflow:hidden;font-size:12px;margin-top:10px;">
                <div style="float:left;width:25%;margin-bottom:15px">创建人：{{ item.CREATOR }}</div>
                <div style="float:left;width:25%;margin-bottom:15px"></div>
                <div style="float:left;width:25%;margin-bottom:15px"></div>
                <div style="float:left;width:25%;margin-bottom:15px">审核人：{{ item.APPROVER }}</div>
                <div style="float:left;width:25%;margin-bottom:15px">创建日期：{{ dayjs(item.FCREATEDATE).format('YYYY/M/D') }}</div>
                <div style="float:left;width:25%;margin-bottom:15px"></div>
                <div style="float:left;width:25%;margin-bottom:15px"></div>
                <div style="float:left;width:25%;margin-bottom:15px">审核日期：{{ dayjs(item.FAPPROVEDATE).format('YYYY/M/D') }}</div>
              </div>
            </div>
          </div>

          <div class="white-block" />

          <!-- 采购入库单凭证 -->
          <div v-if="printData.attachmentList && printData.attachmentList.length" style="page-break-after:always;">
            <div style="font-size:18px;text-align:center;font-weight:550;height:40px;">采购入库单附件</div>
            <div v-for="(item, index) in printData.attachmentList" :key="index" class="seal">
              <img v-show="item && item.FFILEID" :src="getImgUrl(printData.fileUrl, item)" />
            </div>
          </div>

          <div class="white-block" />
        </div>
      </div>
    </div>

    <div pt-20px flex justify-center>
      <!-- <el-button type="primary" @click="handlePrint">确认打印</el-button> -->
      <el-button type="primary" v-print="print">确认打印</el-button>
      <el-button type="default" @click="handleClose">关闭</el-button>
    </div>
  </el-dialog>
</template>

<script setup>
import { reqPayablePrint } from './api'
import dayjs from 'dayjs'
import { ElLoading } from 'element-plus'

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
  openCallback() { console.log('执行打印了！') }, // 调用打印时的callback
  closeCallback() {
    handlePrintEnd()
  }, // 关闭打印的callback(无法区分确认or取消)
})

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  row: {
    type: Object,
    default: () => {},
  },
  billNoArr: {
    type: Array,
    default: () => [],
  },
})

const emits = defineEmits(['update:visible'])

const printDataArr = ref([])

// 统计栏
function getSummaries(param) {
  const { columns, data } = param
  const sums = []
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = '合计'
    }
    else if (index === 4) {
      const values = data.map((item) => Number(item[column.property]))
      const num = values.reduce((prev, curr) => {
        return prev + curr
      })
      sums[index] = num
    }
    else if (index === 7) {
      const values = data.map((item) => Number(item[column.property]))
      const num = values.reduce((prev, curr) => {
        return prev + curr
      })
      sums[index] = num.toFixed(2)
    }
    else {
      sums[index] = ''
    }
  })
  return sums
}

// 统计栏 - 2
function getSummaries2(param) {
  const { columns, data } = param
  const sums = []
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = '合计'
    }
    else if (index === 6) {
      const values = data.map((item) => Number(item[column.property]))
      const num = values.reduce((prev, curr) => {
        return prev + curr
      })
      sums[index] = num
    }
    else if (index === 8 || index === 9) {
      const values = data.map((item) => Number(item[column.property]))
      const num = values.reduce((prev, curr) => {
        return prev + curr
      })
      sums[index] = num.toFixed(2)
    }
    else {
      sums[index] = ''
    }
  })
  return sums
}

function handleClose() {
  emits('update:visible', false)
}

async function getContent() {
  if (!props.billNoArr && !props.billNoArr.length) return

  for (let i = 0; i < props.billNoArr.length; i++) {
    const params = {
      bill_no: props.billNoArr[i],
    }

    const { data } = await reqPayablePrint(params)

    printDataArr.value.push({
      payable: data.payable,
      poorder: data.poorder,
      attachmentList: data.attachmentList,
      fileUrl: data.fileUrl,
      P_CURRENCY: data.P_CURRENCY,
      P_PAYCONDITON: data.P_PAYCONDITON,
      P_FALLAMOUNTFOR: data.P_FALLAMOUNTFOR,
      P_CREATOR: data.P_CREATOR,
      P_CREATEDATE: data.P_CREATEDATE,
      P_APPROVER: data.P_APPROVER,
      P_APPROVEDATE: data.P_APPROVEDATE,
    })
  }
}

async function handleOpen() {
  await getContent()
}

function handleClosed() {
  printDataArr.value = []
}

function getImgUrl(baseUrl, file) {
  return `${baseUrl}/${dayjs(file.FMODIFYTIME || file.FCREATETIME).year()}/${file.FFILEID}${file.FEXTNAME}`
}

function handlePrintStart() {
  printLoading.value = ElLoading.service({
    lock: true,
    text: '打印中',
    background: 'rgba(0, 0, 0, 0.7)',
  })
}
function handlePrintEnd() {
  printLoading.value?.close()
  printLoading.value = null
  emits('update:visible', false)
}
</script>

<style lang="scss" scoped>
.white-block {
  margin-top: 25px;
}
.el-table {
  border: 1px solid #ebeef5;
  :deep(.cell) {
    line-height: 1.2em !important;
    padding: 0 3px !important;
    font-size: 12px !important;
    letter-spacing: -1px;
  }
}
.white-block {
  @media print {
    display: none;
  }
}

@media print {
  @page {
    size: portrait A4; /* auto is the initial value */
    margin: 6mm; /* this affects the margin in the printer settings */
  }
  html,
  body {
    height: auto;
  }
  tr {
    page-break-inside: avoid;
  }
  .seal img {
    page-break-inside: avoid;
    max-height: 1040px;
    max-height: 100%;
    max-width: 100%;
  }
  .seal img:first-child {
    max-height: 1000px;
  }
}
</style>
