import React from 'react';
import './Btn.css'

const Btn = (props) => {
    return (
        <div>
            <button className="btn">
                {props.children}

            </button>
        </div>
    );
};

export default Btn;