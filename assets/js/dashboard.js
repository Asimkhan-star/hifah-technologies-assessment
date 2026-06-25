document.addEventListener("DOMContentLoaded", () => {

    const tabs = document.querySelectorAll(".tab");

    tabs.forEach(tab => {

        tab.addEventListener("click", () => {

            tabs.forEach(item =>
                item.classList.remove("active-tab")
            );

            tab.classList.add("active-tab");

        });

    });

});