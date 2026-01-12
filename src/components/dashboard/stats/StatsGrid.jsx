import AccuracyChart from "./AccuracyChart"
import StatsCard from "./StatsCard"

const StatsGrid = () => {
  return (
      <div className="flex gap-6 items-center">
        <StatsCard />
        <StatsCard />
        <AccuracyChart />
      </div>
  )
}

export default StatsGrid
