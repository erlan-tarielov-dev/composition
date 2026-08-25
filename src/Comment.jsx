import React from 'react';
import UserInfo from './UserInfo';
import CommentText from './CommentText';
import CommentDate from './CommentDate';

const Comment = (props) => {
    return (
        <div className='comment'>
            <div className='userInfo'>
                <UserInfo user={props.user}/>
            </div>
            <div className='commentText'>
                <CommentText user={props.user}/>
            </div>
            <div className='commentDate'>
                <CommentDate user="01.07.2026"/></div> 
        </div>
    );
};

export default Comment;