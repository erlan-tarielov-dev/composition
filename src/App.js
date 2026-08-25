import NewComponent from "./NewComponent";
import Card from "./Card";
import Btn from "./Btn";
import Comment from './Comment'
import './App.css'
import { useRef } from "react";


function App() {

  let user = {
    name: 'Hello Kitty',
    text: 'I hope you enjoy learning React!'

  }

  const inputRef = useRef(null);

  function focusIyput(params) {
    inputRef.current.focus()
    
  }
  return (
    <>
    <input ref={inputRef}/>
    <button onClick={focusIyput}>Focus</button>
    </>
  )


  return (
    <div className="App">
      {/* <Comment user={user}/> */}
   

    </div>
  );
}

export default App;
