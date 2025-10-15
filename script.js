// Selecting the hamburger menu and the navigation menu
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

// Adding a click event listener to the hamburger menu
hamburger.addEventListener("click", () => {
    // Toggle the 'active' class on both the hamburger and the nav menu
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Optional: Close the menu when a link is clicked
document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));
// =================================================================== //
// ================= SCRIPT FOR LIST PROPERTY PAGE =================== //
// =================================================================== //

// Check if we are on the List Property page before running the script
const listingForm = document.getElementById('listing-form');

if (listingForm) {
    const imageInput = document.getElementById('property-images');
    const imagePreviews = document.getElementById('image-previews');
    const MAX_IMAGES = 5;
    let selectedFiles = [];

    imageInput.addEventListener('change', (event) => {
        const files = Array.from(event.target.files);
        
        // Add new files to our array, respecting the limit
        files.forEach(file => {
            if (selectedFiles.length < MAX_IMAGES) {
                selectedFiles.push(file);
            }
        });
        
        // Update the input's files property (requires DataTransfer)
        updateInputFiles();
        renderImagePreviews();
    });

    function renderImagePreviews() {
        imagePreviews.innerHTML = ''; // Clear existing previews
        
        selectedFiles.forEach((file, index) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                const previewContainer = document.createElement('div');
                previewContainer.className = 'preview-image-container';

                const img = document.createElement('img');
                img.src = e.target.result;
                img.className = 'preview-image';
                
                const removeBtn = document.createElement('button');
                removeBtn.className = 'remove-image-btn';
                removeBtn.innerHTML = '&times;';
                removeBtn.type = 'button'; // Prevent form submission
                removeBtn.onclick = () => {
                    removeImage(index);
                };

                previewContainer.appendChild(img);
                previewContainer.appendChild(removeBtn);
                imagePreviews.appendChild(previewContainer);
            };

            reader.readAsDataURL(file);
        });
    }

    function removeImage(indexToRemove) {
        selectedFiles.splice(indexToRemove, 1);
        updateInputFiles();
        renderImagePreviews();
    }
    
    function updateInputFiles() {
        const dataTransfer = new DataTransfer();
        selectedFiles.forEach(file => {
            dataTransfer.items.add(file);
        });
        imageInput.files = dataTransfer.files;
    }
    
    listingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Property submitted for review! (This is a demo)');
        listingForm.reset();
        selectedFiles = [];
        renderImagePreviews();
    });
}