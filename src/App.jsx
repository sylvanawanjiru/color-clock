import { useEffect, useState } from "react";
import { format } from "date-fns";
import "./App.css";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container">
      <h1>My Color Clock</h1>
      <p className="clock">
        {format(time, "EEEE dd MMM yyyy HH:mm:ss")}
      </p>
    </div>
  );
}

export default App;
