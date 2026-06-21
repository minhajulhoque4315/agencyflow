export function DataTable({ rows }: { rows: Array<Record<string, string>> }) {
  const headers = rows[0] ? Object.keys(rows[0]) : [];

  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-shell text-xs uppercase text-stone-500">
          <tr>
            {headers.map((header) => (
              <th className="px-4 py-3 font-bold" key={header}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line bg-white">
          {rows.map((row, index) => (
            <tr className="hover:bg-shell/70" key={`${Object.values(row).join("-")}-${index}`}>
              {headers.map((header) => (
                <td className="px-4 py-4 text-stone-700" key={header}>
                  {row[header]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
