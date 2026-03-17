<script setup lang="ts">
import { useRouter } from 'vue-router'
import { getToken, clearToken } from '@/utils/token'
import { ElMessage } from 'element-plus'
import { useLoginStore } from '@/stores/store'
import { computed } from 'vue'

const router = useRouter()
const loginStore = useLoginStore()

const token = computed(() => getToken())

const onCancel = () => {
  // 删除 token 和 info
  clearToken()
  loginStore.clearUserInfo()
  router.replace('/login')
  ElMessage.success('退出登录成功')
}

// 跳转到个人中心
const toPensonal = () => {
  const type = loginStore.loginInfo.userType
  if (type === 0) {
    // 跳转到患者个人中心
    return router.push('/user/personal')
  } else if (type === 1) {
    // 跳转到医生个人中心
    return router.push('/doctor/personal')
  } else if (type === 2) {
    // 跳转到管理员个人中心
    return router.push('/admin/personal')
  } else {
    ElMessage.error('请先登录查看个人信息！')
  }
}
</script>

<template>
  <div class="box">
    <div class="title">大怪超-智慧门诊</div>
    <div class="userInfo">
      <div class="name smallBox">{{ loginStore.loginInfo?.realName || '' }}</div>
      <div class="loginBox smallBox" v-if="!token">
        <router-link to="/login">去登录</router-link>
      </div>
      <div class="loginBox smallBox" v-else>
        <el-popconfirm class="box-item" title="是否退出登录？" @confirm="onCancel">
          <template #reference>
            <div style="cursor: pointer">退出登录</div>
          </template>
        </el-popconfirm>
      </div>
      <div class="smallBox" @click="toPensonal">个人中心</div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.box {
  width: 100%;
  height: 60px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background-color: rgba(130, 223, 189, 0.251);
  .title {
    height: 100%;
    padding-left: 20px;
    line-height: 60px;
    font-size: 20px;
    text-wrap: nowrap;
  }
  .userInfo {
    height: 100%;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    font-size: 15px;
    .smallBox {
      margin: 0 20px;
      text-wrap: nowrap;
      cursor: pointer;
    }
    .name {
      background: linear-gradient(
        90deg,
        #ff0000 0%,
        #ff9900 15%,
        #ffff00 30%,
        #00ff00 45%,
        #00ffff 60%,
        #0000ff 75%,
        #ff00ff 90%,
        #ff0000 100%
      );
      background-size: 400% 100%;
      background-clip: text;
      color: transparent;
      animation: rainbow-move 8s linear infinite;
    }
    a {
      text-decoration: none;
      color: black;
    }
  }
  @keyframes rainbow-move {
    0% {
      background-position: 0% center;
    }
    100% {
      background-position: -400% center;
    }
  }
}
</style>
