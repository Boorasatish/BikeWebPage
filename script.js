// Dark Light Mode

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        themeBtn.innerHTML = "☀️";
    }else{
        themeBtn.innerHTML = "🌙";
    }

});
const searchInput =
document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

    let searchValue =
    searchInput.value.toLowerCase();

    let cards =
    document.querySelectorAll(".bike-card");

    cards.forEach(card => {

        let bikeName =
        card.dataset.name.toLowerCase();

        if(bikeName.includes(searchValue)){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }

    });

});
const popup = document.getElementById("popup");

const bikeName = document.getElementById("bike-name");
const bikeEngine = document.getElementById("bike-engine");
const bikeMileage = document.getElementById("bike-mileage");
const bikePrice = document.getElementById("bike-price");

const detailButtons =
document.querySelectorAll(".details-btn");

detailButtons.forEach(button => {

    button.addEventListener("click", () => {

        bikeName.textContent =
        button.dataset.name;

        bikeEngine.textContent =
        "Engine: " + button.dataset.engine;

        bikeMileage.textContent =
        "Mileage: " + button.dataset.mileage;

        bikePrice.textContent =
        "Price: " + button.dataset.price;

        popup.style.display = "flex";

    });

});

document
.querySelector(".close-btn")
.addEventListener("click", () => {

    popup.style.display = "none";

});

window.addEventListener("click", (e) => {

    if(e.target === popup){
        popup.style.display = "none";
    }

});