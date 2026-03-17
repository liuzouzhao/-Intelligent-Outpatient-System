<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import type { LoginType } from '@/dataType/LoginType'
import { LoginApi, RegisterApi } from '@/apis/loginApi'
import { ElMessage } from 'element-plus'
import { saveToken } from '@/utils/token'
import { useRouter } from 'vue-router'
import { useLoginStore } from '@/stores/store'

const router = useRouter()
const loginStore = useLoginStore()

// 登录表单
const loginForm = reactive<LoginType>({
  phone: '13800138099',
  password: 'qw111111',
  userType: 0,
})

// 切换登录注册
const isLogin = ref(true)

watch(
  () => loginForm.userType,
  (value) => {
    if (value === 0) {
      loginForm.phone = '13800888007'
      loginForm.password = '$2a$10$N'
    } else if (value === 1) {
      loginForm.phone = '13800138019'
      loginForm.password = '111111'
    } else if (value === 2) {
      loginForm.phone = '13800138019'
      loginForm.password = '$2a$10$N'
    }
  },
)

// 登录
const onLogin = async () => {
  const res = await LoginApi(loginForm)
  loginStore.setLoginInfo(res.data.data[0])
  //  登录失败
  if (res.data.code === 0) {
    ElMessage.error(res.data.msg)
  } else {
    // 登录成功
    ElMessage.success('登录成功')
    saveToken(res.data.data[1])
    if (loginForm.userType === 0) {
      router.replace('/user')
    } else if (loginForm.userType === 1) {
      router.replace('/doctor')
    } else {
      router.replace('/admin')
    }
  }
}

// 注册
const onRegister = async () => {
  const res = await RegisterApi(loginForm)
  // console.log(res.data)
  if (res.data.code === 1) {
    ElMessage.success('注册成功，快去登录使用吧！')
  } else {
    ElMessage.error(res.data.msg)
  }
}

const clickIsLogin = () => {
  isLogin.value = !isLogin.value
}
</script>

<template>
  <div class="bgc">
    <div class="logo">
      <div class="title">大怪超-智慧门诊</div>
      <img src="@/assets/img/111.png" alt="" />
    </div>
    <div class="login">
      <div class="go">
        <el-button class="goBtn" @click="clickIsLogin">{{
          isLogin ? '去注册' : '去登录'
        }}</el-button>
      </div>
      <el-form :model="loginForm" label-width="auto" style="max-width: 400px">
        <el-form-item label="账号-手机号">
          <el-input v-model="loginForm.phone" placeholder="请输入手机号" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="loginForm.password" type="password" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item label="用户类型">
          <el-radio-group v-model="loginForm.userType" v-if="isLogin">
            <el-radio :value="0">用户</el-radio>
            <el-radio :value="1">医生</el-radio>
            <el-radio :value="2">管理员</el-radio>
          </el-radio-group>
          <el-radio-group v-model="loginForm.userType" v-else>
            <el-radio :value="0">用户</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item>
          <el-button type="success" @click="onLogin" v-if="isLogin">登录</el-button>
          <el-button type="primary" @click="onRegister" v-else>注册</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<style scoped lang="scss">
.bgc {
  width: 1200px;
  height: 500px;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: auto;
  box-shadow: 0px 0px 10px 10px rgba(80, 188, 74, 0.295);
  border-radius: 10px;
  display: flex;
  .logo {
    width: 50%;
    height: 100%;
    background-color: rgb(217, 234, 234);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .title {
      font-size: 30px;
      font-weight: 700;
      color: #4f4d4d;
      margin-bottom: 20px;
    }
    img {
      width: 300px;
      height: 300px;
    }
  }
  .login {
    width: 50%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: rgba(0, 255, 21, 0.153);
    position: relative;
    .go,
    .goBtn {
      width: 60px;
      height: 60px;
      position: absolute;
      top: 5px;
      right: 5px;
      border-radius: 50%;
    }
    .el-form {
      width: 400px;
      height: 400px;
      padding: 40px 35px;
      background-color: rgba(0, 157, 255, 0.153);
      background: white;
      border-radius: 16px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.2);
      .el-form-item {
        margin-bottom: 24px;
        .el-input {
          width: 100%;
        }
        .el-button {
          flex: 1;
          height: 42px;
          border-radius: 10px;
          font-size: 19px;
        }
      }
    }
  }
}
</style>
