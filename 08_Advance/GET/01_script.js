const textBox = document.getElementById('username-input');
const userDetailsButton = document.getElementById('get-details-btn');
const card = document.getElementById('user-card');

const profilePhoto = document.getElementById('user-avatar');
const userName = document.getElementById('user-login');
const name = document.getElementById('user-name');
const followers = document.getElementById('followers-count');
const following = document.getElementById('following-count');
const publicRepos = document.getElementById('repos-count');
const errorMessage = document.getElementById('error-message');

const baseURL = 'https://api.github.com/users/';

userDetailsButton.addEventListener('click', function(event) {
    console.log(event);
    event.preventDefault();
    const completeURL = baseURL + textBox.value;

    const xhr = new XMLHttpRequest();
    xhr.open('GET', completeURL);
    xhr.send();

    xhr.onreadystatechange = function() {
        if(xhr.readyState === 4){
            if(xhr.status === 404) {
                errorMessage.style.display = 'block';
                card.style.display = 'none';
            } else {
                errorMessage.style.display = 'none';
                console.log(this.responseText);
                profilePhoto.src = JSON.parse(this.responseText).avatar_url;
                name.textContent = JSON.parse(this.responseText).name;
                userName.textContent = "@" + JSON.parse(this.responseText).login;
                followers.textContent = JSON.parse(this.responseText).followers;
                following.textContent = JSON.parse(this.responseText).following;
                publicRepos.textContent = JSON.parse(this.responseText).public_repos;
                card.style.display = 'block';
            };
        };
    };
});



