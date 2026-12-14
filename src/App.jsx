import React from 'react'
import './App.css'
import Contact from './Component/Contact'
import AddContact from './Component/AddContact'
import useDisclouse from './hooks/useDisclouse'
import { useContacts } from './Context/ContactContext'



function App() {
      const {loading, filteredText, searchText, setSearchText} = useContacts()
      const {isOpen, onClose, onOpen} = useDisclouse()

      

  return  (
    <>
    <div className='flex justify-center w-full  py-4'>
      <div className='bg-gray-500 w-full max-w-md  h-[calc(100dvh-2rem)] flex flex-col overflow-hidden rounded-lg'>

      <header className='shrink-0 p-5'>
      <div className='flex justify-center gap-2 bg-white w-85 h-15 ml-5 mt-5 border-non rounded-lg'>
        <img src="logos_firebase.svg" alt="logos" className='w-5'/>
        <h1 className='flex items-center'>Firebase Contact App</h1>
      </div>
      <div className='flex p-5 gap-3'>
        <div className='w-70 h-10 border-1 border-white rounded-lg'>
          <input 
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          type="text" 
          placeholder='search contact' 
          className='p-2 ml-5 outline-none'/>
        </div>
        <img onClick={() => onOpen()} src="Group 1.png" alt="icons" className='w-10 cursor-pointer'/>
      </div>
    </header>

   

      <main className='flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y thin-scrollbar flex flex-col gap-3 px-5 pb-5'>
        
        {
          loading ? (
            <p className='text-center font-bold text-2xl'>Loading....</p>
          ) : (
            filteredText.length > 0 ? (
           filteredText.map((contact) => (
            <Contact key={contact.id} contact = {contact}/>
          ))
         ) : (
          <div className='flex-1  flex justify-center items-center gap-2 mt-20'>
            <img src="HandsContact.png" alt="" />
            <p className='text-center text-2xl font-bold'>No Contact Found</p>
          </div>
         )
          )
         
        }
      </main>


    </div>
    </div>

     <div className='absolute top-0 left-75'>
            {
            isOpen && <AddContact onClose={onClose}/>
            }
        </div>
    </>
  )
}

export default App
