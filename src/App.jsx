import { format } from "date-fns";
import { useEffect, useState } from "react";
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
      <h1 className="title">Color Clock</h1>

      <p className="clock">
        {format(time, "EEEE, dd MMMM yyyy HH:mm:ss")}
      </p>
    </div>
  );
}

export default App;
