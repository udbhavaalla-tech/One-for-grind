export function SearchField({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
  return (
    <label className="filter-field">
      <span>Search</span>
      <input className="field-input" type="search" value={value} onChange={event => onChange(event.target.value)} placeholder={placeholder} />
    </label>
  );
}

export function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: { value: string; label: string }[] }) {
  return (
    <label className="filter-field">
      <span>{label}</span>
      <select className="field-input" value={value} onChange={event => onChange(event.target.value)}>
        {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </label>
  );
}


export function ResetFilters({ active, onReset }: { active: boolean; onReset: () => void }) {
  if (!active) return null;
  return <button type="button" className="button-quiet filter-reset" onClick={onReset}>Clear filters</button>;
}
