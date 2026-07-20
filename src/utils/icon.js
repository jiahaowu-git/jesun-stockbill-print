import { Icon } from '@iconify/vue'
import { ElIcon } from 'element-plus'

export function renderIcon(icon, props = { size: 14 }) {
  return () => h(ElIcon, props, { default: () => h(Icon, { icon }) })
}

export function renderCustomIcon(icon, props = { size: 14 }) {
  return () => h(ElIcon, props, { default: () => h(icon) })
}
