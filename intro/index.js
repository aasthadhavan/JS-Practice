//1.-----ways to print in js----

        console.log("Hello World") //can see in console section in inspect mode
        // alert("me"); //for alerts
        document.write("This is document write")

//2.-----js console API-----

        console.log("Hello World",4+6,"Another log");
        console.warn("This is a warning");
        console.error("This is an error");

//3.-----js variables:containers to store data values-----

var number=34
var number2=56
console.log(number+number2);

/*multi 
line 
comment*/

//4.-----datatypes in js----

//strings
var str1="This is a string";
var str2='This is also a string';
//numbers
var num1=20;
var num2=40;
//objects
var marks={
        ravi:45,
        shubham:56,
        harry:99
}

// if we use console.log w or wo semicolon,it still works 
// or js still works(forgiving lang)
 

//boolean
var a= true;
var b=false;
console.log(a)

//undefined or null
var und=undefined; //only var und is undefined- if we dont give it any value
console.log(undefined)
console.log(und)

var n=null;
console.log(n)

//at a v high level , there are 2 types of dtypes in js
//a.PRIMITIVE-undefined,null,number,boolean,string,symbol
//b.REFERENCE- arrays,objects

var arr=[1,"bablu",3,4,5];
console.log(arr[2]);
console.log(arr)


//5.----operators in js----

//ARITHMETIC:+,-,*,/
var a=34;
var b=56;
console.log("The value of a+b is",a+b);

//ASSIGNMENT:=,+=,-=,*=,/=
var c=b;
c+=2;
console.log("The value of c is",c);

//COMPARISON: ==,>,<,<=,>=
var x=34;
var y=2;
console.log(x==y);
console.log(x>y);

//LOGICAL:logical and &&,logical or||,logical not !
console.log(true && true);
console.log(true && false);
console.log(false && false);
console.log(!false);


//6.----functions in js:DRY Do Not Repeat Yourself Principle it works on -----

function avg(a,b){
        return (a+b)/2;
}

c=avg(4,6);
console.log(c)

//7.-----conditional statements in js--> Single if statement,If-else statement,If-else ladder(else if)----

var age=34;
if(age>18){
        console.log('adult');
}
else{
        console.log('not an adult');
}


//8.----loops in js----

//FOR LOOP
var arr=[56,2,7,1,7,4,66]; //idx starts from 0
console.log(arr)
for(var i=0;i<arr.length;i++){
        if(i==2){
                // break;
                continue
        }
        console.log(arr[i]);
}
//OR BY FOR EACH LOOP--
arr.forEach(function(element){
        console.log(element);
})

//WHILE LOOP
let j=10; //block level scope
while(j<arr.length){
        console.log(arr[j]);
        j++;
}
const ac=0; //to not change it anytime u use it -- so assignment operators can not be used on them

//DO WHILE LOOP
do{
        console.log(arr[j]);
        j++;

}while(j<arr.length); //runs atleast once 

//BREAK AND CONTINUE IN LOOPS

//9. ----array methods----

let arr1=["fan","camera",34,null,true];
console.log(arr1.length);
arr1.pop();
arr1.push("aastha");
// arr.shift();
const newlen= arr1.unshift("harry");
console.log(newlen);
console.log(arr1);
console.log(arr1.toString()) //converts to string

let arr2=[1,3,22,49394,34223,5544,122]
console.log(arr2.sort()) //sorts using first number

//10.----string methods in js ----
let str="aastha dhavan unknown dhavan"
console.log(str.length);
console.log(str.indexOf("dhavan")); //first index
console.log(str.lastIndexOf("dhavan"));
console.log(str.slice(0,3));
d=str.replace("aastha","aas");
console.log(d,str);

//11. ----dates in js-----
let date1= new Date();
console.log(date1);
console.log(date1.getTime());
console.log(date1.getFullYear());
console.log(date1.getDay());
console.log(date1.getMinutes());
console.log(date1.getHours());

//12.-----DOM(Document Object Model)Manipulation-----

let elm=document.getElementById('click');
console.log(elm);

let elm1=document.getElementsByClassName("container");
console.log(elm1);
// elm1[0].style.background="yellow"
elm1[0].classList.add("bg-primary");
elm1[0].classList.add("textsuccess");
// elm1[0].classList.remove("textsuccess");
console.log(elm.innerHTML);
console.log(elm.innerText);
console.log(elm1[0].innerHTML);
console.log(elm1[0].innerText);

tn=document.getElementsByTagName("button");
console.log(tn);
createdelm=document.createElement('p');
createdelm.innerText="This is a created para"
createdelm2=document.createElement('b');
createdelm2.innerText="This is a created bold"
tn[0].appendChild(createdelm)
tn[0].replaceChild(createdelm2,createdelm);
// removeChild(element) //removes an elm


//SELECTING USING QUERY-->
let sel=document.querySelector('.container')
console.log(sel);
let sel2=document.querySelectorAll('.container')
console.log(sel2);


//13.----events in js----

//MOUSE EVENTS
function clicked(){
        console.log('The button was clicked ')
}
// window.onload = function(){
//         console.log('The document was loaded')
// }

// firstcontainer.addEventListener('click',function(){
//         document.querySelectorAll('.container')[1].innerHTML="<b> We have clicked </b>"
//         console.log("Clicked on container..")
// })

// firstcontainer.addEventListener('mouseover',function(){
//         console.log("On hovering the mouse..")
// })

// firstcontainer.addEventListener('mouseout',function(){
//         console.log("Mouse pointer outside..")
// })

// let prevHTML= document.querySelectorAll('.container')[1].innerHTML
// firstcontainer.addEventListener('mouseup',function(){
//          document.querySelectorAll('.container')[1].innerHTML=prevHTML
//         console.log("Mouse up when clicked on container..")
// })

// firstcontainer.addEventListener('mousedown',function(){
//         document.querySelectorAll('.container')[1].innerHTML="<b> We have clicked </b>"
//         console.log("Mouse down when clicked on container..")
// })


//14.-----SetTimeout and SetInterval in js----

//ARROW FUNCTION
sum1=(a,b)=>{
        return a+b;
}
console.log(sum1(34,2));

//SetTimeout and SetInterval
functionlog=()=>{
      console.log("I am your log");
}
// setTimeout(functionlog,2000);//2000 is in milliseconds
// setInterval(functionlog,2000);//repeatedly runs

// clr=setInterval(functionlog,2000);//to stop it
// clearInterval(clr); 
//similarly use clearTimeout

//15. ----local storage in js----

localStorage.setItem('name','harry');
console.log(localStorage);
console.log(localStorage.getItem('name'));
//localStorage.clear()

//16.----JSON in js-----
obj={name:"harry",length:1,a:{this:'tha\\"t'}}
jso=JSON.stringify(obj);
console.log(typeof jso);
console.log(jso);
parsed=JSON.parse('{"name":"harry","length":1,"a":{"this":"that"}}');
console.log(parsed);

//17.---js versions----

/* ECMAScript,
many versions*/

//Backticks(template literals)
a=34;
console.log(`he has ${a} assignments`)