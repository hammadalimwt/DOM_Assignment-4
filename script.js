// Task 1 Start
let para1 = document.querySelector("#para1");
let addHighlightBtn = document.querySelector("#addHighlightBtn");

function highlight() {
    para1.classList.add("highlight")
}
// Task 1 End

// Task 2 Start
let removeHighlightBtn = document.querySelector("#removeHighlightBtn");
function removeHighlight() {
    para1.classList.remove("highlight")
}
// Task 2 End

// Task 3 Start
let toggleHighlightBtn = document.querySelector("#toggleHighlightBtn");
function toggleHighlight() {
    para1.classList.toggle("highlight")
}
// Task 3 End

// Task 4 Start
let checkClassBtn = document.querySelector("#checkClassBtn");
function checkClass() {
    
    if (para1.classList.contains("highlight")) {
        alert("Class exist")
    } else {
        para1.classList.remove("highlight")
        alert("Class not exist")
    }
}
// Task 4 End

// Task 5 Start
let buyNowBtn = document.querySelector("#buyBtn");

function buyNow() {
    buyNowBtn.classList.toggle("active-btn")
}
// Task 5 End

// Task 6 Start
let darkModeBtn = document.querySelector("#darkModeBtn");
let body = document.querySelector("body");

function darkMode() {
    body.classList.toggle("dark-mode")
}
// Task 6 End