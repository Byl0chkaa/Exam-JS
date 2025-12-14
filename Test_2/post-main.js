window.onload = function () {
    const postDiv = document.getElementById('post-block');

    const postDetailsString = localStorage.getItem('currentPostDetails');
    if (postDetailsString) {
        const postDetails = JSON.parse(postDetailsString);

        // Display Post Info
        const postInfo = document.createElement('div');

        postInfo.innerHTML = `
            <h3>Title: ${postDetails.title}</h3>
            <p>UserId: ${postDetails.userId}</p>
            <p>PostId: ${postDetails.id}</p>
            <p>Post Details: ${postDetails.body}</p>`;

        let POST_ID = postDetails.id;
        postDiv.appendChild(postInfo);

        // Fetch Comments
        fetch(`https://jsonplaceholder.typicode.com/posts/${POST_ID}/comments`)
            .then(res => res.json())
            .then(comments => {
                if (comments && comments.length > 0) {

                    // Create wrapper for comments
                    const commentsBlock = document.createElement('div');
                    commentsBlock.classList.add('comments-block');
                    const label = document.createElement('h4');
                    label.innerText = 'Comments:';
                    commentsBlock.appendChild(label);
                    comments.forEach(comment => {
                        const commentInfo = document.createElement('div');
                        commentInfo.classList.add('comment-info');
                        commentInfo.innerHTML = `
                        <p>${comment.body}</p>`;
                        commentsBlock.appendChild(commentInfo);
                    })
                    postDiv.appendChild(commentsBlock)
                }
            });
    }

}
