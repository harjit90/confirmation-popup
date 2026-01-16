import PopupButton from "./PopupButton"

const PopupBox = ({ heading, subHeading, closePopup }) => {
    return (
        <div className='text-center'>
            <h2 className='py-3 font-bold text-lg'>{heading}</h2>
            <p className='pb-5'>{subHeading}</p>
            <div className="flex flex-row justify-center">
                <button className='p-0 m-0' onClick={closePopup}><PopupButton btnTitle='No' btnBg={'#2C8CBC'} /></button>
                <button><PopupButton btnTitle='Yes' btnBg={'#DC4A36'} /></button>
            </div>
        </div>
    )
}

export default PopupBox
