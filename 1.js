const gfg = () => {
    console.log("Hi");
}
gfg();

const square = x => x*x;
console.log(square(4));

const gfg = (x,y,z) => {
    console.log(x+y+z);
}
gfg (10,20,30);


function foo(){
    let b=1;
    function inner() {
        return b;
    }
    return inner;
}
let get_func_inner = foo();

console.log(get_func_inner());
console.log(get_func_inner());
console.log(get_func_inner());

const student = {
    name:"Harsimar",
    display: function(){
        console.log(this.name);
    }
};

const showName = student.display.bind(student);
showName();