import StartTestButton from "./StartTestButton"

const TestCard = () => {
  return (
    <>
      <div className="h-fit w-40 bg-zinc-700 text-white px-4 py-2 rounded-lg shadow border">
        <h3 className="text-xl font-semibold mb-2">Test 1</h3>
        <div className="flex h-fit w-fit flex-col text-xs gap-0.5">
          <p><span>100</span> Questions</p>
          <p><span>60</span> Minutes</p>
          <StartTestButton />
        </div>
      </div>
    </>
  )
}

export default TestCard
