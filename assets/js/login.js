document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector(".login-form");

    if(form){

        form.addEventListener("submit", (e) => {

            e.preventDefault();

            window.location.href = "pages/dashboard.html";

        });

    }

});