import {useState} from 'react'

const MyComp=({title})=>{
const [state, setState] = useState(0);

    return (
        <>
        <h1>
            {title}
        </h1>
        <p>Результат: {state}</p>
        <button onClick={() => setState(oldState => oldState + 1)}>увеличить state на 1</button>
        </>
    )
}

export default MyComp