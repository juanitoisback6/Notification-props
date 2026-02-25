 
import './App.css'
import Notification from './Components/Notifications';


export default function App() {
   

  function randomN () {
 return Math.random ()< 0.5;
   
  }


  return <div>
    
<div>
  <h1>Notifications</h1>
  <Notification message="Fatima commented on your post." isRead={randomN ()} />
  <Notification message="Daniel's birthday is today! 🎂" isRead={randomN ()} />
  <Notification message="Rhea just posted on their feed!" isRead={randomN ()} />
</div>
    
  </div>;
}
