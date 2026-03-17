<script setup lang="ts">
import { ArrowRight } from '@element-plus/icons-vue'
import { getAdminInfoByIdApi, updateAdminInfoApi } from '@/apis/AdminApi'
import type { AdminType } from '@/dataType/AdminType'
import { onMounted, ref, reactive } from 'vue'
import { useLoginStore } from '@/stores/store'
import { validatePhone, validateRealName, validatePassword } from '@/utils/verify'
import { ElMessage } from 'element-plus'
import { cloneDeep } from 'lodash-es'

const loginStore = useLoginStore()

// 管理员信息
const initialData = {
  realName: '',
  phone: '',
  password: '',
}
const adminInfo = ref<AdminType>(cloneDeep(initialData))

// 获取管理员信息
const getAdminInfoById = async () => {
  const res = await getAdminInfoByIdApi(loginStore.loginInfo.id)
  adminInfo.value = res.data.data
}

onMounted(() => {
  getAdminInfoById()
})
// 弹窗
const dialogVisible = ref<boolean>(false)
// 修改数据信息
const formModel = ref<AdminType>(cloneDeep(initialData))
// 点击修改按钮
const edit = () => {
  dialogVisible.value = true
  formModel.value = { ...adminInfo.value }
}

// 点击取消
const cancel = () => {
  formModel.value = cloneDeep(initialData)
  dialogVisible.value = false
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
  await updateAdminInfoApi(formModel.value)
  dialogVisible.value = false
  getAdminInfoById()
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
        <el-breadcrumb-item :to="{ path: '/admin' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>个人信息</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <el-card style="max-width: 480px; height: 600px">
      <template #header>
        <div class="card-header">
          <p>{{ adminInfo?.realName }}</p>
          <el-button type="success" @click="edit">修改</el-button>
        </div>
      </template>
      <p><span>手机号：</span>{{ adminInfo?.phone }}</p>
      <p><span>密码：</span>{{ adminInfo?.password }}</p>
      <img src="@/assets/img/admin.jpg" alt="" />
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
      margin: 20px 0;
      span {
        font-size: 18px;
      }
    }
    img {
      width: 260px;
      height: 260px;
      margin-top: 50px;
    }
  }
  .verifyInfo {
    font-size: 13px;
    color: red;
  }
}
</style>
