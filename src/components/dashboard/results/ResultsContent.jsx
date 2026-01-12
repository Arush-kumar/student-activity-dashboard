import ResultsFirstRowContent from "./ResultsFirstRowContent"
import ResultSecondRowContent from "./ResultSecondRowContent"

const ResultsContent = () => {
  return (
    <div className="h-fit w-full flex flex-col gap-2 text-white">
      <ResultsFirstRowContent />
      <ResultSecondRowContent />
    </div>
  )
}

export default ResultsContent
