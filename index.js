let btn = document.querySelector("button");
let h1 = document.querySelector("h1");
let pro = document.querySelector(".down");
let time = document.querySelector(".time");
let outer = document.querySelector(".outer");

time.style.display = "none";
let grow = 0;
btn.addEventListener("click", function () {
  let num = 50 + Math.floor(Math.random() * 50);
  time.style.display = "block";
  btn.style.pointerEvents = "none";
  let int = setInterval(() => {
    grow++;
    h1.innerHTML = grow + "%";
    pro.style.width = grow + "%";
    time.innerHTML = `Estimate time for download   `;
    let span = document.createElement("span");
    span.innerHTML = num / 10 + " sec";
    span.style.fontSize = "20px";
    time.appendChild(span);
    span.style.fontWeight = "600";
  }, num);

  setTimeout(() => {
    clearInterval(int);
    btn.innerHTML = "downloaded";
    btn.style.opacity = 0.5;
  }, num * 100);
});
