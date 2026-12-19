
document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".minecardbutton").forEach(button => {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            const message = "Hello Jerijoy Freshpoint, I would like to make an enquiry about your products and services.";

            const whatsappURL =
                `https://wa.me/233556064674?text=${encodeURIComponent(message)}`;

            window.open(whatsappURL, "_blank");

        });

    });

});
