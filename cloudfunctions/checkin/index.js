const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event) => {
  const { code } = event
  const orderResult = await db.collection('orders').where({ checkCode: code }).get()
  if (!orderResult.data.length) {
    return { message: '未找到订单' }
  }
  const order = orderResult.data[0]
  if (order.checkedInAt) {
    return { message: '已核销' }
  }
  await db.collection('orders').doc(order._id).update({
    data: {
      checkedInAt: new Date()
    }
  })
  await db.collection('checkins').add({
    data: {
      orderId: order._id,
      code,
      checkedInAt: new Date(),
      checker: 'admin'
    }
  })
  return { message: '核销成功' }
}
