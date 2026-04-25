import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from '../features/users/usersSlice'

export default function AsyncPage() {
  const dispatch = useDispatch()
  const { data, status } = useSelector(state => state.users)

  return (
    <div className="container">

    
      <div className="card">
        <h1 className="glow">Async Redux</h1>
        <p>
          Асинхронний Redux дозволяє отримувати дані з сервера через thunk.
        </p>
      </div>

      <div className="card">
        <button onClick={() => dispatch(fetchUsers())}>
          🚀 Завантажити користувачів
        </button>
        {status === 'loading' && (
          <div className="status loading">Loading...</div>
        )}

        {status === 'success' && (
          <div className="status success">Success!</div>
        )}

        {status === 'error' && (
          <div className="status error">Error</div>
        )}
      </div>

      <div>
        {data.map(user => (
          <div key={user.id} className="card">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p style={{ color: '#94a3b8' }}>{user.phone}</p>
          </div>
        ))}
      </div>

    </div>
  )
}