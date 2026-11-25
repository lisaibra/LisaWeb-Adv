var slideIndex=1;


functionshowSlides(n){
    var i;
    var slides = document.getElementsByClassName("slide")

    for(i=0; < slides.length;i++){
        slides[1].style.display.display="none"
    }

    if(n < slides.length){
        slideIndex=1;
    }

    if(n<1){
        slideIndex = slides.length;
    }
    slides[slideIndex-1].style.display = "block";
}

showSlides(1);

function plisSlides(n) {
    slideIndex += n;
    showSlides(slideIndex);
}

setInterval(plusSlides,3000,1);