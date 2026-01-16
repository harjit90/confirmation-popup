import './App.css'
import Button from './components/Button'
import PopupBox from './components/PopupBox'
import { useState } from 'react'
import { IoMdCloseCircleOutline } from "react-icons/io";

function App() {

  const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false)
  const [isEditPopupOpen, setIsEditPopupOpen] = useState(false)

  const closePopup = (e) => {
    e.stopPropagation();
    setIsDeletePopupOpen(false)
    setIsEditPopupOpen(false)
  }

  const openDeletePopup = () => {
    setIsDeletePopupOpen(true)
  }

  const openEditPopup = () => {
    setIsEditPopupOpen(true)
  }

  return (
    <>
      <div className='flex flex-row justify-center items-center gap-2 h-screen'>
        <Button onClick={openDeletePopup} title='Edit' setIsEditPopupOpen={setIsEditPopupOpen} />
        <Button onClick={openEditPopup} title='Delete' setIsDeletePopupOpen={setIsDeletePopupOpen} />
      </div>

      {isEditPopupOpen &&
        <div onClick={closePopup} className='w-screen h-screen bg-black/75 absolute top-0 left-0 right-0'>
          <div onClick={(e) => e.stopPropagation()} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#111111] text-white p-7 w-100 rounded-md">
            <PopupBox heading='Edit'
              subHeading='Are you sure you want to edit this?'
              closePopup={closePopup}
            />
          </div>
          <div className='absolute right-5 top-5 text-2xl cursor-pointer'><IoMdCloseCircleOutline /></div>
        </div>
      }

      {isDeletePopupOpen &&
        <div onClick={closePopup} className='w-screen h-screen bg-black/75 absolute top-0 left-0 right-0'>
          <div onClick={(e) => e.stopPropagation()} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#111111] text-white p-7 w-100 rounded-md">
            <PopupBox heading='Delete'
              subHeading='Are you sure you want to delete this?'
              closePopup={closePopup}
            />
          </div>
          <div className='absolute right-5 top-5 text-2xl cursor-pointer'><IoMdCloseCircleOutline /></div>
        </div>
      }
    </>
  )
}

export default App
