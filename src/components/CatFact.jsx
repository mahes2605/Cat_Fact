import { useState,useEffect } from "react"
import catImg from '../Images/efvc_zuy5_230425.jpg';
export default function CatFact(props) {
    const [catFact,setCatFact]=useState('')

    const url='https://catfact.ninja/fact';


    const getCatFact= async() => {
        const response=await fetch(url);
        const data=await response.json()
        setCatFact(data.fact)
        
    }
   
    return(
    <div style={{margin:'20px'}}>
        <div>
        <img src={catImg} style={{height:'150px', width:'150px',marginBottom:'60px',left:'200px', marginLeft:"10px"}} />
        <div>
        <button style={{marginRight:'5px'}}  onClick={getCatFact}>Get Fact</button  >
        </div>
        <p>{catFact}</p>
        
        </div>
    </div>
 )
};
