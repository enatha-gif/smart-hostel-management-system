const PAYMENTS_KEY = 'hostel_payments'

function readPayments() {
  const data = localStorage.getItem(PAYMENTS_KEY)
  if (data) return JSON.parse(data)

  const defaults = [
    { id: 'pay_1', studentId: 'user_2', studentName: 'John Student', amount: 15000, method: 'M-Pesa', status: 'Paid', date: '2026-06-15', description: 'Room fee - June' },
    { id: 'pay_2', studentId: 'user_2', studentName: 'John Student', amount: 5000, method: 'Cash', status: 'Pending', date: '2026-07-01', description: 'Maintenance fee' }
  ]
  localStorage.setItem(PAYMENTS_KEY, JSON.stringify(defaults))
  return defaults
}

function savePayments(payments) {
  localStorage.setItem(PAYMENTS_KEY, JSON.stringify(payments))
}

export const getPayments = async () => readPayments()

export const createPayment = async (paymentData) => {
  const payments = readPayments()
  const newPayment = { id: `pay_${Date.now()}`, ...paymentData }
  payments.push(newPayment)
  savePayments(payments)
  return newPayment
}
