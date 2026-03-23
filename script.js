// NAVIGATION
function navigate(page) {
    const transition = document.querySelector(".transition");

    if (transition) {
        transition.classList.add("active");
        setTimeout(() => {
            window.location.href = page;
        }, 500);
    } else {
        window.location.href = page;
    }
}

// LOAD US IMAGES
const usGallery = document.getElementById("usGallery");

if (usGallery) {
    for (let i = 1; i <= 28; i++) {
        const img = document.createElement("img");
        img.src = `images/us${i}.jpeg`;
        usGallery.appendChild(img);
    }
}

// LOAD YOU IMAGES
const youGallery = document.getElementById("youGallery");

if (youGallery) {
    for (let i = 1; i <= 53; i++) {
        const img = document.createElement("img");
        img.src = `images/you${i}.jpeg`;
        youGallery.appendChild(img);
    }
}