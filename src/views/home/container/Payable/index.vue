<template>
  <el-card>
    <div flex justify-between mb-20px>
      <SearchPrint @confirm="handlePrintOne"></SearchPrint>
      <DateRangePrint @confirm="handlePrintMultiple"></DateRangePrint>
    </div>

    <el-table :data="tableData" border fit size="mini" :header-cell-style="{ color: '#333', backgroundColor: '#e8eaec', fontSize: '13px' }" w-full>
      <el-table-column type="index" width="50" align="center"></el-table-column>
      <el-table-column prop="PAYABLE.BILLTYPE" label="单据类型" width="100"></el-table-column>
      <el-table-column prop="PAYABLE.BUSINESSTYPE" label="业务类型" width="90"></el-table-column>
      <el-table-column prop="PAYABLE.FDATE" label="业务日期" width="110">
        <template #default="scope">
          {{ dayjs(scope.row['PAYABLE.FDATE']).format('YYYY/M/D') }}
        </template>
      </el-table-column>
      <!-- <el-table-column prop="PAYABLE.CREATEDATE" label="创建日期" width="110"></el-table-column> -->
      <el-table-column prop="PAYABLE.SUPPLIER" label="供应商" min-width="100" show-overflow-tooltip></el-table-column>
      <el-table-column prop="PAYABLE.FBILLNO" label="单据编号" width="125" show-overflow-tooltip></el-table-column>
      <el-table-column prop="PAYABLE.CURRENCY" label="币别" width="70"></el-table-column>
      <el-table-column prop="PAYABLE.FALLAMOUNTFOR" label="价税合计" width="120"></el-table-column>
      <el-table-column prop="PAYABLE.ENDDATE" label="到期日" width="110">
        <template #default="scope">
          {{ dayjs(scope.row['PAYABLE.ENDDATE']).format('YYYY/M/D') }}
        </template>
      </el-table-column>
      <el-table-column prop="PAYABLE.SETTLEORG" label="结算组织" min-width="100" show-overflow-tooltip></el-table-column>
      <el-table-column prop="PAYABLE.PURCHASEORG" label="采购组织" min-width="100" show-overflow-tooltip></el-table-column>
      <el-table-column prop="PAYABLE.FDOCUMENTSTATUS" label="单据状态" min-width="90" align="center">
        <template #default="scope">
          {{ documentStatus[scope.row['PAYABLE.FDOCUMENTSTATUS']] }}
        </template>
      </el-table-column>
      <el-table-column prop="FORDERNUMBER" label="采购订单号" width="120" show-overflow-tooltip></el-table-column>
      <el-table-column prop="FSOURCEBILLNO" label="源单编号" width="120" show-overflow-tooltip></el-table-column>
      <el-table-column prop="MATERIAL_NUMBER" label="物料编码" min-width="100" show-overflow-tooltip></el-table-column>
      <el-table-column prop="MATERIAL_SPECIFICATION" label="规格型号" min-width="100" show-overflow-tooltip></el-table-column>
      <el-table-column prop="MATERIAL_NAME" label="物料名称" min-width="100" show-overflow-tooltip></el-table-column>
      <el-table-column prop="PRICEUNIT" label="计价单位" min-width="90" show-overflow-tooltip></el-table-column>
      <el-table-column prop="FPRICE" label="单价" min-width="100" show-overflow-tooltip></el-table-column>
      <el-table-column prop="FPRICEQTY" label="计价数量" min-width="100" show-overflow-tooltip></el-table-column>
      <el-table-column prop="FTAXPRICE" label="含税单价" min-width="100" show-overflow-tooltip></el-table-column>
      <el-table-column prop="FENTRYTAXRATE" label="税率(%)" min-width="80" show-overflow-tooltip></el-table-column>
      <el-table-column prop="FTAXCOMBINATION" label="税组合" min-width="80" show-overflow-tooltip></el-table-column>
      <el-table-column prop="FENTRYDISCOUNTRATE" label="折扣率(%)" min-width="100" show-overflow-tooltip></el-table-column>
      <el-table-column prop="FDISCOUNTAMOUNTFOR" label="折扣额" min-width="80" show-overflow-tooltip></el-table-column>
      <el-table-column prop="FNOTAXAMOUNTFOR" label="不含税金额" min-width="100" show-overflow-tooltip></el-table-column>
      <el-table-column prop="FTAXAMOUNTFOR" label="税额" min-width="90" show-overflow-tooltip></el-table-column>
      <el-table-column prop="FALLAMOUNTFOR" label="价税合计" min-width="100" show-overflow-tooltip></el-table-column>
      <el-table-column prop="ISTAXINCOST" label="计入采购成本" min-width="110" show-overflow-tooltip align="center"></el-table-column>
      <el-table-column prop="PAYORG" label="付款组织" min-width="85" show-overflow-tooltip></el-table-column>
      <el-table-column prop="COSTDEPARTMENT" label="费用承担部门" min-width="110" show-overflow-tooltip></el-table-column>
      <el-table-column prop="ISFREE" label="是否赠品" min-width="90" show-overflow-tooltip align="center"></el-table-column>
      <!-- <el-table-column prop="" label="已结算金额"></el-table-column> -->
      <el-table-column prop="PAYABLE.SETACCOUNTTYPE" label="立账类型" min-width="100" show-overflow-tooltip></el-table-column>
      <!-- <el-table-column prop="FID" label="零星供应商"></el-table-column>
      <el-table-column prop="FID" label="零星发票号"></el-table-column> -->
      <el-table-column label="操作" align="center" width="100" fixed="right">
        <template #default="scope">
          <el-button v-if="scope.row.FORDERNUMBER.trim() && (tableData[scope.$index - 1]?.['PAYABLE.FBILLNO'] !== scope.row['PAYABLE.FBILLNO'])" type="primary" size="small" @click="handlePrint(scope.$index, scope.row)">
            <icon-mdi:printer-outline text-18 /> 打印
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <div mt-15px flex justify-end>
      <el-pagination
        v-model:current-page="pageable.currentPage"
        v-model:page-size="pageable.pageSize"
        small
        background
        layout="sizes, prev, pager, next"
        :page-sizes="pageable.pageSizes"
        :total="pageable.total"
        @current-change="onCurrentChange"
        @size-change="onSizeChange"
      />
    </div>

    <DialogPrint v-model:visible="dialogPrintVisible" :bill-no-arr="billNoArr"></DialogPrint>
  </el-card>
</template>

<script setup>
import { reqPayableEntryList, reqPatableSearch } from './api'
import { useDocumentStatus } from '@/hooks/status'
import dayjs from 'dayjs'
import DialogPrint from '@/components/DialogPrint/index.vue'
import SearchPrint from '@/components/SearchPrint/index.vue'
import DateRangePrint from '@/components/DateRangePrint/index.vue'

const documentStatus = useDocumentStatus()

const pageable = reactive({
  total: 0,
  pageSizes: [10, 20, 30, 50, 100],
  pageSize: 10,
  currentPage: 1,
})

const tableData = ref([])

// 获取列表数据
async function getPayableEntryList() {
  const params = {
    limit: pageable.pageSize,
    offset: pageable.currentPage < 0 ? 0 : pageable.currentPage - 1,
    document_status: 'C', // 单据状态 - 已审核
    set_acount_type: '3', // 立账类型 - 财务应付
  }
  const { data } = await reqPayableEntryList(params)
  tableData.value = data.content
  pageable.total = data.pageable.count
  pageable.pageSize = data.pageable.limit
  pageable.currentPage = data.pageable.offset + 1
}

// 分页改变
function onCurrentChange(e) {
  pageable.currentPage = e
  getPayableEntryList()
}

// 每页条数改变
function onSizeChange(e) {
  pageable.pageSize = e
  pageable.currentSize = 1
  getPayableEntryList()
}

const dialogPrintVisible = ref(false)
const billNoArr = ref([])

// 打印
function handlePrint(index, row) {
  billNoArr.value = [row['PAYABLE.FBILLNO']]
  dialogPrintVisible.value = true
}

// 打印单个
async function handlePrintOne(billNo) {
  billNoArr.value = [billNo]
  dialogPrintVisible.value = true
}

// 打印多个
async function handlePrintMultiple(daterange) {
  const params = {
    daterange,
  }
  // 获取日期范围内的应付单列表
  const { data } = await reqPatableSearch(params).catch((err) => err)

  billNoArr.value = data.content.map((v) => v['FBILLNO'])
  dialogPrintVisible.value = true
}

onMounted(() => {
  getPayableEntryList()
})
</script>
