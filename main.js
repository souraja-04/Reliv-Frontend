const pressure = document.getElementsByClassName("pressure");
const preResult = document.querySelector(".pre-result");

setInterval(() => {
    pressure[0].classList.remove("hide");
    pressure[1].classList.remove("hide");
    preResult.classList.add("hide");
}, 5000);
const proceedBtn = document.getElementById('proceedBtn');
const popupOverlay = document.getElementById('popupOverlay');

if (proceedBtn && popupOverlay) {
    proceedBtn.addEventListener('click', function () {
        popupOverlay.classList.add('hidden');
    });
}