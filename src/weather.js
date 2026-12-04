const ville = document.getElementById("ville");
const rechercherville = document.getElementById("rechercherville");
const degree = document.getElementById("degree");
const villecarte = document.getElementById("villecarte");
const vent = document.getElementById("vent");
const precipitations = document.getElementById("precipitations");
const conseiltitre = document.getElementById("conseiltitre");
const conseils = document.getElementById("conseils");
const erreurMeteo = document.getElementById("erreurMeteo");



// fetch meteo 
async function meteo() {
    try {
        erreurMeteo.classList.add("hidden");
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
        conseil(current);
    } catch (error) {
        erreurMeteo.textContent = "Impossible de récupérer les données météo!!";
        erreurMeteo.classList.remove("hidden");


    }

}



meteo()
rechercherville.addEventListener("click", function () {
    meteo()
})

// conseils meteo 
function conseil(current) {
    const temperature = current.apparent_temperature;
    const vent = current.wind_speed_10m;
    const pluie = current.precipitation;
    if (vent > 30) {
        conseiltitre.textContent = "Vent fort";
        conseils.textContent = "protégez vos plantes et évitez de les laisser dehors.";
    }
    else if (vent > 15) {
        conseiltitre.textContent = "Vent modéré";
        conseils.textContent = "surveilléz vos plantes.";
    }
    if (pluie > 5) {
        conseiltitre.textContent = "Pluie Importante";
        conseils.textContent = "évitez d'arrosez vos plantes.";
    }
    else if (pluie > 0) {
        conseiltitre.textContent = "Pluie légére";
        conseils.textContent = "réduisez l'arrosage si le sol est humide.";
    }
    if (temperature > 30) {
        conseiltitre.textContent = "Forte soliel";
        conseils.textContent = "évitez d'exposer vos plantes directement au soleil.";
    }
    else if (temperature < 10) {
        conseiltitre.textContent = "Temps foid";
        conseils.textContent = "protégez vos plantes du froid.";
    }
    else {
        conseiltitre.textContent = "Conditions normale";
        conseils.textContent = "maintenir un arrosage adapté.";
    }

}