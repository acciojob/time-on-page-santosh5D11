import React, { useState, useEffect } from "react";
import "./../styles/App.css";

const App = () => {
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimer((prevTimer) => prevTimer + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);
  return (
    <div>
      <p>You're been on this page for {timer} seconds.</p>
    </div>
  );
};

export default App;
