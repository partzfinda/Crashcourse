import { TableData } from "@/data/course-data";

interface DataTableProps {
  table: TableData;
}

export function DataTable({ table }: DataTableProps) {
  return (
    <div className="my-6 overflow-x-auto rounded-lg" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
      <table className="w-full text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
        <thead>
          <tr
            style={{
              backgroundColor: "rgba(255,149,0,0.06)",
              borderBottom: "3px solid rgba(255,149,0,0.3)",
            }}
          >
            {table.headers.map((header, i) => (
              <th
                key={i}
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                style={{
                  color: "#ff9500",
                  fontFamily: "Manrope, sans-serif",
                }}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className="transition-colors hover:bg-white/[0.02]"
              style={{
                backgroundColor: rowIdx % 2 === 0 ? "#1e2127" : "#242830",
                borderBottom: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              {row.map((cell, cellIdx) => (
                <td
                  key={cellIdx}
                  className="px-4 py-3"
                  style={{
                    color: cellIdx === 0 ? "rgba(0,217,255,0.9)" : "rgba(244,241,234,0.7)",
                    fontFamily: cellIdx === 0 ? "JetBrains Mono, monospace" : "Inter, sans-serif",
                    fontSize: cellIdx === 0 ? "13px" : "14px",
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
