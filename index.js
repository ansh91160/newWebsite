
const projectButton = document.querySelector(".project-button");

projectButton.addEventListener("mouseenter" , () => {
    document.body.classList.add("dark-mode");
});

projectButton.addEventListener("mouseleave" , () => {
    document.body.classList.remove("dark-mode");
});

