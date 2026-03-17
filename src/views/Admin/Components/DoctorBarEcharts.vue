<script setup lang="ts">
import { ref, onMounted, onUnmounted, watchEffect, computed } from 'vue'
import * as echarts from 'echarts'
import type { DoctorType } from '@/dataType/DoctorType'

const doctorList = defineModel<DoctorType[]>('doctorList')

// echarts 图数据
const echartsData = computed(() => {
  const list = doctorList.value || []
  return [
    list.filter((item: DoctorType) => item.gender === 1).length,
    list.filter((item: DoctorType) => item.gender === 2).length,
    list.filter((item: DoctorType) => item.category === 1).length,
    list.filter((item: DoctorType) => item.category === 2).length,
    list.filter((item: DoctorType) => item.category === 3).length,
    list.filter((item: DoctorType) => item.title === 1).length,
    list.filter((item: DoctorType) => item.title === 2).length,
  ]
})

// 1. 引用 DOM 容器
const chartRef = ref(null)
// 2. 存储图表实例
let chartInstance: echarts.ECharts | null = null

// 3. 定义图表配置（可以是响应式数据）
const option = ref({
  title: [
    {
      text: '医生数据表',
    },
  ],
  tooltip: {
    trigger: 'item',
  },
  xAxis: {
    type: 'category',
    data: ['男', '女', '内科', '外科', '妇产、儿科及专科', '主任医师', '副主任医师'],
  },
  yAxis: {
    type: 'value',
  },
  series: [
    {
      data: echartsData.value,
      type: 'bar',
      name: '医生数量', // 系列名称，用于 tooltip 和 legend
      label: { show: true, position: 'top' }, // 是否显示数据标签及其位置
      itemStyle: { color: '#b6d733' }, // 图形样式，如颜色、边框等
      barWidth: '50%', // 柱状图的宽度
    },
  ],
})

// 4. 初始化图表
onMounted(() => {
  // 基于准备好的 dom，初始化 echarts 实例
  chartInstance = echarts.init(chartRef.value)
  // 渲染图表
  chartInstance.setOption(option.value)

  // 5. 监听窗口变化，自适应（需手动调用 resize）
  window.addEventListener('resize', handleResize)
})

// 6. 监听 option 变化，更新图表
watchEffect(() => {
  // 当 option.value 变化时，重新设置配置
  if (chartInstance) {
    chartInstance.setOption(option.value)
  }
})

// 7. 窗口 resize 的处理函数
const handleResize = () => {
  chartInstance?.resize()
}

// 8. 组件卸载时，销毁实例并移除监听
onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
})
</script>
<template>
  <!-- 为 ECharts 准备一个容器，必须指定宽高 -->
  <div ref="chartRef" class="chart-container"></div>
</template>

<style lang="scss" scoped>
.chart-container {
  width: 100%;
  height: 400px; /* 必须有高度 */
}
</style>
