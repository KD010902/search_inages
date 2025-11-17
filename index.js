const accessKey = "D_b6vltr-XXbri3xsszzHXKj4scx_dmJ3syyFRn2BFg"
// const accessKey = "API_KEY_HERE" // Replace with your Unsplash API key

const fromEl = document.querySelector("form")
// searchInputEL đã đúng vì HTML đã được sửa id="search-input"
const searchInputEL = document.getElementById("search-input") 
const searchResultsEl = document.querySelector(".search-results")
const showMoreButton = document.getElementById("show-more-button")
let inputData = "";
let page = 1;

async function searchImages() {
    inputData = searchInputEL.value;

    // ĐÃ SỬA LỖI URL: Sử dụng biến 'page' cho tham số 'page' 
    // và chỉ có một tham số 'query' cho 'inputData'
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;
    
    console.log(url);
    const response = await fetch(url);
    const data = await response.json();
    
    // Nếu là trang đầu tiên (tìm kiếm mới), xóa kết quả cũ
    if (page === 1) {
        searchResultsEl.innerHTML = ""; 
    }
    
    const results = data.results;
    
    results.map((result) => {
        const imageWrapper = document.createElement("div"); // Đổi tên biến cho nhất quán: imageWraper -> imageWrapper
        imageWrapper.classList.add("search-result");
        
        const image = document.createElement("img");
        image.src = result.urls.small;
        image.alt = result.alt_description;
        
        const imageLink = document.createElement("a");
        imageLink.href = result.links.html;
        imageLink.target = "_blank";
        imageLink.textContent = result.alt_description;
        
        imageWrapper.appendChild(image);
        imageWrapper.appendChild(imageLink);
        searchResultsEl.appendChild(imageWrapper);
    })
    
    page++
    
    if (page > 1) {
        // ĐÃ SỬA LỖI: Thêm dấu ngoặc kép cho giá trị CSS
        showMoreButton.style.display = "block"; 
    }
    
    console.log(results);
}

fromEl.addEventListener("submit", (event) => {
    event.preventDefault();
    page = 1; // Luôn reset về trang 1 khi tìm kiếm mới
    searchImages();
})

// THÊM: Event listener cho nút Show more
showMoreButton.addEventListener("click", () => {
    searchImages(); // Gọi lại hàm searchImages để tải trang tiếp theo (page đã được tăng)
})