import React from "react";
import {
  UilTemperature,
  UilTear,
  UilWind,
  UilSun,
  UilSunset,
} from "@iconscout/react-unicons";
import { formatToLocalTime, iconUrlFromCode } from "../services/weatherService";

/* This is the function to display the weather data */
function TemperatureAndDetails({
  weather: {
    details,
    icon,
    temp,
    temp_min,
    temp_max,
    sunrise,
    sunset,
    speed,
    humidity,
    feels_like,
    timezone,
  },
  units = "metric",
}) {
  const unitSymbol = units === "metric" ? "°C" : "°F";
  const windUnit = units === "metric" ? "km/h" : "mph";

  return (
    <div className="my-8">
      <div className="flex items-center justify-center py-4 text-2xl text-white/90 font-medium capitalize tracking-wide">
        <p>{details}</p>
      </div>

      <div className="flex flex-row items-center justify-between text-white py-6 px-4 bg-white/10 backdrop-blur-md rounded-xl my-6">
        <img src={iconUrlFromCode(icon)} alt={details} className="w-24 h-24" />
        <p className="text-7xl font-light">{`${temp.toFixed()}${unitSymbol}`}</p>
        <div className="flex flex-col space-y-3">
          <div className="flex font-light text-base items-center justify-center bg-white/5 px-4 py-2 rounded-lg">
            <UilTemperature size={20} className="mr-2" />
            <span className="text-sm">Feels like:</span>
            <span className="font-semibold ml-2">{`${feels_like.toFixed()}${unitSymbol}`}</span>
          </div>
          <div className="flex font-light text-base items-center justify-center bg-white/5 px-4 py-2 rounded-lg">
            <UilTear size={20} className="mr-2" />
            <span className="text-sm">Humidity:</span>
            <span className="font-semibold ml-2">{`${humidity.toFixed()}%`}</span>
          </div>
          <div className="flex font-light text-base items-center justify-center bg-white/5 px-4 py-2 rounded-lg">
            <UilWind size={20} className="mr-2" />
            <span className="text-sm">Wind:</span>
            <span className="font-semibold ml-2">{`${speed.toFixed()} ${windUnit}`}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-row items-center justify-center space-x-4 text-white text-base py-4 bg-white/10 backdrop-blur-md rounded-xl">
        <div className="flex items-center">
          <UilSun size={20} className="mr-2" />
          <p className="font-light">
            Rise:{" "}
            <span className="font-semibold ml-1">
              {formatToLocalTime(sunrise, timezone, "hh:mm a")}
            </span>
          </p>
        </div>
        <p className="font-light text-white/50">|</p>

        <div className="flex items-center">
          <UilSunset size={20} className="mr-2" />
          <p className="font-light">
            Set:{" "}
            <span className="font-semibold ml-1">
              {formatToLocalTime(sunset, timezone, "hh:mm a")}
            </span>
          </p>
        </div>
        <p className="font-light text-white/50">|</p>

        <div className="flex items-center">
          <UilSun size={20} className="mr-2" />
          <p className="font-light">
            High:{" "}
            <span className="font-semibold ml-1">{`${temp_max.toFixed()}${unitSymbol}`}</span>
          </p>
        </div>
        <p className="font-light text-white/50">|</p>

        <div className="flex items-center">
          <UilSun size={20} className="mr-2" />
          <p className="font-light">
            Low:{" "}
            <span className="font-semibold ml-1">{`${temp_min.toFixed()}${unitSymbol}`}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default TemperatureAndDetails;
