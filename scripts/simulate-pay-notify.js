const orderId = process.env.ORDER_ID
const notifyUrl = process.env.PAY_NOTIFY_URL

if (!orderId || !notifyUrl) {
  console.error('Missing ORDER_ID or PAY_NOTIFY_URL')
  process.exit(1)
}

const payload = {
  orderId,
  transactionId: `mock_tx_${Date.now()}`,
  raw: JSON.stringify({
    event: 'TRANSACTION.SUCCESS',
    orderId
  })
}

const run = async () => {
  const response = await fetch(notifyUrl, {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify(payload)
  })

  const data = await response.text()
  console.log('payNotify response:', data)
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})
