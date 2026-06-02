let num = 0

document.getElementById("output").innerHTML = "Created by Raff"
document.getElementById("number").innerHTML = num

function addNumber()
{
    num += 5
    document.getElementById("number").innerHTML = num
}