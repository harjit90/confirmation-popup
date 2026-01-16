
const PopupButton = ({ btnTitle, btnBg }) => {
  return (
    <div>
      <button className='me-2 text-white bg-' style={{ backgroundColor: btnBg }}>{btnTitle}</button>
    </div>
  )
}

export default PopupButton
