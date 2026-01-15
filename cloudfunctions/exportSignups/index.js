const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event) => {
  const { sessionId } = event
  const result = await db.collection('orders').where({ sessionId, status: 'paid' }).get()
  const header = ['订单号', '孩子姓名', '手机号', '金额']
  const rows = result.data.map((item) => [item._id, item.childName, item.phone, item.amount])
  const csv = [header, ...rows].map((row) => row.join(',')).join('\n')
  return { csv }
}
