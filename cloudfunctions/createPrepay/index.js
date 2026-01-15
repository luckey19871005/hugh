const cloud = require('wx-server-sdk')
const crypto = require('crypto')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event) => {
  const { orderId } = event
  const order = await db.collection('orders').doc(orderId).get()
  const now = Date.now().toString()

  const mockPrepayId = `mock_prepay_${now}`
  await db.collection('payments').add({
    data: {
      orderId,
      prepay_id: mockPrepayId,
      status: 'pending',
      createdAt: new Date()
    }
  })

  const payment = signPayment({
    timeStamp: Math.floor(Date.now() / 1000).toString(),
    nonceStr: crypto.randomBytes(8).toString('hex'),
    package: `prepay_id=${mockPrepayId}`,
    signType: 'RSA'
  })

  return { payment, orderId, amount: order.data.amount }
}

const signPayment = (payload) => {
  return {
    ...payload,
    paySign: 'mock_sign'
  }
}
