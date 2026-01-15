const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event) => {
  const { sessionId } = event
  const result = await db.collection('orders').where({ sessionId, status: 'paid' }).get()
  return { data: result.data }
}
