import './App.css'
import Cardes from './Component/Cardes'
import Navber from './Component/Navebar'
import Heder from './Component/Heder'
import members from './types/Member'
function App() {
  return (

    <>

      <Navber />
      <main className='w-[85%] m-auto'>
        <Heder />
        <section>
          <div className="grid grid-cols-3 gap-4 my-7">
            {members.length === 0
              ? <h1 className='font-bold text-[25px]'>No members found</h1>
              : members.map((m) => <Cardes key={m.id} {...m} />)}
          </div>
        </section>
      </main>

    </>
  )
}

export default App
// members.map((m) => <Cardes key={m.id}{...m} />