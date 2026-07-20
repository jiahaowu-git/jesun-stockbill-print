import { request } from '@/utils/request'

// 请求 分页外购入库单列表
export function reqStockBillPageWG(data) {
  return request({
    url: '/stockbill/page/wg',
    method: 'POST',
    data,
  })
}

// 请求 分页委外入库单列表
export function reqStockBillPageWW(data) {
  return request({
    url: '/stockbill/page/ww',
    method: 'POST',
    data,
  })
}

// 请求 分页产品入库单列表
export function reqStockBillPageZZ(data) {
  return request({
    url: '/stockbill/page/zz',
    method: 'POST',
    data,
  })
}

// 请求 查询外购入库单
export function reqStockBillWG(fid, fentryid) {
  return request({
    url: `/stockbill/wg/${fid}/${fentryid}`,
    method: 'GET',
  })
}

// 请求 查询委外入库单
export function reqStockBillWW(fid, fentryid) {
  return request({
    url: `/stockbill/ww/${fid}/${fentryid}`,
    method: 'GET',
  })
}

// 请求 查询产品入库单
export function reqStockBillZZ(fid, fentryid) {
  return request({
    url: `/stockbill/zz/${fid}/${fentryid}`,
    method: 'GET',
  })
}
