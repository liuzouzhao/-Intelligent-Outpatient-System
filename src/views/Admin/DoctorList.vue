<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { getDoctorApi, getAllDoctorApi, deleteDoctorApi } from '@/apis/Doctor'
import type { DoctorType, DoctorPageParamsType } from '@/dataType/DoctorType'
import { cloneDeep, isEqual } from 'lodash-es'
import { getAllDepartmentApi } from '@/apis/DepartmentApi'
import type { DepartmentType } from '@/dataType/DepartmentType'
import { Delete, Setting, Refresh, Search, Plus } from '@element-plus/icons-vue'
import DoctorBarEcharts from './Components/DoctorBarEcharts.vue'
import { ElMessage } from 'element-plus'
import DoctorDialong from './Components/DoctorDialong.vue'

// 医生列表数据
const doctorList = ref<DoctorType[]>()
// 全部医生列表数据
const allDoctorList = ref<DoctorType[]>()
// 控制图表组件的重新渲染
const isChartVisible = ref(true)
// 搜索表单数据
// 初始数据
const initialData = {
  page: 1, //页码
  pageSize: 10, //每页展示记录数
  realName: '',
  departmentId: 0,
  category: 0,
  gender: 0,
  title: 0,
}
const formModel = reactive<DoctorPageParamsType>(cloneDeep(initialData))
// 医生总数量
const total = ref<number>(0)
// 科室名
const departmentNameList = ref<string[]>()
// 弹窗的开关
const showDialog = ref(false)
// 编辑的数据
const editData = ref<DoctorType>()

// 获取分页医生列表
const getDoctor = async () => {
  const res = await getDoctorApi(formModel)
  doctorList.value = res.data.data.rows
  total.value = res.data.data.total
}
// 获取全部医生列表
const getAllDoctor = async () => {
  const res = await getAllDoctorApi()
  // 先隐藏组件
  isChartVisible.value = false
  // 更新数据
  allDoctorList.value = res.data.data
  // 下一个 tick 重新显示组件，触发重新渲染
  setTimeout(() => {
    isChartVisible.value = true
  }, 0)
}
// 获取科室信息
const getDepartmentNameList = async () => {
  const res = await getAllDepartmentApi()
  departmentNameList.value = res.data.data.map((item: DepartmentType) => item.name)
}

onMounted(() => {
  getDoctor()
  getAllDoctor()
  getDepartmentNameList()
})

// 点击查询
const select = () => {
  // 重置到第一页
  formModel.page = 1
  // 查询
  getDoctor()
}
// 点击重置
const reset = () => {
  // 判断没有填入表单数据，点击重置不能发请求
  if (isEqual(formModel, initialData)) return
  // 重置表单数据
  Object.assign(formModel, cloneDeep(initialData))
  getDoctor()
}

// 点击添加信息
const addInfo = () => {
  editData.value = {
    id: 0,
    userType: 1,
    realName: '',
    phone: '',
    password: '',
    gender: 1,
    category: 1,
    title: 1,
    departmentId: 1,
    neighborhood: '',
    totalConsultations: 0,
    TodayCount: 20,
    TomorrowCount: 20,
  }
  showDialog.value = true
}

// 点击编辑
const edit = (data: DoctorType) => {
  editData.value = data
  showDialog.value = true
}

// 点击删除
const del = async (data: DoctorType) => {
  if (!data.id) return
  await deleteDoctorApi(data.id)
  formModel.page = 1
  getDoctor()
  getAllDoctor()
  ElMessage.success('删除成功')
}

// 翻页
const handleCurrentChange = () => {
  getDoctor()
}
</script>

<template>
  <div class="box">
    <div class="select-box">
      <el-form :model="formModel" label-width="auto" style="width: 100%">
        <el-form-item label="姓名">
          <el-input v-model.trim="formModel.realName" placeholder="请输入要搜索的姓名" />
        </el-form-item>
        <el-form-item label="科室">
          <el-select v-model.trim="formModel.departmentId" placeholder="请选择科室">
            <el-option label="无" :value="0" />
            <el-option
              v-for="(item, index) in departmentNameList"
              :key="index"
              :label="item"
              :value="index + 1"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="科室类别">
          <el-select v-model.trim="formModel.category" placeholder="请选择科室类别">
            <el-option label="内科" :value="1" />
            <el-option label="外科" :value="2" />
            <el-option label="妇产、儿科及专科" :value="3" />
            <el-option label="无" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label="性别">
          <el-select v-model="formModel.gender" placeholder="请选择性别">
            <el-option label="男" :value="1" />
            <el-option label="女" :value="2" />
            <el-option label="无" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label="职称">
          <el-select v-model="formModel.title" placeholder="请选择职称">
            <el-option label="主任医师" :value="1" />
            <el-option label="副主任医师" :value="2" />
            <el-option label="无" :value="0" />
          </el-select>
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
      v-if="doctorList?.length !== 0"
      :data="doctorList"
      height="527"
      style="width: 1130px; margin: 0 auto"
    >
      <el-table-column prop="realName" label="姓名" width="100" />

      <el-table-column prop="gender" label="性别" width="70">
        <template #default="scope">
          {{ scope.row.gender === 1 ? '男' : '女' }}
        </template>
      </el-table-column>

      <el-table-column prop="phone" label="手机号" width="130" />

      <el-table-column prop="departmentId" label="科室" width="130">
        <template #default="scope">
          {{ departmentNameList?.[scope.row.departmentId - 1] || '' }}
        </template>
      </el-table-column>

      <el-table-column prop="category" label="科室类别" width="160">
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

      <el-table-column prop="title" label="职称" width="100">
        <template #default="scope"> {{ scope.row.title === 1 ? '' : '副' }}主任医师 </template>
      </el-table-column>

      <el-table-column prop="totalConsultations" label="总咨询次数" width="94" />

      <el-table-column prop="TodayCount" label="今日咨询次数" width="108" />
      <el-table-column prop="TomorrowCount" label="明日咨询次数" width="108" />

      <el-table-column label="操作" width="130" center>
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
      <DoctorBarEcharts
        v-if="isChartVisible && allDoctorList"
        v-model:doctorList="allDoctorList"
      ></DoctorBarEcharts>
    </div>
    <DoctorDialong
      v-if="showDialog && editData"
      v-model:showDialog="showDialog"
      v-model:editData="editData!"
      v-model:departmentNameList="departmentNameList"
      @getAllDoctor="getAllDoctor"
      @getDoctor="getDoctor"
    ></DoctorDialong>
  </div>
</template>

<style lang="scss" scoped>
.box {
  width: 1200px;
  margin: 0 auto;
  position: relative;
  .select-box {
    width: 1200px;
    height: 100px;
    margin: 0 auto;
    .el-form {
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: space-evenly;
      align-items: center;
      .el-form-item:nth-child(2) {
        width: 200px;
      }
      .el-form-item:nth-child(3) {
        width: 200px;
      }
      .el-form-item:nth-child(4) {
        width: 130px;
      }
      .el-form-item:nth-child(5) {
        width: 180px;
      }
      .el-form-item:last-child {
        width: 150px;
      }
      .el-form-item {
        width: 220px;
        .el-button {
          width: 70px;
          margin: 0 auto;
        }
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
    right: -30px;
    background-color: rgba(245, 243, 220, 0.532);
  }
  .el-pagination {
    width: 400px;
    height: 50px;
    margin: 5px 100px;
  }
}
</style>
