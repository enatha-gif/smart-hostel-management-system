import { useEffect, useState } from 'react'
import PaymentCard from '../components/PaymentCard'
import { getPayments } from '../services/paymentService'
import '../styles/shared.css'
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
    <div className="page-shell payments-page">
      <div className="payments-header">
        <div>
          <h2>Payments</h2>
          <p>Track your hostel fees and payments in Ugandan Shillings (UGX).</p>
        </div>
        <img src="/uganda-currency.jpg" alt="Ugandan Shilling" className="payments-currency-img" />
      </div>
      <div className="card-grid">
        {payments.map((payment) => (
          <PaymentCard key={payment.id} payment={payment} />
        ))}
      </div>
    </div>
  )
}

export default Payments
