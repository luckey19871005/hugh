const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event) => {
  const { id, form } = event
  if (id) {
    await db.collection('events').doc(id).update({
      data: {
        ...form,
        updatedAt: new Date()
      }
    })
    return { id }
  }

  const result = await db.collection('events').add({
    data: {
      ...form,
      createdAt: new Date()
    }
  })
  return { id: result._id }
}
