 
export default function Notification(props) {
  
  let classString = "";
 
if ( props.isRead  == true) {
    classString = "yes-read";
  } else{
     classString = "not-read"
  }
  return <div className={classString}>{props.message}</div>;
}
