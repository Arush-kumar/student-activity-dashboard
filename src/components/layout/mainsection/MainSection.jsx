import ResultsContent from "../../dashboard/results/ResultsContent";
import StatsGrid from "../../dashboard/stats/StatsGrid";
import TestsList from "../../dashboard/tests/TestsList";
import Greeting from "./Greeting";

const MainSection = () => {
  return (
    <div className="px-12 py-0 flex flex-col gap-3 bg-zinc-900 w-5/6">
      <Greeting />
      <StatsGrid />
      <TestsList />
      <ResultsContent />
    </div>
  );
};

export default MainSection;
