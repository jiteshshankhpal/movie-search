import React, { Component } from "react";
import ReactDOM from "react-dom/client";
import SearchMovies from "./component/SearchMovies";

const root = ReactDOM.createRoot(document.getElementById("root"));

class Main extends Component {
    render() {
        return (
            <div className="container">
                <h1 className="title">React Movie Search</h1>
                <SearchMovies/>
            </div>
        );
    }
}

root.render(<Main />);
