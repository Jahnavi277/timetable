import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import './App2.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="box" >
      <h1>Timetable S-2</h1>
      <table>
        <tr id="color">
     <th>Day</th>
     <th>1-2 (7:10-8:50)</th>
     <th>3-4 (9:20-11:00)</th>
     <th>5-6 (11:10-12:50)</th>
    
        </tr>
        
        <tr className="one">
          <td>Monday</td>
         <td>25EC2101E-L - S-2 -RoomNo-L303</td>
          <td>25SC1204E-S - S-2 -RoomNo-L303</td>
           <td>25CS1201E-S - S-2 -RoomNo-L303</td>
        </tr>
        <tr className="two">
          <td>Tuesday</td>
          <td>25MT1205E-L - S-2 -RoomNo-L303</td>
          <td>25SC1204E-S - S-2 -RoomNo-L303</td>
          <td>25CS1201E-S - S-2 -RoomNo-L303</td>
          
        </tr>

        <tr className="three">
           <td>Wednesday</td>
           <td>25SC1204E-L - S-2 -RoomNo-L303</td>
           <td>25EC2101E-S - S-2 -RoomNo-L303</td>
           <td>25UC1204E-P - S-2 -RoomNo-L303</td>
        </tr>
        <tr className="four">
           <td>Thursday</td>
           <td>25SC1204E-P - S-2 -RoomNo-L303</td>
           <td>25EC2101E-S - S-2 -RoomNo-L303</td>
           <td>25UC1204E-P - S-2 -RoomNo-L303</td>
        </tr>
        <tr className="five">
          <td>Friday</td>
           <td>25MT1205E-P - S-2 -RoomNo-L303</td>
           <td>25CS1201E-P - S-2 -RoomNo-L303</td>
           <td>25SC1204E-S - S-2 -RoomNo-L303</td>
        </tr>
        <tr className="six">
           <td>Saturday</td>
            <td>25MT1205E-P - S-2 -RoomNo-L303</td>
           <td>25CS1201E-P - S-2 -RoomNo-L303</td>
           <td>25SC1204E-S - S-2 -RoomNo-L303</td>
        </tr>
      
      </table>
    </div>
  )
}

export default App
