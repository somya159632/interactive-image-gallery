// ---------- Elements ----------
const filterButtons = document.querySelectorAll(".btn");
const galleryItems = document.querySelectorAll(".grid-item");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");

const closeBtn = document.querySelector(".close-btn");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

let currentIndex = 0;
let visibleImages = [];

// ---------- Visible Images ----------
function updateVisibleImages() {
    visibleImages = Array.from(galleryItems)
        .filter(item => item.style.display !== "none")
        .map(item => item.querySelector("img"));
}

updateVisibleImages();

// ---------- Filter ----------
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".btn.active").classList.remove("active");
        button.classList.add("active");

        const filterValue = button.dataset.filter.toLowerCase();

        galleryItems.forEach(item => {

            const category = item.dataset.value.toLowerCase();

            if (filterValue === "all" || category === filterValue) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }

        });

        updateVisibleImages();

    });

});

// ---------- Show Image ----------
function showImage(index){

    if(index >= visibleImages.length){
        currentIndex = 0;
    }
    else if(index < 0){
        currentIndex = visibleImages.length - 1;
    }
    else{
        currentIndex = index;
    }

    const img = visibleImages[currentIndex];

    lightboxImg.src = img.src;
    lightboxCaption.textContent = img.alt;
}

// ---------- Open Lightbox ----------
galleryItems.forEach(item=>{

    item.addEventListener("click",()=>{

        const img = item.querySelector("img");

        currentIndex = visibleImages.indexOf(img);

        lightbox.style.display = "flex";

        showImage(currentIndex);

    });

});

// ---------- Close ----------
closeBtn.addEventListener("click",()=>{

    lightbox.style.display = "none";

});

// ---------- Next ----------
nextBtn.addEventListener("click",(e)=>{

    e.stopPropagation();

    showImage(currentIndex + 1);

});

// ---------- Previous ----------
prevBtn.addEventListener("click",(e)=>{

    e.stopPropagation();

    showImage(currentIndex - 1);

});

// ---------- Click Outside ----------
lightbox.addEventListener("click",(e)=>{

    if(e.target === lightbox){

        lightbox.style.display = "none";

    }

});

// ---------- Keyboard ----------
document.addEventListener("keydown",(e)=>{

    if(lightbox.style.display === "flex"){

        if(e.key === "ArrowRight"){
            showImage(currentIndex + 1);
        }

        if(e.key === "ArrowLeft"){
            showImage(currentIndex - 1);
        }

        if(e.key === "Escape"){
            lightbox.style.display = "none";
        }

    }

});