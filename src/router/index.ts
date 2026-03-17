import { createRouter, createWebHistory } from 'vue-router'
import { getToken } from '@/utils/token.ts'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/user',
      name: 'Home',
      meta: { requiresAuth: true },
      component: () => import('@/views/Layout/HomePage.vue'),
      children: [
        // 用户
        {
          path: '/user',
          name: 'User',
          meta: { requiresAuth: true },
          component: () => import('@/views/Home/UserHomePage.vue'),
        },
        // => 用户查看科室信息页面
        {
          path: '/user/department',
          name: 'UserDepartment',
          meta: { requiresAuth: true },
          component: () => import('@/views/User/UserPage.vue'),
        },
        // => 用户挂号页面
        {
          path: '/user/department/:id',
          name: 'UserRegistration',
          meta: { requiresAuth: true },
          component: () => import('@/views/User/UserRegistration.vue'),
        },
        // => 用户个人中心
        {
          path: '/user/personal',
          redirect: '/user/personal/order',
          name: 'UserPersonal',
          meta: { requiresAuth: true },
          component: () => import('@/views/User/UserPersonal.vue'),
          children: [
            // 预约订单页面
            {
              path: '/user/personal/order',
              name: 'UserOrder',
              meta: { requiresAuth: true },
              component: () => import('@/views/User/Components/UserOrder.vue'),
            },
            // 就诊人信息管理
            {
              path: '/user/personal/patient',
              name: 'UserPatient',
              meta: { requiresAuth: true },
              component: () => import('@/views/User/Components/UserPatient.vue'),
            },
            // 账号信息管理页面
            {
              path: '/user/personal/info',
              name: 'UserInfo',
              meta: { requiresAuth: true },
              component: () => import('@/views/User/Components/UserInfo.vue'),
            },
          ],
        },
        // 医生
        {
          path: '/doctor',
          name: 'Doctor',
          meta: { requiresAuth: true },
          component: () => import('@/views/Home/DoctorHomePage.vue'),
        },
        // => 预约订单页面
        {
          path: '/doctor/appointment',
          name: 'DoctorAppointment',
          meta: { requiresAuth: true },
          component: () => import('@/views/Doctor/AppointmentPage.vue'),
        },
        // => 已完成患者预约页面
        {
          path: '/doctor/completed',
          name: 'DoctorCompleted',
          meta: { requiresAuth: true },
          component: () => import('@/views/Doctor/CompletedPage.vue'),
        },
        // =>  医生个人信息管理页面
        {
          path: '/doctor/personal',
          name: 'DoctorPersonal',
          meta: { requiresAuth: true },
          component: () => import('@/views/Doctor/DoctorPersonal.vue'),
        },
        // 管理员
        {
          path: '/admin',
          name: 'Admin',
          meta: { requiresAuth: true },
          component: () => import('@/views/Home/AdminHomePage.vue'),
          children: [
            // 用户列表页面
            {
              path: '/admin/userList',
              name: 'UserList',
              meta: { requiresAuth: true },
              component: () => import('@/views/Admin/UserList.vue'),
            },
            // 医生列表页面
            {
              path: '/admin/doctorList',
              name: 'DoctorList',
              meta: { requiresAuth: true },
              component: () => import('@/views/Admin/DoctorList.vue'),
            },
            // 科室列表页面
            {
              path: '/admin/departmentList',
              name: 'DepartmentList',
              meta: { requiresAuth: true },
              component: () => import('@/views/Admin/DepartmentList.vue'),
            },
            // 预约列表页面
            {
              path: '/admin/appointmentList',
              name: 'AppointmentList',
              meta: { requiresAuth: true },
              component: () => import('@/views/Admin/AppointmentList.vue'),
            },
          ],
        },
        // =>  管理员个人信息管理页面
        {
          path: '/admin/personal',
          name: 'AdminPersonal',
          meta: { requiresAuth: true },
          component: () => import('@/views/Admin/AdminPersonal.vue'),
        },
      ],
    },
    {
      path: '/login',
      name: 'Login',
      meta: { requiresAuth: true },
      component: () => import('@/views/Login/LoginPage.vue'),
    },
  ],
})

// 登录访问拦截
router.beforeEach((to) => {
  const token = getToken()
  // 定义不需要登录验证的白名单路由
  const whiteList = ['/login', '/user'] // 添加需要公开访问的路由

  if (!token) {
    if (whiteList.includes(to.path)) {
      return true
    } else {
      return '/login'
    }
  } else {
    // 确保登录成功后只能进入该项目有的网页，没用的跳转到首页
    if (!to.meta.requiresAuth) {
      return '/user'
    }
    return true
  }
})

export default router
