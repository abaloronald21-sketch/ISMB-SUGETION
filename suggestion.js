const form = document.getElementById("formSuggestion");
const toast = document.getElementById("toast");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    emailjs.send("service_ti17w49", "template_biz9cpc", {

        nom: document.getElementById("nom").value,

        prenom: document.getElementById("prenom").value,

        type: document.getElementById("type").value,

        email: document.getElementById("email").value,

        telephone: document.getElementById("telephone").value,

        categorie: document.getElementById("categorie").value,

        objet: document.getElementById("objet").value,

        message: document.getElementById("message").value

    })

    .then(function () {

        toast.innerHTML = "✅ Votre suggestion a été envoyée avec succès.";

        toast.style.background = "#28a745";

        toast.classList.add("show");

        form.reset();

        setTimeout(function () {

            toast.classList.remove("show");

        }, 4000);

    })

    .catch(function (error) {

        console.log(error);

        toast.innerHTML = "❌ Erreur lors de l'envoi.";

        toast.style.background = "#dc3545";

        toast.classList.add("show");

        setTimeout(function () {

            toast.classList.remove("show");

        }, 4000);

    });

});