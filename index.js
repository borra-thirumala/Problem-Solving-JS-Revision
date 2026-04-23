//1)Login-> checking username and password

// username="Thiru"
// password="secret"
// if(username="Thiru"){
//     if(password="secret"){
//         alert(`Welcome ${username}`)
//     }
//     else{
//         alert("invalid password")
//     }
// }
// else{
//     alert("invalid username")
// }

//2) dynamic username and password validation using prompt

// let Username = prompt("Enter username:");
// let Password = prompt("Enter password:");
// let username = "Thiru";
// let password = "secret";
// if (Username === username && Password === password) {
//   alert("Welcome user");
// } 
// else if (Username !== username && Password === password) {
//   alert("Invalid username");
// } 
// else if (Username === username && Password !== password) {
//   alert("Invalid password");
// } 
// else {
//   alert("Invalid username or password");
// }

//3)categorizing person based on age
// age=prompt("Enter the age: ")
// if(age>=0 &&  age<=12){
//     alert("Child")
// }
// else if(age>12 && age<=19){
//     alert("Teenager")
// }
// else if(age>=19 && age<=30){
//     alert("youth")
// }
// else if(age>30 && age<=60){
//     alert("old")
// }

//4)grading system
// percentage=prompt("Enter the percantage: ")
// if(percentage>=80){
//     alert("Topper")
// }
// else if(percentage>=65 && percentage<=79){
//     alert("Good work")
// }
// else if(percentage>=50 && percentage<=64){
//     alert("Not bad")
// }
// else if(percentage>=35 && percentage<=49){
//     alert("Need to improve")
// }
// else{
//     alert("Better luck next time")
// }

//5)voting system
// m=prompt("Enter the age male: ")
// f=prompt("Enter the age female: ")

// if(m>=21 && f>=18){
//     alert("congrats u r eligible")
// }
// else if(m>=21 && f<18){
//     alert("female not eligible")
// }
// else{
//     alert("both are eligible")
// }


//6)ticket price
// ticket_price=249
// if(ticket_price>=400){
//     alert("free pop corn and cool drink")
// }
// else if(ticket_price>=250 && ticket_price<400){
//     alert("free cool drink")
// }
// else if(ticket_price<250){
//     alert("you get nothing")
// }

//7)no.of days based on age
// let age=25
// age_in_day=age*365
// leap_year=age%4
// // alert(leap_year)
// alert(age_in_day)

//8)phone
// let amount=25000
// mobile="redmi"
// price=25000

// if(price<=amount && (mobile==="Samsung" || mobile==="apple")){
//     alert("you can buy")
// }
// else if(price>amount){
//     alert("mow budget")
// }
// else{
//     alert("brand not available")
// }

//9)switch statement
//positive or negative number
// let num=5
// switch(true){
//     case 0:
//         console.log("neither positive nor negative")
//         break
//     case (num>0):
//         console.log("positive number")
//         break
//     case (num<0):
//         console.log("negative number")
//     default:
//         console.log("not a number")
// }

//10.weekly days
day=10
// switch(day){
//     case 1:
//         console.log("Sunday")
//         break
//     case 2:
//         console.log("Monday")
//         break
//     case 3:
//         console.log("Tuesday")
//         break
//     case 4:
//         console.log("Wednesday")
//         break
//     case 5:
//         console.log("Thursday")
//         break
//     case 6:
//         console.log("Friday")
//         break
//     case 7:
//         console.log("Saturday")
//         break
//     default:
//         console.log("invalid day")
// }