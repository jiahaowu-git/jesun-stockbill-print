import { request } from '@/utils/request'

// 请求应付单列表
export function reqPayableEntryList(data) {
  return request({
    url: 'payable/entry/list',
    method: 'POST',
    data,
  })
}
