<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ArrowRight } from '@element-plus/icons-vue'
import {
  getAllDepartmentApi,
  getDepartmentInfoByIdApi,
  getDepartmentIdByNameApi,
  getDoctorInfoByDepartmentIdApi,
} from '@/apis/DepartmentApi'
import type { DepartmentType, ReturnDepartmentIdNameType } from '@/dataType/DepartmentType'
import type { DoctorType } from '@/dataType/DoctorType'
import { useRouter } from 'vue-router'
import DoctorInfo from '@/views/Doctor/Components/DoctorInfo.vue'

const router = useRouter()

// 所有科室信息列表
const departmentList = ref<DepartmentType[]>([])

// 搜索出来的科室数据集合
const searchDepartmentInfo = ref<ReturnDepartmentIdNameType[]>()
// 搜索的科室名
const searchDepartmentName = ref('')

onMounted(() => {
  getDepartmentList()
  getDepartmentInfo()
  getDoctorInfoByDepartmentId()
})
// 获取所有科室信息列表
const getDepartmentList = async () => {
  const res = await getAllDepartmentApi()
  departmentList.value = res.data.data
}

// 当前选中的科室的 id
const selectedIndex = ref(1)
// 获取的单独科室信息
const departmentInfo = ref<DepartmentType>({
  id: 1,
  name: '',
  category: 1,
  keyPoint: '',
  typicalExample: '',
})
// 某个科室的医生信息集合
const doctorInfoList = ref<DoctorType[]>()
// 根据科室 Id 获取科室信息
const getDepartmentInfo = async () => {
  const res = await getDepartmentInfoByIdApi(selectedIndex.value)
  departmentInfo.value = res.data.data
}
// 根据科室 Id 获取医生信息
const getDoctorInfoByDepartmentId = async () => {
  const res = await getDoctorInfoByDepartmentIdApi(selectedIndex.value)
  if (res.data.data.length >= 2) {
    doctorInfoList.value = res.data.data.slice(0, 2)
  } else {
    doctorInfoList.value = res.data.data
  }
}

// 点击选择左侧科室-查询信息
const toView = (id: number) => {
  selectedIndex.value = id
  getDepartmentInfo()
  getDoctorInfoByDepartmentId()
}

// 去挂号
const toRegistration = () => {
  router.push(`/user/department/${selectedIndex.value}`)
}

// 搜索科室
const getDepartmentIdByName = async () => {
  const res = await getDepartmentIdByNameApi(searchDepartmentName.value)
  searchDepartmentInfo.value = res.data.data
}
// 搜索框输入
const handleChange = () => {
  getDepartmentIdByName()
}
// 点击搜索-查询信息
const onSelect = () => {
  queryDepartment(selectedIndex.value)
}
// 查询搜索的科室
const queryDepartment = (id: number) => {
  selectedIndex.value = id
  getDepartmentInfo()
  // 清空输入数据
  onReset()
  // 关闭搜索结果
  showResultwhiteboard.value = false
}
// 重置
const onReset = () => {
  searchDepartmentName.value = ''
  searchDepartmentInfo.value = []
}

// 搜索结果展示
const showResultwhiteboard = ref(false)
// 搜索框聚焦-显示搜索结果
const onFocus = () => {
  showResultwhiteboard.value = !showResultwhiteboard.value
}
// 搜索结果取消-隐藏搜索结果
const onClear = () => {
  showResultwhiteboard.value = false
}
</script>

<template>
  <div class="NavigationBar-box">
    <div class="NavigationBar">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/user' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>科室</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="search-box">
      <el-input
        v-model="searchDepartmentName"
        placeholder="请输入科室名称"
        @input="handleChange"
        @focus="onFocus"
        @clear="onClear"
        clearable
      />
      <el-button type="primary" @click="onSelect">搜索</el-button>
      <el-button type="primary" @click="onReset">重置</el-button>
    </div>
  </div>
  <div class="department-box">
    <div class="department">
      <el-scrollbar max-height="600px">
        <ul v-for="item in departmentList" :key="item.id">
          <li
            :class="{ active: selectedIndex === item.id }"
            v-if="item.id !== undefined"
            @click="toView(item.id)"
          >
            {{ item.name }}
          </li>
          <el-icon><ArrowRight color="#929699" /></el-icon>
        </ul>
      </el-scrollbar>
    </div>
    <div class="departmentInfo">
      <div class="title">{{ departmentInfo.name }}</div>
      <div class="content">
        <p>医疗重点 :</p>
        <span>{{ departmentInfo.keyPoint }}</span>
        <p>典型就诊举例:</p>
        <span>{{ departmentInfo.typicalExample }}</span>
      </div>
      <div class="doctor">
        <p>推荐医生：</p>
        <ul class="doctorInfo">
          <li v-for="item in doctorInfoList" :key="item.phone">
            <DoctorInfo :doctorInfo="item"></DoctorInfo>
          </li>
        </ul>
      </div>
      <div class="btn">
        <el-button @click="toRegistration">去挂科</el-button>
      </div>
    </div>
  </div>
  <div class="searchResult" v-if="showResultwhiteboard">
    <el-scrollbar max-height="150px">
      <ul>
        <li @click="queryDepartment(item.id)" v-for="item in searchDepartmentInfo" :key="item.id">
          {{ item.name }}
        </li>
      </ul>
    </el-scrollbar>
  </div>
</template>

<style lang="scss" scoped>
* {
  position: relative;
}
.NavigationBar-box {
  width: 1200px;
  height: 50px;
  margin: 0 auto;
  border: 1px solid rgba(203, 198, 198, 0.902);
  display: flex;
  justify-content: space-between;
  .NavigationBar {
    width: 200px;
    height: 50px;
    display: flex;
    align-items: center;
    padding-left: 10px;
    font-size: 30px;
    .el-breadcrumb {
      font-size: 18px;
    }
  }
  .search-box {
    width: 500px;
    height: 50px;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    .el-select,
    .el-input {
      width: 200px;
      height: 60%;
      :deep(.el-input__wrapper) {
        &:focus-within {
          box-shadow: 0 0 0 1px rgba(0, 139, 139, 0.03) !important;
        }
      }
      :deep(.el-select__wrapper) {
        &:focus-within {
          box-shadow: 0 0 0 1px rgba(0, 139, 139, 0.03) !important;
        }
      }
    }

    .el-button {
      width: 100px;
      height: 60%;
    }
  }
}
.department-box {
  width: 1200px;
  height: 600px;
  margin: 20px auto;
  display: flex;
  justify-content: space-between;
  .department {
    width: 220px;
    height: 100%;
    border: var(--default-border);
    ul {
      width: 200px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      list-style: none;
      li {
        height: 40px;
        padding-left: 10px;
        font-size: 20px;
        line-height: 40px;
        margin-top: 5px;
        cursor: pointer;
      }
      li:hover {
        color: rgb(116, 123, 123);
      }
      .active {
        color: rgb(116, 123, 123);
      }
    }
  }
  .departmentInfo {
    width: 850px;
    height: 100%;
    border: var(--default-border);
    p {
      font-size: 20px;
      font-family: 300;
      margin-top: 20px;
      white-space: pre;
    }
    .title {
      height: 50px;
      line-height: 50px;
      font-size: 25px;
      margin: 10px;
      font-weight: 700;
      border-bottom: var(--default-border);
    }
    .content {
      width: 800px;
      height: 160px;
      margin-left: 10px;

      span {
        display: block;
        margin-top: 10px;
        color: red;
      }
    }
    .doctor {
      width: 401px;
      height: 240px;
      margin-left: 10px;
      .doctorInfo {
        width: 100%;
        height: 200px;
        margin-top: 5px;
        display: flex;
        justify-content: space-between;
        li {
          list-style: none;
          width: 151px;
          height: 200px;
        }
      }
    }

    .btn {
      width: 150px;
      height: 50px;
      margin: 30px auto;
      border-radius: 15px;
      .el-button {
        width: 100%;
        height: 100%;
        border-radius: 15px;
        font-size: 18px;
      }
    }
  }
}
.searchResult {
  width: 180px;
  height: 150px;
  position: absolute;
  top: 110px;
  right: 410px;
  background-color: rgb(255, 255, 255);
  ul {
    width: 100%;
    li {
      width: 80%;
      list-style: none;
      border-bottom: var(--default-border);
      padding: 5px 2px;
      cursor: pointer;
      font-size: 18px;
    }
  }
}
</style>
