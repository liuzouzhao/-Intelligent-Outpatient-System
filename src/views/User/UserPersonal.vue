<script setup lang="ts">
import { ArrowRight, DocumentCopy, DocumentAdd, User } from '@element-plus/icons-vue'
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const cutRoute = ref(route.path.split('/').slice(-1)[0])
const getTitle = () => {
  switch (cutRoute.value) {
    case 'order':
      return '挂号订单'
    case 'patient':
      return '就诊人信息管理'
    case 'info':
      return '账号管理'
  }
}

const title = computed(() => {
  return getTitle()
})
</script>

<template>
  <div class="NavigationBar-box">
    <div class="NavigationBar">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/user' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>个人中心</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
  </div>
  <div class="box">
    <div class="sidebar">
      <el-menu :default-active="route.path" router>
        <el-menu-item index="/user/personal/order">
          <el-icon><DocumentCopy /></el-icon>
          <span>挂号订单</span>
        </el-menu-item>
        <el-menu-item index="/user/personal/patient">
          <el-icon><DocumentAdd /></el-icon>
          <span>就诊人信息管理</span>
        </el-menu-item>
        <el-menu-item index="/user/personal/info">
          <el-icon><User /></el-icon>
          <span>账号管理</span>
        </el-menu-item>
      </el-menu>
    </div>
    <div class="content-box">
      <div class="title">{{ title }}</div>

      <router-view></router-view>
    </div>
  </div>
</template>

<style lang="scss" scoped>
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
}
.box {
  width: 1200px;
  margin: 20px auto;
  display: flex;
  justify-content: space-between;
  .sidebar {
    width: 200px;
    height: 330px;
    border: var(--default-border);
    .el-menu {
      width: 100%;
      height: 300px;
      .el-menu-item {
        width: 100%;
        height: 100px;
        font-size: 18px;
        background-color: rgb(230, 237, 237);
      }
      .el-menu-item.is-active {
        background-color: rgb(170, 227, 227);
      }
    }
  }
  .content-box {
    width: 900px;
    border: var(--default-border);
    .title {
      height: 50px;
      line-height: 50px;
      font-size: 25px;
      margin: 10px;
      font-weight: 700;
      border-bottom: var(--default-border);
    }
  }
}
</style>
