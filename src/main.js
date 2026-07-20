import '@/styles/index.scss'
import 'uno.css'

import 'element-plus/dist/index.css'

import { createApp } from 'vue'
import { setupRouter } from '@/router'
import { setupVue3PrintNb } from '@/plugins/vue3-print-nb'
import { setupStore } from '@/store'
import App from './App.vue'

// process.env['ELECTRON_DISABLE_SECURITY_WARNINGS'] = true

function setupApp() {
  const app = createApp(App)

  setupRouter(app)

  setupVue3PrintNb(app)

  setupStore(app)

  // 全局异常
  app.config.errorHandler = (err, vm, info) => {
    console.log('[全局异常]', err, vm, info)
  }

  app.mount('#app')
}

setupApp()
