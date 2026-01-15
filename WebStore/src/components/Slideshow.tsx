//import React from 'react';
import "./Slideshow.css"

let slideIndex = 1;

function preloadImage(url: any){

    const img = new Image();
    img.src = url;
}

const prevImage = () => {
    showSlides(slideIndex -= 1);
};

const nextImage = () => {
    showSlides(slideIndex += 1);
};

function showSlides(n:number) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
    const slide = slides[i] as HTMLElement;
    slide.style.display = "none";
    }
    const slide = slides[slideIndex-1] as HTMLElement;
    slide.style.display = "block";
}

function Slideshow() {  
    return (
        <>

        <div className="slideshow-container">
            <div id="slide1" className="mySlides fade">
                <img className='slideshow_img' src="./../src/assets/Modern-house-with-pool.jpg"></img>
            </div>
            <div className="mySlides fade">
                <img className='slideshow_img' src="./../src/assets/Floating-Deck.jpg"></img> 
            </div>
            <div className="mySlides fade">
                <img className='slideshow_img' src="./../src/assets/House3.jpg"></img> 
            </div>

            <script>showSlides(1);</script>

            <a className="prev" onClick={prevImage}>&#10094;</a>
            <a className="next" onClick={nextImage}>&#10095;</a>
        </div>
        </>
    );


}

export default Slideshow;