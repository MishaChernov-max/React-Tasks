import { useEffect, useState } from "react";

export function Greeting() {
  const [message, setMessage] = useState("");
  const date = new Date();
  const hour = date.getHours();
  const text = getGreetingByHour(hour);
  useEffect(() => {
    setMessage(text);
    const timeOut = setTimeout(() => {
      setMessage("");
    }, 3000);
    return () => clearTimeout(timeOut);
  }, [hour]);
  return (
    <div
      style={{
        color:
          text === "Доброе утро!"
            ? "blue"
            : text === "Добрый день!"
            ? "blueviolet"
            : "green",
      }}
    >
      {message}
    </div>
  );
}
function getGreetingByHour(hour: number) {
  if (hour < 12) {
    return "Доброе утро!";
  }
  if (hour < 18) {
    return "Добрый день!";
  } else {
    return "Добрый вечер!";
  }
}
