const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event) => {
  const query = event.admin ? {} : { isPublished: true }
  const result = await db.collection('events').where(query).get()
  const data = result.data.map((item) => ({
    ...item,
    statusText: item.isPublished ? '已上架' : '已下架',
    remaining: item.remaining || 0,
    minPrice: item.minPrice || 0
  }))
  return { data }
}
