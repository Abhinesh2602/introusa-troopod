const rows = [
  {
    label: "Ownership",
    values: ["Changing priorities", "Project-based", "Lack of ownership"],
  },
  {
    label: "Website Expertise",
    values: ["Limited", "Template-driven", "Unreliable"],
  },
  {
    label: "Execution Speed",
    values: ["Slow at scale", "Hard to move fast", "Inconsistent"],
  },
  {
    label: "Costing",
    values: ["High to maintain", "Expensive to retain", "Cheap but risky"],
  },
];

const columns = ["In-house teams", "Agencies", "Freelancers"];

const OptionsSection = () => {
  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-center leading-tight tracking-tight">
          There's no true{" "}
          <span className="text-gradient">full-stack website growth partner</span>{" "}
          as of today
        </h2>

        <div className="mt-10 sm:mt-12 md:mt-20 overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[680px] border-collapse text-sm md:text-base">
            <thead className="bg-card">
              <tr className="border-b border-border/50">
                <th className="text-left font-medium text-foreground py-4 md:py-6 pl-4 md:pl-6 pr-3 md:pr-4">Key Limitations</th>
                {columns.map((col) => (
                  <th
                    key={col}
                    className="text-center font-medium text-muted-foreground py-4 md:py-6 px-3 md:px-4 min-w-[160px]"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-card">
              {rows.map((row, i) => (
                <tr
                  key={row.label}
                  className={i < rows.length - 1 ? "border-b border-border/50" : ""}
                >
                  <td className="py-4 md:py-6 pr-3 md:pr-4 font-medium text-foreground pl-4 md:pl-6">
                    {row.label}
                  </td>
                  {row.values.map((val, j) => (
                    <td
                      key={j}
                      className="py-4 md:py-6 px-3 md:px-4 text-center text-muted-foreground"
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-center text-muted-foreground mt-10 md:mt-16 text-base sm:text-lg md:text-xl lg:text-2xl">
          Each option solves part of the problem, none solve it fully
        </p>
      </div>
    </section>
  );
};

export default OptionsSection;
