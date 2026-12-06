


export function validernom(nom) {
    const regexnom = /^[\p{L} ]+$/u;
    nom = nom.trim();
    if (regexnom.test(nom)) {
        return true;
    } else {
        return false;
    }
}


export function validercategorie(categorie) {
    const tableaucategorie = ["Aromatique", "Plantes d'intérieur", "Arbre fruitier", "Succulente", "Plante ornementale"];
    categorie = categorie.toLowerCase().trim();
    if (tableaucategorie.includes(categorie)) {
        return true;
    } else {
        return false;
    }
}


export function validerquantite(quantite) {
    const regexquantite = /^[\d]+$/;
    if (regexquantite.test(quantite)) {
        return true;
    } else {
        return false;
    }
}

export function validerprix(prix) {
    const regexprix = /^\d+(\.\d+)?$/;
    if (regexprix.test(prix)) {
        return true;
    } else {
        return false;
    }
}
