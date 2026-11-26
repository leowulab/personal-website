import type { ModelResult, Results } from "@/data/projects";

const roleLabel: Record<ModelResult["role"], string | null> = {
  baseline: "Baseline",
  reference: "Reference",
  model: null,
  upcoming: null,
};

const EMPTY = "–";

/** 95% Wilson score interval for wins out of runs, as fractions 0-1. */
function wilsonInterval(wins: number, runs: number): [number, number] {
  const z = 1.96;
  const p = wins / runs;
  const denominator = 1 + (z * z) / runs;
  const center = p + (z * z) / (2 * runs);
  const margin = z * Math.sqrt((p * (1 - p)) / runs + (z * z) / (4 * runs * runs));
  return [(center - margin) / denominator, (center + margin) / denominator];
}

function winRate(row: ModelResult): number | undefined {
  if (row.wins === undefined || !row.runs) return undefined;
  return row.wins / row.runs;
}

function formatCount(value?: number) {
  if (value === undefined) return EMPTY;
  if (Number.isInteger(value)) return String(value);
  return value < 1 ? value.toFixed(2) : value.toFixed(1);
}

function formatEfficiency(value?: number) {
  return value === undefined ? EMPTY : value.toFixed(2);
}

function formatTokens(value?: number) {
  return value === undefined ? EMPTY : `${Math.round(value / 1000)}k`;
}

export function ModelLeaderboard({ results }: { results: Results }) {
  const reference = results.rows.find((row) => row.role === "reference");
  const referenceRate = reference ? winRate(reference) : undefined;

  // The comparison column only appears once a non-reference model has results.
  const showDifference =
    referenceRate !== undefined &&
    results.rows.some((row) => row.role === "model" && winRate(row) !== undefined);
  const columnCount = showDifference ? 7 : 6;

  function difference(row: ModelResult) {
    const rate = winRate(row);
    if (row.role !== "model" || rate === undefined || referenceRate === undefined) {
      return EMPTY;
    }
    const diff = Math.round((rate - referenceRate) * 100);
    return `${diff > 0 ? "+" : ""}${diff} pts`;
  }

  return (
    <figure>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[48rem] text-left text-sm">
          <thead className="text-muted">
            <tr className="border-b border-border">
              <th scope="col" className="px-4 py-3 font-medium">
                Model
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Win rate
              </th>
              {showDifference && (
                <th scope="col" className="px-4 py-3 font-medium">
                  {`vs ${reference?.model}`}
                </th>
              )}
              <th scope="col" className="px-4 py-3 font-medium">
                Efficiency
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Wall bumps
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Invalid calls
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Tokens in
              </th>
            </tr>
          </thead>
          <tbody>
            {results.rows.map((row) => {
              const label = roleLabel[row.role];
              const rate = winRate(row);
              const interval =
                row.wins !== undefined && row.runs
                  ? wilsonInterval(row.wins, row.runs)
                  : undefined;
              return (
                <tr
                  key={row.model}
                  className={`border-b border-border last:border-b-0 ${
                    row.role === "upcoming" ? "text-muted" : ""
                  }`}
                >
                  <th scope="row" className="px-4 py-3 font-medium">
                    {row.model}
                    {label && (
                      <span className="ml-2 text-xs font-normal text-muted">
                        {label}
                      </span>
                    )}
                  </th>
                  {row.role === "upcoming" ? (
                    <td colSpan={columnCount - 1} className="px-4 py-3">
                      Coming soon
                    </td>
                  ) : (
                    <>
                      <td className="px-4 py-3">
                        {rate === undefined || !interval ? (
                          EMPTY
                        ) : (
                          <>
                            <div className="flex items-center gap-3">
                              <span className="w-10 font-medium tabular-nums">
                                {Math.round(rate * 100)}%
                              </span>
                              <div
                                className="h-1.5 w-24 rounded-full bg-border"
                                aria-hidden="true"
                              >
                                <div
                                  className="h-full rounded-full bg-foreground"
                                  style={{ width: `${rate * 100}%` }}
                                />
                              </div>
                            </div>
                            <div className="mt-1 text-xs text-muted tabular-nums">
                              {row.wins}/{row.runs} · {Math.round(interval[0] * 100)}–
                              {Math.round(interval[1] * 100)}%
                            </div>
                          </>
                        )}
                      </td>
                      {showDifference && (
                        <td className="px-4 py-3 tabular-nums">
                          {difference(row)}
                        </td>
                      )}
                      <td className="px-4 py-3 tabular-nums">
                        {formatEfficiency(row.efficiency)}
                      </td>
                      <td className="px-4 py-3 tabular-nums">
                        {formatCount(row.wallBumps)}
                      </td>
                      <td className="px-4 py-3 tabular-nums">
                        {formatCount(row.invalidCalls)}
                      </td>
                      <td className="px-4 py-3 tabular-nums">
                        {formatTokens(row.inputTokens)}
                      </td>
                    </>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 max-w-2xl text-sm text-muted">
        {results.caption}
      </figcaption>
    </figure>
  );
}
