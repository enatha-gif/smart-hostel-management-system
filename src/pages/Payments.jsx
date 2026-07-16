import { useEffect, useState } from 'react'
import PaymentCard from '../components/PaymentCard'
import { getPayments } from '../services/paymentService'
import './Payments.css'

function Payments() {
  const [payments, setPayments] = useState([])

  useEffect(() => {
    const loadPayments = async () => {
      const data = await getPayments()
      setPayments(data)
    }
    loadPayments()
  }, [])

  return (
    <div className="payments-page">
      <h2>Payments</h2>
      <div className="payments-grid">
        {payments.map((payment) => (
          <PaymentCard key={payment.id} payment={payment} />
        ))}
      </div>
    </div>
  )
}

export default Payments
