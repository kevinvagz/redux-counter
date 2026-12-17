
import { useDispatch, useSelector } from "react-redux"
import { decrement, increment, reset } from "./redux/counterSlice";
import { useEffect, useState } from "react";


function Counter() {
    
    const [range,setRange] = useState(1)

    const counterValue = useSelector((state) => state.counter.value)
    // 
    const dispatch = useDispatch()

    function resetFn () {
        dispatch (reset())
        setRange(1)
    }



    return (
        <>
            <div className='d-flex align-items-center justify-content-center w-100 flex-column'>
                <h3 style={{ fontSize: '60px' }}>{counterValue}</h3>
                <div className='mt-4'>
                    <button className='btn btn-danger' onClick={() => dispatch(decrement(Number(range)))}>DECREMENT</button>
                    <button className='btn btn-success ms-3' onClick={() => dispatch(increment(Number(range)))}>INCREMENT</button>
                    <button className='btn btn-warning ms-3' onClick={() => resetFn()} style={{ width: '120px' }}>RESET</button>
                    
                </div>
            </div>

            <input type="text" className='form-control mt-3 w-100' placeholder='Enter Range'
                style={{ borderColor: 'blue' }}
                value={range}
                onChange={(e) => setRange(e.target.value)}
            />
        </>
    )
}

export default Counter
