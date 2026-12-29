function SetUsername(username){
    //we didnt have to recive "this" as a regular parameter.

    //complex DB calls
    this.username = username;
    console.log("called");
};

function createUser(username, email, password){
    SetUsername.call(this, username); //when sending "this" to the method we are passing the current context of the object so the "this" keyword inside the calling function automatically refers to the obj that we are interacting with here. If we were to pass "this" without the 'call' functionality we would need to send it as a regular parameter which means we would have to recive the "this" inside the method as well.
   
    this.email = email;
    this.password = password;
};

const newUser = new createUser("hope", "example@fb.com", "123");
console.log(newUser);