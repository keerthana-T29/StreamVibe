
function ShowCard({ show }) {
  return (
    <div className="show-card">
      <img src={show.poster} alt={show.title} />

      <div className="show-info">
        <h3>{show.title}</h3>
        <p>{show.year} • {show.genre}</p>
        <p>⭐ {show.rating}/10</p>
      </div>
    </div>
  );
}

export default ShowCard;
