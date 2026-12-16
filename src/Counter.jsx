
import { useDispatch, useSelector } from "react-redux"
import { decrement, increment, reset } from "./Store/CounterSlice"


function Counter() {

    const counterValue = useSelector((state) => state.counter.value)
    // 
    const dispatch = useDispatch()



    return (
        <>
            <div className='d-flex align-items-center justify-content-center w-100 flex-column'>
                <h3 style={{ fontSize: '60px' }}>100</h3>
                <div className='mt-4'>
                    <button className='btn btn-danger' onClick={() => dispatch(decrement())}>DECREMENT</button>
                    <button className='btn btn-warning ms-3' onClick={() => dispatch(reset())} style={{ width: '120px' }}>RESET</button>
                    <button className='btn btn-success ms-3' onClick={() => dispatch(increment())}>INCREMENT</button>
                </div>
            </div>
        </>
    )
}

export default Counter
