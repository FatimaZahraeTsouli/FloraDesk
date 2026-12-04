import { chargerplantes, tableauplantes } from "./plants.js";



const rechercherinput = document.getElementById("rechercher");
const filtreinput = document.getElementById("filtre");
const trierinput = document.getElementById("trier");


// rechercher une plante par nom
export function rechercher() {
    rechercherinput.addEventListener("input", function () {
        const recherche = rechercherinput.value.toLowerCase().trim();
        const resultat = tableauplantes.filter(plants =>
            plants.name.toLowerCase().includes(recherche) || plants.scientificName.toLowerCase().includes(recherche)
        );
        chargerplantes(resultat);
    });
}


// filtrer les plante 

export function filtrer() {
    filtreinput.addEventListener("change", function () {
        const filtre = filtreinput.value;
        if (filtre === "tous") {
            chargerplantes();
        } else {

            const resultat = tableauplantes.filter(plants =>
                plants.category === filtre
            );
            chargerplantes(resultat);
        };
    });
}

export function trier() {
    trierinput.addEventListener("change", function () {
        const tri = trierinput.value;
        if (tri === "alphabet") {
            tableauplantes.sort((a, b) => a.name.localeCompare(b.name));
            chargerplantes(tableauplantes);
        }
        else if (tri === "prix") {
            tableauplantes.sort((a, b) => a.price - b.price);
            chargerplantes(tableauplantes);
        }
        else if (tri === "quantite") {
            tableauplantes.sort((a, b) => a.quantity - b.quantity);
            chargerplantes(tableauplantes);
        }
    })
}