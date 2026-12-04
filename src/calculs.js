import { tableauplantes } from "./plants.js";

const plantes = document.getElementById("plantes");
const valeur = document.getElementById("valeur");
const reference = document.getElementById("reference");



// plantes en stock 
export function totaleplantes() {
    const totale = tableauplantes.reduce((acc, plants) => {
        return acc + plants.quantity;
    }, 0);
    plantes.textContent = totale;
}


// valeur totale du plantes 

export function totaleprix() {
    const prixtotale = tableauplantes.reduce((acc, plants) => {
        return acc + (plants.quantity * plants.price);
    }, 0);

    valeur.textContent = prixtotale.toFixed(2) + " MAD";
}

// reference 
export function referencetotale() {
    const referencevaleur = tableauplantes.length;
    reference.textContent = referencevaleur;
}