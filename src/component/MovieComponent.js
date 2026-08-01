function MovieComponent(props) {
    return (
        <div className="card">
            <img
                className="card--img"
                alt={props.title}
                src={`https://image.tmdb.org/t/p/w200${props.poster_path}`}
            ></img>
            <div className="card--content">
                <h3 className="card--title">{props.title}</h3>
                <p>
                    <small>RELEASE DATE: {props.release_date}</small>
                </p>
                <p>
                    <small>RATING: {props.vote_average}</small>
                </p>
                <p className="card--desc">{props.overview}</p>
            </div>
        </div>
    );
}

export default MovieComponent