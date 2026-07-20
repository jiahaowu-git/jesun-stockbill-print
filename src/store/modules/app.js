import { defineStore } from 'pinia'

const useAppStore = defineStore('app', {
  state: () => {
    return {
      appLoading: false,
      fullScreen: false,
      canMoving: false,
      moveXY: {},
    }
  },
  actions: {
    setAppLoading(bool) {
      this.appLoading = bool
    },
    setFullScreen(bool) {
      this.fullScreen = bool
    },
    setCanMoving(bool) {
      this.canMoving = bool
    },
    setMoveXY(obj) {
      this.moveXY = obj
    },
  },
})

export default useAppStore
