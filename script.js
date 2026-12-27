
const enterButton = document.getElementById("enterButton");
const welcome = document.getElementById("welcome");
const categories = document.getElementById("categories");

enterButton.addEventListener("click", () => {
  welcome.hidden = true;
  categories.hidden = false;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
