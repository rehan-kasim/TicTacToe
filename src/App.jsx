import Mark from './components/Mark';

function App() {
  return (
    <div className="flex gap-8 p-8">
      <div className="size-40">
        <Mark player='X' animate={true}></Mark>
      </div>
      <div className="size-40">
        <Mark player='O' animate={true}></Mark>
      </div>
    </div>
  )
}

export default App
