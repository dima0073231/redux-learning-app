export default function Home() {
  return (
    <div className="container">
      <div className="card">
        <h1 className="glow">Redux Learning Platform</h1>
        <p>
          Інтерактивний спосіб зрозуміти Redux, Toolkit та асинхронні процеси.
        </p>
      </div>

      <div className="card">
        <h2>Що ти тут побачиш?</h2>
        <ul className="list-clean" style={{ marginTop: '10px' }}>
          <li>⚡ Реальний state management</li>
          <li>🧠 Redux Toolkit без болю</li>
          <li>🌐 Async запити з API</li>
        </ul>
      </div>
    </div>
  )
}