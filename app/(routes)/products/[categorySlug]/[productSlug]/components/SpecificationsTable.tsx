import { Product } from "@/app/types/category";
import { buildSpecRows } from "@/app/lib/productFields";

interface SpecificationsTableProps {
  product: Product;
}

export function SpecificationsTable({ product }: SpecificationsTableProps) {
  const rows = buildSpecRows(product);
  if (rows.length === 0) {
    return null;
  }

  return (
    <div>
      <h3 className="text-sm font-semibold text-zinc-600">Specifications</h3>
      <div className="mt-4 overflow-hidden rounded-md ring-1 ring-zinc-200">
        <table className="min-w-full">
          <thead className="bg-zinc-800">
            <tr>
              <th
                scope="col"
                className="px-4 py-3.5 text-left text-sm font-semibold text-white"
              >
                Specification
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 text-left text-sm font-semibold text-white"
              >
                Value
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 bg-white">
            {rows.map(({ label, value }) => (
              <tr key={label} className="even:bg-zinc-50">
                <th
                  scope="row"
                  className="w-2/5 px-4 py-4 text-left align-top text-sm font-medium text-zinc-600"
                >
                  {label}
                </th>
                <td className="px-4 py-4 text-left text-sm text-zinc-900">
                  {value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
