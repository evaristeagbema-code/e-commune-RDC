
// RECUPERATION DES ELEMENTS HTML
 
const password = document.getElementById("password");
const progress = document.getElementById("strengthProgress");
const strengthText = document.getElementById("strengthText");
const togglePassword = document.getElementById("togglePassword");
 
// VERIFICATION DE LA FORCE DU MOT DE PASSE
 
password.addEventListener("input", function () {
    const value = password.value;
    let score = 0;
 
    // LES DIFFERENTES REGLES
 
    const hasLength = value.length >= 8;
    const hasUpper = /[A-Z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const hasSpecial = /[^A-Za-z0-9]/.test(value);
 
    // MISE A JOUR DES REGLES
 
    updateRule("ruleLength", hasLength);
    updateRule("ruleUpper", hasUpper);
    updateRule("ruleNumber", hasNumber);
    updateRule("ruleSpecial", hasSpecial);
 
    // CALCUL DU SCORE
 
    if (hasLength) score++;
    if (hasUpper) score++;
    if (hasNumber) score++;
    if (hasSpecial) score++;
 
    // EVALUATION DE LA FORCE
 
    if (value.length === 0) {
        progress.style.width = "0%";
        progress.style.backgroundColor = "#e9edf3";
        strengthText.textContent = "Sécurité du mot de passe";
    }
    else if (score <= 1) {
        progress.style.width = "25%";
        progress.style.backgroundColor = "#e53935";
        strengthText.textContent = "Mot de passe faible";
    }
    else if (score === 2) {
        progress.style.width = "50%";
        progress.style.backgroundColor = "#ff9800";
        strengthText.textContent = "Mot de passe moyen";
    }
    else if (score === 3) {
        progress.style.width = "75%";
        progress.style.backgroundColor = "#2196f3";
        strengthText.textContent = "Mot de passe bon";
    }
    else {
        progress.style.width = "100%";
        progress.style.backgroundColor = "#16a36a";
        strengthText.textContent = "Mot de passe fort";
    }
});
 
// FONCTION POUR METTRE A JOUR LES REGLES
 
function updateRule(id, condition) {
    const rule = document.getElementById(id);
 
    if (condition) {
        rule.classList.add("valid");
        rule.textContent = "✓ " + rule.textContent.substring(2);
    }
    else {
        rule.classList.remove("valid");
        rule.textContent = "✗ " + rule.textContent.substring(2);
    }
}
 
// AFFICHER OU MASQUER LE MOT DE PASSE
 
togglePassword.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "🙈";
        togglePassword.setAttribute(
            "aria-label",
            "Masquer le mot de passe"
        );
    }
    else {
        password.type = "password";
        togglePassword.textContent = "👁";
        togglePassword.setAttribute(
            "aria-label",
            "Afficher le mot de passe"
        );
    }
});
 
// VERIFICATION AVANT ENVOI
 
const form = document.getElementById("inscriptionForm");
const message = document.getElementById("message");
 
form.addEventListener("submit", function (event) {
    event.preventDefault();
 
    const value = password.value;
 
    const strongPassword =
        value.length >= 8 &&
        /[A-Z]/.test(value) &&
        /[0-9]/.test(value) &&
        /[^A-Za-z0-9]/.test(value);
 
    if (!strongPassword) {
        message.textContent =
            "Veuillez choisir un mot de passe fort.";
        message.className = "error";
        password.focus();
        return;
    }
 
    message.textContent =
        "Formulaire validé avec succès !";
    message.className = "success";
});


