import React from 'react';

const Index = ({posts}) => {
    if (posts) {
        const sortedPosts = [...posts].sort((a, b) => new Date(b.creationTime) - new Date(a.creationTime))

        return (
            <div>
                {sortedPosts.map((post) =>
                    <article key={post.id}>
                        <div className="title">
                            {post.title}
                        </div>
                        <div className="information">
                            Author: {post.user.login} Creation Time: {new Date(post.creationTime).toLocaleString()}
                        </div>
                        <div className="body">
                            <p style={{whiteSpace: "pre-wrap"}}>{post.text}</p>
                        </div>
                    </article>
                )}
            </div>
        );
    }
};

export default Index;