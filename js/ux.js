document.addEventListener("DOMContentLoaded", function() {
    let mybutton = document.getElementById("backToTop");

    window.onscroll = function() {
        if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
            mybutton.style.display = "block";
        } else {
            mybutton.style.display = "none";
        }
    };
});

function topFunction() {
    window.scrollTo({top: 0, behavior: 'smooth'});
}