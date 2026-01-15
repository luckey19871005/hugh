const { callCloud } = require('../../../utils/api')

Page({
  data: {
    sessions: [],
    totalPrice: 0,
    totalCount: 0
  },
  onLoad(options) {
    this.eventId = options.eventId
    this.fetchSessions()
  },
  fetchSessions() {
    callCloud('getEvent', { id: this.eventId })
      .then(({ result }) => {
        const sessions = (result.data?.sessions || []).map((session) => {
          return {
            ...session,
            tickets: (session.tickets || []).map((ticket) => ({
              ...ticket,
              count: 0
            }))
          }
        })
        this.setData({ sessions })
      })
  },
  onStepper(e) {
    const { session, ticket } = e.currentTarget.dataset
    const { value } = e.detail
    const sessions = this.data.sessions.map((item) => {
      if (item._id !== session) {
        return item
      }
      return {
        ...item,
        tickets: item.tickets.map((t) => (t.id === ticket ? { ...t, count: value } : t))
      }
    })
    this.setData({ sessions }, this.calculateTotal)
  },
  calculateTotal() {
    let totalPrice = 0
    let totalCount = 0
    this.data.sessions.forEach((session) => {
      session.tickets.forEach((ticket) => {
        totalPrice += ticket.price * ticket.count
        totalCount += ticket.count
      })
    })
    this.setData({ totalPrice, totalCount })
  },
  nextStep() {
    if (this.data.totalCount === 0) {
      wx.showToast({
        title: '请选择票种数量',
        icon: 'none'
      })
      return
    }
    wx.setStorageSync('signupSelection', {
      eventId: this.eventId,
      sessions: this.data.sessions,
      totalPrice: this.data.totalPrice
    })
    wx.navigateTo({
      url: '/pages/signup/step2/index'
    })
  }
})
