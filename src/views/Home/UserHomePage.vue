<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useLoginStore } from '@/stores/store'

const router = useRouter()
const loginStore = useLoginStore()

import banner1 from '@/assets/img/banner1.jpg'
import banner2 from '@/assets/img/banner2.jpg'
import banner3 from '@/assets/img/banner3.jpg'
import banner4 from '@/assets/img/banner4.jpg'
import banner5 from '@/assets/img/banner5.jpg'

const bannerImages = ref([
  { id: 1, src: banner1, title: '图片1' },
  { id: 2, src: banner2, title: '图片2' },
  { id: 3, src: banner3, title: '图片3' },
  { id: 3, src: banner4, title: '图片4' },
  { id: 3, src: banner5, title: '图片5' },
])

onMounted(() => {
  const userType = loginStore.loginInfo.userType
  if (userType === 1) {
    router.replace('/doctor')
  } else if (userType === 2) {
    router.replace('/admin')
  }
})

const goAppointment = () => {
  router.push({ path: '/user/department' })
}
</script>

<template>
  <div class="box">
    <div class="banner">
      <el-carousel height="500px" :interval="3000">
        <el-carousel-item v-for="item in bannerImages" :key="item.id">
          <img :src="item.src" :alt="item.title" />
        </el-carousel-item>
      </el-carousel>
    </div>
    <div class="appointment">
      <div @click="goAppointment">
        <img src="@/assets/img/appointment.png" alt="" />
        <p>预约挂号</p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.box {
  width: 1200px;
  height: 1000px;
  padding-top: 20px;
  .banner {
    width: 1000px;
    margin: 0 auto;
    border: var(--default-border);
  }
  .appointment {
    width: 1000px;
    height: 300px;
    margin: 100px auto;
    display: flex;
    background-color: rgb(251, 251, 251);
    justify-content: center;
    align-items: center;
    border: var(--default-border);
    div {
      width: 200px;
      height: 150px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      img {
        width: 100px;
        height: 100px;
      }
      p {
        margin-left: 20px;
        font-size: 18px;
      }
      img:hover,
      p:hover {
        cursor: pointer;
      }
    }
  }
}
</style>
