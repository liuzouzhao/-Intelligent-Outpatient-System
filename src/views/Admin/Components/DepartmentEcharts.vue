<script setup lang="ts">
import { ref, onMounted, onUnmounted, watchEffect } from 'vue'
import * as echarts from 'echarts'
import type { DepartmentType } from '@/dataType/DepartmentType'

const modelValue = defineModel<DepartmentType[]>('departmentList')

// echarts 图数据
const echartsData1 = ref([
  { value: modelValue.value?.filter((item) => item.category === 1).length || 0, name: '内科' },
  { value: modelValue.value?.filter((item) => item.category === 2).length || 0, name: '外科' },
  {
    value: modelValue.value?.filter((item) => item.category === 3).length || 0,
    name: '妇产、儿科及专科',
  },
])

// 1. 引用 DOM 容器
const chartRef = ref(null)
// 2. 存储图表实例
let chartInstance: echarts.ECharts | null = null

// 3. 定义图表配置（可以是响应式数据）
const option = ref({
  tooltip: {
    trigger: 'item',
  },
  legend: {
    top: '5%',
    left: 'center',
  },
  title: {
    text: '科室分布统计',
    left: 'center', // 水平位置
    top: 'top', // 垂直位置
    textStyle: {
      color: '#333',
      fontSize: 16,
      fontWeight: 'bold',
    },
  },
  color: ['#5470c6', '#91cc75', '#fac858'],
  series: [
    {
      name: '科室',
      type: 'pie',
      radius: ['40%', '70%'], // 环形图，内半径 40%，外半径 70%
      avoidLabelOverlap: false,
      selectedOffset: 10, // 选中时扇区增加的半径
      itemStyle: {
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2,
      },
      // 标签配置（扇区上的文字说明）
      label: {
        show: false,
        position: 'outer',
        color: '#333', // 标签文字颜色
        fontSize: 12, // 标签文字大小
        fontWeight: 'normal', // 字体粗细
      },
      emphasis: {
        scale: true, // 是否放大
        scaleSize: 10, // 放大的尺寸
        label: {
          show: true,
          fontSize: 40,
          fontWeight: 'bold',
          color: '#333',
        },
      },
      labelLine: {
        show: true,
      },
      data: echartsData1.value,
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
