const { callCloud } = require('../../../utils/api')

Page({
  data: {
    eventId: '',
    form: {
      title: '',
      location: '',
      ageRange: '',
      cover: '',
      description: '',
      isPublished: false
    }
  },
  onLoad(options) {
    if (options.id) {
      this.setData({ eventId: options.id })
      callCloud('getEvent', { id: options.id })
        .then(({ result }) => {
          this.setData({
            form: result.data || this.data.form
          })
        })
    }
  },
  onInput(e) {
    const { field } = e.currentTarget.dataset
    this.setData({
      [`form.${field}`]: e.detail.value
    })
  },
  toggleStatus() {
    this.setData({
      'form.isPublished': !this.data.form.isPublished
    })
  },
  save() {
    callCloud('saveEvent', { id: this.data.eventId, form: this.data.form })
      .then(() => {
        wx.showToast({
          title: '已保存',
          icon: 'success'
        })
        wx.navigateBack()
      })
  }
})
