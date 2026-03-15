
// words vs keywords
//  JS mein aise words jinse kuchh ho sakta hai wo saare words JS ke Keywords hai 

// var let and const

// var a ; // declare  krna 

// var a = 12 ; // declare and initialize

// Jb b variable var se banta hai wo window mein add krta/hota hai 
// var ka variable hamesha function scoped hota hai
// ap firse declare kr sekhte ho same name se and error nhi aye ga
// redeclaration is possible with var 

// var a = 12;
// var a = 13;

// redeclaration is not possible with let 
// let a = 12;
// let a = 13; // always get error we can declare with same let 

// const discount = 12; // always be constant we can declare again with the same and reassign ther value 


// Temporal Dead Zone

// TDZ Explanation ---> utna area jitne mein js ko pata to hai ki variable exist krta hai par wo aapko value nahi de sakta

// console.log(a)

// let a = 30; 

// Hoisting impact per type 
// hoisting --> ek variable ko jab js mein banate hai to wo variable do hisso mein toot jaata hai and uska declare part upar chala jaata hai and uska initialization part neeche reh jata hai


// example 

// var a = 20;

// var a = undefined; // eik hissa ye hai declaration part goes top of the code
// a = 20; // dosra hissa ye hai ye neeche reh jata hai


// console.log(nm);

// var nm = "Yaseen";

// var x = 1; // global
 
// {
//   var x = 2; // global don't respect braces
// }
// console.log(x);

// let a = 10; // block scope // global

// {
//   let a = 20;
//   console.log("Inside:", a);
// }
// console.log("Outside:", a);   

//----------// data types //----------// 

// data ka type

// Primitives --> aisi saari values jinko copy karne per tumhe ek real copy mil jaaye
// string , number , boolean , null , undefined , symbol  bigint


// Reference --> inko copy krne par real copy nhi milegi but aapko reference milega parent ka
// arrays , objects , functions

// [] {} ()

// let a = 12; // primitive data type because it's value is number
// let b = a;

//------// String //--------//

// '' - Single quotes
// "" - Double quotes
// `` - backticks

//------// Number //--------//

// 12 --> integer 
// 12.3 --> number

//------// Boolean //--------//

// let a = true;
// let b = false;

//------// Null //--------//

// null ka matlab hai ke aapne jaan boojh kar koi value nahi di 

//------// Undefined //--------//

// undefined ka matlab hai ke aapne ek variable banaya aur usey value nahi di to value by by default milli wo hai undefined ye apko milte hai javascript ka engine daita hai ap khud nhi daite

// let a;

//------// Symbol //--------//

// Symbol --> unique immutable value      

// future mein hum koi libraries use karenge ab is case mein un libraries mein kuch kai baar kuch fields hoti hai jinse similar hum bhi banaa daite hai aur galti se humaari banaai hui fields us library ki original fields ko change kar deta hai  

// let u1 = Symbol('uid')
// let u2 = Symbol('uid')


// let obj = {
//   uid: 1, 
//   name: "Yaseen",
//   age : 19,
//   email: "test@test.com"
// };

// let u1 = Symbol("uid");
// obj[u1] = "001";


//------// Bigint //--------//

// let num = 9007199254740991n;

// num = num + 20n;
// console.log(num);

// Dynamic typing --> is mein static typing nhi hai and yaha par hai dynamic typing jiska matlab hai aap data ko change kr skte ho kyn ke yaha per dynamic data types hai

// other language 
// init a = 12; can't chage its data type when u define it's data type 

// In JS 

// let a = 12;
// a = true;
// a = "ali";
// a = []
// a = null;
// a = undefined 
// a = {}

// typeof quirks (e.g., typeof null === 'object')

// browser per check kren 

// typeof 12
// 'number'
// typeof "yaseen"
// 'string'
// typeof null
// 'object'
// typeof NaN

// NaN === NaN
// false
// .1 + .4
// 0.5
// .1 + .2
// 0.30000000000000004
// [] + []
// ''


// Type Coercion (== vs ===)

// type coercion --> concept jis mein aapka ek type automatically convert ho jaayega 

// concatenation

// "5" + 1 // output '51' because of type coercion + have two works concate and add

// "5" - 1; // output 4 minus have one work just subtract 


// Truthy vs falsy values

// 0 false "" null undefined NaN document.all -> falsy value
// rest all -> true


// browse check and output 
// !!0
// false
// !!""
// false
// !!NaN
// false
// !!null
// false
// !!document.all
// false
// !!undefined
// false



// Operators 

// Arithmetic , camparison, logical  assignment , unary, ternary

// Arithmetic Operator (+ - * / % **)

// 1 + 2 = 3
// "yas" + "een" = "yaseen" -> concatenation

// 12 -2 = 10
// 12/6 = 2
// 12*2 = 24
// modules %  
// 12%2 = 0
// 12%5 = 2 --> reminder
// 2 ** 3 = 8

// Camparison Operator ( == === != !== <= >= < >)

12 == 13 // false
12 == "12" // true this is the problem with == it check value don't check data type
12 == "12" // false  it check value and check data type
// 12 != 13 // true

// Assignment Operator

// =
// +=
// -=
// %=
// *=
// /=

// let a = 12;
// = ka kaam hai value ko assign  krna

// a+=3;
// a-=11;
// a*=2;
// a/=2;
// a %= 3;
 

// Logical Operator
// && || !

// true && true --> true dono side per true hone per conditon chalte
// true && false  -->false
// false && true  -->false
// false && false  -->false

12 > 13 && 13 > 10; 

// OR 

// false || true -->  agar eik side per b true mila conditon true ho jae gi

// !false -> ture 

// unary Operator
// + - ! typeof ++ --

// Browser Output
// +"5"
// 5
// +"Yaseen"
// NaN
// +"10"
// 10
// -5
// -5
// !12
// false
// typeof 12
// 'number'

 // ternanary operator

// ? : 

// conditon ? true hui ka code : false hui ka code 


//--------// typeof //--------//

// it tells the the of our data 

// typeof null // return 'object'  
// typeof [] // return 'object'  
// typeof NaN // return number

//--------// instanceof //--------//

// let a = [];
// let b = {};
// let c = 12;


// console.log(c instanceof Number); // return in boolean output false because it works only non primitive/reference data types

// console.log(a instanceof Array); // return in boolean output true
// console.log(b instanceof Array); // return in boolean output false
// console.log(b instanceof Object); // return in boolean output true

//--------// Practice Question //--------// 

// let x = 10;
// let y = 20;

// if(x > 5 && y < 25){
// console.log("A");
// }else{
//   console.log("B");
// }

// let isAdmin = true;
// let isLoggedIn = false;

// if(isAdmin || isLoggedIn){
//   console.log("Access granted");
// }else{
//   console.log("Access denied");
// }

// let temp = 35;

// if(!(temp < 30)){
//   console.log("HOt");
// }else{
//   console.log("Pleasant");
// }

// let score = 78;

// let grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C": "Fail"; 

// console.log(grade);

// let points = 10;

// let myStatus = points > 100 ? "Gold" :points > 50 ? "Silver": "Bronze";

// console.log(myStatus);

// var a = 5;
// a++;
// console.log(a);

// var b = 7;
// ++b;
// console.log(b);

// var x = 3;
// var y = x++;
// console.log(x, y);

// let p = 4;
// let q = ++p;
// console.log(p, q);

// let m = 10;
// console.log(m--);
// console.log(m);

// let n = 5;
// let result = n++ + ++n;
// console.log(result);

// let likes = 100;

// function likePost(){
//   return ++likes;
// }
// console.log(likePost());
// console.log(likes);

// let count = 5;

// if(count-- === 5){
//   console.log("Matched");
// }else{
//   console.log("Not matched");
// }

// Control Flow
//--// if else else-if //--//

// var grade = 88;

// if(grade >= 90){
//   console.log("Grade A");
// }
// else if(grade >= 80){
//   console.log("Grade B");
// }
// else if(grade >= 70){
//   console.log("Grade C");
// }
// else if(grade >= 60){
//   console.log("Grade D");
// }
// else{
//   console.log("Fail");
// }

//--// switch case //--// 

// switch(9){
//   case 1:
//     console.log("case 1");
//     break;
//   case 2:
//     console.log("case 2");
//     break;
//   case 3:
//     console.log("case 3");
//     break;
//     default:
//     console.log("default run");
// }

//--// early return pattern //--//

// function getVal(val){
//   if(val < 25)return "D";
//   else if(val < 50)return "C";
//   else if(val < 75)return "B";
//   else return "A";
// }

// console.log(getVal(12));

//-----// Practice Question //-----//

// Rock-paper-scissors logic

// function rps(user,computer){

//   if(user === computer) return "draw";
//   if(user === "rock" && computer === "scissor" ) return "user";
//   if(user === "scissor" && computer === "paper" ) return "user";
//   if(user === "paper" && computer === "rock" ) return "user";

//   return "computer"
// }
// console.log(rps("rock","paper"));

//-----// Loops //-----//

// defination -> kuch b repeat karne ko loop kehte hai 

// for , while , do-while , forin , forof  

//-------// for loop //-------//

// def: you know kaha se jaana hai -> kaha tak jaana hai -> kaise jaana hai in this scenario we use for loop

// example: 1 - 50 in this we know starting point and we know ending point or increament ho kr jana hai 

// for(start; end; change){
 // block of code 
// }

// for(let i = 1; i <= 100; i++){
//   console.log(i);
// }

//-------// while loop //-------//

// kaha se jaana hai -> kaha rukna hai -> kaise jaana hai in this scenario we use While loop

// example: 1 -  in this we know starting point and we don't know ending point means jb conditon true ho 
// example: 2 - tb tk chalo jb tk hello na a jae in which use while loop  
// example: 3 - tb rukh jana jb tumhe girlfriend mil jae in which we don't know when it happens

// start
// while(end/condintion){
//   // block of code 
//   // change/increment
// }

// var i = 1; 
// while(i < 32){
//   console.log(i);
//   i++;
// }

//-------// do-while loop //-------//

// def: do while loop run atleast once if the condition get wrong 
// do{
//   // block of code 
// }while(end)

// example with correct conditon 

// let i = 1;
// do{
// console.log(i);
// i++;
// }while(i < 20)

// example with wrong conditon but run atleast once

// let i = 20;
// do{
// console.log(i);
// i++;
// }while(i < 2)

//---// break and continue in loop //---//

// break example

// for(let i = 1; i <= 100; i++){
  //   console.log(i);
  //   if(i === 35){
    //     break;
    //   }
    // }
    

// continue example

// for(let i = 1; i <= 100; i++){
//   if(i === 20){
//     continue;
//   }
//   console.log(i);
// }

// Loop Practice Question 

// Q1

// for(let i = 1; i <= 10; i++){
  //   console.log(i);
  // }

  // Q2

  // let i = 10;
  // while (i >= 1) {
  //   console.log(i);
  //   i--;
  // }

  // Q3

  // for(let i = 1; i <= 20; i++ ){
  //   if(i % 2 === 0){
  //     console.log(i);
  //   }
  // }

  // Q4

  // let i = 1;

  // while( i <= 15){
  //   if(i % 2 !== 0){
  //     console.log("Odd " , i);
  //   }
  //   i++;
  // }

  // Q5

  // for(let i = 1; i <= 500; i++){
  //   for(let j = 1; j <= 10; j++){
  //     console.log(i + " X " + j + " = " + i*j);
      
  //   }
  //   console.log("x----------------x\n ");
    
  // }

  // Q6

  // let sum =0;

  // for(let i = 1; i < 101; i++){
  //   sum = sum + i
  // }
  // console.log(sum);
  

  // Q7

  // for(let i= 1; i < 51; i++){
  //   if(i % 3 === 0){
  //     console.log(i);
  //   }
    
  // }


  // Q8

  // let userNumber = prompt('give a number');

  // for(let i = 1; i <= userNumber; i++){
  //   if(i%2 === 0){
  //     console.log(`${i} is even`);
  //   }else{
  //     console.log(`${i} is odd`);
  //   }
  // }

  // Q9

  // for(let i=1; i<101; i++){
  //   if(i % 3 === 0 && i % 5 === 0){
  //     console.log(i);
  //   }
  // }
  // let count = 0;  

// let i =1;
// while(i<=10){
//   console.log(i);
//   i++;
// }

// let i =10;
// while(i >= 1){
//   console.log(i);
//   i--;
// }

// let i =0;

// while(i < 10){
//   i++;
//     if(i === 5){
//         continue;
//       }
//       console.log(i);
// }


// for(let i = 1; i <= 5; i++){
//   let line = '';

//   for(let j=1; j<=i; j++){
//     line += j;
//   }
//   console.log(line);
  
// }

// for(let i = 5; i >= 1; i--){
//   let line = '';
  
//   for(let j=i; j>=1; j--){
//     line += '*';
//   }
//   console.log(line);
  
// }

// let count = 0;

// for(let i =1; i<=100; i++){
//   if(i%3===0 && i%5===0){
// count++
//   }
// }
// console.log(count);

// let numbers = 12345;
// let count = 0;

// while(numbers > 0){
//   count++;
//   let y = numbers =Math.floor(numbers/10);
//   console.log(y);
  
// }
// console.log(count);

// What is Function 

//  function is a reusable block of code that performs a specific task and can be executed whenever needed and we   want 


// function Decleration 
//   function foo(){
//     console.log('Happy new Year!');
// }

// foo()

// Function expression 

// let fnc = function(){

// console.log("This is another type of Function");
// }
// fnc();

// Arrow Function 

// let fnc = ()=>{
// console.log("this is a Arrow Function");

// }
// fnc()

// function myFnc(name){
//   console.log(`${name}  is playing cricket`);
// }
// // myFnc('Ismail');
// // myFnc('Ghulam Mustafa');

// parameter 

// function add(v1,v2){
// console.log(v1+v2);
// }
// add(1,2)

// Jab Arguments kai saare ho to humein utne hi parameter bnaane padege, issey bachne ke leye, hum rest operator ka use karte hai  which is denoted by ... agar ... function ke parameter space main lage to wo rest operator hai and agar wo arrays and objects main lagay to wo spread operator hai  

// function abc(a,b,c, ...val){
// console.log(val);

// }
// abc(1,2,3,4,5,6,7)