import packageJson from '../../package.json'
const os = require('node:os')

/** 首字母大写 */
export function firstUppercase(str) {
  return str.substring(0, 1).toUpperCase() + str.substring(1)
}

// 获取环境版本
export function getProcessVersions() {
  return {
    ...process.versions,
  }
}

// 获取os version
export function getOSVersion() {
  return `${os.type()} ${os.arch()} ${os.release()}`
}
