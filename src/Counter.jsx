import React, { useState } from 'react';

const Counter = ({ initialCount = 0 }) => {
    const [count, setCount] = useState(initialCount);

    const increment = () => {
        setCount(c => c + 1);
    }

    const decrement = () => {
        setCount(c => c - 1);
    }

    const reset = () => {
        setCount(initialCount);
    }

    const switchSigns = () => {
        setCount(c => -c);
    }

    return (
        <div>
            <h1> COUNTER: <h3 data-testid ="count">{count}</h3></h1>
            <button onClick={increment}>Add</button>
            <button onClick={decrement}>Subtract</button>
            <button onClick={reset}>Reset</button>
            <button onClick={switchSigns}>Switch Signs</button>
        </div>
    );
}
export default Counter;