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

moodSelector.style.display = "none";
resetMood.style.display = "none";
document.body.classList.remove("show-nav");

thoughtfulBtn.addEventListener("click", () => {
    document.body.className = "thoughtful";
    document.body.classList.add("show-nav");
   moodSelector.style.display = "none";
   resetMood.style.display = "block";
    moodMessage.style.display = "block";

});

inspiredBtn.addEventListener("click", () => {
    document.body.className = "inspired";
    document.body.classList.add("show-nav");
    moodSelector.style.display = "none";
    resetMood.style.display = "block";

moodMessage.style.display = "block";

});

reflectiveBtn.addEventListener("click", () => {

    document.body.className = "reflective";
    document.body.classList.add("show-nav");
    moodSelector.style.display = "none";
    resetMood.style.display = "block";

moodMessage.style.display = "block";

});

motivateBtn.addEventListener("click", () => {

    document.body.className = "motivated";
    document.body.classList.add("show-nav");
    moodSelector.style.display = "none";
    resetMood.style.display = "block";

moodMessage.style.display = "block";
});

peacefulBtn.addEventListener("click", () => {

    document.body.className = "peaceful";
    document.body.classList.add("show-nav");
    moodSelector.style.display = "none";
    resetMood.style.display = "block";

moodMessage.style.display = "block";
});

nextBtn.addEventListener("click", () => {

    introBox.style.display = "none";
    moodSelector.style.display = "flex";
    

});

resetMood.addEventListener("click", () => {

});
resetMood.addEventListener("click", () => {

    document.body.classList.remove("show-nav");

    moodSelector.style.display = "flex";

    resetMood.style.display = "none";

});
