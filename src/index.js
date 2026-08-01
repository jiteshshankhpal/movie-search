import React, { Component } from "react";
import ReactDOM from 'react-dom/client'

const root = ReactDOM.createRoot(document.getElementById('root'))

class Main extends Component {
    render(){
        return (
            <h1>Hello world!</h1>
        )
    }
}

root.render(<Main/>)


