import React from 'react';
import {useParams} from "react-router-dom";

const Post = ({posts}) => {
    const {id} = useParams();
    if (!posts) {
        return;
    }
    const post = posts.find((post) => String(post.id) === id);
    if (!post) {
        return <div>Post not found</div>;
    }

    return (
        <article>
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
    );
};

export default Post;
