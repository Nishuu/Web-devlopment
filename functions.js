function greet(name) {
    console.log("Hey " + name + " you are nice!");
    console.log("Hey " + name +" your t-shirt is good!");
    console.log("Hey " + name +" you are good!");

}

greet("Nishu");

function sum(a,b){
 return a+b;   //parameters behaves as local variables
}

number=sum(3,8);
console.log("The sum of these numbers is : " + number)

function sum(a,b,c=3){ //c have 3 as default value --> in this case we have to give necessarily a & b a value if we dont do so the value in return will show NAN(not a number) and it will get undefined value
 return a+b+c;
}

//Arrow function
const func1= (x) =>{
    console.log("I am in arrow function : ",x)
}

func1(2);
func1(4);