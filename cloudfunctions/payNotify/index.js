const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event) => {
  const { orderId, transactionId, raw } = event
  const orderRef = db.collection('orders').doc(orderId)
  const paymentRef = db.collection('payments')

  const order = await orderRef.get()
  if (!order.data || order.data.status === 'paid') {
    return { success: true, message: 'duplicate' }
  }

  await db.runTransaction(async (transaction) => {
    const orderDoc = await transaction.get(orderRef)
    if (orderDoc.data.status === 'paid') {
      return
    }
    transaction.update(orderRef, {
      data: {
        status: 'paid',
        paidAt: new Date()
      }
    })
    transaction.add(paymentRef, {
      data: {
        orderId,
        transaction_id: transactionId,
        raw,
        status: 'success',
        updatedAt: new Date()
      }
    })
  })

  return { success: true }
}
