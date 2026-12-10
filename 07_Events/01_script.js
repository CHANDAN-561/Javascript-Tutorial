// document.querySelector('.gallery').addEventListener('click', function(event){
//     console.log('photos clicked');
// }, true);

// Event listener method requires us to mention the type of event we are listening to. Which is to be given as a string value. 

// Along with a function which gets invoked and is the actual code block which does some task.

// With that comes the event propagation value (boolean) which is optional and 'false' by default.

document.getElementById('forest').addEventListener('click', function(event){
    console.log('forest clicked');
}, true);

// Two types of event propagation are...

// 1. "bubbling-up", Where the inner most event listener envokes first then the outer ones are reached. To do this we have to set all of the event listener's, event propagation value to 'true'.

// 2. "capturing", Where the outer most event listener gets invoked first then it narrows down to the inner most event listener. To do this we have to set all of the event listener's, event propagation value to 'true'.

// To stop this event propagation at all, We have to include a method called, event.stopEventPropagation(). And this method should be put inside the top most event listener in the chain.

document.getElementById('google').addEventListener('click', (ev) => {
    ev.preventDefault();
    alert('google here');
});

document.querySelector('.gallery').addEventListener('click', function(event){
    console.log(event);
    console.log(event.target.parentNode);

    //to remove an element
    const li = event.target.parentNode;
    // li.remove();
    // If we just use this remove() alone then if we click anywhere else instead of the images... then the whole bundle of images might disappear. Condition is when the 'li' variable targets the whole ul instead of the clicked image's parent which is li.

    // alt method...
    li.parentNode.removeChild(li);
    //because here it specifies the child node that case doesnt happen here.
}, false);