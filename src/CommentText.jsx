import React from 'react';

const CommentText = (props) => {
    return (
        <div className='commentText'>
            {props.user.text}
        </div>
    );
};

export default CommentText;