// let person={name:"Harsimar",age:18,city:"Muktsar"};
// let{name,age,city}=person;
// console.log(name);
// console.log(age);
// console.log(city);

// let student={
//     name: "Harsimar",
//     marks:90
// };
// let{name:studentName,marks: score }= student;
// console.log(studentName);
// console.log(score);

// let student={
//     name:"Harsimar"
// };
// let{name,marks=60}=student;
// console.log(name);
// console.log(marks);

// const marks={
//     section1:{alpha:15,beta:16},
//     section2:{alpha:-31,beta:19}
// };
// const{section1:{alpha:alpha1,beta:beta1}}=marks;
// console.log(alpha1,beta1);

// let student={
//     name:"piyush",
//     address:{
//         city:"Mukerian",
//         pincode:144211
//     }
// };
// let {address:{city,pincode}}=student;
// console.log(city);
// console.log(pincode);

// let student={
//     name:"Shine",
//     marks:33,
//     age:18
// };
// let{name,...rest}=student;
// console.log(name);
// console.log(rest);

let obj={name:"Harsimar,age:18"};
let jsonString=JSON.stringify(obj);
console.log(jsonString);

