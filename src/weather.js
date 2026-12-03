const ville = document.getElementById("ville");
const rechercherville = document.getElementById("rechercherville");
const degree = document.getElementById("degree");
const villecarte = document.getElementById("villecarte");
const vent = document.getElementById("vent");
const precipitations = document.getElementById("precipitations");




export async function meteo(){
    const nomVille = ville.value;
    console.log(nomVille)
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nomVille)}&count=1&language=fr&countryCode=MA`;
    const result = await fetch(url);
    const data = await result.json();
    const resultat = data.results[0];
    const urlmeteo = `https://api.open-meteo.com/v1/forecast?latitude=${resultat.latitude}&longitude=${resultat.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`;
    const resultmeteo = await fetch(urlmeteo);
    const datameteo = await resultmeteo.json();
    const current = datameteo.current;
    villecarte.textContent = ville.value;
    degree.textContent = current.apparent_temperature + " °C";
    vent.textContent = current.wind_speed_10m + " km/h";
    precipitations.textContent = current.precipitation + " mm";
    

}
  meteo()
rechercherville.addEventListener("click",  function(){
    meteo()
})