import SidebarItem from "./SidebarItem"

const papers = [
  { label: "Paper 1", path: "/paper1" },
  { label: "Paper 2", path: "/paper2" },
  { label: "Paper 3", path: "/paper3" },
  { label: "Paper 4", path: "/paper4" },
]

const SidebarItems = () => {
  return (
    <div className="px-4 py-2 flex flex-col gap-4">
      <h3>Dashboard</h3>

      <div className="text-sm font-light">
        <h3 className="text-lg font-semibold">O Level</h3>

        <div className="mt-2 flex flex-col gap-2">
          {papers.map((paper) => (
            <SidebarItem
              key={paper.path}
              label={paper.label}
              to={paper.path}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default SidebarItems
