const { callCloud } = require('../../../utils/api')

Page({
  data: {
    code: '',
    result: null
  },
  onInput(e) {
    this.setData({ code: e.detail.value })
  },
  confirm() {
    if (!this.data.code) {
      wx.showToast({
        title: '请输入核销码',
        icon: 'none'
      })
      return
    }
    callCloud('checkin', { code: this.data.code })
      .then(({ result }) => {
        this.setData({ result })
      })
  }
})
