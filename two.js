// //CHAPTER 31 - 34////////////////////////////
// alert("HELLO");
// //q1:
// var data = new Date;
// alert(data);

// //q2:
// var crmont = new Date();
// var months = ["JANUARY" ,"FEBRUARY" ,"MARCH" ,"APRIL" ,"MAY" ,"JUNE" ,"JULY" ,"AUGUST" ,"SEPTEMBER" ,"OCTOBER" ,"NOVEMBER" ,"DECEMBER" ];
// var crmonth = months[crmont.getMonth()];
// alert("wannna know the current month");
// alert("CURRENT MONTH: "+crmonth);

// //q3:
// var days = ["Monday" , "Tuesday" , "Wednesday" , "Thursday" , "Friday" , "Saturday" , "Sunday"]
// var date = new Date;
// var today = days[date.getDay()];
// alert("WANNA KNOW THE DAY???");
// alert("TODAY IS: "+today);
// //q4:
// var days = ["Monday" , "Tuesday" , "Wednesday" , "Thursday" , "Friday" , "Saturday" , "Sunday"]
// var date = new Date;
// var today = days[date.getDay()];
// alert("SO TODAY IS: "+today);
// alert("MEANS 😏");
// if(today === "Saturday" || today === "Sunday"){
//     alert("FUN DAY 🎈🎈");
// } else{
//     alert("WEEK DAYS😒");
// };

// //q5:
// var f = new Date;
// var g = f.getDate();
// var cmo = new Date;
// var monthss = ["JANUARY" ,"FEBRUARY" ,"MARCH" ,"APRIL" ,"MAY" ,"JUNE" ,"JULY" ,"AUGUST" ,"SEPTEMBER" ,"OCTOBER" ,"NOVEMBER" ,"DECEMBER" ];
// var mong = monthss[cmo.getMonth()];
// alert("SO THE CURRENT MONTH IS: " +mong);
// alert("AND THERE'S "+g+ " DAYS PASSED🤔");
// alert("MEANS????");
// if (g < 16){
//     alert("START OF THE MONTH ACTUALLY");
// } else{
//     alert("END OF THE MONTH ACTUALLY ");
// };

// //q6:
// var h = new Date;
// alert("CURRENT DATE" +h);
// var e = new Date("March 1, 2000");
// var d = new Date;
// var ed = d - e;
// var t = ed / (1000 *60);
// alert("MILLISECONDS SINCE MARCH 2000: " +ed );
// alert("MINUTES SINCE MARCH 2000: " +t );

// //q7:
// var f = new Date;
// var r = f.getHours();
// alert("WANNA KNOW IF ITS A.M OR P.M 🤔");
// if(r < 12){
//     alert("ITS A.M");
// } else{
//     alert("ITS P.M");
// };

// //q8:
// var q = new Date("2021, 0, 0");
// alert("THE LAST DATE BEFORE JANUARY 1ST 2021 WAS: "+q.toDateString());

// //q9:
// var k = new Date;
// var qw = new Date("April 24, 2020");
// var kqw = k - qw;
// var dys = kqw / (1000 *60 *60 *24);
// alert("DAYS PASSED SINCE RAMADAN OF 2020: "+Math.floor(dys));
// //q10:
// var l = new Date;
// var o = new Date("JANUARY 1, 2026");
// var lo = l - o ;
// var loto = lo / (1000 * 60);
// alert("CURRENT DATE: "+l);
// alert("THE MINUTES YOU HAVE WASTED SINCE THE START OF THE YEAR ARE:  "+loto+"  🤣");

// //q11:
// var fg = new Date;
// alert("CURRENT DATE: "+fg);
// var fgf = +prompt("HOW MANY HOURS DO YOU WANNA EXTRACT FROM THIS TIME");
// var yt = fg - fgf;
// var ht = yt / (1000 * 60 * 60);
// alert("AFTER YOUR CHOICE OF REMOAL OF HOURS: "+ht);

// //q12:
// var datess = new Date;
// var hj = datess.setFullYear(datess.getFullYear() - 100);
// alert("CURRENT YEAR: "+datess);
// alert("HUNDRED YEARS SINCE THIS DATE IT WAS: "+hj);

// //q13:
// var ino = +prompt("ENTER YOUR AGE PLZ");
// var kj = new Date(2026);
// var kjh = kj - ino;
// alert("I THINK YOU ARE BORN IN : "+kjh);

//q14:
document.write("<h1>K-ELECTRIC BILL</h1><br><br>");
var name = prompt("PLZ ENTER YOUR NAME");
var units = prompt("PLZ ENTER THE UNITS ");
document.write("CUSTOMER NAME: "+name+"<br>");
document.write("CHARGES UNITS: "+units+"<br>");
var ff = new Date;
var gg = ff.getDate();
var cmon = new Date;
var monthsss = ["JANUARY" ,"FEBRUARY" ,"MARCH" ,"APRIL" ,"MAY" ,"JUNE" ,"JULY" ,"AUGUST" ,"SEPTEMBER" ,"OCTOBER" ,"NOVEMBER" ,"DECEMBER" ];
var mongh = monthsss[cmon.getMonth()];
document.write("CURRENT MONTH: "+mongh+"<br>");
var pu = 16;
document.write("CHARGES PER UNIT: "+pu+"<br>");
var karak = units * pu;
document.write("<br>");
document.write("NET AMOUNT PAYABLE (WITHIN DUE DATE):" +karak+"<br>");
var surcharge = 1000;
document.write("LATE PAYMENT SURCHARGE: "+surcharge+"<br>");
var gross = karak + surcharge;
document.write("GROSS AMOUNT PAYMENT AFTER DUE DATE (ADDED SURCHARGE): "+gross+"<br>");
document.write("LAST MONTH: DECEMBER");