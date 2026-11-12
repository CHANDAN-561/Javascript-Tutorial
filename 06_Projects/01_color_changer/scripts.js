const buttons = document.querySelectorAll('.button');

buttons.forEach(function(button) {

    button.addEventListener('click', function(event) {

        document.body.style.backgroundColor = event.target.id;
    });

    // button.addEventListener('mouseenter', function(event) {
    //     document.body.style.backgroundColor = event.target.id;
    // });

    // button.addEventListener('mouseleave', function() {
    //     document.body.style.backgroundColor = 'white';
    // });
});