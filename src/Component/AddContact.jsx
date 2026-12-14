import React from 'react'
import { IoMdClose } from "react-icons/io";
import {Field, Form, Formik} from 'formik'
import { useContacts } from '../Context/ContactContext';


function AddContact({onClose, contact, isUpdate = false}) {
    const {addContact, updateContact} = useContacts()

    const HandleSubmit = async(values) => {
       try {
         if(isUpdate) await updateContact(contact.id, values)
         else await  addContact(values)
        onClose()
       } catch (error) {
        console.log(error)
       }
        
    }

  return (
    <>
    <div className='bg-white w-80 h-50 p-3 relative top-60'>
        <div className='flex justify-end'>
            <IoMdClose onClick={onClose} className='text-3xl cursor-pointer'/>
        </div>
      <Formik 
      initialValues={
        isUpdate ? {
            name : contact.name,
            email: contact.email
        }
        :
        {
        name : '',
        email: ''
      }}
      onSubmit={HandleSubmit}
      >
        <Form >
        <div >
        <label htmlFor="Name">Name</label> <br />
        <Field  type="text" name='name' placeholder='enter name....' className='border-1 w-60'/>
      </div>
      <div>
        <label htmlFor="Email">Email</label> <br />
        <Field type="email" name='email' placeholder='enter email....' className='border-1 w-60'/>
      </div>
      <div className='flex justify-end p-3 w-full'>
        <button   className='bg-yellow-500 border-1 rounded-lg w-30'>{isUpdate ? 'Update' : 'Add'} Contact</button>
      </div>
      </Form>
      </Formik>
    </div>

    {/* <div className='backdrop-blur h-screen w-screen absolute top-0 z-40'></div> */}
    </>
  )
}

export default AddContact
