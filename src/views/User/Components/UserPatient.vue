<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import type { UserType } from '@/dataType/UserType'
import {
  addPatientApi,
  getPatientListByIdApi,
  getUserIdByIdAndIdCardApi,
  deletePatientApi,
  getUserByIdApi,
} from '@/apis/User'
import { useLoginStore } from '@/stores/store'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { saveToken, clearToken } from '@/utils/token'
import { LoginApi } from '@/apis/loginApi'

const router = useRouter()
const loginStore = useLoginStore()

// 用户的就症人信息列表
const patientList = ref<UserType[]>([])

// 获取用户的就症人信息
const getPatientListById = async () => {
  const res = await getPatientListByIdApi(loginStore.loginInfo.id)
  patientList.value = res.data.data
}

// 添加就症人
const addPatient = async (patientId: number) => {
  await addPatientApi([loginStore.loginInfo.id, patientId])
}

onMounted(() => {
  getPatientListById()
})
// 添加填写的就症人信息数据类型
interface PatientInfo {
  realName: string
  phone: string
  password: string
  idCard: string
}
// 添加就症人表单
const patientInfo = ref<PatientInfo>({
  realName: '',
  phone: '',
  password: '',
  idCard: '',
})
// 点击添加就诊人按钮
const dialogVisible = ref(false)
const add = async () => {
  dialogVisible.value = true
}

// 确定添加 就症人
const onClick = async () => {
  const res = await getUserIdByIdAndIdCardApi(patientInfo.value)
  if (res.data.code === 1) {
    // 添加 就症人
    await addPatient(res.data.data)
    // 刷新数据
    ElMessage.success('添加成功！')
    dialogVisible.value = false
  } else {
    ElMessage.error(res.data.msg)
  }
  getPatientListById()
}

// 删除 就症人
const deletePatient = async (id: number) => {
  await deletePatientApi([loginStore.loginInfo.id, id])
  ElMessage.success('删除成功！')
  getPatientListById()
}

// 切换账号-改变就症人
const switchAccount = async (id: number) => {
  // 删除 token 和 info
  clearToken()
  loginStore.clearUserInfo()
  // 路由跳转
  router.replace('/user')
  const {
    data: { data: patientData },
  } = await getUserByIdApi(id)
  loginStore.setLoginInfo(patientData)
  const res = await LoginApi(patientData)
  saveToken(res.data.data[1])
  ElMessage.success('切换账号成功！')
}

// 监听弹窗的关闭 -> 重置表单
watch(
  () => dialogVisible.value,
  (value) => {
    if (value) {
      patientInfo.value = {
        realName: '',
        phone: '',
        password: '',
        idCard: '',
      }
    }
  },
)
</script>

<template>
  <div class="box">
    <div class="btn"><el-button type="primary" @click="add">添加就诊人</el-button></div>
    <div class="content-box">
      <el-card class="patient-card" v-for="item in patientList" :key="item.id">
        <template #header>
          <div class="card-header">
            <span>姓名：{{ item.realName }}</span>
          </div>
        </template>
        <p>性别：{{ item.gender === 1 ? '男' : '女' }}</p>
        <p>手机号：{{ item.phone }}</p>
        <p>身份证：{{ item.idCard || '无' }}</p>
        <p>紧急联系人电话：{{ item.emergencyContact || '无' }}</p>
        <template #footer>
          <div class="btn-box">
            <el-popconfirm
              @confirm="switchAccount(item.id)"
              title="是否确定切换？"
              placement="left"
            >
              <template #reference>
                <el-button type="primary">切换就诊人</el-button>
              </template>
            </el-popconfirm>
            <el-button type="danger" @click="deletePatient(item.id)">删除</el-button>
          </div>
        </template>
      </el-card>
      <div v-if="patientList.length === 0">
        <el-empty description="暂无数据" />
      </div>
    </div>
  </div>
  <el-dialog v-model="dialogVisible" title="添加就症人" width="300" draggable :show-close="false">
    <div class="add-info">
      <el-input placeholder="请输入姓名" v-model="patientInfo.realName"></el-input>
      <el-input placeholder="请输入账号" v-model="patientInfo.phone"></el-input>
      <el-input placeholder="请输入密码" v-model="patientInfo.password"></el-input>
      <el-input placeholder="请输入身份证号码" v-model="patientInfo.idCard"></el-input>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="onClick"> 添加 </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.box {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  .btn {
    width: 100px;
    height: 30px;
    margin-left: 20px;
    margin-bottom: 20px;
  }
  .content-box {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    justify-items: center;
    grid-column: 20px;

    .patient-card {
      width: 240px;
      height: 300px;
      margin: 20px 0;
      cursor: pointer;
      .card-header {
        font-size: 20px;
      }
      p {
        font-size: 13px;
        margin: 8px 0;
      }
      .btn-box {
        display: flex;
        justify-content: center;
        align-items: center;
        .el-button {
          width: 80px;
          height: 30px;
        }
      }
    }
    .patient-card:hover {
      transform: scale(1.05) translate(5px);
      box-shadow: 0 0 17px rgba(46, 178, 234, 0.5);
      border: 1px solid #409eff;
    }
  }
}

.add-info {
  width: 100%;
  height: 200px;
  display: grid;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;
  .el-input {
    width: 70%;
    height: 30px;
  }
}
.dialog-footer {
  width: 100%;
  height: 50px;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  .el-button {
    width: 80px;
    height: 30px;
  }
}
</style>
