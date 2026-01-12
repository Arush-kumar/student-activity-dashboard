
const Button = () => {
  return (
    <div className="w-fit h-fit px-2 bg-zinc-500 text-white rounded-md hover:bg-zinc-700 border">
      <div className="flex items-center gap-2 px-1">
        <span><i className="ri-toggle-line text-xl"></i></span>
        <button className="text-sm">Test Start</button>
      </div>
    </div>
  )
}

export default Button
