import React from 'react'
import { MdDelete } from "react-icons/md";
import { IoMdContact } from "react-icons/io";
import {GrUpdate} from 'react-icons/gr'
import useDisclouse from '../hooks/useDisclouse';
import AddContact from './AddContact';
import { useContacts } from '../Context/ContactContext';

function Contact({contact}) {
    const {deletContact} = useContacts()
    const {onOpen, onClose, isOpen} = useDisclouse()

  return (
    <>
    <div>
      <div key={contact.id}
             className='flex justify-between items-center w-full shrink-0 rounded-lg bg-orange-400 p-2 shrink-0'
             >
              
              <div className='flex gap-3'>
                <div>
                  <IoMdContact className='text-4xl'/>
                </div>
                <div>
                <h1 className='text-lg'>{contact.name}</h1>
                <p className='text-sm'>{contact.email}</p>
                </div>
              </div>

              <div className='flex gap-2'>
                  <GrUpdate onClick={onOpen}  className='text-2xl'/>
                  <MdDelete onClick={() => deletContact(contact.id)} className='text-2xl'/>

              </div>
            </div>
    </div>

    <div className='absolute top-0 left-75'>
        {isOpen && <AddContact isUpdate onClose={onClose} contact={contact}/> }
    </div>

    
    </>
  )
}

export default Contact
