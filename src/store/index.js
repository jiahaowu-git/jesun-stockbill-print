import { createPinia } from 'pinia'

import useAppStore from './modules/app'

const store = createPinia()

export const setupStore = (app) => {
  app.use(store)
}

const useStore = () => ({
  appStore: useAppStore(),
})

export default useStore
