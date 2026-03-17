<script setup lang="ts">
import { ref, onMounted, computed, reactive } from 'vue'
import type { UserType } from '@/dataType/UserType'
import { getUserByIdApi, updateUserApi } from '@/apis/User'
import { useLoginStore } from '@/stores/store'
import { ElMessage } from 'element-plus'
import { validateIdCard, validatePhone, validateRealName, validatePassword } from '@/utils/verify'
import { LoginApi } from '@/apis/loginApi'
import { saveToken } from '@/utils/token'

const loginStore = useLoginStore()

// 用户个人信息
const userInfo = ref<UserType>({
  id: 0,
  userType: 0,
  realName: '',
  idCard: '',
  phone: '',
  password: '',
  emergencyContact: '',
  gender: 0,
})

// 星号密码
const starPassword = computed(() => {
  return userInfo.value.password.replace(/./g, '*')
})

// 折叠面板数据
const activeNames = ref(['realName', 'phone', 'password', 'gender', 'idCard', 'emergencyContact'])

// 获取用户个人信息
const getUserInfo = async () => {
  const res = await getUserByIdApi(loginStore.loginInfo.id)
  userInfo.value = res.data.data
}

onMounted(() => {
  getUserInfo()
})

// 修改用户信息
const isUpdateStatus = ref(false)
const edit = () => {
  isUpdateStatus.value = true
  validateUserInfo()
}

// 确定修改信息
const onConfirm = async () => {
  validateUserInfo()
  if (
    verifyInfo.realNameVerifyInfo !== '' ||
    verifyInfo.phoneVerifyInfo !== '' ||
    verifyInfo.passwordVerifyInfo !== '' ||
    verifyInfo.idCardVerifyInfo !== '' ||
    verifyInfo.emergencyContactVerifyInfo !== ''
  )
    return ElMessage.warning('信息有误！请根据提示填写正确的信息！')
  isUpdateStatus.value = false
  await updateUserApi(userInfo.value)
  ElMessage.success('修改成功！')
  getUserInfo()
  // 重新获取登录信息
  againLogin()
}

// 验证用户信息
const verifyInfo = reactive({
  realNameVerifyInfo: '',
  phoneVerifyInfo: '',
  passwordVerifyInfo: '',
  idCardVerifyInfo: '',
  emergencyContactVerifyInfo: '',
})
const validateUserInfo = () => {
  // 验证姓名
  verifyInfo.realNameVerifyInfo = validateRealName(userInfo.value.realName)
  // 验证手机号
  verifyInfo.phoneVerifyInfo = validatePhone(userInfo.value.phone)
  // 验证密码
  verifyInfo.passwordVerifyInfo = validatePassword(userInfo.value.password)
  // 验证身份证号码
  verifyInfo.idCardVerifyInfo = validateIdCard(userInfo.value.idCard)
  // 验证紧急联系人
  verifyInfo.emergencyContactVerifyInfo = validatePhone(userInfo.value.emergencyContact)
}

// 重新获取登录信息
const againLogin = async () => {
  // 重新获取登录信息
  const res = await LoginApi(userInfo.value)
  loginStore.setLoginInfo(res.data.data[0])
  saveToken(res.data.data[1])
}
</script>

<template>
  <el-collapse v-model="activeNames">
    <el-collapse-item title="姓名" name="realName">
      <p v-if="!isUpdateStatus" :class="{ active: userInfo.realName === null }">
        {{ userInfo.realName || '请填入真实姓名！否则无法进行预约!' }}
      </p>
      <div v-else>
        <el-input placeholder="请填入姓名！否则无法进行预约" v-model="userInfo.realName" />
        <p class="verifyInfo">{{ verifyInfo.realNameVerifyInfo }}</p>
      </div>
    </el-collapse-item>

    <el-collapse-item title="手机号/账号" name="phone">
      <p v-if="!isUpdateStatus">{{ userInfo.phone }}</p>
      <div v-else>
        <el-input v-model="userInfo.phone" />
        <p class="verifyInfo">{{ verifyInfo.phoneVerifyInfo }}</p>
      </div>
    </el-collapse-item>

    <el-collapse-item title="账号密码" name="password">
      <p v-if="!isUpdateStatus">{{ starPassword }}</p>
      <div v-else>
        <el-input v-model="userInfo.password" />
        <p class="verifyInfo">{{ verifyInfo.passwordVerifyInfo }}</p>
      </div>
    </el-collapse-item>

    <el-collapse-item title="性别" name="gender">
      <p v-if="!isUpdateStatus">{{ userInfo.gender === 1 ? '男' : '女' }}</p>
      <el-select v-model="userInfo.gender" v-else>
        <el-option label="男" :value="1"></el-option>
        <el-option label="女" :value="2"></el-option>
      </el-select>
    </el-collapse-item>

    <el-collapse-item title="身份证号码" name="idCard">
      <p v-if="!isUpdateStatus" :class="{ active: userInfo.idCard === null }">
        {{ userInfo.idCard || '请填入身份证号码！否则无法进行预约!' }}
      </p>
      <div v-else>
        <el-input placeholder="请填入身份证号码！否则无法进行预约!" v-model="userInfo.idCard" />
        <p class="verifyInfo">{{ verifyInfo.idCardVerifyInfo }}</p>
      </div>
    </el-collapse-item>

    <el-collapse-item title="紧急联系人" name="emergencyContact">
      <p v-if="!isUpdateStatus" :class="{ active: userInfo.emergencyContact === null }">
        {{ userInfo.emergencyContact || '请填入紧急联系人！否则无法进行预约!' }}
      </p>
      <div v-else>
        <el-input
          placeholder="请填入紧急联系人！否则无法进行预约!"
          v-model="userInfo.emergencyContact"
        />
        <p class="verifyInfo">{{ verifyInfo.emergencyContactVerifyInfo }}</p>
      </div>
    </el-collapse-item>
    <div class="btn">
      <el-button class="edit" @click="edit" v-if="!isUpdateStatus">修改信息</el-button>
      <div v-else>
        <el-button @click="isUpdateStatus = false">取消</el-button>
        <el-button @click="onConfirm">确定修改</el-button>
      </div>
    </div>
  </el-collapse>
</template>

<style lang="scss" scoped>
.el-collapse {
  width: 600px;
  margin: 10px 10px;
  border: none;
  background-color: #fff;
  border-radius: 8px;
  background-color: var(--default-background-color);

  ::v-deep(.el-collapse-item) {
    width: 100%;
    max-height: 130px;
    border: var(--default-border);
  }

  ::v-deep(.el-collapse-item__header) {
    font-size: 16px;
    font-weight: bold;
    color: #289728;
    padding-left: 20px;
    border-bottom: 1px solid #ebeef5;
    background-color: var(--default-background-color);
  }

  ::v-deep(.el-collapse-item__content) {
    padding: 10px 20px;
    font-size: 14px;
    color: #606266;
    background-color: var(--default-background-color);
  }

  .el-input,
  .el-select {
    width: 300px;
    height: 30px;
    background-color: var(--default-background-color);
  }
  .el-input ::v-deep(.el-input__wrapper),
  .el-select ::v-deep(.el-select__wrapper) {
    background-color: var(--default-background-color);
  }

  .el-collapse-item {
    width: 100%;
    font-size: 16px;
    .verifyInfo {
      font-size: 13px;
      color: red;
    }
  }
  .btn {
    width: 250px;
    height: 50px;
    margin-top: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    .edit {
      width: 150px;
      height: 30px;
      background-color: var(--default-background-color);
      border: var(--default-border);
    }
    div {
      display: flex;
      justify-content: space-evenly;
      .el-button {
        width: 100px;
        height: 30px;
        background-color: var(--default-background-color);
        border: var(--default-border);
      }
    }
  }
}
.active {
  color: red;
}
</style>
