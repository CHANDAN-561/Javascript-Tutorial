//Object literal: 
//It is just a default object

const user = {
    username: "chandan",
    loginCount: 8,
    signedIn: true,

    getUserDetails: function(){
        //console.log("Got user details from database");
        // console.log(`Username: ${this.username}`);
        console.log(this); //this represents the current context 
    }
};

//console.log(user.username)
//console.log(user.getUserDetails());
// console.log(this);


//constructor...
function User(username, loginCount, isLoggedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Welcome ${this.username}`);

    };
    return this
};

const userOne = new User("chandan sahu", 12, true);
const userTwo = new User("hope_561", 11, false);
console.log(userOne.constructor);
//console.log(userTwo);