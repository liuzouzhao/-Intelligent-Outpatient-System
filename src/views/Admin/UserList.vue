<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { getUserApi, getAllUserApi, deleteUserApi } from '@/apis/User'
import type { UserType, UserPageParamsType } from '@/dataType/UserType'
import { cloneDeep, isEqual } from 'lodash-es'
import { Delete, Refresh, Search } from '@element-plus/icons-vue'
import UserEcharts from './Components/UserEcharts.vue'
import { ElMessage } from 'element-plus'

// 分页用户数据
const userList = ref<UserType[]>()
// 获取所有用户信息
const allUserList = ref<UserType[]>()
// 控制图表组件的重新渲染
const isChartVisible = ref(true)
// 搜索表单数据
// 初始数据
const initialData = {
  page: 1, //页码
  pageSize: 10, //每页展示记录数
  realName: '',
  phone: '',
  gender: 0,
}
const formModel = reactive<UserPageParamsType>(cloneDeep(initialData))
// 用户总数量
const total = ref<number>(0)

// 获取分页用户
const getAllUser = async () => {
  const res = await getUserApi(formModel)
  userList.value = res.data.data.rows
  total.value = res.data.data.total
}
// 获取所有用户信息
const getAllUserInfo = async () => {
  const res = await getAllUserApi()
  // 先隐藏组件
  isChartVisible.value = false
  // 更新数据
  allUserList.value = res.data.data
  // 下一个 tick 重新显示组件，触发重新渲染
  setTimeout(() => {
    isChartVisible.value = true
  }, 0)
}

onMounted(() => {
  getAllUser()
  getAllUserInfo()
})

// 点击查询
const select = () => {
  // 重置到第一页
  formModel.page = 1
  // 查询
  getAllUser()
}
// 点击重置
const reset = () => {
  // 判断没有填入表单数据，点击重置不能发请求
  if (isEqual(formModel, initialData)) return
  // 重置表单数据
  Object.assign(formModel, cloneDeep(initialData))
  getAllUser()
}

// 点击删除
const del = async (data: UserType) => {
  await deleteUserApi(data.id)
  formModel.page = 1
  getAllUser()
  getAllUserInfo()
  ElMessage.success('删除成功')
}

// 翻页
const handleCurrentChange = () => {
  getAllUser()
}
</script>

<template>
  <div class="box">
    <div class="select-box">
      <el-form :model="formModel" ref="ruleFormRef" label-width="auto">
        <el-form-item label="姓名">
          <el-input v-model.trim="formModel.realName" placeholder="请输入要搜索的姓名" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model.trim="formModel.phone" placeholder="请输入要搜索的手机号/账号" />
        </el-form-item>
        <el-form-item label="性别">
          <el-select v-model="formModel.gender">
            <el-option label="男" :value="1" />
            <el-option label="女" :value="2" />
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
    <el-table
      v-if="userList?.length !== 0"
      :data="userList"
      height="527"
      style="width: 850px; margin: 0 auto"
    >
      <el-table-column prop="realName" label="姓名" width="130" algin="center">
        <template #default="scope">
          {{ scope.row.realName || 'NULL' }}
        </template>
      </el-table-column>
      <el-table-column prop="gender" label="性别" width="130">
        <template #default="scope">
          {{ scope.row.gender === 1 ? '男' : '女' }}
        </template>
      </el-table-column>
      <el-table-column prop="phone" label="手机号" width="150" />
      <el-table-column prop="emergencyContact" label="紧急电话" width="150">
        <template #default="scope">
          {{ scope.row.emergencyContact || '无' }}
        </template>
      </el-table-column>
      <el-table-column prop="idCard" label="身份证号" width="190">
        <template #default="scope">
          {{ scope.row.idCard || '无' }}
        </template>
      </el-table-column>
      <el-table-column label="操作" width="100" center>
        <template #default="scope">
          <el-popconfirm title="是否确定删除该用户？" placement="right" @confirm="del(scope.row)">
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
      <UserEcharts
        v-if="isChartVisible && allUserList"
        v-model:userList="allUserList"
      ></UserEcharts>
    </div>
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
  .el-pagination {
    width: 400px;
    height: 50px;
    margin: 5px 100px;
  }
}
</style>
