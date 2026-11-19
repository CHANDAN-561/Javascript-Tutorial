const userForm = document.querySelector('form');

userForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const height = Number(document.querySelector('#height').value);
    const weight = Number(document.querySelector('#weight').value);
    const result = document.querySelector('#bmi-value');
    const category = document.querySelector('.recommendation');
    let bmi;
    
    if (isNaN(height) || height <= 0){
        result.textContent = 'Invalid height';
    } else if (isNaN(weight) || weight <= 0){
        result.textContent = 'Invalid weight';
    } else {
        bmi = (weight / ((height / 100) ** 2));
        result.textContent = bmi.toFixed(1);
    }

    if (bmi < 18.5) {
        category.innerHTML = '<span><h3>Underweight</h3></span>';
    } else if (bmi < 25) {
        category.innerHTML = '<span><h3>Normal weight</h3></span>';
    } else if (bmi < 30) {
        category.innerHTML = '<span><h3>Overweight</h3></span>';
    } else if (bmi < 35) {
        category.innerHTML = '<span><h3>Obese (Class I)</h3></span>';
    } else if (bmi < 40) {
        category.innerHTML = '<span><h3>Obese (Class II)</h3></span>';
    } else {
        category.innnerHTML = '<span><h3>Obese (Class III)</h3></span>';
    }
});