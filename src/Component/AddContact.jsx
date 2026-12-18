import { createPortal } from 'react-dom'
import { IoMdClose } from 'react-icons/io'
import { Field, Form, Formik } from 'formik'
import { useContacts } from '../Context/ContactContext'

function AddContact({ onClose, contact, isUpdate = false }) {
  const { addContact, updateContact } = useContacts()

  const HandleSubmit = async (values) => {
    try {
      if (isUpdate) await updateContact(contact.id, values)
      else await addContact(values)
      onClose()
    } catch (error) {
      console.log(error)
    }
  }

  return createPortal(
    <div
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4'
      onClick={onClose}
    >
      <div
        className='bg-white w-full max-w-sm p-4 rounded-lg shadow-lg'
        onClick={(e) => e.stopPropagation()}
      >
        <div className='flex justify-between items-center mb-3'>
          <h2 className='font-bold text-lg'>{isUpdate ? 'Update' : 'Add'} Contact</h2>
          <IoMdClose onClick={onClose} className='text-3xl cursor-pointer' />
        </div>

        <Formik
          initialValues={
            isUpdate
              ? { name: contact.name, email: contact.email }
              : { name: '', email: '' }
          }
          onSubmit={HandleSubmit}
        >
          <Form className='flex flex-col gap-3'>
            <div>
              <label htmlFor='name'>Name</label>
              <Field
                id='name'
                type='text'
                name='name'
                placeholder='enter name....'
                className='border rounded w-full p-2 mt-1'
              />
            </div>

            <div>
              <label htmlFor='email'>Email</label>
              <Field
                id='email'
                type='email'
                name='email'
                placeholder='enter email....'
                className='border rounded w-full p-2 mt-1'
              />
            </div>

            <div className='flex justify-end'>
              <button type='submit' className='bg-yellow-500 border rounded-lg px-4 h-9'>
                {isUpdate ? 'Update' : 'Add'} Contact
              </button>
            </div>
          </Form>
        </Formik>
      </div>
    </div>,
    document.body
  )
}

export default AddContact