// script.js : Logique de la boutique
// On gère les produits, le panier, la recherche, WhatsApp

// Liste des vrais produits à Ngaoundéré
const produits = [
    { id: 1, nom: "Riz 25kg", prix: 14500, categorie: "Alimentation" },
    { id: 2, nom: "Huile 5L", prix: 6500, categorie: "Alimentation" },
    { id: 3, nom: "Téléphone Tecno", prix: 65000, categorie: "Électronique" },
    { id: 4, nom: "Chaussures Sport", prix: 12000, categorie: "Mode" },
    { id: 5, nom: "Sac de Maïs 50kg", prix: 18000, categorie: "Alimentation" },
];

// Panier : tableau vide au départ, on récupère ce qui est sauvegardé
let panier = JSON.parse(localStorage.getItem("panier")) || [];

// Fonction qui affiche les produits sur la page
function afficherProduits(filtre = "") {
    const zone = document.getElementById("liste-produits");
    zone.innerHTML = ""; // On vide avant d'afficher

    // On filtre par nom si l'utilisateur cherche quelque chose
    const filtres = produits.filter(p => p.nom.toLowerCase().includes(filtre.toLowerCase()));

    // Pour chaque produit, on crée une carte
    filtres.forEach(p => {
        zone.innerHTML += `
            <div class="produit">
                <h3>${p.nom}</h3>
                <p>${p.prix} FCFA - ${p.categorie}</p>
                <button onclick="ajouterPanier(${p.id})">Ajouter au panier</button>
            </div>
        `;
    });
}

// Fonction pour ajouter un produit au panier
function ajouterPanier(id) {
    const produit = produits.find(p => p.id === id); // On trouve le produit
    panier.push(produit); // On l'ajoute au panier
    localStorage.setItem("panier", JSON.stringify(panier)); // On sauvegarde dans le navigateur
    afficherPanier(); // On met à jour l'affichage
}

// Fonction pour afficher le panier et le total
function afficherPanier() {
    const zone = document.getElementById("panier");
    zone.innerHTML = "";
    let total = 0; // On commence à 0
    // Pour chaque produit du panier, on l'affiche et on additionne
    panier.forEach((p, index) => {
        total += p.prix;
        zone.innerHTML += `<p>${p.nom} - ${p.prix} FCFA <button onclick="retirer(${index})">X</button></p>`;
    });
    // On affiche le total
    document.getElementById("total").innerText = "Total : " + total + " FCFA";
}

// Fonction pour retirer un produit du panier
function retirer(index) {
    panier.splice(index, 1); // On enlève 1 élément à la position index
    localStorage.setItem("panier", JSON.stringify(panier));
    afficherPanier();
}

// Fonction pour commander via WhatsApp
function commanderWhatsApp() {
    if (panier.length === 0) {
        alert("Ton panier est vide !"); // Si panier vide, on prévient
        return;
    }
    // On construit le message
    let message = "Bonjour, je veux commander :\n";
    panier.forEach(p => { message += "- " + p.nom + " : " + p.prix + " FCFA\n"; });
    let total = panier.reduce((s, p) => s + p.prix, 0); // Somme totale
    message += "Total : " + total + " FCFA";
    // On ouvre WhatsApp avec le message (remplace par ton numéro)
    window.open("https://wa.me/237690000000?text=" + encodeURIComponent(message));
}

// Quand l'utilisateur tape dans la recherche, on filtre
document.getElementById("recherche").addEventListener("input", (e) => {
    afficherProduits(e.target.value);
});

// Au chargement de la page, on affiche tout
afficherProduits();
afficherPanier();
