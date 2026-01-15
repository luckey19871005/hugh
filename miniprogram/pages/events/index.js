const { callCloud } = require('../../utils/api')

Page({
  data: {
    events: []
  },
  onLoad() {
    this.fetchEvents()
  },
  fetchEvents() {
    callCloud('listEvents')
      .then(({ result }) => {
        this.setData({
          events: result.data || []
        })
      })
      .catch(() => {
        wx.showToast({
          title: '加载失败',
          icon: 'none'
        })
      })
  },
  goDetail(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/events/detail/index?id=${id}`
    })
  }
})
