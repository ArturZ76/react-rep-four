import { useState } from "react";

export const SimpleCounter = () => {
  const [count, setCount] = useState(0);
  console.log("Render phase: Component rendering with count = ", count);

  const handleClick = () => {
    console.log("Before setCount: ", count);
    setCount(count + 1);
    console.log("Still in trigger phase. After setCount +1 : ", count); //queue update 1
    setCount(count + 5);
    console.log("Still in trigger phase. After setCount + 5: ", count); //queue update 5
    setCount(count + 10);
    console.log("Still in trigger phase. After setCount: +10", count); //queue update 10

    setTimeout(() => {
      console.log("After 2 seconds, count is: ", count);
    }, 2000);
  };

  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={handleClick}>Increment</button>
    </>
  );
};
