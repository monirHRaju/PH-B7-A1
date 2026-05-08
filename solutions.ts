//Problem 1:
type NumberOfArray = number[]
let arr:NumberOfArray = [1, 2, 3, 4, 5, 6]

const filterEvenNumbers = (arr:NumberOfArray):NumberOfArray => {
    return arr.filter(n => n % 2 === 0)
}



//Problem 2:

type Str = string

const str = "typescript"
const reverseString = (str:Str):Str => {
    return str.split('').reverse().join("")
}


// Problem 3:

type StringOrNumber = string | number

const checkType = (data : StringOrNumber):string => {
    if(typeof data === "string"){
        return "String"
    } 
    return "Number"
}


// Problem 4:

const user = 
{ 
    id: 1, 
    name: "John Doe", 
    age: 21 
}

const getProperty = <T>(obj:T, key: keyof T  ) => {
return obj[key]
}



// Problem 5:
interface Book {
    title : string;
    author : string;
    publishedYear : number;
}

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };

const toggleReadStatus = <T extends Book> (myBook:T) => {
    return {
        ...myBook,
        isRead: true
    }
}



// problem 6 

class Person {
  name: string;
  age: number;

  constructor (name: string, age: number){
    this.name = name;
    this.age  = age;
  }
}

class Student extends Person {
  grade: string;
  
  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  //"Name: Alice, Age: 20, Grade: A";
  getDetails() : string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}


// problem 7

function getIntersection(arr1: number[], arr2: number[]): number[]{
  return arr1.filter((num) => arr2.includes(num));
}
