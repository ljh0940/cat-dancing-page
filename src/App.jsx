import DancingCat from './components/DancingCat'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🐱 댄싱 캣 파라다이스 🐱</h1>
        <p className="app-subtitle">고양이와 함께 신나는 춤 파티에 참여하세요!</p>
      </header>

      <main className="app-main">
        <DancingCat />
      </main>

      <footer className="app-footer">
        <p>💖 React와 CSS로 만든 인터랙티브 애니메이션 💖</p>
      </footer>
    </div>
  )
}

export default App
