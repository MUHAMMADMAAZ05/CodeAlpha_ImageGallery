const images = document.querySelectorAll(".gallery img");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

images.forEach((img,index)=>{

    img.addEventListener("click",()=>{

        currentIndex=index;

        lightbox.style.display="flex";

        lightboxImg.src=img.src;
    });
});

closeBtn.addEventListener("click",()=>{

    lightbox.style.display="none";
});

nextBtn.addEventListener("click",()=>{

    currentIndex=(currentIndex+1)%images.length;

    lightboxImg.src=images[currentIndex].src;
});

prevBtn.addEventListener("click",()=>{

    currentIndex=
    (currentIndex-1+images.length)%images.length;

    lightboxImg.src=images[currentIndex].src;
});

function filterImages(category){

    let items=document.querySelectorAll(".image");

    items.forEach(item=>{

        if(category==="all" ||
           item.classList.contains(category))
        {
            item.style.display="block";
        }
        else{
            item.style.display="none";
        }
    });
}