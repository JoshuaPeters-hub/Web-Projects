// Get the DOM elements and initialize the game 
const wrapper = document.querySelector(".sub-container"),
    carousel = document.querySelector(".carousel"),
    images = document.querySelectorAll("img"),
    buttons = document.querySelectorAll(".button");
    navbuttons = document.querySelectorAll(".btn");

    let imageIndex = 0,
    intervalId;

// Start automatic image slider
const autoSlide = () => { 
    // Start the slideshow by calling slideImage() every 2 seconds
    intervalId = setInterval(() => slideImage(++imageIndex), 2000);
};

// autoSlide();

// Updates carousel display
const slideImage = () => {
    console.log(imageIndex);

    imageIndex = imageIndex === images.length ? 0 : imageIndex < 0 ? images.length - 1 : imageIndex;

    carousel.style.transform = `translate(-${imageIndex * 100}%)`;
}

// Function that update the carousel display to show next or previous image
const updateClick = (e) => {
    // Stop the auto transition
    clearInterval(intervalId);
    // Calculate updated image based on button clicked
    imageIndex += e.target.id === "right" ? 1 : -1;
    slideImage(imageIndex);
    // Restart the slideshow
    autoSlide();
}

const updatePicture = (e) => {
    console.log(e.target.id);
    // Stop the auto transition
    clearInterval(intervalId);

    // Calculate updated image based on button clicked
    imageIndex = e.target.id === "0" ? 0 : e.target.id === "1" ? 1 : e.target.id === "2" ? 2 : 3;
    slideImage(imageIndex);

    // Restart the slideshow
    autoSlide();
}

// Add event listener for the lower navigation buttons
navbuttons.forEach(navbuttons => navbuttons.addEventListener("click", updatePicture));

// Add event listener to the navigation buttons
buttons.forEach(button => button.addEventListener("click", updateClick));

// Add mouseover event listener to wrapper element to stop auto sliding 
// wrapper.addEventListener("mouseover", () => clearInterval(intervalId));

// Add mouseover event listener to wrapper element to start auto sliding again
// wrapper.addEventListener("mouseleave", autoSlide);