<script setup lang="ts"></script>

<template>
  <div class="box">
    <div class="logo">大怪超-智慧门诊</div>
    <div class="introduction">
      <ul>
        <li>大怪超</li>
        <p>|</p>
        <li>服务条款</li>
        <p>|</p>
        <li>招贤纳士</li>
        <p>|</p>
        <li>联系我们</li>
        <p>|</p>
        <li>意见反馈</li>
        <p>|</p>
        <li>网站地图</li>
      </ul>
      <div class="introductionInfo">
        <p>特别声明：本站内容仅供参考，不作为诊断及医疗依据。</p>
        <p>科技赋能医疗，服务温暖人心</p>
        <p>智慧点亮诊疗，关怀守护健康</p>
        <p>科技简化流程，医疗回归温度</p>
        <p>智能赋能门诊，专业守护民生</p>
        <p>一键智享医疗，全程暖护身心</p>
        <p>科技驱动服务，健康触手可及</p>
      </div>
    </div>
    <div class="pic"></div>
  </div>
</template>

<style lang="scss" scoped>
.box {
  width: 100%;
  height: 200px;
  display: grid;
  grid-template-columns: 300px 1fr 1fr;
  background-color: #9999991d;
  border: var(--default-border);
  .logo {
    width: 300px;
    height: 100%;
    font-size: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: 500;
    color: #605f5f;
  }
  .introduction {
    width: 500px;
    height: 100%;
    padding-top: 10px;
    ul {
      width: 100%;
      height: 30px;
      display: flex;
      list-style: none;
      color: #53c2c8;
      line-height: 30px;
      font-size: 15px;
      li:hover {
        cursor: pointer;
      }
      p {
        width: 20px;
        text-align: center;
      }
    }
    .introductionInfo {
      color: #999;
      font-size: 13px;
      font-weight: 400;
      line-height: normal;

      p {
        margin: 2px 0;
      }
    }
  }
  .pic {
    height: 100%;
  }
}
</style>
