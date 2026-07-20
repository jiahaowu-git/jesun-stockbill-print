export function useDocumentStatus(documentStatus) {
  const documentStatusObject = {
    A: '新建',
    B: '审核中',
    C: '已审核',
    D: '重新审核',
    Z: '暂存',
  }

  return documentStatusObject
}
