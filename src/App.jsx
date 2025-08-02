import './App.css'

function App() {

  return (
    <>
    <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-start', height: '100vh', backgroundColor: 'red' }}>
      <h1
        style={{
          transition: 'color 0.3s',
          cursor: 'pointer'
        }}
        onMouseEnter={e => (e.target.style.color = '#0078d4')}
        onMouseLeave={e => (e.target.style.color = '')}
      >
        CICD DevOps
      </h1>
    </div>
    </>
  )
}

export default App
