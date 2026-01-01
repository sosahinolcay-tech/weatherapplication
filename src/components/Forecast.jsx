import React from "react";
import { iconUrlFromCode } from "../services/weatherService";

function Forecast({ title, items, units = "metric" }) {
  const unitSymbol = units === "metric" ? "°C" : "°F";
  
  return (
    <div className="my-8">
      <div className="flex items-center justify-start mb-4">
        <p className="text-white text-xl font-semibold uppercase tracking-wide">{title}</p>
      </div>
      <hr className="my-4 border-white/20" />

      <div className="flex flex-row items-center justify-between text-white gap-2 overflow-x-auto pb-2">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center bg-white/10 backdrop-blur-md rounded-xl px-4 py-4 min-w-[100px] hover:bg-white/20 transition-all duration-200"
          >
            <p className="font-medium text-sm mb-2">{item.title}</p>
            <img
              src={iconUrlFromCode(item.icon)}
              className="w-16 h-16 my-2"
              alt={item.title}
            />
            <p className="font-semibold text-lg">{`${item.temp.toFixed()}${unitSymbol}`}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Forecast;
