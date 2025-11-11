import React from "react";

export default function RatesTable({ data, updated }) {
  if (!data) return null;

  return (
    <div className="overflow-x-auto border rounded-lg shadow-md">
      <table className="min-w-full border-collapse">
        <thead className="bg-green-600 text-white">
          <tr>
            <th className="px-4 py-2 text-left">Category</th>
            <th className="px-4 py-2 text-left">Rate (₱/kWh)</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(data).map(([category, rate]) => (
            <tr key={category} className="border-b">
              <td className="px-4 py-2 capitalize">{category}</td>
              <td className="px-4 py-2">{rate.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm text-gray-500 text-center mt-2">
        Updated on {new Date(updated).toLocaleDateString()}
      </p>
    </div>
  );
}
