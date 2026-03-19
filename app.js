alert("HELLO😊");
//q1:
var num = 3.4198;
var numb = Math.round(num);
var numbe = Math.floor(num);
var number = Math.ceil(num);
document.write(numb+"<br>");
document.write(numbe+"<br>");
document.write(number+"<br>");

//q2:
var inp = +prompt("ENTER A NEGATIVE NUMBER WITH POINTS PLZ");
document.write("NUMBER: "+inp+"<br>");
document.write("ROUND VALUE "+Math.round(inp)+"<br>");
document.write("FLOOR VALUE "+Math.floor(inp)+"<br>");
document.write("CEIL VALUE "+Math.ceil(inp)+"<br>");

//q3:
var abs = +prompt("ENTER A  NUMBER PLZ");
document.write("NUMBER: "+abs+"<br>");
document.write("THE ABSOLUTE VALUE OF "+abs+" is "+Math.abs(abs)+"<br>");

//q4:
alert("DO YOU WANT A RANDOM DICE VALUE???");
var dices = Math.floor(Math.random() * 6) + 1;
alert("RANDOM DICE VALUE: "+dices);

//q5:
alert("ITS A MATCH BETWEEN PAKISTAN AND INDIA 🔥💀💀");
alert("YOU ARE SUMMONED TO GO AND WIN THE TOSS 😂🐱‍👤");
var choice = prompt("ENTER HEADS OR TAILS");
var coin = Math.floor(Math.random() * 2) + 1;
if(coin === 1){
    alert("ITS HEADS🔑");
} else {
    alert("ITS TAILS🎩");
}
alert("DID YOU WON???😏");

//q6:
alert("RANDOM NUMBER BETWEEN 1 AND 100");
var ran = Math.floor(Math.random() * 100) + 1;
alert("THE RANDOM NUMBER BETWEEN 1 AND 100 IS:"+ran);

//q7:
var j = prompt("ENTER YOUR WEIGHT PLZ IN KILOKGRAMS");
var js = parseFloat(j);
alert("YOUR WEIGHT IS: "+js+" kilograms");