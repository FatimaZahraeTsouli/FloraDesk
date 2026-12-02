import { chargerplantes, tableauplantes } from "./plants.js";
import { validernom, validercategorie, validerquantite, validerprix } from "./validation.js";

const formajouter = document.getElementById("formulaireModal");
const Ajouter = document.getElementById("Ajouter");
const annulerform = document.getElementById("annulerform");
const ajouterform = document.getElementById("ajouterform");
const nominput = document.getElementById("nom");
const nomscientifiqueinput = document.getElementById("nomscientifique");
const categorieinput = document.getElementById("categorie");
const expositioninput = document.getElementById("exposition");
const arrosageinput = document.getElementById("arrosage");
const quantiteinput = document.getElementById("quantite");
const prixinput = document.getElementById("prix");
const imageinput = document.getElementById("image");
const erreurajout = document.getElementById("erreurAjout");
const erreurnom = document.getElementById("erreurnom");
const erreurcategorie = document.getElementById("erreurcategorie");
const erreurquantite = document.getElementById("erreurquantite");
const erreurprix = document.getElementById("erreurprix");
const erreurimage = document.getElementById("erreurimage");


// afficher les plantes dans la page 

await chargerplantes();

// ouvrir et fermer la form 
Ajouter.addEventListener("click", function () {
    formajouter.classList.remove("hidden");
    annulerform.addEventListener("click", function () {
        formajouter.classList.add("hidden");
    })
})


// ajouter une nouvelle plante

nominput.addEventListener("input", function () {
    if (!validernom(nominput.value)) {
        erreurnom.classList.remove("hidden");
        erreurnom.textContent = "nom invalide, Veuillez entrez un nom valide!!";
    }
    else {
        erreurnom.classList.add("hidden");
    }
})

categorieinput.addEventListener("input", function () {
    if (!validercategorie(categorieinput.value)) {
        erreurcategorie.classList.remove("hidden");
        erreurcategorie.textContent = "catégorie invalide, Veuillez choisir une catégorie valide!!";
    }
    else {
        erreurcategorie.classList.add("hidden");
    }
})


quantiteinput.addEventListener("input", function () {
    if (!validerquantite(quantiteinput.value)) {
        erreurquantite.classList.remove("hidden");
        erreurquantite.textContent = "Quantité invalide, Veuillez entrez une quantité valide!!";
    }
    else {
        erreurquantite.classList.add("hidden");
    }
})


prixinput.addEventListener("input", function () {
    if (!validerprix(prixinput.value)) {
        erreurprix.classList.remove("hidden");
        erreurprix.textContent = "prix invalide, Veuillez entrez un prix valide!!"
    }
    else {
        erreurprix.classList.add("hidden");
    }
})



























formajouter.addEventListener("submit", async function (event) {
    event.preventDefault();
    erreurajout.classList.add("hidden");
    erreurajout.textContent = "";
    const nom = nominput.value;
    const nomscientifique = nomscientifiqueinput.value;
    const categorie = categorieinput.value;
    const exposition = expositioninput.value;
    const arrosage = arrosageinput.value;
    const quantite = quantiteinput.value;
    const prix = prixinput.value;
    const image = imageinput.files[0];
    let imageURL = "";
    if (!validernom(nom)) {
        erreurnom.classList.remove("hidden");
        erreurnom.textContent = "nom invalide, Veuillez entrez un nom valide!!"
        return;
    }
    if (!validercategorie(categorie)) {
        erreurcategorie.classList.remove("hidden");
        erreurcategorie.textContent = "catégorie invalide, Veuillez choisir une catégorie valide!!";
        return;
    }
    if (!validerquantite(quantite)) {
        erreurquantite.classList.remove("hidden");
        erreurquantite.textContent = "Quantité invalide, Veuillez entrez un nombre positif!!"
        return;
    }
    if (!validerprix(prix)) {
        erreurprix.classList.remove("hidden");
        erreurprix.textContent = "Prix invalide, Veuillez entrez un prix valide!!"
        return;
    }
    try {
        if (image) {
            imageURL = URL.createObjectURL(image);
        }
        const nouvelleplante = {
            "id": crypto.randomUUID(),
            "name": nom,
            "scientificName": nomscientifique,
            "category": categorie,
            "exposition": exposition,
            "watering": arrosage,
            "quantity": Number(quantite),
            "price": Number(prix),
            "image": imageURL
        };
        console.log("Nouvelle plante créée", nouvelleplante);
        tableauplantes.push(nouvelleplante);
        formajouter.classList.add("hidden");
        await chargerplantes();
        console.log("Plante ajoutée", tableauplantes);
    } catch (error) {
        erreurajout.textContent = "Une erreur est survenue lors de l'ajout.";
        erreurajout.classList.remove("hidden");
        console.error(error);

    }

})