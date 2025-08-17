import SearchBox from "./searchBox";
import InfoBox from "./infobox";
import {useState} from "react";
export default function WeatherApp(){
    const [weatherInfo,setWeatherInfo]=useState({
        city:"Wonderla",
        temp:25.85,
        tempMin:25.85,
        tempMax:25.85,
        humidity:27,
        FeelsLike:8754,
        weather:"haze",
    });

    let updateInfo = (newInfo)=>{
        setWeatherInfo(newInfo);
    }
    return(
        <>
        <h1>Weather</h1>
        <SearchBox updateInfo={updateInfo}/>
        <InfoBox info ={weatherInfo}/>
        </>
    );
}