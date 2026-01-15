const callCloud = (name, data = {}) => {
  return wx.cloud.callFunction({
    name,
    data
  })
}

module.exports = {
  callCloud
}
