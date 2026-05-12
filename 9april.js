// let students=[
//     {name:"Harsimar",marks:22},
//     {name:"Shagun",marks:33},
//     {name:"Seerat",marks:70}
// ];
// students.sort((a,b)=>a.name.localeCompare(b.name));
// console.log(students);

// let arr=[10,2,5,1];
// arr.sort((a,b)=> a-b);
// console.log(arr);
// arr.sort((a,b)=>b-a);
// console.log(arr);

// let arr=[10,5,20];
// console.log(Math.min(...arr));

// let arr=[10,5,20];
// console.log(Math.max(...arr));

// function myMin(arr){
//     let min=arr[0];
//     for(let i=1; i<arr.length;i++){
//         if(arr[i]<min){
//             min=arr[i];
//         }
//     }
//     return min;
// }
// console.log(myMin([10,5,20]));

// function myMax(arr){
//     let max=arr[0];
//     for(let i=1; i<arr.length;i++){
//         if(arr[i]>max){
//             max=arr[i];
//         }
//     }
//     return max;
// }
// console.log(myMax([10,5,20]));


// let arr=[1,2,3];
// arr.forEach(x=>console.log(x*2));

// let arr=[1,2,3];
// let result=arr.map(x=>x*2);
// console.log(result);

// let arr=[1,2,3];
// let result=arr.flatMap(x=>[x,x*2]);
// console.log(result);

// let arr=[10,25,30];
// let result=arr.filter(x=>x>20);
// console.log(result);

// let arr=[1,2,3,4];
// let sum=arr.reduce((acc,x)=>acc+x,0);
// console.log(sum);

// let str="ABC";
// let arr=Array.from(str);
// console.log(arr);

// let arr=["A","B","C"];
// for(let key of arr.keys()){
//     console.log(key);
// }

// let arr=["A","B"];
// for(let[i,val]of arr.entries()){
//     console.log(i,val);
// }

// let arr=[1,2,3];
// let newArr=arr.with(1,99);
// console.log(newArr);
