function RatingSelector({ value, onRate }) {
  return (
    <section className="rating-card" aria-label="Rate your ride">
      <h2>How was your ride?</h2>
      <div className="rating-stars">
        {[1, 2, 3, 4, 5].map((rating) => (
          <button
            key={rating}
            type="button"
            className={rating <= value ? 'active' : ''}
            aria-label={`Rate ${rating}`}
            onClick={() => onRate(rating)}
          >
            {rating <= value ? '★' : '☆'}
          </button>
        ))}
      </div>
      {value > 0 && <p className="notice">Thank you for riding with aasan.</p>}
    </section>
  )
}

export default RatingSelector
