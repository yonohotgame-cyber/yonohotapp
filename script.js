document.addEventListener("DOMContentLoaded", function() {
    console.log("YonoHot website loaded successfully.");

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(btn => {
        btn.addEventListener("click", function() {
            alert("You are being redirected to the official YonoHot website.");
        });
    });
});