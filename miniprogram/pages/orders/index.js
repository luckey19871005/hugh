const { callCloud } = require('../../utils/api')

Page({
  data: {
    active: 'all',
    orders: []
  },
  onShow() {
    this.fetchOrders()
  },
  onTab(e) {
    this.setData({ active: e.detail.value }, () => this.fetchOrders())
  },
  fetchOrders() {
    callCloud('getEvent', { id: 'orders', status: this.data.active })
      .then(({ result }) => {
        this.setData({ orders: result.data || [] })
      })
  },
  goDetail(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/orders/detail/index?id=${id}`
    })
  }
})
