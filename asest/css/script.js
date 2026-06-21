const firstImage = URL("./asest/images/01-2-450x572.jpg");
const secondImage = URL("./asest/images/01-450x572.jpg");

function changeImage() {
    
    const mainImage = document.getElementById('mainImage');
    
    
    mainImage.style.opacity = 0;
    
    // Change to second image
    setTimeout(() => {
        mainImage.src = secondImage;
        mainImage.style.opacity = 1;
    }, 50);
}

function resetImage() {
    // Get the image element by ID
    const mainImage = document.getElementById('mainImage');
    
    // Quick fade out
    mainImage.style.opacity = 0;
    
    // Change back to first image
    setTimeout(() => {
        mainImage.src = firstImage;
        mainImage.style.opacity = 1;
    }, 50);
}



