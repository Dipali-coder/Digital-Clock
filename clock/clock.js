function clock(){
    
    let monthName=["January","February","March","April","May","June","July","August","September","October","November","December"];
    let days=["Sunday","Monday","Tuesday","Wedneday","Thursday","Friday","Saturday"];

    let today=new Date();
    document.getElementById('Date').innerHTML=(days[today.getDay()]+" "+
today.getDate()+' '+monthName[today.getMonth()]+' '+today.getFullYear());

let h=today.getHours();
let m=today.getMinutes();
let s=today.getSeconds();
let day=h<11 ? 'AM':'PM';
 h=h<10? '0' +h: h;
 m=m<10? '0' +m: m;
 s=s<10? '0' +s: s;
 document.getElementById('hours').innerHTML=h;
 document.getElementById('min').innerHTML=m;
 document.getElementById('sec').innerHTML=s;

}inter=setInterval(clock,400);