import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import './App2.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="box" >
      <table>
        <tr id="color">
     <th>Day</th>
     <th>1-2</th>
     <th>3-4</th>
     <th>5-6</th>
    
        </tr>
        
        <tr className="one">
          <td>Monday</td>
          <td>DDCA</td>
         <td>DSA</td>
         <td>FEDF&UI</td>
        </tr>
        <tr className="two">
          <td>Tuesday</td>
          <td>Maths</td>
           <td>DSA</td>
            <td>FEDF&UI</td>
        </tr>

        <tr className="three">
           <td>Wednesday</td>
            <td>DSA</td>
             <td>DDCA</td>
              <td>ENG</td>
        </tr>
        <tr className="four">
           <td>Thursday</td>
            <td>DSA</td>
             <td>DDCA</td>
              <td>Eng</td>
        </tr>
        <tr className="five">
          <td>Friday</td>
           <td>Maths</td>
            <td>FEDF&UI</td>
             <td>DSA</td>
        </tr>
        <tr className="six">
           <td>Saturday</td>
            <td>Maths</td>
             <td>FEDF&UI</td>
              <td>DSA</td>
        </tr>
      
      </table>
    </div>
  )
}

export default App
