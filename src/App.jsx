import { useEffect, useState } from "react";
import Counter from "./Counter";

function App() {
    return (
        <div className ="App">
            <Counter InitialCount={5}/>
        </div>
    )
}

export default App;