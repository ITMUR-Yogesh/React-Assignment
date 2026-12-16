
import { useState } from "react";

function Practical2() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>Practical 2</h1>
            <h2>Counter Application</h2>

            <h3>Count: {count}</h3>

            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>

            <button onClick={() => setCount(count - 1)}>
                Decrement
            </button>

            <button onClick={() => setCount(0)}>
                Reset
            </button>
        </div>
    );
}

export default Practical2;
