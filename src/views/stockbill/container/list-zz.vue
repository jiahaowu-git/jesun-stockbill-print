<template>
  <div>
    <el-card mb-10px>
      <SchemaForm
        :schema="formSchema"
        :inline="true"
        size="small"
        @renderSuccess="onFormRenderSuccess"
        @search="onTableSearch"
        @reset="onTableReset"
      ></SchemaForm>
    </el-card>

    <el-card>
      <el-table
        :data="tableData"
        border
        fit
        size="small"
        :header-cell-style="{ color: '#333', backgroundColor: '#e8eaec', fontSize: '13px' }"
        w-full
      >
        <el-table-column type="index" label="序号" width="50" align="center"></el-table-column>
        <el-table-column prop="FBillNo" label="单据编号" width="90"></el-table-column>
        <el-table-column prop="FSourceBillNo" label="委外订单编号" width="100"></el-table-column>
        <el-table-column prop="FMTONo" label="计划跟踪号" width="190" show-overflow-tooltip></el-table-column>
        <el-table-column prop="Fdate" label="单据日期" width="100">
          <template #default="scope">
            {{ dayjs(scope.row['Fdate']).format('YYYY/M/D') }}
          </template>
        </el-table-column>
        <!-- <el-table-column prop="FDOCUMENTSTATUSTEXT" label="单据状态" width="70"></el-table-column>
        <el-table-column prop="FSTATUSTEXT" label="业务状态" width="70"></el-table-column> -->
        <el-table-column prop="FNumber" label="物料代码" width="130" show-overflow-tooltip></el-table-column>
        <el-table-column prop="FItemID" label="物料名称" min-width="130" show-overflow-tooltip></el-table-column>
        <el-table-column prop="Fmodel" label="规格型号" min-width="150" show-overflow-tooltip></el-table-column>
        <el-table-column prop="FUnitID" label="单位" width="55"></el-table-column>
        <el-table-column prop="FAuxQtyMust" label="应收数量" width="70"></el-table-column>
        <el-table-column prop="Fauxqty" label="实收数量" width="70"></el-table-column>
        <!-- <el-table-column prop="FQTY" label="任务单数量" width="100"></el-table-column> -->
        <!-- <el-table-column prop="FREALQTY" label="已入库数量" width="100"></el-table-column>
        <el-table-column prop="FINCOMPLETEQTY" label="未完工数量" width="100"></el-table-column> -->
        <el-table-column label="操作" align="center" width="150" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" @click="handleCreate(scope.$index, scope.row)">
              <icon-mdi:barcode-scan text-16 mr-5px />
              生成二维码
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
    </el-card>

    <CardDialog
      v-model:show="cardVisible"
      :card-fid="cardFid"
      :card-fentryid="cardFentryid"
      card-type="zz"
    ></CardDialog>
  </div>
</template>

<script setup>
import { reqStockBillPageZZ } from '../api'
import dayjs from 'dayjs'
import SchemaForm from '@/components/SchemaForm/index.vue'
import CardDialog from '../components/CardDialog.vue'

const pageable = reactive({
  total: 0,
  pageSizes: [10, 20, 30, 50, 100],
  pageSize: 10,
  currentPage: 1,
})

const tableData = ref([])

// 过滤数据
const filterData = ref({})

// 获取列表数据
async function getList() {
  const params = {
    limit: pageable.pageSize,
    offset: pageable.currentPage < 0 ? 0 : pageable.currentPage - 1,
    ...filterData.value,
  }
  const { data } = await reqStockBillPageZZ(params)
  tableData.value = data.content
  pageable.total = data.pageable.count
  pageable.pageSize = data.pageable.limit
  pageable.currentPage = data.pageable.offset + 1
}

// 分页改变
function onCurrentChange(e) {
  pageable.currentPage = e
  getList()
}

// 每页条数改变
function onSizeChange(e) {
  pageable.pageSize = e
  pageable.currentSize = 1
  getList()
}

// 表单 schema
const formSchema = ref({
  mto_no: {
    type: 'string',
    defaultValue: '',
    title: '计划跟踪号',
    props: {},
    rules: [],
    'ui:props': {
      placeholder: '请输入计划跟踪号',
      clearable: true,
    },
  },
  bill_no: {
    type: 'string',
    defaultValue: '',
    title: '单据编号',
    props: {},
    rules: [],
    'ui:props': {
      placeholder: '请输入单据编号',
      clearable: true,
    },
  },
  source_bill_no: {
    type: 'string',
    defaultValue: '',
    title: '源单编号',
    props: {},
    rules: [],
    'ui:props': {
      placeholder: '请输入源单编号',
      clearable: true,
    },
  },
  material_number: {
    type: 'string',
    defaultValue: '',
    title: '物料代码',
    props: {},
    rules: [],
    'ui:props': {
      placeholder: '请输入物料代码',
      clearable: true,
    },
  },
  material_name: {
    type: 'string',
    defaultValue: '',
    title: '物料名称',
    props: {},
    rules: [],
    'ui:props': {
      placeholder: '请输入物料名称',
      clearable: true,
    },
  },
  material_model: {
    type: 'string',
    defaultValue: '',
    title: '物料规格',
    props: {},
    rules: [],
    'ui:props': {
      placeholder: '请输入物料规格',
      clearable: true,
    },
  },
  date_start: {
    type: 'date',
    defaultValue: dayjs(new Date()).subtract(7, 'day').format('YYYY-MM-DD').toString(),
    title: '单据开始日期',
    props: {},
    'ui:props': {
      placeholder: '请选择开始日期',
      clearable: true,
      format: 'YYYY-MM-DD',
      valueFormat: 'YYYY-MM-DD',
    },
  },
  date_end: {
    type: 'date',
    defaultValue: dayjs(new Date()).format('YYYY-MM-DD').toString(),
    title: '单据结束日期',
    props: {},
    'ui:props': {
      placeholder: '请选择结束日期',
      clearable: true,
      format: 'YYYY-MM-DD',
      valueFormat: 'YYYY-MM-DD',
    },
  },
})

/**
 * 表达渲染完成
 */
function onFormRenderSuccess(m) {
  filterData.value = unref(m)
  getList()
}

/**
 * 表格搜索
 */
function onTableSearch(m) {
  filterData.value = unref(m)
  getList()
}

/**
 * 表格重置
 */
function onTableReset(m) {
  filterData.value = unref(m)
  getList()
}

// 显示二维码值
const cardVisible = ref(false)
// cardFid
const cardFid = ref(null)
// cardFentryid
const cardFentryid = ref(null)
/**
 * 生成二维码
 */
function handleCreate(index, row) {
  cardFid.value = row.FInterID
  cardFentryid.value = row.FEntryID
  cardVisible.value = true
}

onMounted(async () => {})
</script>
