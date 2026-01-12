
const Card = () => {
  return (
    <div className="h-40 w-58 bg-zinc-800 p-4 flex flex-col justify-between rounded-lg">
      <h3 className="text-white text-xl">Total Test</h3>
      <h2 className="text-white text-4xl">10</h2>
      <div className="font-light text-sm text-white">
        <p><span>5</span>pending</p>
        <p><span>5</span>attempted</p>
      </div>
    </div>
  )
}

export default Card
