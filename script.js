
const book = document.getElementById("book");

const pages = document.querySelectorAll(".page");

const nextButton = document.getElementById("nextButton");
const prevButton = document.getElementById("prevButton");
const startButton = document.getElementById("startButton");

const pageCounter = document.getElementById("pageCounter");

let currentPage = 0;

const totalPages = pages.length;


// SET PAGE STACK ORDER

pages.forEach((page, index) => {
    page.style.zIndex = totalPages - index;
});


// UPDATE CONTROLS

function updateControls() {

    prevButton.disabled = currentPage === 0;

    nextButton.disabled = currentPage === totalPages;

    if (currentPage === 0) {
        pageCounter.textContent = "Cover";
    } else if (currentPage === totalPages) {
        pageCounter.textContent = "Finished ♡";
    } else {
        pageCounter.textContent =
            `Page ${currentPage} / ${totalPages}`;
    }

}


// NEXT PAGE

function nextPage() {

    if (currentPage >= totalPages) return;

    pages[currentPage].classList.add("flipped");

    currentPage++;

    updateControls();

}


// PREVIOUS PAGE

function previousPage() {

    if (currentPage <= 0) return;

    currentPage--;

    pages[currentPage].classList.remove("flipped");

    updateControls();

}


// BUTTON EVENTS

nextButton.addEventListener("click", nextPage);

prevButton.addEventListener("click", previousPage);


// OPEN BOOK

startButton.addEventListener("click", nextPage);


// INITIALIZE

updateControls();
