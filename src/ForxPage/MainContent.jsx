import React from "react";
import Cards from "../Components/Cards";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";



 const MainContnet = () =>{

        const rgArr = ['RG','WG','WR','RG','RG','WR','GR','GR', 'RG','RG','RG']

  return (
    <div className=" bg-gray-50 flex flex-col items-center justify-center">
      
          <Header/>

        {
           rgArr.map((val) =>(
                <Cards colorCode = {val}/>
           )) 
        }
        

        <Footer/>
   </div>
  );
}

export default MainContnet