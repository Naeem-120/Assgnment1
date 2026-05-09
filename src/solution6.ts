class Person {
    name: string;
    age: number;

    constructor(name:string,age:number){
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;

    constructor(name:string,age:number,grade:string){
        super(name, age);
        this.grade = grade;
    }

    getDetails(){
        console.log(`Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`);
    }
}

const student1 = new Student("Alice", 20, "A");
student1.getDetails();