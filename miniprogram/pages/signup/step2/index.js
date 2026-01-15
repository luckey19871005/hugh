const { callCloud } = require('../../../utils/api')

Page({
  data: {
    form: {
      phone: '',
      emergency: '',
      childName: '',
      childAge: '',
      id4: '',
      health: '',
      remark: ''
    },
    members: []
  },
  onLoad() {
    this.loadMembers()
  },
  loadMembers() {
    callCloud('getEvent', { id: 'members' })
      .then(({ result }) => {
        this.setData({
          members: result.members || []
        })
      })
  },
  onInput(e) {
    const { field } = e.currentTarget.dataset
    this.setData({
      [`form.${field}`]: e.detail.value
    })
  },
  useMember(e) {
    const { id } = e.currentTarget.dataset
    const member = this.data.members.find((item) => item.id === id)
    if (member) {
      this.setData({
        form: { ...this.data.form, ...member }
      })
    }
  },
  nextStep() {
    const { phone, childName } = this.data.form
    if (!phone || !childName) {
      wx.showToast({
        title: '请填写必填项',
        icon: 'none'
      })
      return
    }
    wx.setStorageSync('signupForm', this.data.form)
    wx.navigateTo({
      url: '/pages/signup/step3/index'
    })
  }
})
