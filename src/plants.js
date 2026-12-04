const erreur = document.getElementById("erreur");
const modalsuppression = document.getElementById("modalsuppression");
const formulaireModal = document.getElementById("formulaireModal");
const ajouterform = document.getElementById("ajouterform");
const messageetat = document.getElementById("message-etat");



let planteID = null;
let mode = null;

export function getmode() {
    return mode;
}
export function getID() {
    return planteID
}

export function resetmode() {
    mode = null;
    planteID = null
}

export let tableauplantes = [];
export async function chargerplantes(plantes = null) {
    try {
        if (tableauplantes.length === 0) {
            messageetat.textContent = "Chargement en cours";
            messageetat.classList.remove("hidden", "text-pink-800");
            messageetat.classList.add("text-blue-800");
            const reponse = await fetch("./plants.json");
            if (!reponse.ok) {
                throw new Error("Error lors du chargements du plantes!!!");
            }
            const data = await reponse.json();
            tableauplantes = data.plants;
            messageetat.classList.add("hidden");
        }
        if (plantes === null) {
            plantes = tableauplantes
        }
        const liste = document.getElementById("listePlantes");
        liste.innerHTML = "";
        if (plantes.length === 0) {
            const rien = document.createElement("p");
            if (tableauplantes.length === 0) {
                rien.textContent = "Aucune plante disponible pour le moment!";
            }
            else {
                rien.textContent = "Aucune plante trouvée!";
            };
            rien.classList.add("text-4xl", "font-semibold", "flex", "text-center", "justify-center", "items-center", "w-full", "col-span-full", "min-h-[50vh]");
            liste.appendChild(rien);
            return;
        }
        plantes.forEach((plante, index) => {
            const carte = document.createElement("article");
            const contenu = document.createElement("div");
            contenu.className = "bg-white rounded-2xl shadow-lg overflow-hidden max-w-sm border border-pink-100";
            const nom = document.createElement("h3");
            nom.textContent = plante.name;
            nom.className = "text-2xl font-bold text-pink-950";
            const zoneimage = document.createElement("div");
            zoneimage.className = "relative";
            const image = document.createElement("img");
            image.src = plante.image;
            image.alt = plante.name;
            image.className = "w-full h-52 object-cover";
            const categorie = document.createElement("span");
            categorie.textContent = plante.category;
            categorie.classList.add("absolute", "top-3", "right-3", "bg-pink-100", "text-pink-900", "px-3", "py-1", "rounded-full", "text-sm", "font-semibold");
            const details = document.createElement("div");
            details.className = "p-5"
            const entete = document.createElement("div");
            entete.className = "mb-4";
            const nomscientifique = document.createElement("p");
            nomscientifique.textContent = plante.scientificName;
            nomscientifique.className = "text-gray-400 italic text-sm";
            const information = document.createElement("div");
            information.classList.add("space-y-2", "text-gray-600", "text-sm");
            const exposition = document.createElement("p");
            exposition.textContent = "☀️ Exposition : " + plante.exposition;
            const arrosage = document.createElement("p");
            arrosage.textContent = "💧 Arrosage : " + plante.watering;
            const quantite = document.createElement("p");
            quantite.textContent = "🌱 Quantité : " + plante.quantity;
            const zoneprix = document.createElement("div");
            zoneprix.classList.add("flex", "justify-between", "items-center", "mt-5", "pt-4", "border-t", "border-pink-100");
            const prix = document.createElement("p");
            prix.textContent = plante.price + " DH";
            prix.className = "text-2xl font-bold text-pink-900";
            const zonebottons = document.createElement("div");
            zonebottons.classList.add("flex", "gap-3", "mt-5");
            let modifier = document.createElement("button");
            modifier.textContent = "Modifier";
            modifier.className = "flex-1 bg-pink-900 text-white py-2 rounded-xl hover:bg-pink-800";
            let supprimer = document.createElement("button");
            supprimer.textContent = "Supprimer";
            supprimer.className = "flex-1 border border-pink-900 text-pink-900 py-2 rounded-xl hover:bg-pink-50";
            const stock = document.createElement("span");
            if (plante.quantity <= 5) {
                stock.textContent = "stock critique";
                stock.classList.add("bg-red-100", "text-red-700", "px-3", "py-1", "rounded-full", "text-xs", "font-semibold");
            } else {
                stock.textContent = "En stock";
                stock.classList.add("text-green-700", "bg-green-100", "px-3", "py-1", "rounded-full", "text-xs", "font-semibold");
            }
            carte.appendChild(contenu);
            contenu.appendChild(zoneimage);
            contenu.appendChild(details);
            zoneimage.append(image, categorie);
            details.appendChild(entete);
            entete.append(nom, nomscientifique, information, zoneprix, zonebottons);
            zonebottons.append(modifier, supprimer);
            zoneprix.append(prix, stock);
            information.append(exposition, arrosage, quantite);
            liste.appendChild(carte);


            // supprimer une plante 
            supprimer.addEventListener("click", function () {
                modalsuppression.classList.remove("hidden");
            })

            // modifier une plante 
            modifier.addEventListener("click", function () {
                formulaireModal.classList.remove("hidden");
                ajouterform.textContent = "Modifier";
                mode = "modifier";
                planteID = plante.id;
                document.dispatchEvent(new Event("modifier-plante"));
            })
        });

    }
    catch (error) {
        erreur.textContent = "Impossible de charger les plantes. Veuillez réessayer!!";
        erreur.classList.add("text-2xl", "text-red-500", "font-semibold", "flex", "text-center", "justify-center", "items-center", "w-full", "col-span-full", "min-h-[50vh]")
        erreur.classList.remove("hidden");
        console.log(error);
    }
}