let output = document.getElementById("output");


document.getElementById("clickBtn").onclick = function() {
  output.innerHTML = "<ul> task added</ul>";
};

document.getElementById("dblBtn").onclick = function() {
  output.innerHTML = "task deleted";
};
document.getElementById("hoverText").onmouseover = function() {
  output.innerHTML = "event listener for mouse hovering";
};
