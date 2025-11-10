import ClientMonitor from 'skywalking-client-js'
import router from '@/router'
import Vue from 'vue'

const config = {
  service: 'test_template',
  serviceVersion: 'v1.1.0',
  pagePath: window.location.href,
  enableSPA: true,
  autoTracePerf: true,
  jsErrors: true,
  apiErrors: true,
  detailMode: true,
  customTags: [
    {
      key: 'time',
      value: new Date()
    },
    {
      key: 'userName',
      value: '测试用户L'
    }
  ],
  vue: Vue
}

ClientMonitor.register({
  ...config
})

Vue.config.errorHandler = (error, info) => {
  console.log('vue错误捕获', error, info)
  const userInfo = {
    userName: '测试L',
    time: new Date()
  }
  ClientMonitor.reportFrameErrors({
    ...config,
    customTags: [
      {
        key: 'time',
        value: new Date()
      },
      {
        key: 'userName',
        value: '测试用户L'
      }
    ],
    pagePath: window.location.href
  }, {
    ...error,
    message: `用户: ${userInfo.userName} ${userInfo.time}: ${error.message}`
  })
}

router.beforeEach((to, from, next) => {
  console.log('进入页面-beforeEach')
  // ClientMonitor.setCustomTags([
  //   {
  //     key: 'time',
  //     value: new Date()
  //   },
  //   {
  //     key: 'userName',
  //     value: '测试用户L-router'
  //   }
  // ])
  ClientMonitor.setPerformance({
    ...config,
    pagePath: to.fullPath,
    useFmp: true
  })
  next()
})
