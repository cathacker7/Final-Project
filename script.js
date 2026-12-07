moodSelector.style.display = "none";
resetMood.style = "none";

resetMood.style.display = "none";

const reflectiveBtn =
document.getElementById("reflectiveBtn");

const thoughtfulBtn =
document.getElementById("thoughtfulBtn");


const inspiredBtn =
document.getElementById("inspiredBtn");

const moodMessage =
document.getElementById("moodMessage");

const motivateBtn =
document.getElementById("motivateBtn");

const peacefulBtn =
document.getElementById("peacefulBtn");

const introBox =
document.getElementById("introBox");

const nextBtn =
document.getElementById("nextBtn");

const moodSelector =
document.querySelector(".mood-selector");

const resetMood =
document.getElementById("resetMood");



thoughtfulBtn.addEventListener("click", () => {
    document.body.className = "thoughtful";
    document.body.classList.add("show-nav");
   moodSelector.style.display = "none";
   resetMood.style.display = "none";

moodMessage.style.display = "none";

resetMood.style.display = "block";

});

inspiredBtn.addEventListener("click", () => {
    document.body.className = "inspired";
    document.body.classList.add("show-nav");
    moodSelector.style.display = "none";
    resetMood.style.display = "none";

moodMessage.style.display = "none";

resetMood.style.display = "block";

});

reflectiveBtn.addEventListener("click", () => {

    document.body.className = "reflective";
    document.body.classList.add("show-nav");
    moodSelector.style.display = "none";
    resetMood.style.display = "none";

moodMessage.style.display = "none";

resetMood.style.display = "block";
    moodMessage.textContent =
        "Take a breath. Some thoughts deserve a little more space.";

});

motivateBtn.addEventListener("click", () => {

    document.body.className = "motivated";
    document.body.classList.add("show-nav");
    moodSelector.style.display = "none";
    resetMood.style.display = "none";

moodMessage.style.display = "none";

resetMood.style.display = "block";
    moodMessage.textContent =
        "Your next idea could be your best one yet.";

});

peacefulBtn.addEventListener("click", () => {

    document.body.className = "peaceful";
    document.body.classList.add("show-nav");
    moodSelector.style.display = "none";
    resetMood.style.display = "none";

moodMessage.style.display = "none";

resetMood.style.display = "block";

    moodMessage.textContent =
        "There is beauty in slowing down.";

});

nextBtn.addEventListener("click", () => {

    introBox.style.display = "none";
moodSelector.style.display = "flex";
    

});

document.body.classList.add("show-nav");
resetMood.addEventListener("click", () => {

});
resetMood.addEventListener("click", () => {

    document.body.classList.remove("show-nav");

    moodSelector.style.display = "flex";

    resetMood.style.display = "none";

});
