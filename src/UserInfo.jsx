import React from 'react';

const UserInfo = (props) => {
    return (
        <div className='userInfo'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_sDLjQJRy-_0YoCv7TP3qZ2VDv76S23wywnfjJ7h5zPnzGM4-nBzIo6yE&s=10" alt="cat" />
                <div className="userName">{props.user.name}</div>
        </div>
    );
};

export default UserInfo;