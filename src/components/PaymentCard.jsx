import './PaymentCard.css'

function PaymentCard({ payment }) {
  if (!payment) return null

  return (
    <article className="payment-card">
      <div className="payment-card-top">
        <h3>{payment.description}</h3>
        <span>{payment.status}</span>
      </div>
      <p>{payment.amount} RWF</p>
      <p>{payment.date}</p>
    </article>
  )
}

export default PaymentCard
