
const img = document.getElementById("profilePic");

img.addEventListener("click", () => {
    const currentWidth = img.clientWidth;
    img.style.width = currentWidth * 1.10 + "px";
    img.style.height = currentWidth * 1.10 + "px";
});


const listItems = document.querySelectorAll("#infoList li");

listItems.forEach(item => {
    item.addEventListener("mouseover", () => {
        item.style.fontWeight = "bold";
        item.style.color = "#83138dff"; 
    });

    item.addEventListener("mouseout", () => {
        item.style.fontWeight = "normal";
        item.style.color = "black";
    });
});
