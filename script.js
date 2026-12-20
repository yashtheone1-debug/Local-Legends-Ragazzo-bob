const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
   if (entry.isIntersecting){ entry.target.classList.add("show"); }      });}, { threshold: 0.15});document.querySelectorAll(".hidden").forEach(element => {    observer.observe(element);});
   <script>const observer = new IntersectionObserver((entries) => { entries.forEach(entry => {if (entry.isIntersecting) {entry.target.classList.add("visible");}});}, {threshold: 0.15});document.querySelectorAll(".reveal").forEach(element => {observer.observe(element);});</script>
const toggle = document.getElementById("theme-toggle");