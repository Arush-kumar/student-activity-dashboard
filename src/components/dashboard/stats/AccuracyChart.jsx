import CircularProgress from "../../ui/progress/CircularProgress"
import StatsCard from "./StatsCard"

const AccuracyChart = () => {
  return (
    <div className="w-fit h-fit flex items-center">
      <StatsCard />
      <CircularProgress/>
    </div>
  )
}

export default AccuracyChart
