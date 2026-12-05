import { chargerplantes, tableauplantes, getmode, getID, resetmode } from "./plants.js";
import { validernom, validercategorie, validerquantite, validerprix } from "./validation.js";
import { totaleplantes, totaleprix, referencetotale } from "./calculs.js";
import { rechercher, filtrer, trier } from "./search.js";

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
const messageetat = document.getElementById("message-etat");
const modalsuppression = document.getElementById("modalsuppression");
const supprimermodal = document.getElementById("supprimermodal");
const annulermodal = document.getElementById("annulermodal");




// afficher les plantes dans la page 

async function afficherplantes(){
    try {
        await chargerplantes();
        // remplissage du cartes de valeur 
        totaleplantes();
        totaleprix();
        referencetotale();
        messageetat.classList.remove("hidden");
        messageetat.textContent = "Charger avec succées";
        setTimeout(function() {
            messageetat.classList.add("hidden");  
        }, 3000);
    } catch (error) {
        console.log(error);
        messageetat.classList.remove("hidden");
        messageetat.textContent = "Echec de chargement!!";   
    }
}afficherplantes()


// ouvrir et fermer la form 
Ajouter.addEventListener("click", function () {
    resetmode();
    ajouterform.textContent = "Ajouter";
    formajouter.reset();
    formajouter.classList.remove("hidden");
})

annulerform.addEventListener("click", function () {
    formulaireModal.classList.add("hidden");
})


// ajouter une nouvelle plante
// valider inputs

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

// valider a la soumission 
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
    let mode = getmode();
    try {
        if (mode === "modifier") {
            const id = getID();
            const index = tableauplantes.findIndex(plants => plants.id === id);
            tableauplantes[index] = {
                ...tableauplantes[index],
                name: nom,
                scientificName: nomscientifique,
                "category": categorie,
                "exposition": exposition,
                "watering": arrosage,
                "quantity": Number(quantite),
                "price": Number(prix),
                "image": image ? URL.createObjectURL(image) : tableauplantes[index].image
            };
        }
        else {
            if (image) {
                imageURL = URL.createObjectURL(image);
            }
            const nouvelleplante = {
                "id": "plt-" + String(Number(tableauplantes[tableauplantes.length - 1].id.slice(4)) + 1).padStart(3, "0"),
                "name": nom,
                "scientificName": nomscientifique,
                "category": categorie,
                "exposition": exposition,
                "watering": arrosage,
                "quantity": Number(quantite),
                "price": Number(prix),
                "image": imageURL
            };
            tableauplantes.unshift(nouvelleplante);
        }
        formajouter.classList.add("hidden");
        formajouter.reset();
        resetmode();
        ajouterform.textContent = "Ajouter";
        await chargerplantes();
        totaleprix();
        totaleplantes();

        messageetat.classList.remove("hidden", "text-red-500");
        messageetat.textContent = mode === "modifier" ? "Modification effectuée avec succès"
            : "Ajouter avec succés";
        setTimeout(function () {
            messageetat.classList.add("hidden");
        }, 3000);
    } catch (error) {
        erreurajout.textContent = "Une erreur est survenue. Veuillez réessayer!!";
        erreurajout.classList.remove("hidden");
        setTimeout(function () {
            erreurajout.classList.add("hidden");
        }, 3000);
        console.error(error);
        messageetat.classList.remove("hidden");
        messageetat.classList.add("text-red-500");
        messageetat.textContent = mode === "modifier"
            ? "Échec de modification !"
            : "Échec d'ajout !";
        setTimeout(function () {
            messageetat.classList.add("hidden");
        }, 3000);
    }

})


// supprimer une plante
supprimermodal.addEventListener("click", function () {
    try {
        const index = this.closest("article");
        tableauplantes.splice(index, 1);
        chargerplantes();
        referencetotale();
        modalsuppression.classList.add("hidden");
        messageetat.classList.remove("hidden");
        messageetat.textContent = "Supprimer avec succées";
        setTimeout(function () {
            messageetat.classList.add("hidden");
        }, 3000);
    } catch (error) {
        messageetat.classList.remove("hidden");
        messageetat.classList.add("text-red-500");
        messageetat.textContent = "Échec de suppression !";
        console.error(error);

    }
})
annulermodal.addEventListener("click", function () {
    modalsuppression.classList.add("hidden");
})

// modifier une plante 
export function modifierplante() {
    let mode = getmode();
    let id = getID();
    if (mode === "modifier") {
        const plantemodifier = tableauplantes.find(plants => plants.id === id);
        console.log(mode);
        console.log(plantemodifier);
        nominput.value = plantemodifier.name;
        nomscientifiqueinput.value = plantemodifier.scientificName;
        categorieinput.value = plantemodifier.category;
        expositioninput.value = plantemodifier.exposition;
        arrosageinput.value = plantemodifier.watering;
        quantiteinput.value = plantemodifier.quantity;
        prixinput.value = plantemodifier.price;
    }

}
document.addEventListener("modifier-plante", function () {
    modifierplante();
});


// recherche, tri et filtrage 
rechercher();
filtrer();
trier();