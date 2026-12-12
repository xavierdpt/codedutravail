import { useEffect, useRef, useState } from 'react';

// Curseur du temps avec lecture automatique : fait avancer la valeur pas à pas jusqu'au maximum.
// La valeur est un nombre (une date en ms, une semaine…), affichée par `format`.
export default function TimeControl({ label, min, max, step, value, onChange, format, speed = 140 }) {
  const [playing, setPlaying] = useState(false);
  const state = useRef({ value, onChange });
  state.current = { value, onChange };

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => {
      const next = Math.min(max, state.current.value + step);
      state.current.onChange(next);
      if (next >= max) setPlaying(false);
    }, speed);
    return () => clearInterval(id);
  }, [playing, max, step, speed]);

  const toggle = () => {
    if (!playing && value >= max) onChange(min);
    setPlaying(!playing);
  };

  return (
    <div className="time-control">
      <button type="button" className="play" onClick={toggle} aria-label={playing ? 'Mettre en pause' : 'Faire avancer le temps'}>
        {playing ? '❚❚' : '▶'}
      </button>
      <label className="time-slider">
        <span>{label}</span>
        <input
          type="range"
          min={0}
          max={Math.round((max - min) / step)}
          value={Math.round((Math.min(max, Math.max(min, value)) - min) / step)}
          onChange={(e) => {
            setPlaying(false);
            onChange(min + Number(e.target.value) * step);
          }}
        />
      </label>
      <output className="time-value">{format(value)}</output>
    </div>
  );
}
