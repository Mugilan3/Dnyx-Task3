import { useEffect, useState } from "react";

function App() {
  
  const [time, setTime] = useState("");
  const [dateStr, setDateStr] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();

      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      const s = String(now.getSeconds()).padStart(2, "0");
      setTime(`${h}:${m}:${s}`);

      const options = {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      };
      const formatted = now.toLocaleDateString("en-IN", options);
      setDateStr(formatted);
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-6">
      <h1 className="text-white text-7xl font-bold tracking-widest bg-gray-800 p-10 rounded-2xl shadow-2xl border border-gray-600">
        {time}
      </h1>
      <p className="text-gray-300 text-2xl font-medium">{dateStr}</p>
    </div>
  );
}

export default App;
