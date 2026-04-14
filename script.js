let currentPage = 1;
let currentQuery = "";

const apiKey = "YOUR_UNSPLASH_KEY"; // put your key here

function searchImages(newSearch = true) {
    const searchInput = document.getElementById("searchInput");
    const query = searchInput.value.trim();

    if (query === "") {
        alert("Please enter a search term.");
        return;
    }

    if (newSearch) {
        currentPage = 1;
        currentQuery = query;
        document.getElementById("imageContainer").innerHTML = "";
    }

    const apiUrl = `https://api.unsplash.com/search/photos?query=${currentQuery}&page=${currentPage}&per_page=12&client_id=${apiKey}`;

    fetch(apiUrl)
        .then((response) => response.json())
        .then((data) => {
            displayImages(data.results);

            const buttonContainer = document.querySelector(".button-container");
            buttonContainer.style.display = "block";

            if (data.results.length === 0) {
                buttonContainer.style.display = "none";
                alert("No images found!");
            }
        })
        .catch((error) => console.error("Error fetching images:", error));
}

function displayImages(images) {
    const imageContainer = document.getElementById("imageContainer");

    images.forEach((image) => {
        const imgElement = document.createElement("img");
        imgElement.src = image.urls.small;
        imgElement.alt = image.alt_description || "Unsplash Image";

        const cardElement = document.createElement("div");
        cardElement.classList.add("image-card");
        cardElement.appendChild(imgElement);

        imageContainer.appendChild(cardElement);
    });

    currentPage++;
}

document.addEventListener("DOMContentLoaded", function () {
    document.querySelector(".button-container").style.display = "none";
});

function showMore() {
    searchImages(false);
}