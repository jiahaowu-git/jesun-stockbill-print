import { request } from '@/utils/request'

// 请求应付单列表
export function reqPayablePrint(data) {
  return request({
    url: 'payable/print',
    method: 'POST',
    data,
  })
}
