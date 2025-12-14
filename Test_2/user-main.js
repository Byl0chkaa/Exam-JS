window.onload = function () {
    const detailsDiv = document.getElementById('details-block');
    const userDetailsString = localStorage.getItem('currentUserDetails');

    if (userDetailsString) {
        const userDetails = JSON.parse(userDetailsString);

        // Container for user info
        let currentUserInfo = document.createElement('div');

        currentUserInfo.innerHTML = `
        <h3>${userDetails.name}</h3>
        User ID: ${userDetails.id} <br>
        Username: ${userDetails.username} <br>
        Email: <a href="#">${userDetails.email}</a> <br>
        Phone: ${userDetails.phone} <br>
        Website: <a href="#">${userDetails.website}</a> <br>
        <br>
        Address: <br>
        Street: ${userDetails.address.street} <br>
        Suite: ${userDetails.address.suite} <br>
        City: ${userDetails.address.city} <br>
        Zipcode: ${userDetails.address.zipcode} <br>
        Geo: ${userDetails.address.geo.lat}, ${userDetails.address.geo.lng} <br>
        <br>
        Company: <br>
        Name: ${userDetails.company.name} <br>
        Catch Phrase: ${userDetails.company.catchPhrase} <br>
        BS: ${userDetails.company.bs}
`;

        let USER_ID = userDetails.id;

        // Button to load posts
        let allPosts = document.createElement('button');
        allPosts.classList.add('all-posts-button');
        allPosts.innerText = 'Post of current user';

        // Container for posts list
        const postsDiv = document.createElement('div');

        detailsDiv.appendChild(currentUserInfo);
        detailsDiv.appendChild(allPosts);
        detailsDiv.appendChild(postsDiv)

        allPosts.addEventListener('click', function (e) {
            e.preventDefault();
            fetch(`https://jsonplaceholder.typicode.com/users/${USER_ID}/posts`)
                .then(res => res.json())
                .then(postsDet => {

                    // Clear previous posts if any
                    postsDiv.innerHTML = '';
                    if (postsDet && postsDet.length > 0) {
                        const postBlock = document.createElement('div');
                        postBlock.classList.add('post-info');
                        postsDet.forEach(post => {
                            const postCard = document.createElement('div');
                            postCard.classList.add('post-card')
                            const postTitle = document.createElement('h4');
                            postTitle.innerText = `Title: ${post.title}`

                            let userPostBtn = document.createElement('button');
                            userPostBtn.classList.add('post-detail-button');
                            userPostBtn.innerText = 'More info';
                            userPostBtn.href = `post-details.html`;

                            userPostBtn.addEventListener('click', function (e) {
                                e.preventDefault();
                                localStorage.setItem('currentPostDetails', JSON.stringify(post));
                                window.location.href = this.href;
                            });
                            postCard.append(postTitle, userPostBtn);
                            postBlock.appendChild(postCard);
                        });
                        postsDiv.appendChild(postBlock);
                    }
                });
        });
    }
}