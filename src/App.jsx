import React, { useState } from 'react'
import axios from 'axios'
import './App.css'

export default function App() {
  const [city,setCity]=useState('')
  const [weather,setWeather]=useState(null)

  async function getWeather(){
    try{
    let apiKey='b1563a37fbd6af0636f5d20567cc0bed'
    let response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
      console.log(response.data)
      setWeather(response.data)
      // setCity('')

  }
  catch(error){

      console.log(error)

      alert('City not found or API problem')

    }
  }
  
  return (
    <div className='container'>
      <div className='weather-card'>
        <h1>Weather App</h1>
      <input type='text'
      placeholder='Enter city Name'
      value={city}
      onChange={(e)=>setCity(e.target.value)} />
      <button onClick={getWeather}>Search</button>

      {
        weather &&(
         <div className='weather-info'>

  <h1>{weather.name}</h1>

  <h2>Temp : {weather.main.temp} °C</h2>

  <h3>{weather.weather[0].description}</h3>

  <h3>Humidity : {weather.main.humidity}</h3>

  <h3>Wind speed : {weather.wind.speed}</h3>

 {
  weather.main.temp >= 30 && (
    <p className='warning'>
      ⚠️ Hot weather! Drink more water, stay at home and wear cotton clothes.
    </p>
  )
}

{
  weather.weather[0].main === 'Rain' && (
    <p className='warning'>
      ☔ Carry umbrella and avoid going outside in heavy rain.
    </p>
  )
}

{
  weather.main.temp <= 20 && (
    <p className='warning'>
      🥶 Cold weather! Wear warm clothes and stay safe.
    </p>
  )
}
</div>
        )
      }

    </div>

</div>
  )
}
