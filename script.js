function openNav() {
    document.getElementById("mySidebar").style.width = "250px";
    document.getElementById("main").style.marginLeft = "250px";
    document.querySelector(".openbtn").style.display = "none";
}

function closeNav() {
    document.getElementById("mySidebar").style.width = "0";
    document.getElementById("main").style.marginLeft = "0";
    document.querySelector(".openbtn").style.display = "block";
}

document.addEventListener('DOMContentLoaded', (event) => {
    if (document.getElementById("mySidebar").style.width === "0px" || document.getElementById("mySidebar").style.width === "") {
        document.querySelector(".openbtn").style.display = "block";
    }
});