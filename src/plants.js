

async function chargerplantes(){
    try{
        const reponse = await fetch("./plants.json");
        const plantes = await reponse.json();
        const liste = document.getElementById("listePlantes");
        plantes.plants.forEach(plante => {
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
            carte.appendChild(contenu);
            contenu.appendChild(zoneimage);
            contenu.appendChild(details);
            zoneimage.append(image, categorie);
            details.appendChild(entete);
            entete.append(nom, nomscientifique);
            liste.appendChild(carte);
        });
    }
    catch(error) {
        console.log(error);
    }
}
chargerplantes();