const { callCloud } = require('../../../utils/api')

Page({
  data: {
    event: {}
  },
  onLoad(options) {
    this.eventId = options.id
    this.fetchEvent()
  },
  fetchEvent() {
    callCloud('getEvent', { id: this.eventId })
      .then(({ result }) => {
        this.setData({
          event: result.data || {}
        })
      })
      .catch(() => {
        wx.showToast({
          title: '加载失败',
          icon: 'none'
        })
      })
  },
  startSignup() {
    wx.navigateTo({
      url: `/pages/signup/step1/index?eventId=${this.eventId}`
    })
  },
  onShareAppMessage() {
    const { event } = this.data
    return {
      title: event.title || '玩儿趣亲子活动',
      path: `/pages/events/detail/index?id=${this.eventId}`
    }
  }
})
