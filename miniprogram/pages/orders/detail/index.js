const { callCloud } = require('../../../utils/api')

Page({
  data: {
    order: {}
  },
  onLoad(options) {
    this.orderId = options.id
    this.fetchOrder()
  },
  fetchOrder() {
    callCloud('getEvent', { id: 'order', orderId: this.orderId })
      .then(({ result }) => {
        this.setData({ order: result.data || {} })
      })
  },
  applyRefund() {
    callCloud('refund', { orderId: this.orderId })
      .then(() => {
        wx.showToast({
          title: '已提交申请',
          icon: 'none'
        })
      })
  }
})
