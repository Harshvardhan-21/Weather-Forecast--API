async function getWeather(){

    let city=document.getElementById("city").value;
    
    let apiKey="3edac227d65b5da1aa8a2ab5f72652bf";
    
    let url=
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    let response=await fetch(url);
    let data =await response.json();
    console.log(data);

    document.getElementById("WeatherInfo").innerHTML=data.main.temp;
    document.getElementById("humidity").innerHTML=data.main.humidity;
    document.getElementById("location").innerHTML= data.name + "," + data.sys.country;
    
    //let weather=data.weather[0].description;
    //let humidity=data.main.humidity;
    //let temp=data.main.temp;
};
    
