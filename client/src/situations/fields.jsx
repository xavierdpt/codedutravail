// Champs des situations : date, liste de choix, boutons radio.
export function DateField({ label, value, onChange, min, max, hint }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type="date" value={value} min={min} max={max} onChange={(e) => e.target.value && onChange(e.target.value)} />
      {hint && <small>{hint}</small>}
    </label>
  );
}

export function SelectField({ label, value, onChange, options, hint }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, text]) => (
          <option key={v} value={v}>
            {text}
          </option>
        ))}
      </select>
      {hint && <small>{hint}</small>}
    </label>
  );
}

// Question à choix unique, présentée en boutons.
export function Choice({ label, value, onChange, options }) {
  return (
    <fieldset className="choice">
      <legend>{label}</legend>
      <div className="choice-options">
        {options.map(([v, text]) => (
          <button
            key={v}
            type="button"
            className={v === value ? 'active' : undefined}
            aria-pressed={v === value}
            onClick={() => onChange(v)}
          >
            {text}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

// Chiffres clés de l'état de la situation.
export function Stats({ items }) {
  return (
    <div className="stats">
      {items.map((it) => (
        <div key={it.label} className={it.tone ? `stat stat-${it.tone}` : 'stat'}>
          <strong>{it.value}</strong>
          <span>{it.label}</span>
        </div>
      ))}
    </div>
  );
}
