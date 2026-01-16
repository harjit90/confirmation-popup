
const Button = ({ title, onClick }) => {

  return (
    <div>
      <button onClick={onClick} type="submit" className='border border-white/30'>{title}</button>
    </div>
  )
}

export default Button
