const header = document.getElementById("header"); 
 
window.addEventListener("scroll", () => { 
    if (window.scrollY > 50) { 
        header.classList.add("scrolled"); 
    } else { 
        header.classList.remove("scrolled"); 
    } 
}); 

const scrollTopButton = document.createElement("button");
scrollTopButton.classList.add("scroll-top-btn");
scrollTopButton.innerHTML = "↑";
document.body.appendChild(scrollTopButton);

scrollTopButton.onclick = function () {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
};

const carouselElement = document.querySelector('#reviewsCarousel');
const carousel = new bootstrap.Carousel(carouselElement, {
    interval: 3000, 
    ride: 'carousel'
});

carouselElement.addEventListener('slide.bs.carousel', (event) => {
    console.log('Slide change started: from', event.from, 'to', event.to);
});

function toggleExtraContent(resortId) {
    const extraContent = document.getElementById(resortId);
    if (extraContent.style.display === "none") {
        extraContent.style.display = "block";
    } else {
        extraContent.style.display = "none";
    }
}

document.getElementById('moreButton').addEventListener('click', function() {
    var moreDestinations = document.querySelectorAll('.more-destinations');
    moreDestinations.forEach(function(card) {
        card.style.display = card.style.display === 'none' ? 'block' : 'none';
    });
    
    if (moreDestinations[0].style.display === 'none') {
        this.textContent = 'More';
    } else {
        this.textContent = 'Less';
    }
});

document.querySelectorAll('.read-more').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        alert('Read more functionality coming soon!');
    });
});

function toggleMenu() {
    const menu = document.querySelector('.menu');
    menu.classList.toggle('show');
}

let currentIndex = 0;

function showSlide(index) {
    const slides = document.querySelectorAll('.carousel-item');
    const totalSlides = slides.length;

    currentIndex = (index + totalSlides) % totalSlides;

    const offset = -currentIndex * 100;
    document.querySelector('.carousel-wrapper').style.transform = `translateX(${offset}%)`;
}

function nextSlide() {
    showSlide(currentIndex + 1);
}

function prevSlide() {
    showSlide(currentIndex - 1);
}

let index = 0;

function moveSlide(direction) {
    const slides = document.querySelectorAll('.slider-item');
    const totalSlides = slides.length;
    
    index = (index + direction + totalSlides) % totalSlides; 
    
    const offset = -index * 100; 
    document.querySelector('.slider-wrapper').style.transform = `translateX(${offset}%)`;
}
function toggleMenu() {
    const menu = document.querySelector('.menu');
    menu.classList.toggle('active');
}
document.addEventListener("DOMContentLoaded", () => {
    const wrapper = document.querySelector('.slider-wrapper');
    const slides = wrapper.children;
    const slideWidth = slides[0].offsetWidth + 20; 

    let offset = 0;

    function autoSlide() {
        offset -= 2; 
        if (Math.abs(offset) >= slideWidth * slides.length / 2) {
            offset = 0; 
        }
        wrapper.style.transform = `translateX(${offset}px)`;
        requestAnimationFrame(autoSlide);
    }

    autoSlide();
});
