console.log("Hello");

for (let i = 0; i<100; i++) {
    console.log(i);
    
}

let obj = {
    naam : "Nishu",
    kaam : "Thalua",
    dhaam : "badagaon"
}

//for in loop

for (const key in obj) {
   
    console.log(key);   
}

//for of loop

for (const c of "Nishu") {
    console.log(c);
}

let k = 0;
while(k<6){
    console.log(k);
    k++;
}

let o=0;
do {
    console.log(o);
    o++;
} while (o<6);