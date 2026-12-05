const ville = document.getElementById("ville");
const rechercherville = document.getElementById("rechercherville");
const degree = document.getElementById("degree");
const villecarte = document.getElementById("villecarte");
const vent = document.getElementById("vent");
const precipitations = document.getElementById("precipitations");
const conseiltitre = document.getElementById("conseiltitre");
const conseils = document.getElementById("conseils");
const erreurMeteo = document.getElementById("erreurMeteo");
const messageetat = document.getElementById("message-etat");



// fetch meteo 
async function meteo() {
    try {
        messageetat.textContent = "Chargement en cours...";
        messageetat.classList.remove("hidden");
        erreurMeteo.classList.add("hidden");
        const nomVille = ville.value;
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nomVille)}&count=1&language=fr&countryCode=MA`;
        const result = await fetch(url);
        if (!result.ok) {
            throw new Error("Erreur Geocoding");
        }
        const data = await result.json();
        const resultat = data.results[0];
        const urlmeteo = `https://api.open-meteo.com/v1/forecast?latitude=${resultat.latitude}&longitude=${resultat.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`;
        const resultmeteo = await fetch(urlmeteo);
        if (!resultmeteo.ok) {
            throw new Error("Erreur Geocoding");
        }
        const datameteo = await resultmeteo.json();
        const current = datameteo.current;
        villecarte.textContent = ville.value;
        degree.textContent = current.apparent_temperature + " °C";
        vent.textContent = current.wind_speed_10m + " km/h";
        precipitations.textContent = current.precipitation + " mm";
        conseil(current);
        messageetat.classList.remove("hidden");
        messageetat.textContent = "Chargée avec succée";
        setTimeout(function() {
            messageetat.classList.add("hidden");            
        }, 3000);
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
    if (temperature < 10) {
        conseiltitre.textContent = "temps froid";
        conseils.textContent = "Protégez vos plantes du froid.";
    }
    else if (temperature > 30) {
        conseiltitre.textContent = "Forte chaleur";
        conseils.textContent = "Évitez d'exposer vos plantes directement au soleil.";
    }
    else if (pluie > 1) {
        conseiltitre.textContent = "Pluie importante";
        conseils.textContent = "Évitez d'arroser vos plantes.";
    }
    else if (vent > 15) {
        conseiltitre.textContent = "Vent fort";
        conseils.textContent = "Protégez vos plantes et évitez de les laisser dehors.";
    }
    else {
        conseiltitre.textContent = "Conditions normales";
        conseils.textContent = "maintenir un arrosage adapté.";
    }

}