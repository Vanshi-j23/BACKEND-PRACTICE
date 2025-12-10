// // function Person(name,age){
// //     const person={
// //         name:name,
// //         age:age,
// //         talk(){
// //             console.log(`Hi my name is ${this.name}`);
// //         },
// //     };
// //     return person;
// // }

// function Person(name,age){
//     this.name=name;
//     this.age=age;
//     console.log(this);
// }
// Person.prototype.talk=function(){
//     console.log(`Hi, my name is ${this.name}`);
// };
// let p1=new Person("adam",21);
// let p2=new Person("eve",25);

class Person{
    constructor(name,age){
        this.name=name,
        this.age=age,
    }
    talk(){
        console.log(`Hi, I am ${this.name}`);
    }
}

class Student extends Person{
    constructor(name,age,marks){
        super(name,age);
        this.marks=marks
    }
    
}
let stu1=newStudent("adam",25,99);
class Teacher extends Person{
    constructor(name,age,subject){
        super(name,age);
        this.marks=this.marks;
    }
    
}
 let teach1=new Teacher("Casey",30,Maths);