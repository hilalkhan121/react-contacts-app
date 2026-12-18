import './App.css'
import Contact from './Component/Contact'
import AddContact from './Component/AddContact'
import useDisclouse from './hooks/useDisclouse'
import { useContacts } from './Context/ContactContext'

function App() {
  const { loading, filteredText, searchText, setSearchText } = useContacts()
  const { isOpen, onClose, onOpen } = useDisclouse()

  return (
    <>
      <div className='flex justify-center w-full py-4'>
        <div className='bg-gray-500 w-full max-w-md h-[calc(100dvh-2rem)] flex flex-col overflow-hidden rounded-lg'>

          <header className='shrink-0 p-5'>
            <div className='flex justify-center items-center gap-2 bg-white h-15 rounded-lg'>
              <img src='logos_firebase.svg' alt='logos' className='w-5' />
              <h1>Firebase Contact App</h1>
            </div>

            <div className='flex gap-3 mt-5 items-center'>
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                type='text'
                placeholder='search contact'
                className='flex-1 h-10 px-4 border border-white rounded-lg outline-none text-white placeholder:text-gray-300'
              />
              <img
                onClick={onOpen}
                src='Group 1.png'
                alt='add contact'
                className='w-10 cursor-pointer'
              />
            </div>
          </header>

          <main className='flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y thin-scrollbar flex flex-col gap-3 px-5 pb-5'>
            {loading ? (
              <p className='text-center font-bold text-2xl text-white mt-10'>Loading....</p>
            ) : filteredText.length > 0 ? (
              filteredText.map((contact) => (
                <Contact key={contact.id} contact={contact} />
              ))
            ) : (
              <div className='flex-1 flex flex-col justify-center items-center gap-3'>
                <img src='HandsContact.png' alt='no contact' className='w-24' />
                <p className='text-center text-2xl font-bold text-white'>No Contact Found</p>
              </div>
            )}
          </main>
        </div>
      </div>

      {isOpen && <AddContact onClose={onClose} />}
    </>
  )
}

export default App