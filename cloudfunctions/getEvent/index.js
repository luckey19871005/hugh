const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

const mockMembers = [
  {
    id: 'm1',
    childName: '安安',
    childAge: '5',
    phone: '13800000000'
  }
]

exports.main = async (event, context) => {
  if (event.id === 'members') {
    return { members: mockMembers }
  }

  if (event.id === 'orders') {
    const { OPENID } = cloud.getWXContext()
    const query = event.status && event.status !== 'all' ? { status: event.status } : {}
    const result = await db.collection('orders').where({ ...query, openid: OPENID }).get()
    const data = result.data.map((item) => ({
      ...item,
      statusText: statusText(item.status)
    }))
    return { data }
  }

  if (event.id === 'order') {
    const result = await db.collection('orders').doc(event.orderId).get()
    const order = result.data
    return {
      data: {
        ...order,
        statusText: statusText(order.status),
        refundRule: order.refundRule || '活动开始前48小时可全额退款',
        qrCode: order.qrCode || 'https://dummyimage.com/240x240/eee/999.png&text=QR',
        checkCode: order.checkCode || 'WXQ123456'
      }
    }
  }

  const result = await db.collection('events').doc(event.id).get()
  const eventData = result.data
  const sessionsResult = await db.collection('sessions').where({ eventId: event.id }).get()
  const sessions = await Promise.all(sessionsResult.data.map(async (session) => {
    const ticketsResult = await db.collection('tickets').where({ sessionId: session._id }).get()
    return {
      ...session,
      eventTitle: eventData.title,
      tickets: ticketsResult.data,
      timeText: session.timeText || `${session.startTime} - ${session.endTime}`
    }
  }))

  return {
    data: {
      ...eventData,
      sessions,
      dateText: eventData.dateText || '每周六日',
      deadlineText: eventData.deadlineText || '活动前1天',
      includes: eventData.includes || '导师、场地、保险',
      excludes: eventData.excludes || '往返交通、个人消费',
      refundRule: eventData.refundRule || '活动开始前48小时可全额退款',
      riskNotice: eventData.riskNotice || '户外活动需家长陪同，注意安全。'
    }
  }
}

const statusText = (status) => {
  const map = {
    pending: '待支付',
    paid: '已支付',
    canceled: '已取消',
    refund: '已退款'
  }
  return map[status] || '待支付'
}
