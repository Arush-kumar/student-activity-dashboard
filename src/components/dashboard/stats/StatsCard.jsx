
const StatsCard = () => {
  return (
    <div className="h-fit w-60 bg-zinc-800 p-4 flex flex-col justify-between rounded-lg border border-white">
      <h3 className="text-white text-xl">Total Test</h3>
      <h2 className="text-white text-4xl">10</h2>
      <div className="font-light text-sm text-white">
        <p><span>5</span> pending</p>
        <p><span>5</span> attempted</p>
      </div>
    </div>
  )
}

export default StatsCard
