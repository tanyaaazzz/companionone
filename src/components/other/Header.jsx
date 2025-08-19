import React from "react";
import { setLocalStorage } from "../../utils/localStorage";

const Header = (props) => {
  /*const [username, setUsername] = useState(' ') 
  if(!data){
    setUsername('Admin')
  }else{
    setUsername(data.firstname)
  }*/
 const logOutUser=()=>{
  localStorage.setItem('loggedInUser','')
  props.changeUser('')
  
 }
  
  return (
    <header className="flex justify-between items-center px-6 py-4 bg-[#1C1C1C] text-white shadow-md">
      <h1 className="text-xl font-semibold">
        Hello <span className="text-blue-400">username</span>
      </h1>
      <button  onClick={logOutUser} className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-medium">
        Log Out
      </button>
    </header>
  );
};

export default Header;
