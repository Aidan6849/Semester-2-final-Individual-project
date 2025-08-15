// script.js BY Aidan Mundy


//Grab the theme toggle button by its id from inside  the HTML
const themeBtn = document.getElementById("themeBtn");
const saved = localStorage.getItem("theme"); 
// If the saved theme was on light, turn on light mode when the page loads
if (saved === "light") {
  document.body.classList.remove("dark");
  document.body.classList.add("light");
}
// When you click the theme button, changes between light and dark
// on my webpage you can switch between light and dark
// any time.
// I have my page set in default to dark mode which i have
// set for more comfortable viewing. If your in a bright room
// or outside then the light mode will be easier to see.
themeBtn.addEventListener("click", () => {
  if (document.body.classList.contains("light")) {
    document.body.classList.remove("light");
    document.body.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.remove("dark");
    document.body.classList.add("light");
    localStorage.setItem("theme", "light");
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

//I have a message that shows anyone using my page that it is not
//a real page, you cannot actually send me your info.
const form = document.getElementById("contactForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("formMsg").textContent =
    "Thanks! This demo form doesn’t actually send email.";
  form.reset();
});

