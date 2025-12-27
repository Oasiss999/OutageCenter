import react from 'react';
import './index.css';
import { useNavigate } from "react-router";


export function ReportPage(){

    const navigate = useNavigate();
        const Nav_Home = () => {
        navigate("/");
    };
return (


    <div className='body'> 
        <div className="header">
            <button className="backButton" onClick={Nav_Home}>&larr;</button>
            <h1 className="title">Create A Report</h1>
        </div>

        <form className="reportForm">
            <div className="anInput">
                <label className="formLabel" htmlFor="outageType">Outage Type:</label>
                <select className="formInput" id="outageType" name="outageType">
                    <option value="internet">Internet</option>
                    <option value="application">Application</option>
                    <option value="power">Power</option>
                    <option value="other">Other</option>
                </select>
            </div>
            
            <div className="anInput">
                <label className="formLabel" htmlFor="description">Description:</label>
                <textarea className="formInput" id="description" name="description" rows={4} />
            </div>

            <div className="anInput">
                <label className="formLabel" htmlFor="location">Location:</label>
                <input className="formInput" type="text" id="location" name="location" />
            </div>

        
        <div className="anInput">
            <label className="formLabel" htmlFor="expectedResolution">Expected Resolution:</label>
            <input className="formInput" type="datetime-local" id="expectedResolution" name="expectedResolution" />
            <label className="checkboxLabel">
                <input type="checkbox" name="resolutionUnknown" /> Unknown
            </label>
        </div>


                <button className="submitButton" type="submit">Submit Report</button>
        </form>
        

    </div>
);
}