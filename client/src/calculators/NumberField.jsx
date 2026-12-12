// Champ numérique contrôlé : garde le texte saisi, renvoie un nombre (0 si vide ou invalide).
export default function NumberField({ label, value, onChange, min = 0, max, step = 1, hint }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {hint && <small>{hint}</small>}
    </label>
  );
}

export function num(value) {
  const n = Number(String(value).replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });
const eur = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });

export const fmt = (n) => nf.format(n);
export const fmtEur = (n) => eur.format(n);
