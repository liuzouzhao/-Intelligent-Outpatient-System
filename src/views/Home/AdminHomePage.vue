<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <div class="box">
    <div class="type">
      <ul>
        <li><RouterLink to="/admin/userList">用户列表</RouterLink></li>
        <li><RouterLink to="/admin/doctorList">医生列表</RouterLink></li>
        <li><RouterLink to="/admin/departmentList">科室列表</RouterLink></li>
        <li><RouterLink to="/admin/appointmentList">预约列表</RouterLink></li>
      </ul>
    </div>
    <div class="content">
      <div class="home" v-if="route.path === '/admin'">
        <p>欢迎来到 <span>大怪超-智慧门诊</span> 管理员系统!</p>
      </div>
      <RouterView></RouterView>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.box {
  width: 1200px;
  .type {
    width: 100%;
    height: 100px;
    margin-top: 20px;
    ul {
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: space-evenly;
      align-items: center;
      li {
        width: 200px;
        height: 60px;
        border: var(--border-color);
        border-radius: 10px;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.299);
        cursor: pointer;
        list-style: none;
        font-size: 20px;
        text-align: center;
        line-height: 60px;
        color: rgb(75, 78, 78);
        // 添加鼠标悬停效果
        transition: all 1s ease;
        a {
          text-decoration: none;
          color: black;
        }

        &:hover {
          transform: scale(1.2);
          box-shadow: 0 0 15px rgba(0, 0, 0, 0.5);
        }
      }
    }
  }
  .content {
    width: 100%;
    .home {
      width: 600px;
      height: 30px;
      margin: 50px 90px;
      p {
        font-size: 20px;
        span {
          font-size: 28px;
          color: var(--main-color);
          margin: 0 10px;
        }
      }
    }
  }
}
</style>
