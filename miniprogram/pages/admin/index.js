const { callCloud } = require('../../utils/api')

Page({
  data: {
    isAdmin: false
  },
  login() {
    callCloud('adminLogin')
      .then(({ result }) => {
        this.setData({
          isAdmin: result.isAdmin
        })
        if (!result.isAdmin) {
          wx.showToast({
            title: '暂无权限',
            icon: 'none'
          })
        }
      })
  },
  goEvents() {
    wx.navigateTo({
      url: '/pages/admin/events/index'
    })
  },
  goCheckin() {
    wx.navigateTo({
      url: '/pages/admin/checkin/index'
    })
  },
  goRefunds() {
    wx.navigateTo({
      url: '/pages/admin/refunds/index'
    })
  }
})
