import type { LevelResults } from "@/data/projects";

const EMPTY = "–";

export function LevelBreakdown({ data }: { data: LevelResults }) {
  return (
    <figure>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="text-muted">
            <tr className="border-b border-border">
              <th scope="col" className="px-4 py-3 font-medium">
                Model
              </th>
              {data.levels.map((level) => (
                <th key={level.id} scope="col" className="px-3 py-3 font-medium">
                  <div>{level.id}</div>
                  <div className="text-xs font-normal tabular-nums">
                    {level.optimal} / {level.budget} steps
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row) => (
              <tr
                key={row.model}
                className="border-b border-border last:border-b-0"
              >
                <th scope="row" className="px-4 py-3 font-medium">
                  {row.model}
                </th>
                {data.levels.map((level) => {
                  const cell = row.cells[level.id];
                  return (
                    <td key={level.id} className="px-3 py-3">
                      {cell ? (
                        <>
                          <div className="tabular-nums">
                            {cell.wins}/{cell.runs}
                          </div>
                          <div
                            className="mt-1 h-1.5 w-full min-w-12 rounded-full bg-border"
                            aria-hidden="true"
                          >
                            <div
                              className="h-full rounded-full bg-foreground"
                              style={{
                                width: `${(cell.wins / cell.runs) * 100}%`,
                              }}
                            />
                          </div>
                        </>
                      ) : (
                        EMPTY
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 max-w-2xl text-sm text-muted">
        {data.caption}
      </figcaption>
    </figure>
  );
}
