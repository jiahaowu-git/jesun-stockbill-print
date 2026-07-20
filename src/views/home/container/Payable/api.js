import { request } from '@/utils/request'

// 请求应付单列表
export function reqPayableEntryList(data) {
  return request({
    url: '/payable/entry/list',
    method: 'POST',
    data,
  })
}

// 查询符合条件的应付单明细列表
export function reqPatableSearch(data) {
  return request({
    url: '/payable/search',
    method: 'POST',
    data,
  })
}
