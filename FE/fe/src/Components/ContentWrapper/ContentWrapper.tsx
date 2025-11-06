import Home from '../Home/Home'
import AddMeeting from '../AddMeeting/AddMeeting'
import { useState } from "react"
import "./ContentWrapper.css";


const ContentWrapper = () => {
    const [whatToShow, setWhatToShow] = useState("home")
  return (    
    <div id='content-wrapper-container'>        
        <div id='links-container'>
            <button className='link' onClick={()=>setWhatToShow("home")}> Home </button>
             <button className='link' onClick={() => setWhatToShow("addMeeting")}>Add Meeting</button>
        </div>

        <div id='content-container'>
            {(whatToShow === "home") && <Home/>}
            {(whatToShow === "addMeeting") && <AddMeeting/>}
        </div>

    </div>
  )
}

export default ContentWrapper