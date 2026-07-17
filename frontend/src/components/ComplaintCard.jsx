import './ComplaintCard.css'

function ComplaintCard({ complaint }) {
  if (!complaint) return null

  const { title, description, status, priority, date } = complaint

  return (
    <article className="complaint-card">
      <div className="complaint-card-top">
        <h3>{title}</h3>
        <span className="complaint-card-category">{priority}</span>
      </div>
      <p>{description}</p>
      <div className="complaint-card-meta">
        <span>{status}</span>
        <span>{date}</span>
      </div>
    </article>
  )
}

export default ComplaintCard
