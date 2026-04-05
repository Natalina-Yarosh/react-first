import {useState} from 'react'

const MyComp1=({title, text})=>{
const [state, setState] = useState(false);

    return (
        <>
        <h1>
            {title}
        </h1>
         <button onClick={() => setState(oldState => !oldState)}>{state ? 'скрыть' : 'показать'}</button>
        {state &&  <p>{text}</p>}
       
       
        </>
    )
}

export default MyComp1