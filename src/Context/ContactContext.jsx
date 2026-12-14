import { addDoc, collection, deleteDoc, doc, onSnapshot, updateDoc } from 'firebase/firestore'
import { createContext } from 'react'
import { db } from '../Config/firebase'
import { useContext } from 'react'
import { useState, useEffect } from 'react'

const ContactContext = createContext(null)
const contactRef = collection(db, 'contacts')


export function ContactProvider({children}) {
    const [contacts, setContact] = useState([])
      const [loading, setLoading] = useState(true)
      const [searchText, setSearchText] = useState('')

      
      
      useEffect(() => {

  const unsubscribe = onSnapshot(
    contactRef,
    (snapshot) => {
      const contactList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      setLoading(false)
      setContact(contactList)
    },
    (error) => {
      console.error('Snapshot error:', error.code, error.message)
      setLoading(false)
    }
  )

  return () => unsubscribe()
}, [])

    
    const filteredText = contacts.filter((text) => {
      const Text = searchText.toLowerCase().trim()
      return (
      text.name?.toLowerCase().includes(Text) || 
      text.email?.toLowerCase().includes(Text)
      )
    })

    const addContact = (values) => addDoc(contactRef, values)
    const updateContact = (id,  values) => updateDoc(doc(db, 'contacts', id), values)
    const deletContact = (id) => deleteDoc(doc(db, 'contacts', id))

    const value = {
        loading, searchText, setSearchText,
        filteredText, addContact, updateContact, deletContact, 
    }

  return <ContactContext.Provider value={value} >{children}</ContactContext.Provider>
}

export function useContacts() {
    const cTxt = useContext(ContactContext)
    if(!cTxt) throw new Error('useContacts must be used inside <ContactProvider>')
    return cTxt
}
