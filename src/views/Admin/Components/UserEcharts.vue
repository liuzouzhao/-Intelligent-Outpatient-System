<script setup lang="ts">
import { ref, onMounted, onUnmounted, watchEffect } from 'vue'
import * as echarts from 'echarts'
import type { UserType } from '@/dataType/UserType'

// 用户数据
const props = defineProps<{
  userList: UserType[]
}>()

// 1. 引用 DOM 容器
const chartRef = ref(null)
// 2. 存储图表实例
let chartInstance: echarts.ECharts | null = null

// 3. 定义图表配置（可以是响应式数据）
const option = ref({
  title: {
    text: '用户',
    left: 'center',
  },
  // 提示框组件配置（鼠标悬停时显示详细信息）
  tooltip: {
    trigger: 'item',
  },
  // 图例组件配置（显示不同系列的标记和名称）
  legend: {
    orient: 'vertical', // 图例竖向排列（horizontal 为横向）
    left: 'left',
  },
  series: [
    {
      name: '性别', // 系列名称，用于 tooltip 和 legend 显示
      type: 'pie', // 图表类型：饼图
      radius: '50%', // 饼图半径
      // 数据数组
      data: [
        { value: props.userList.filter((item) => item.gender === 1).length, name: '男' },
        { value: props.userList.filter((item) => item.gender === 2).length, name: '女' },
      ],
      // 高亮状态配置（鼠标悬停时的样式）
      emphasis: {
        itemStyle: {
          shadowBlur: 10, // 阴影模糊程度，值越大越模糊
          shadowOffsetX: 0, // 阴影水平偏移量
          shadowColor: 'rgba(0, 0, 0, 0.5)', // 阴影颜色
        },
      },
    },
  ],
})

// 4. 初始化图表
onMounted(() => {
  // 基于准备好的dom，初始化echarts实例
  chartInstance = echarts.init(chartRef.value)
  // 渲染图表
  chartInstance.setOption(option.value)

  // 5. 监听窗口变化，自适应（需手动调用resize）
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
