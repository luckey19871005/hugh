const { callCloud } = require('../../../utils/api')

Page({
  data: {
    summary: {}
  },
  onLoad() {
    const selection = wx.getStorageSync('signupSelection')
    const form = wx.getStorageSync('signupForm')
    const session = selection.sessions.find((item) => item.tickets.some((ticket) => ticket.count > 0))
    const tickets = session.tickets.filter((ticket) => ticket.count > 0)
    this.orderPayload = {
      eventId: selection.eventId,
      sessionId: session._id,
      tickets,
      totalPrice: selection.totalPrice,
      form
    }
    this.setData({
      summary: {
        eventTitle: session.eventTitle,
        sessionTitle: session.title,
        ticketText: tickets.map((ticket) => `${ticket.name} x${ticket.count}`).join('、'),
        childName: form.childName,
        phone: form.phone,
        totalPrice: selection.totalPrice
      }
    })
  },
  pay() {
    callCloud('createOrder', this.orderPayload)
      .then(({ result }) => {
        return callCloud('createPrepay', { orderId: result.orderId })
      })
      .then(({ result }) => {
        return wx.requestPayment({
          ...result.payment,
          success: () => {
            wx.redirectTo({
              url: `/pages/orders/detail/index?id=${result.orderId}`
            })
          },
          fail: () => {
            wx.showToast({
              title: '支付未完成',
              icon: 'none'
            })
          }
        })
      })
      .catch(() => {
        wx.showToast({
          title: '下单失败',
          icon: 'none'
        })
      })
  }
})
