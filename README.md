# City Weather

COMP3123 Lab Test 2 · Ben Morgan · 101579211

A React app that loads Toronto's current weather on startup. Search for another city to see its temperature, conditions, wind, humidity and other details. Temperatures are shown in Celsius and times are local to the city.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL shown by Vite. Use `npm run build` to build the app.

## Weather API

The app uses [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) to find coordinates from a city name, then [Open-Meteo Weather Forecast](https://open-meteo.com/en/docs) for current conditions and today's high, low, sunrise and sunset. No API key is needed for this lab. The first matching city is displayed. Search with a country or province name if the city name is ambiguous.

The weather codes are mapped to icons from [OpenWeatherMap](https://openweathermap.org/api/weather-conditions). The card uses the API's day/night value to choose its theme.

The search uses React state and an effect. RxJS connects the two requests and the effect unsubscribes when a new search starts. The weather card receives the result as a prop.

## Screenshots

**Toronto on startup**

![Default weather for Toronto](screenshots/toronto.jpg)

**Halifax search**

![Weather for Halifax after searching](screenshots/halifax.jpg)

**City not found**

![Error after searching for a city that does not exist](screenshots/city-not-found.jpg)
