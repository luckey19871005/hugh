const { callCloud } = require('../../../utils/api')

Page({
  data: {
    events: []
  },
  onShow() {
    callCloud('listEvents', { admin: true })
      .then(({ result }) => {
        this.setData({ events: result.data || [] })
      })
  },
  createEvent() {
    wx.navigateTo({
      url: '/pages/admin/event-edit/index'
    })
  },
  editEvent(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/admin/event-edit/index?id=${id}`
    })
  }
})
