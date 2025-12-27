import react from 'react';
import './index.css';
import { useNavigate } from "react-router";


export function HomePage(){

    const navigate = useNavigate();

    const Nav_Report = () => {
        navigate("/report");
    };

    const Nav_ViewOutages = () => {
        navigate("/viewoutages");
    };

return (


    <div className='body'> 
        <div className="header">
            <h1 className="title">Outage Center</h1>
        </div>
            <div className="ButtonContainer">
                <button className="ButtonStyle" onClick={Nav_Report}>Report an Outage</button>
                <button className="ButtonStyle" onClick ={Nav_ViewOutages}>View Outages</button>
                <button className="ButtonStyle">Status Page</button>
                <button className="ButtonStyle">History</button>
            </div>
    </div>
);
}