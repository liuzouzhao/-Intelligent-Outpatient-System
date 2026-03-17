<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import {
  getDepartmentListApi,
  getAllDepartmentApi,
  deleteDepartmentApi,
} from '@/apis/DepartmentApi'
import type { DepartmentType, DepartmentPageParamsType } from '@/dataType/DepartmentType'
import { cloneDeep, isEqual } from 'lodash-es'
import { Delete, Setting, Refresh, Search, Plus } from '@element-plus/icons-vue'
import DepartmenEcharts from './Components/DepartmentEcharts.vue'
import { ElMessage } from 'element-plus'
import DepartmentDialog from './Components/DepartmentDialog.vue'

// 科室列表
const departmentList = ref<DepartmentType[]>()
// 所有科室列表
const allDepartmentList = ref<DepartmentType[]>()
// 控制图表组件的重新渲染
const isChartVisible = ref(0)
// 科室列表总数
const total = ref<number>()
// 分页参数
// 初始值
const initialData: DepartmentPageParamsType = {
  page: 1, //页码
  pageSize: 8, //每页展示记录数
  name: '',
  category: 0,
  keyPoint: '',
}
const formModel = reactive<DepartmentPageParamsType>(cloneDeep(initialData))
// 弹窗的开关
const showDialog = ref(false)
// 编辑的数据
const editData = ref<DepartmentType>()
// 获取科室列表
const getDepartmentList = async () => {
  const res = await getDepartmentListApi(formModel)
  departmentList.value = res.data.data.rows
  total.value = res.data.data.total
}
// 获取所有科室列表
const getAllDepartmentList = async () => {
  const res = await getAllDepartmentApi()
  // 更新数据
  allDepartmentList.value = res.data.data
  isChartVisible.value++
}
onMounted(() => {
  getDepartmentList()
  getAllDepartmentList()
})
// 点击查询
const select = () => {
  // 重置到第一页
  formModel.page = 1
  // 查询
  getDepartmentList()
}
// 点击重置
const reset = () => {
  // 判断没有填入表单数据，点击重置不能发请求
  if (isEqual(formModel, initialData)) return
  // 重置表单数据
  Object.assign(formModel, cloneDeep(initialData))
  getDepartmentList()
}
// 点击添加信息
const addInfo = () => {
  editData.value = {
    id: 0,
    name: '',
    typicalExample: '',
    keyPoint: '',
    category: 1,
  }
  showDialog.value = true
}

// 点击编辑
const edit = (data: DepartmentType) => {
  editData.value = data
  showDialog.value = true
}

// 点击删除
const del = async (data: DepartmentType) => {
  if (data.id === undefined) return
  await deleteDepartmentApi(data.id)
  formModel.page = 1
  getDepartmentList()
  getAllDepartmentList()
  ElMessage.success('删除成功')
}
// 翻页
const handleCurrentChange = () => {
  getDepartmentList()
}
</script>

<template>
  <div class="box">
    <div class="select-box">
      <el-form :model="formModel" ref="ruleFormRef" label-width="auto">
        <el-form-item label="科室">
          <el-input v-model.trim="formModel.name" placeholder="请输入要搜索的姓名" />
        </el-form-item>
        <el-form-item label="科室类别">
          <el-select v-model.trim="formModel.category" placeholder="请选择科室类别">
            <el-option label="内科" :value="1" />
            <el-option label="外科" :value="2" />
            <el-option label="妇产、儿科及专科" :value="3" />
            <el-option label="无" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label="医疗重点">
          <el-input v-model.trim="formModel.keyPoint" placeholder="请输入要搜索的医疗重点" />
        </el-form-item>
        <el-form-item>
          <el-button @click="reset" style="background-color: rgba(127, 255, 212, 0.331)"
            ><el-icon><Refresh /></el-icon
          ></el-button>
          <el-button @click="select" style="background-color: rgba(127, 255, 127, 0.482)"
            ><el-icon><Search /></el-icon
          ></el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="add-info" @click="addInfo">
      <el-icon size="30"><Plus /></el-icon>
    </div>
    <el-table
      v-if="departmentList?.length !== 0"
      :data="departmentList"
      height="656"
      style="width: 900px; margin: 0 auto"
    >
      <el-table-column prop="name" label="姓名" width="130" algin="center">
        <template #default="scope">
          {{ scope.row.name }}
        </template>
      </el-table-column>

      <el-table-column prop="category" label="科室类别" width="100">
        <template #default="scope">
          {{
            scope.row.category === 1
              ? '内科'
              : scope.row.category === 2
                ? '外科'
                : '妇产、儿科及专科'
          }}
        </template>
      </el-table-column>

      <el-table-column prop="nkeyPointe" label="医疗重点" width="270" algin="center">
        <template #default="scope">
          {{ scope.row.keyPoint }}
        </template>
      </el-table-column>

      <el-table-column prop="typicalExample" label="典例" width="240" algin="center">
        <template #default="scope">
          {{ scope.row.typicalExample }}
        </template>
      </el-table-column>

      <el-table-column label="操作" width="160" algin="center">
        <template #default="scope">
          <el-button @click="edit(scope.row)"
            ><el-icon><Setting /></el-icon
          ></el-button>
          <el-popconfirm title="是否确定删除该医生？" placement="right" @confirm="del(scope.row)">
            <template #reference>
              <el-button
                ><el-icon><Delete /> </el-icon
              ></el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <div v-else style="width: 900px; height: 437px; margin: 0 auto">
      <el-empty description="暂无数据" />
    </div>
    <el-pagination
      v-model:current-page="formModel.page"
      v-model:page-size="formModel.pageSize"
      :total="total"
      layout="total, prev, pager, next, jumper"
      @current-change="handleCurrentChange"
    />
    <div style="margin-top: 50px">
      <DepartmenEcharts
        :key="isChartVisible"
        v-model:departmentList="allDepartmentList"
      ></DepartmenEcharts>
    </div>
    <DepartmentDialog
      v-if="showDialog && editData"
      v-model:showDialog="showDialog"
      v-model:editData="editData!"
      @getAllDepartmentList="getAllDepartmentList"
      @getDepartmentList="getDepartmentList"
    ></DepartmentDialog>
  </div>
</template>

<style lang="scss" scoped>
.box {
  width: 1100px;
  margin: 0 auto;
  .select-box {
    width: 1100px;
    height: 100px;
    margin: 0 auto;
    .el-form {
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: space-evenly;
      align-items: center;
      .el-form-item:last-child {
        width: 150px;
        .el-button {
          width: 60px;
          height: 40px;
          margin: 0 auto;
        }
      }
      .el-form-item {
        width: 260px;
      }
    }
  }
  .add-info {
    width: 50px;
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    position: absolute;
    border: var(--default-border);
    border-radius: 50%;
    right: 200px;
    background-color: rgba(245, 243, 220, 0.532);
  }
  .el-pagination {
    width: 400px;
    height: 50px;
    margin: 5px 100px;
  }
}
</style>
