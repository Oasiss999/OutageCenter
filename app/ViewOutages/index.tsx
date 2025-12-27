import react from 'react';
import './index.css';
import { useNavigate } from "react-router";


export function ViewOutagesPage(){

    const navigate = useNavigate();

    const Nav_Back = () => {
        navigate("/");
    };

return (


    <div className='body'> 
        <div className="header">
            <button className="backButton" onClick={Nav_Back}>&larr;</button>
            <h1 className="title">Current Outages</h1>
        </div>
    </div>
);
}