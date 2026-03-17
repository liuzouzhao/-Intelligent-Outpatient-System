<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="box">
    <div class="title">
      <p>不忘初心,牢记使命! 谦虚谨慎,艰苦奋斗! 敢于斗争,善于斗争!</p>
    </div>
    <div class="btn">
      <el-button @click="router.push('/doctor/appointment')">预约中</el-button>
      <el-button @click="router.push('/doctor/completed')">已完成</el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.box {
  width: 900px;
  height: 700px;
  margin: 0 auto;
  .title {
    width: 100%;
    height: 100px;
    font-size: 30px;
    text-align: center;
    line-height: 100px;
    color: rgba(255, 0, 0, 0.692);
  }
  .btn {
    width: 500px;
    height: 200px;
    margin: 100px auto;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    border: var(--default-border);
    .el-button {
      width: 180px;
      height: 50px;
      font-size: 20px;
      background-color: rgba(15, 247, 247, 0.39);
    }
  }
}
</style>
