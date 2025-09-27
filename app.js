const clock = document.getElementById("clock")

// setInterval( function(){
//     let date = new Date()
//  clock.innerHTML = date.toLocaleTimeString();
    
// } , 1000)


const dateBox = document.getElementById("date")

// setInterval(function(){
//     let dates = new Date()
//     date.innerHTML = dates.toLocaleDateString()
// },1000)



const dateandTimebtn = document.getElementById("showdatetime");

 dateandTimebtn.addEventListener('click' , function (){
setTimeout( function  (){

   setInterval(function(){
    let clocks = new Date();
    clock.innerHTML = clocks.toLocaleTimeString();
    
 let dates = new Date()
    dateBox.innerHTML = dates.toLocaleDateString()
   } , 1000)



}, 1000)
 }  )
















