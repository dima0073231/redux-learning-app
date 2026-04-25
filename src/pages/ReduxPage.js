import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement } from '../features/counter/counterSlice'

export default function ReduxPage() {
  const count = useSelector(state => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div className="container">
      
      {/* Описание */}
      <div className="card">
        <h1 className="glow">Redux</h1>
        <p>
          Redux — це глобальне сховище стану. Дані змінюються через dispatch → reducer → новий state.
        </p>
      </div>

      {/* Интерактив */}
      <div className="card">
        <h2>Інтерактивний приклад</h2>
        <p>Значення: <b>{count}</b></p>

        <button onClick={() => dispatch(increment())}>+ Increment</button>
        <button onClick={() => dispatch(decrement())}>- Decrement</button>
      </div>

      {/* DevTools эффект */}
      <div className="card">
        <h2>Live State</h2>

        <pre
          style={{
            marginTop: '15px',
            padding: '15px',
            borderRadius: '10px',
            background: 'black',
            color: '#38bdf8',
            overflow: 'auto'
          }}
        >
{JSON.stringify(
{
  counter: {
    value: count
  }
}, null, 2)}
        </pre>
      </div>

    </div>
  )
}