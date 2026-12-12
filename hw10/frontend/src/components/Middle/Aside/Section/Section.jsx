import React from 'react';

const Section = ({post}) => {
    return (
        <section>
            <div className="header">
                {post.title}
            </div>
            <div className="body">
                <p style={{whiteSpace: "pre-wrap"}}>{post.text}</p>
            </div>
            <div className="footer">
                <a href="#">View all</a>
            </div>
        </section>
    );
};

export default Section;