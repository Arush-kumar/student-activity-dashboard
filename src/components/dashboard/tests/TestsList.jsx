import TestCard from "./TestCard"

const TestsList = () => {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-white">Tests</h2>
      <div className="flex gap-6">
        <TestCard />
        <TestCard />
        <TestCard />
        <TestCard />
      </div>
    </div>
  )
}

export default TestsList
