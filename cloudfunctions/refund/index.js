const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event) => {
  const { action, orderId, id } = event
  if (action === 'list') {
    const result = await db.collection('refunds').where({ status: 'pending' }).get()
    return { data: result.data }
  }

  if (action === 'approve') {
    await db.collection('refunds').doc(id).update({
      data: { status: 'approved', updatedAt: new Date() }
    })
    const refund = await db.collection('refunds').doc(id).get()
    await db.collection('orders').doc(refund.data.orderId).update({
      data: { status: 'refund' }
    })
    return { success: true }
  }

  if (action === 'reject') {
    await db.collection('refunds').doc(id).update({
      data: { status: 'rejected', updatedAt: new Date() }
    })
    return { success: true }
  }

  await db.collection('refunds').add({
    data: {
      orderId,
      status: 'pending',
      reason: '用户发起退款',
      createdAt: new Date()
    }
  })
  return { success: true }
}
