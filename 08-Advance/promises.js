// Promises are idk truely...
const promiseOne = new Promise(function(resolve, reject) {
    setTimeout(() => {
        // async tasks goes here
        console.log("Task complete");
        resolve(); //resolve() consumes the promise
    }, 1000)
});

//promises are meant to be consumed. To consume it we have to do so...
promiseOne.then(function() {
    console.log("promise consumed");
});

// direct method
new Promise(function(resolve, reject) {
    setTimeout(function() {
        console.log("another task complete");
        resolve();
    });
}).then(function() {
    console.log("Promise two complete");
});


// parameterized
const promiseThree = new Promise(function(resolve, reject) {
    setTimeout(function() {
        resolve({userName: "chandan561", email : "example@web.com"});
        //this way we can pass arguments to the ".then()"... 
    }, 1000);
});

promiseThree.then(function(user) {
    // which can be accessed here.
    console.log(user);
});


// catch() and finally()
const promiseFour = new Promise(function(resolve, reject) {
    setTimeout(function() {
        let error = true;
        (error) ? resolve({userName : "chandan", password : "password@123"}) : reject("Couldn't fetch data");
    }, 1000);
});

promiseFour
.then(function(user) {
    console.log("From 1st then: ");
    console.log(user);
    return user.userName;
})
.then(function(username) { // when a .then() returns something then the upcoming .then() catches it. This happens with every .then()...
    console.log("From 2nd then: " + username);
    return username + " sahu"
})
.then(function(name) { // here 'name' holds what previous .then() returned and so on...
    console.log("From 3rd then: " + name);
})
.catch(function(error) { // .catch() gets triggered by the reject() from the promise code block...
    console.log(error);
})
.finally(function() { // .finally() executes eitherway so it doesn't need any function to call it...
    console.log("This will execute regardless the  exectution status");
});


// handeling promises with async await...
const promiseFive = new Promise(function(resolve, reject) {
    setTimeout(function() {
        let error = true;
        (!error) ? resolve({username: "hope_561", password: "pass@561"}) : reject("couldn't fetch data");
    }, 1000)
});

async function consumePromiseFive() {
    try {
        const response = await promiseFive;
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumePromiseFive();


// fetch() using try catch block...
async function getAllUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.log(error);
    };
};

getAllUsers();


// fetch() using promise strcuture...
fetch('https://jsonplaceholder.typicode.com/users')
.then((users) => {
    console.log(users);
})
.catch((error) => {
    console.log("From json users: " + error);
});