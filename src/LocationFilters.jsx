import { getLocationOptions } from "./locationFilterUtils";

const locationLevels = [
  ["state", "State"],
  ["district", "District"],
  ["mandal", "Mandal"],
  ["village", "Village"],
];

export default function LocationFilters({
  records,
  filters,
  fixedFilters = {},
  onChange,
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {locationLevels.map(([level, label]) => {
        const fixedValue = fixedFilters[level];
        const options = getLocationOptions(records, level, filters, fixedFilters);
        const value = fixedValue || filters[level] || "";

        return (
          <label key={level} className="block">
            <span className="mb-1.5 block text-xs font-semibold text-slate-600">
              {fixedValue ? `Assigned ${label.toLowerCase()}` : label}
            </span>
            <select
              aria-label={`Filter by ${label.toLowerCase()}`}
              value={value}
              disabled={Boolean(fixedValue)}
              onChange={(event) => onChange(level, event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-indigo-400 disabled:bg-slate-100 disabled:text-slate-500"
            >
              {!fixedValue && (
                <option value="">All {`${label.toLowerCase()}s`}</option>
              )}
              {options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        );
      })}
    </div>
  );
}
