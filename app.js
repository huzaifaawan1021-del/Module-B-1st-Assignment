// Assignment No # 1st : Module B Javascript Basics ..

// Question No #1
// let sub_1 = +prompt("enter your marks in English subject?")
// let sub_2 = +prompt("enter your marks in Maths subject?")
// if (isNaN(sub_1) || isNaN(sub_2) ) {
//   alert("Please enter a valid number! ")
// }else
//     if (sub_1 >= 0 && sub_1 <= 100 && sub_2 >= 0 && sub_2 <= 100){
//        let averag = (sub_1 + sub_2) / 2
//         if (sub_1 < 40 || sub_2 < 40) {
//         alert("you are failed")
//     } else if (sub_1 > 85 && sub_2 > 85) {
//         alert("Outstanding Performance")
//     } else if (averag >= 75) {
//         alert("Excellent")
//     } else if (averag >= 60) {
//         alert("Good")
//     } else if (averag >= 50) {
//         alert("Pass")
//     } else {
//         alert("Failed!")
//     }  
// } else{
//  alert("Please enter the range b/w o to 100")
// }   

// Question No # 2 
// let user_name = prompt("Enter your user name?").toLowerCase()
// let st_Uername = "Huzaifa".toLowerCase();
// let st_Userpass = 123456 ;

// if (user_name !== st_Uername){
//     alert("User name is Incorrect!")
// } else{
//     let log = false ; 
//     for (let i = 1 ; i <= 3; i++){
//         let user_pass = +prompt("Enter your user Password?")
//         if (user_pass === st_Userpass){
//             if (i === 1){
//                 alert("login Succesfull! Welcome Back..")
//             } else{
//                 alert("Login Succesful!")
//             }
//             log = true ;
//             break;
//         }else{
//           if (i < 3){
//             alert("Incorrect Password!")
//           }
//         } 
//     }
//     if (!log){
//         alert("Too many Attempts!")
//     }
// }

// Question No # 3
// let products = [
//   { name: "Lenovo", price: 3001 },
//   { name: "Samsung", price: 5000 },
//   { name: "Oppo", price: 1200 },
//   { name: "iPhone", price: 9400 }
// ];

// let product = prompt("enter the product your want to buy?")
// let found = false;
// let totalBill = 1000 ; 

// for (let i = 0; i < products.length; i++){

//         if (product.toLowerCase() == products[i].name.toLowerCase()){

//                 found = true;

//                 alert("product is availible!")

//                 let Price = products[i].price

//                 // console.log(Price);

//                 let final_bill =  totalBill + Price ;

//                if (Price > 4000){

//                         alert("Premium Product Selected")

//                 }
//                  if (final_bill > 5000){

//                         let dis5 = final_bill * 15 / 100 ;

//                         alert(` After 15% discount : ${ final_bill-dis5}  PKR`);
        
//                 } else if (final_bill > 3000){

//                         let dis3 = final_bill * 10 / 100 ;

//                         alert(` After 10% discount :  ${ final_bill-dis3} PKR`);
                        
//                 }  else{
                        
//                     alert("Your Final Bill without any discount : " + final_bill + "PKR" )

//                 }


//                 break;
//         }
// }
// if (!found){
//                 alert("product not availible")
// }

// Question No #4 :
// let user_Comp = +prompt("Enter your today working hours in our company?")
// if (user_Comp > 0 && user_Comp <= 24){
//       if (user_Comp >= 8 && user_Comp <= 10){
//         alert("You completed a full working day.")
//       } else if (user_Comp > 10 ){
//         alert(" Your overtime Detected.")
//       } else if (user_Comp >= 4 && user_Comp < 8){
//         alert("You marked as partially present.")
//       } else {
//         alert("You marked as absent.")
//       }
// } else{
//     alert("Enter working hour in between 0 to 24 !")
// }

// Question No # 5
// let web_Pass = prompt("enter your secure password?")
// let web_len = web_Pass.length ;
// if (web_len < 6){
//             alert("Weak Password!")
//  } else 

//     if (web_len >= 6){

//         let arr = web_Pass.split("")
      
//         let numb = arr.some(num=>
//           (num >= "0" && num <= "9")
//         )

//         let letter = arr.some(lett=>
//           (lett >= "a" && lett <= "z" || lett >= "A" && lett <= "Z")
//         )

//         if (web_Pass.includes("123")){
//             alert("Avoid common patterns")
//         }

//         else if(numb && letter){
//             alert("Strong Password!")
//         } else if(numb || letter){
//             alert("Medium Password!")
//         }
//         // console.log(arr);
//  }

// Question No # 6 
// let user_Deposit = +prompt("Enter Your Deposit amout?")
// let user_Balance = 5000;
// let update = user_Deposit + user_Balance;
// if (user_Deposit > 0) {
//     if (update >= 100000) {
//         alert(update + " " + "High Account Balance")
//     }
//     else if (user_Deposit > 20000) {
//         alert(update + " " + "Large Deposit Amount!")
//     } else {
//         alert("Your Balance is" + " " + update)
//     }
// } else {
//     alert("Invalid!")
// }


// Question No #7
// let user_Atttendence = +prompt("Enter you present days in our school out of 30 days ?")
// let days = 30 ;
// if (user_Atttendence > 0 && user_Atttendence <= 30){
//   let per = (user_Atttendence / days)*100
//   if(per == 100){
//     alert("Perfect Attendance")
//   }
//   else if (per >= 75){
//     alert("Eligible!")
//   } else if (per >= 50){
//     alert("Warning!")
//   } else if (per < 50){
//     alert("Not  Eligible!")
//   }
// } else{
//     alert("Invalid Error!")
// }


// Question No# 08
// let Products = [
//   { Name: "Lenovo", Price: 50000 },
//   { Name: "Samsung", Price: 52000 },
//   { Name: "Oppo", Price: 26300 },
//   { Name: "iPhone", Price: 19999 }
// ];
// let user_sel_mob = prompt("Enter the of mobile phone in which your are interested ? ").toLowerCase()
// let itemCheck = false;

// for (let i = 0 ; i < Products.length; i++){
// if (Products[i].Name.toLowerCase() ==  user_sel_mob){
//         console.log(Products[i].Name.toLowerCase());
//         let price = Products[i].Price
//         alert(`The item you selected ${user_sel_mob} its price will be ${price}`)
//        let  array1 = Products[0].Name.toLowerCase();       
//         if (user_sel_mob == array1){
//                 alert(`${user_sel_mob} is Our Top-Selling Brand!`)
//         }
//         if (price > 50000){
//                 alert(`${user_sel_mob} is High-End Device!`)
//         } else if (price > 20000 && price < 50000){
//                 alert(`${user_sel_mob} is Mid-Range Devive!`)
//         } else{
//                 alert(`${user_sel_mob} is Budget-Device!`)
//         }
//         itemCheck = true
// } 
// }
// if (!itemCheck){
//         alert(`${user_sel_mob} Brand not available`)
// }

// for (let i = 0; i < mob_arr.length; i++){
//     console.log(mob_arr[i]);
//     if (mob_arr[i] == user_sel_mob){
//         alert("This brand is availible in our shop ! ")
//     }else if (mob_arr[i] !== user_sel_mob){
//         alert("Brand not available")
//     }
    
// }


// Question No # 9
// let qNo1 = prompt("What is the capital of Pakistan?").toLowerCase()
// let qNo2 = prompt("What is the capital of Bangladesh?").toLowerCase()
// let qNo3 = prompt("What is the capital of India?").toLowerCase()
// let fAns = "Islamabad".toLowerCase();
// let SAns = "Dhaka".toLowerCase();
// let TAns = "Dehli".toLowerCase();
// let score = 0 ;

// if (qNo1 == fAns ){
//    score++
// }
//   if(qNo2 == SAns ){
//     score++
// }   if( qNo3 == TAns){
//     score++
// }  if (score == 3){
//     alert( score + " " + "Excellent And Perfect Score!")
// }  if(score == 2){
//     alert(score + " " + "Good")
// }  if (score == 1){
//     alert(score + " " + "Needs inprovement")
// }  if (score == 0){
//  alert( score + " " + "Try again!")
// }

// Question No# 10
// let item_1 = +prompt("enter the price of your grocerry item 1?")
// let item_2 = +prompt("enter the price of your grocerry item 2?")
// let item_3 = +prompt("enter the price of your grocerry item 3?")
// let total_Bill;
// if (item_1 > 0 && item_2 > 0 && item_3 > 0){
//      let total = item_1 + item_2 +item_3 ;
//      total_Bill = total
//     //  console.log(total_Bill);
     
//     if (item_1 > 2000 || item_2 > 2000 || item_3 > 2000 ){
//         alert(" Expensive item included! ")
//     }

//     if (total_Bill > 5000){
//         let discount = total_Bill * 15 / 100 ;
//         let final_total = total_Bill - discount ;
//         alert(`Your Total Bill after discount applied is ${final_total}`)
//     } else if (total_Bill > 3000){
//         let dis_2 = total_Bill * 10 / 100 ;
//         let Final_discount  = total_Bill - dis_2 ; 
//         alert(`Your Total Bill after discount applied is ${Final_discount}`) 
//     } else{   
//         alert(`Your Total Bill Without discount applied is ${total_Bill}`)
//     }
     
// } else{
//     alert("Invalid ! Please enter the price greater than 0...")
// }


        //   COMPLETED---------------XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX-------------------ASSIGNMENT     //