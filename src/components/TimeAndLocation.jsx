import React from "react";
import { formatToLocalTime } from "../services/weatherService";

/* This is the function to display the weather data */
function TimeAndLocation({ weather: { dt, timezone, name, country } }) {
  return (
    <div className="my-8">
      <div className="flex items-center justify-center my-4">
        <p className="text-white/90 text-lg font-light tracking-wide">
          {formatToLocalTime(dt, timezone)}
        </p>
      </div>

      <div className="flex items-center justify-center my-4">
        <p className="text-white text-4xl font-semibold tracking-wide">{`${name}, ${country}`}</p>
      </div>
    </div>
  );
}

export default TimeAndLocation;
