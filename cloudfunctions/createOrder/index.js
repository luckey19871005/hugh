const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext()
  const { eventId, sessionId, tickets, totalPrice, form } = event
  const order = {
    openid: OPENID,
    eventId,
    sessionId,
    tickets,
    amount: totalPrice,
    status: 'pending',
    createdAt: new Date(),
    childName: form.childName,
    phone: form.phone,
    checkCode: `WX${Date.now().toString().slice(-6)}`,
    refundRule: '活动开始前48小时可全额退款'
  }
  const result = await db.collection('orders').add({ data: order })
  return { orderId: result._id }
}
