const { callCloud } = require('../../../utils/api')

Page({
  data: {
    refunds: []
  },
  onShow() {
    callCloud('refund', { action: 'list' })
      .then(({ result }) => {
        this.setData({ refunds: result.data || [] })
      })
  },
  approve(e) {
    const { id } = e.currentTarget.dataset
    callCloud('refund', { action: 'approve', id })
      .then(() => this.onShow())
  },
  reject(e) {
    const { id } = e.currentTarget.dataset
    callCloud('refund', { action: 'reject', id })
      .then(() => this.onShow())
  }
})
