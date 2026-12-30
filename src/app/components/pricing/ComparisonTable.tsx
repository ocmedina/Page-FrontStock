import { Check, Minus } from "lucide-react";
import { cn } from "../../lib/cn";
import { COMPARISON, PLANS } from "./plans";

/** Comparación de planes según lo que habilita cada uno en el sistema. */
export default function ComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-3xl bg-white text-noche">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-b border-claro">
            <th className="w-[34%] px-6 py-5 text-base font-extrabold">Comparar planes</th>
            {PLANS.map((p) => (
              <th
                key={p.id}
                className={cn("px-4 py-5 text-center font-semibold", p.recommended ? "bg-claro text-azul" : "")}
              >
                {p.name}
              </th>
            ))}
          </tr>
        </thead>
        {COMPARISON.map((section) => (
          <tbody key={section.group}>
            <tr>
              <th
                colSpan={PLANS.length + 1}
                className="bg-noche px-6 py-2.5 text-sm font-bold text-white"
              >
                {section.group}
              </th>
            </tr>
            {section.rows.map((row) => (
              <tr key={row.label} className="border-t border-claro">
                <td className="px-6 py-3.5 font-semibold">{row.label}</td>
                {row.values.map((v, i) => (
                  <td key={i} className={cn("px-4 py-3.5 text-center", PLANS[i].recommended && "bg-claro/60")}>
                    {v === true ? (
                      <Check className="mx-auto h-4 w-4 text-azul" strokeWidth={2.5} aria-label="Incluido" />
                    ) : v === false ? (
                      <Minus className="mx-auto h-4 w-4 text-noche/35" aria-label="No incluido" />
                    ) : (
                      <span className="font-bold">{v}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
