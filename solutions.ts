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
