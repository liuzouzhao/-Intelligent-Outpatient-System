<script setup lang="ts">
import HomeTop from '@/views/Layout/Components/homeTop.vue'
import HomeFooter from '@/views/Layout/Components/homeFooter.vue'
</script>

<template>
  <div class="box">
    <HomeTop></HomeTop>
    <router-view :key="$route.fullPath"></router-view>
    <div class="warning">
      *本网挂号平台信息自主编写，仅作参考，就医请以当地医院实际情况为准。平台更新信息存在时效限制，信息可能出现更新不及时。
    </div>
    <home-footer></home-footer>
  </div>
</template>

<style lang="scss" scoped>
.box {
  width: 95%;
  margin: 10px auto;
  .warning {
    width: 100%;
    height: 20px;
    margin: 10px;
    margin-left: 30px;
    color: #999;
    font-size: 12px;
    font-weight: 400;
    line-height: normal;
    text-wrap: nowrap;
  }
}
</style>
