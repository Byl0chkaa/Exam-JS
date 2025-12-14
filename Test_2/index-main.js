// Fetch users from API
fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(users => {
        const userBlockDiv = document.getElementById('user-block');

        for (const user of users) {

            // Create container for user
            const userDiv = document.createElement('div');
            userDiv.classList.add('user-info');

            userDiv.innerText += `
            User ID: ${user.id},
            User Name: ${user.name}`;

            // Create button for details
            const userDetailsBtn = document.createElement('button');
            userDetailsBtn.classList.add('user-details-button');
            userDetailsBtn.innerText = 'User Details';
            userDetailsBtn.href = `user-details.html`;

            // Handle click to save data and redirect
            userDetailsBtn.addEventListener('click', function (e) {
                e.preventDefault();
                // Save user object to LocalStorage to use on the next page
                localStorage.setItem('currentUserDetails', JSON.stringify(user));
                // Redirect to details page
                window.location.href = this.href;
            })
            userDiv.appendChild(userDetailsBtn);
            userBlockDiv.appendChild(userDiv);
        }
    });
