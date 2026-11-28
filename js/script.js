let estConnecte = false;
 
// Fonction de gestion du compteur / badge des dossiers en attente
function mettreAJourBadgeAdmin() {
  const badge = document.getElementById("badgeAttente");
  if (!badge) return;
 
  let liste = JSON.parse(localStorage.getItem("dossiersRDC")) || [];
  const nbAttente = liste.filter(d => d.statut === "En attente").length;
 
  if (nbAttente > 0) {
    badge.innerText = nbAttente;
    badge.style.display = "inline-block";
  } else {
    badge.style.display = "none";
  }
}
 
// Initialisation au chargement de la page
window.addEventListener("DOMContentLoaded", () => {
  mettreAJourBadgeAdmin();
});
 
window.changerOnglet = function(nomOnglet) {
  document.getElementById("sectionForm").style.display = "none";
  document.getElementById("sectionSuivi").style.display = "none";
  document.getElementById("sectionGuide").style.display = "none";
  document.getElementById("sectionCommunes").style.display = "none";
  document.getElementById("sectionAdmin").style.display = "none";
 
  document.getElementById("tabForm").classList.remove("active");
  document.getElementById("tabSuivi").classList.remove("active");
  document.getElementById("tabGuide").classList.remove("active");
  document.getElementById("tabCommunes").classList.remove("active");
  document.getElementById("tabAdmin").classList.remove("active");
 
  if (nomOnglet === 'form') {
    document.getElementById("sectionForm").style.display = "block";
    document.getElementById("tabForm").classList.add("active");
  } else if (nomOnglet === 'suivi') {
    document.getElementById("sectionSuivi").style.display = "block";
    document.getElementById("tabSuivi").classList.add("active");
  } else if (nomOnglet === 'guide') {
    document.getElementById("sectionGuide").style.display = "block";
    document.getElementById("tabGuide").classList.add("active");
  } else if (nomOnglet === 'communes') {
    document.getElementById("sectionCommunes").style.display = "block";
    document.getElementById("tabCommunes").classList.add("active");
  } else if (nomOnglet === 'admin') {
    document.getElementById("sectionAdmin").style.display = "block";
    document.getElementById("tabAdmin").classList.add("active");
    verifierAffichageAdmin();
  }
};
 
window.gererChangementStatut = function() {
  const statut = document.getElementById("inputStatutRes").value;
  const blocDiaspora = document.getElementById("blocDiaspora");
 
  if (statut.includes("Diaspora")) {
    blocDiaspora.style.display = "block";
  } else {
    blocDiaspora.style.display = "none";
  }
};
 
window.verifierMotDePasse = function() {
  const mdpInput = document.getElementById("inputPassword").value;
  if (mdpInput === "EaGMjMmDM@&243") {
    estConnecte = true;
    document.getElementById("inputPassword").value = "";
    verifierAffichageAdmin();
  } else {
    alert("Mot de passe incorrect !");
  }
};
 
window.deconnexionAdmin = function() {
  estConnecte = false;
  verifierAffichageAdmin();
};
 
function verifierAffichageAdmin() {
  const loginBox = document.getElementById("adminLoginBox");
  const dashboard = document.getElementById("adminDashboard");
  if (estConnecte) {
    loginBox.style.display = "none";
    dashboard.style.display = "block";
    chargerDossiersAdmin();
  } else {
    loginBox.style.display = "block";
    dashboard.style.display = "none";
  }
}
 
window.rechercherMonDossier = function() {
  const query = document.getElementById("inputRechercheSuivi").value.trim().toLowerCase();
  const conteneur = document.getElementById("resultatSuiviContainer");
 
  if (query === "") {
    conteneur.innerHTML = "<p style='color: #dc3545; font-size: 13px;'>Veuillez entrer un numéro de téléphone ou de carte d'identité.</p>";
    return;
  }
 
  let liste = JSON.parse(localStorage.getItem("dossiersRDC")) || [];
  const resultats = liste.filter(d => 
    d.tel.toLowerCase().includes(query) || 
    d.carteIdentite.toLowerCase().includes(query)
  );
 
  if (resultats.length === 0) {
    conteneur.innerHTML = "<p style='color: #568536ff; font-size: 13px;'>Aucun dossier trouvé.</p>";
    return;
  }
 
  conteneur.innerHTML = "";
  resultats.forEach(dossier => {
    let couleur = dossier.statut === "Accepté" ? "green" : (dossier.statut === "Refusé" ? "red" : "orange");
 
    let actionWhatsApp = "";
    if (dossier.statut === "Accepté") {
      const messageWp = encodeURIComponent(`Bonjour l'administration, mon dossier au nom de ${dossier.nom} (${dossier.service}) a été accepté. Je souhaite finaliser les démarches.`);
      actionWhatsApp = `
        <div style="margin-top: 10px;">
          <a href="https://wa.me/243815401628?text=${messageWp}" target="_blank" style="display: block; background: #25d366; color: white; text-align: center; padding: 10px; border-radius: 6px; font-weight: bold; text-decoration: none; font-size: 13px;">
            💬 Contacter l'administration sur WhatsApp
          </a>
        </div>
      `;
    }
 
    const div = document.createElement("div");
    div.className = "dossier-item";
    div.innerHTML = `
      <p><strong>Demandeur :</strong> ${dossier.nom} <em>(${dossier.statutRes})</em></p>
      <p><strong>District souhaité :</strong> ${dossier.district}</p>
      <p><strong>Service demandé :</strong> ${dossier.service}</p>
      <p><strong>Statut actuel :</strong> <span style="color: ${couleur}; font-weight: bold;">${dossier.statut}</span></p>
      ${actionWhatsApp}
    `;
    conteneur.appendChild(div);
  });
};
 
const btnSoumettre = document.getElementById("btnSoumettre");
if (btnSoumettre) {
  btnSoumettre.addEventListener("click", () => {
    const nom = document.getElementById("inputNom").value;
    const tel = document.getElementById("inputTel").value;
    const carteIdentite = document.getElementById("inputCarteIdentite").value;
    const inputFichier = document.getElementById("inputFileIdentite");
    const nomFichier = inputFichier.files.length > 0 ? inputFichier.files[0].name : "Aucun fichier joint";
 
    const statutRes = document.getElementById("inputStatutRes").value;
    const district = document.getElementById("inputDistrict").value;
    const service = document.getElementById("inputService").value;
    const details = document.getElementById("inputDetails").value;
 
    const adresseActuelle = document.getElementById("inputAdresseActuelle").value;
    const avenue = document.getElementById("inputAvenue").value;
 
    if (nom.trim() === "" || tel.trim() === "" || carteIdentite.trim() === "") {
      alert("Veuillez renseigner votre nom, votre téléphone et votre numéro de carte d'identité.");
      return;
    }
 
    const nouveauDossier = {
      id: Date.now(),
      nom: nom,
      tel: tel,
      carteIdentite: carteIdentite,
      nomFichierPiece: nomFichier,
      statutRes: statutRes,
      district: district,
      service: service,
      details: details,
      adresseActuelle: adresseActuelle || "N/A (Résident local)",
      avenue: avenue || "N/A",
      statut: "En attente"
    };
 
    let liste = JSON.parse(localStorage.getItem("dossiersRDC")) || [];
    liste.push(nouveauDossier);
    localStorage.setItem("dossiersRDC", JSON.stringify(liste));
    mettreAJourBadgeAdmin();
 
    alert("Félicitations " + nom + " ! Votre dossier a été transmis avec succès.");
 
    document.getElementById("inputNom").value = "";
    document.getElementById("inputTel").value = "";
    document.getElementById("inputCarteIdentite").value = "";
    document.getElementById("inputFileIdentite").value = "";
    document.getElementById("inputDetails").value = "";
    document.getElementById("inputAdresseActuelle").value = "";
    document.getElementById("inputAvenue").value = "";
 
    changerOnglet('suivi');
  });
}
 
function chargerDossiersAdmin(filtre = "") {
  const conteneur = document.getElementById("listeDossiers");
  if (!conteneur) return;
 
  let liste = JSON.parse(localStorage.getItem("dossiersRDC")) || [];
  document.getElementById("statTotal").innerText = liste.length;
  document.getElementById("statAttente").innerText = liste.filter(d => d.statut === "En attente").length;
  document.getElementById("statAcceptes").innerText = liste.filter(d => d.statut === "Accepté").length;
 
  conteneur.innerHTML = "";
  const listeFiltree = liste.filter(d => d.nom.toLowerCase().includes(filtre.toLowerCase()) || d.tel.toLowerCase().includes(filtre.toLowerCase()));
 
  if (listeFiltree.length === 0) {
    conteneur.innerHTML = "<p style='color: #1ca823ff; text-align: center;'>Aucun dossier trouvé.</p>";
    return;
  }
 
  listeFiltree.forEach(dossier => {
    let couleur = dossier.statut === "Accepté" ? "green" : (dossier.statut === "Refusé" ? "red" : "orange");
    const div = document.createElement("div");
    div.className = "dossier-item";
    div.innerHTML = `
      <p><strong>Nom :</strong> ${dossier.nom} <em>(${dossier.statutRes})</em></p>
      <p><strong>Tél :</strong> ${dossier.tel}</p>
      <p><strong>N° Carte :</strong> ${dossier.carteIdentite}</p>
      <p><strong>Pièce :</strong> 📄 <span style="color: #0047ab; font-weight: bold;">${dossier.nomFichierPiece}</span></p>
      <p><strong>Adresse :</strong> ${dossier.adresseActuelle}</p>
      <p><strong>District :</strong> ${dossier.district}</p>
      <p><strong>Service :</strong> ${dossier.service}</p>
      <p><strong>Projet :</strong> ${dossier.details}</p>
      <p><strong>Statut :</strong> <span style="color: ${couleur}; font-weight: bold;">${dossier.statut}</span></p>
      <div class="actions-box">
        <button class="btn-acc" onclick="modifierStatut(${dossier.id}, 'Accepté')">Valider & Orienter</button>
        <button class="btn-ref" onclick="modifierStatut(${dossier.id}, 'Refusé')">Refuser</button>
      </div>
    `;
    conteneur.appendChild(div);
  });
}
 
window.filtrerDossiers = function() {
  chargerDossiersAdmin(document.getElementById("inputRecherche").value);
};
 
window.modifierStatut = function(id, nouveauStatut) {
  let liste = JSON.parse(localStorage.getItem("dossiersRDC")) || [];
  liste = liste.map(d => { if (d.id === id) d.statut = nouveauStatut; return d; });
  localStorage.setItem("dossiersRDC", JSON.stringify(liste));
  mettreAJourBadgeAdmin();
  chargerDossiersAdmin(document.getElementById("inputRecherche") ? document.getElementById("inputRecherche").value : "");
};
 
window.filtrerCommunes = function() {
  const query = document.getElementById("inputRechercheCommune").value.toLowerCase();
  const cartes = document.querySelectorAll("#listeCommunesContainer .commune-card");
 
  cartes.forEach(carte => {
    const motsCles = carte.getAttribute("data-nom") || "";
    const texteTexte = carte.innerText.toLowerCase();
    if (motsCles.includes(query) || texteTexte.includes(query)) {
      carte.style.display = "block";
    } else {
      carte.style.display = "none";
    }
  });};
