
// Mobile Menu 

const menu = document.getElementById("navbarMenu");
const closeBtn = document.getElementById("closeMenu");

closeBtn.addEventListener("click", () => {
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(menu);
    bsCollapse.hide();
});

// Search Button 

const searchBtn = document.getElementById("searchBtn");
const searchWrapper = document.getElementById("searchWrapper");
const closeSearch = document.getElementById("closeSearch");
const searchInput = document.getElementById("searchInput");

searchBtn.addEventListener("click", () => {
    searchWrapper.classList.add("active");
    searchInput.focus();
});

closeSearch.addEventListener("click", () => {
    searchWrapper.classList.remove("active");
    searchInput.value = "";
})