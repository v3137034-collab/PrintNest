
function Table({ columns = [], data = [] }) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full text-left border-collapse">

        <thead className="bg-gray-100">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className="px-5 py-3 text-sm font-semibold text-gray-700"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((row, index) => (
              <tr key={index} className="border-t hover:bg-gray-50">
                {columns.map((column) => (
                  <td key={column.key} className="px-5 py-3 text-sm text-gray-600">
                    {row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length || 1}
                className="px-5 py-6 text-center text-gray-500"
              >
                No records found.
              </td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  );
}

export default Table;
