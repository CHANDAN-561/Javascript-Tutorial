class User {
    constructor(username){
        this.username = username
    };

    logMe(){
        console.log(`USERNAME is ${this.username}`);
    };
};

class Teacher extends User{
    constructor(username, email, password){
        super(username)
        this.email = email
        this.password = password
    };

    addCourse(){
        console.log(`A new course was added by ${this.username}`);
    };
};

const chai = new Teacher("chai", "chai@teacher.com", "123");

chai.logMe();
const masalaChai = new User("masalaChai");

masalaChai.logMe();

console.log(chai instanceof User);



//static keyword

class User {
    constructor(username){
        this.username = username
    };

    logMe(){
        console.log(`Username: ${this.username}`);
    };

    static createId(){ //static doesnt allow the perticular method or data to be accessed outside of the class.
        return `123`
    };
};

const hitesh = new User("hitesh");
// console.log(hitesh.createId())

class Teacher extends User { //extends keyword inherits properties from the User class.
    constructor(username, email){
        super(username) //super means it executes the parent class's constructor...
        this.email = email
    };
};

const iphone = new Teacher("iphone", "i@phone.com");
console.log(iphone.createId());