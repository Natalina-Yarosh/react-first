import {useState} from 'react'

const MyComp2=({title})=>{
const [state, setState] = useState('');

    return (
        <>
        <h1>
            {title}
        </h1>
        <input  onInput={(e) => setState(e.target.value)}/>
        <p>{state}</p>
        </>
    )
}

export default MyComp2