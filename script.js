const ulTag = document.querySelector("ul");
const sliderTag = document.querySelector(".slider");
const photoTag = document.getElementById("photo");
const tabs = ["home","services","about us","contact us","login"];
const photoArray = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNxJSUIUcV0H9AGuPrSc_8p0Fbvk5pT1ap7A&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaNDfw0c0tE1xbjvQLAqXgPxqSMdM1cVdneQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu4YyzNMwIQQWJxMEXEmQ1dS-7i8dFpOmkkg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScIuFUfnPHbJEwSw3yo_nMKMlVwwIsY2nRyA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUmyZPQJf0v9t3fyd4ts9bchyMZQVjVq659g&s",
];

myFunction = (event) => {
    const clickedTabId = event.target.id;
    const clickedLiTag = document.getElementById(clickedTabId);

    const clickedLiTagWidth = clickedLiTag.offsetWidth;
    const clickedLiTagOffsetLeft = clickedLiTag.offsetLeft;

    sliderTag.style.width = clickedLiTagWidth + "px";
    sliderTag.style.transform = `translateX(${clickedLiTagOffsetLeft}px)`

    photoTag.src = photoArray[clickedTabId];
};

for (let i = 0; i < tabs.length; i++) {
    const liTag = document.createElement("li");// liTagကို အသစ်တည်ဆောက်မယ်
    liTag.append(tabs[i].toUpperCase());// liTagထဲကို appendလုပ်မယ် စာလုံးကြီးမယ်
    liTag.id = i;// idကို ယူမယ်
    liTag.addEventListener("click",myFunction);// click နိပ်ရင် myFunction ကို runမယ်
    ulTag.append(liTag);// ပြီးရင် အဲ့ဒီ liTagကို ulTag ထဲ appendလုပ်မယ်

    if (i === 0) {
        sliderTag.style.width = liTag.offsetWidth + "px";

        photoTag.src = photoArray[0];
    }
}

