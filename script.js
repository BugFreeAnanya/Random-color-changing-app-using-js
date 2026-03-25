function changeColor() {
    var colors = ["red", "blue", "green", "yellow", "pink", "orange", "brown"];
    var index = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = color[index]
}
changeColor()