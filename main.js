// ageb el elements 3andy
var searchInput= document.getElementById("searchInput");
var searchBtn= document.getElementById("searchBtn");
//diplay 
var weather=[]
function display(){
    var cartona=' '
    for(var i=0; i<weather.length; i++){
        var day = weather[i];
        cartona+=`<div class="col-md-3 col-sm-6 mb-3">
        <div class="card weather-card text-bg-dark shadow-lg rounded-4 pt-3">
          <div class="card-header border-0 fs-5">${day.date}</div>
          <div class="card-body">
            <h3 class="fw-bold">${day.day.condition.text}</h3>
            <h1 class="display-4 fw-bold">${day.day.avgtemp_c} c</h1>
            <img src="https:${day.day.condition.icon}" width="50" alt="weather icon">
            <p class="text-info mt-2">${day.day.maxtemp_c}° / ${day.day.mintemp_c}°</p>
          </div>
        </div>
      </div> `
    }
document.querySelector('.row').innerHTML=cartona
}
// get api
async function GetApi(city="cairo"){
    var response= await fetch(`https://api.weatherapi.com/v1/forecast.json?key=21cb3cd39a5d49afbf9103542253010&q=${city}&days=3`)
    var data= await response.json() 
    weather = data.forecast.forecastday;
    console.log(weather);
    display()
} 
GetApi("cairo") 
// a3mel event 3ala elBtn
searchBtn.addEventListener('click' , function(){
    GetApi(searchInput.value)
})