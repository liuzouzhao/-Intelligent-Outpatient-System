<script setup lang="ts">
import type { DoctorType } from '@/dataType/DoctorType'
import doctor_default from '@/assets/img/doctor_default.jpg'

defineProps({
  doctorInfo: {
    type: Object as () => DoctorType,
  },
})
</script>

<template>
  <div class="doctorInfo-box">
    <img :src="doctor_default" alt="" />
    <div>
      <p class="name">{{ doctorInfo?.realName }}</p>
      <p class="title">{{ doctorInfo?.title === 1 ? '' : '副' }}主任医师</p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.doctorInfo-box {
  width: 150px;
  height: 200px;
  border: 1px solid rgba(0, 0, 0, 0.491);
  img {
    width: 100%;
    height: 150px;
  }
  div {
    width: 100%;
    height: 50px;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    .name {
      font-size: 18px;
      font-weight: 400;
    }
    .title {
      font-size: 14px;
    }
  }
}
</style>
