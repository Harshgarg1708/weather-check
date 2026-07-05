const btn=document.getElementById('btn');
const cityName=document.getElementById('cityName');
const API_id='2e1c11d1eb931715ae0598dc6cb74e4d'
async function fetchdata(city){
    try{
    cityName.value=''
    let res=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_id}&units=metric`)
    let result=await res.json()
    if(result.message){
        document.getElementById('secondDiv').innerHTML=`<h1>${result.message}</h1>`
    }
    // console.log(result);
    display(result)
  }
  catch(err){
    console.log(err);
  }
}
async function fetchDataByCoordinates(lati,longi){
    try{
   
    let res=await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lati}&lon=${longi}&appid=${API_id}&units=metric`)
    let result=await res.json()
    if(result.message){
        document.getElementById('secondDiv').innerHTML=`<h1>${result.message}</h1>`
        return;
    }
    // console.log(result);
    display(result)
  }
  catch(err){
    console.log(err);
  }
}
btn.addEventListener('click',()=>{
    fetchdata(cityName.value);
})
function display({name,main,wind}){
    div=`   <div id="weatherInfo">
                <div id="jeevan">
                    <p id="temp">${main.temp}°C </p>
                <p id="city">${name}</p>
                </div>
                
                <div id="otherInfo">
                    <div id="wind">
                        <p>wind</p>
                        <p>${wind.speed}m/s</p>
                    </div>
                    <div id="wind">
                        <p>pressure</p>
                        <p>${main.pressure}atm</p>
                    </div>
                    <div id="wind">
                        <p>hummidity</p>
                        <p>${main.humidity}%</p>
                    </div>
                </div>
            </div>`

    document.getElementById('secondDiv').innerHTML=div
}


document.getElementById('location').addEventListener('click',()=>{
    navigator.geolocation.getCurrentPosition((position)=>{
        let lati=position.coords.latitude
        let longi=position.coords.longitude
        fetchDataByCoordinates(lati,longi)
    })
})