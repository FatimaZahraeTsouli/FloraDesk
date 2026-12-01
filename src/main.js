import {chargerplantes} from "./plants.js";

const formajouter = document.getElementById("formulaireModal");
const Ajouter = document.getElementById("Ajouter");
const annulerform = document.getElementById("annulerform");

chargerplantes();


Ajouter.addEventListener("click", function(){
    formajouter.classList.remove("hidden");
    annulerform.addEventListener("click", function(){
        formajouter.classList.add("hidden");
    })
})
