import {useState} from "react";

export function Counter() {
    const [count, setCount] = useState(5);

    const increment = () => setCount(count + 1);
    const decrement = () => setCount(count - 1);
    const reset = () => setCount(0);

    return (
        <div>
            <h2> Count: {count}.</h2>
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
            <button onClick={reset}>Reset Count</button>
        </div>
    );
}