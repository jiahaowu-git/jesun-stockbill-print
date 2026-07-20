// 在request.js 中创建axios的实例，配置请求拦截器 和 配置响应拦截器
import { ElLoading } from 'element-plus'
import axios from 'axios'
import useStore from '@/store'
import { ipcRenderer } from 'electron'
import { ElMessageBox } from 'element-plus'

const { appStore } = useStore()

// import httpAdapter from 'axios/lib/adapters/http.js'
// 桌面应用设置
// axios.defaults.adapter = httpAdapter

const __baseURL =
  (window.__APP__GLOB__CONF__ && window.__APP__GLOB__CONF__.VITE_APP_GLOB_BASE_API) ||
  import.meta.env.VITE_APP_GLOB_BASE_API

// 使用 create 创建 axios 的实例
const request = axios.create({
  baseURL: process.env.NODE_ENV === 'development' ? __baseURL : 'http://192.168.2.44:6062/api',
  timeout: 30 * 1000,
  withCredentials: true, // 当跨域请求时发送cookie
})
// 声明变量，用来存储 Loading 组件的实例对象
// let loadingInstance = null

// 配置请求拦截器
request.interceptors.request.use((config) => {
  // 展示 loading 效果
  if (!config['noLoading']) {
    // loadingInstance = ElLoading?.service({ fullscreen: true })
    appStore.setAppLoading(true)
  }
  // 配置 Token 认证
  config.headers.Authorization = 'Bearer xxx'
  console.log(config)
  // 这是固定写法
  return config
})

// 配置响应拦截器
request.interceptors.response.use(
  (response) => {
    // 关闭 loading 效果
    // loadingInstance?.close()
    appStore.setAppLoading(false)
    return response.data
  },
  (error) => {
    // loadingInstance?.close()
    appStore.setAppLoading(false)

    ElMessageBox({
      title: '服务器错误',
      message: '请确保使用内网后再打开。',
      type: 'warning',
      center: true,
      'show-close': false,
      'close-on-press-escape': false,
      'show-cancel-button': false,
      'show-confirm-button': true,
      'confirm-button-text': '退出应用',
    })
      .then(() => {
        ipcRenderer.send('window-close')
      })
      .catch(() => {
        console.log('')
      })
  }
)
export { request }
