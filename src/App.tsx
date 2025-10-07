import './App.css'
import Calculator from './components/Calculator'

function App() {
  return (
    <>
      <header className='bg-amber-50 font-serif text-center py-6 shadow-amber-50 shadow-md'>
        <h1 className='text-5xl'>Egyszerű számológép</h1>
      </header>
      <main className='flex justify-center items-center h-[60vh]'>
        <Calculator/>
      </main>
    </>
  )
}

export default App
