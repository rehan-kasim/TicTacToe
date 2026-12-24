import Cell from './components/Cell.jsx';

function App() {
  return (
    <div className="flex flex-wrap gap-4 p-8">
      <div className="size-32">
        <Cell value="X" isFresh={true} disabled={true}></Cell>
      </div>     
    </div>
  )
}

export default App
