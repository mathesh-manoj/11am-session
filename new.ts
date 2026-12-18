// OOPS 

// Object Oriented Programming System

// class 
// object
// Inheritance 
// polymorphism
// encapsulation

// method overloading     // method overriding 

class calc{

add(a:number,b:number):number{
    return a+b
}

}

class newclass extends calc{

add (a:number,b:number){
    return a*b
}

}

const obj = new calc()

console.log(obj.add(3,4))

console.log(obj.add(3,4,6))









