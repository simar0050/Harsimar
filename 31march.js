// let student={};
// let prop="age";
// student[prop]=22;

// console.log(student);

// let keyName="marks";
// let student={
//     name:"Aman",
//     [keyName]:90
// };
// console.log(student);

// let students=[
//     {name:"Harsimar",marks:74},
//     {name:"Piyush",marks:12},
//     {name:"Jayant",marks:54}
// ];
// console.log(students[0].name);

// students[1].marks=85;
// students[2].grade="A",
// delete students[0].marks;
// console.log(students);

// let numbers=[10,20,30];
// let[a,b,c]=numbers;
// console.log(a);
// console.log(b);
// console.log(c);

// let[x,z]=[1,2,3];
// console.log(x);
// console.log(z);

// let numbers=[10,20,30];
// let {[0]:x,[1]:y}=numbers;
// console.log(x);
// console.log(y);

// const numbers=[10,20,30,40,50,60,70];
// const[a,b,...rest]=numbers
// console.log(a);
// console.log(b);
// console.log(rest);

// let firstName = "Alan";
// let lastName = "Turing";

// [firstName, lastName] = [lastName, firstName];

// console.log(firstName);
// console.log(lastName);

function getValues(){
    return[1,2,3];
}
let [a,b,c]=getValues();
console.log(a,b,c);