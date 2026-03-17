<script setup lang="ts">
import { ArrowRight, Hide, View } from '@element-plus/icons-vue'
import { ref, onMounted, reactive } from 'vue'
import type { DoctorType } from '@/dataType/DoctorType'
import { getDoctorInfoByIdApi, updateDoctorInfoApi } from '@/apis/Doctor'
import { useLoginStore } from '@/stores/store'
import { maskPassword, validatePhone, validateRealName, validatePassword } from '@/utils/verify'
import { ElMessage } from 'element-plus'

const loginStore = useLoginStore()

const doctorInfo = ref<DoctorType>()

// 获取医生信息
const getDoctorInfo = async () => {
  const res = await getDoctorInfoByIdApi(loginStore.loginInfo.id)
  doctorInfo.value = res.data.data
}

onMounted(() => {
  getDoctorInfo()
})

// 医生密码隐藏
const doctorPassword = ref<string>('')
const visable = ref<boolean>(true)
//账号的密码显示隐藏
const changePassword = () => {
  if (doctorInfo.value === undefined) return
  if (visable.value) {
    doctorPassword.value = doctorInfo.value?.password
  } else {
    doctorPassword.value = maskPassword(doctorPassword.value)
  }
  visable.value = !visable.value
}

// 弹窗
const dialogVisible = ref<boolean>(false)
// 点击修改
const edit = () => {
  if (!doctorInfo.value) return
  dialogVisible.value = true
  // 赋值
  formModel.value = {
    realName: doctorInfo.value?.realName,
    phone: doctorInfo.value?.phone,
    password: doctorInfo.value?.password,
    gender: doctorInfo.value?.gender,
  }
  // 验证
  validateUserInfo()
}
// 修改信息表单数据
interface Form {
  realName: string // 医生姓名
  phone: string // 账号-手机号
  password: string // 密码
  gender: number // 性别 1 男; 2 女
}
const initialData = {
  realName: '',
  phone: '',
  password: '',
  gender: 1,
}
const formModel = ref<Form>(initialData)
// 点击取消
const cancel = () => {
  dialogVisible.value = false
  formModel.value = initialData
}
// 点击确定
const confirm = async () => {
  validateUserInfo()
  if (
    verifyInfo.realNameVerifyInfo !== '' ||
    verifyInfo.phoneVerifyInfo !== '' ||
    verifyInfo.passwordVerifyInfo !== ''
  )
    return ElMessage.warning('信息有误！请根据提示填写正确的信息！')
  await updateDoctorInfoApi({ id: doctorInfo.value?.id ?? 0, ...formModel.value })
  dialogVisible.value = false
  getDoctorInfo()
}

// 验证用户信息
const verifyInfo = reactive({
  realNameVerifyInfo: '',
  phoneVerifyInfo: '',
  passwordVerifyInfo: '',
})
const validateUserInfo = () => {
  // 验证姓名
  verifyInfo.realNameVerifyInfo = validateRealName(formModel.value.realName)
  // 验证手机号
  verifyInfo.phoneVerifyInfo = validatePhone(formModel.value.phone)
  // 验证密码
  verifyInfo.passwordVerifyInfo = validatePassword(formModel.value.password)
}
</script>

<template>
  <div class="box">
    <div class="NavigationBar">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/doctor' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>个人信息</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <el-card style="max-width: 480px">
      <template #header>
        <div class="card-header">
          <p>{{ doctorInfo?.realName }}</p>
          <el-button type="success" @click="edit">修改</el-button>
        </div>
      </template>
      <p><span>性别：</span>{{ doctorInfo?.gender === 1 ? '男' : '女' }}</p>
      <p><span>手机号：</span>{{ doctorInfo?.phone }}</p>
      <p><span>密码：</span>{{ doctorPassword || maskPassword(doctorInfo?.password ?? '') }}</p>
      <el-icon v-if="visable" class="viewBtn" @click="changePassword"><Hide /></el-icon>
      <el-icon v-else class="viewBtn" @click="changePassword"><View /></el-icon>
      <p>
        <span>职称：</span>{{ doctorInfo?.title === 1 ? '主任医师' : '副主任医师' }}({{
          doctorInfo?.category === 1
            ? '内科'
            : doctorInfo?.category === 2
              ? '外科'
              : '妇科，儿科及专科'
        }})
      </p>
      <p><span>咨询总次数：</span>{{ doctorInfo?.totalConsultations }}</p>
      <template #footer
        ><p>擅长领域：</p>
        <div style="margin-left: 20px">{{ doctorInfo?.neighborhood }}</div></template
      >
    </el-card>
    <el-dialog
      v-model="dialogVisible"
      :show-close="false"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      width="500"
    >
      <el-form :model="formModel" label-width="auto" style="max-width: 400px">
        <el-form-item label="姓名">
          <el-input v-model="formModel.realName" />
          <p class="verifyInfo">{{ verifyInfo.realNameVerifyInfo }}</p>
        </el-form-item>
        <el-form-item label="电话">
          <el-input v-model="formModel.phone" />
          <p class="verifyInfo">{{ verifyInfo.phoneVerifyInfo }}</p>
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="formModel.password" />
          <p class="verifyInfo">{{ verifyInfo.passwordVerifyInfo }}</p>
        </el-form-item>
        <el-form-item label="性别">
          <el-select v-model="formModel.gender">
            <el-option label="男" :value="1"></el-option>
            <el-option label="女" :value="2"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancel">取消</el-button>
          <el-button type="primary" @click="confirm"> 确定 </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.box {
  width: 1200px;
  margin: 0 auto;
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
  .el-card {
    margin: 20px 50px;
    position: relative;
    .card-header {
      display: flex;
      justify-content: space-between;
      .el-button {
        width: 80px;
        margin-top: 10px;
      }
    }
    p {
      margin: 10px 0;
      span {
        font-size: 18px;
      }
    }
    .viewBtn {
      display: inline-block;
      font-size: 25px;
      cursor: pointer;
      margin-left: 10px;
      position: absolute;
      top: 185px;
      left: 130px;
    }
  }
  .verifyInfo {
    font-size: 13px;
    color: red;
  }
  .dialog-footer {
    width: 300px;
    margin: 0 auto;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
  }
}
</style>
