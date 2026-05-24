const Button = ({ children }) => {
  return (
    <button className="rounded-xl bg-black px-6 py-3 font-medium text-white transition-all duration-300 hover:bg-gray-800">
      {children}
    </button>
  )
}

export default Button
