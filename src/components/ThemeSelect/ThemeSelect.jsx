export default function ThemeSelect({ theme, onChange }) {
  return (
    <div className="theme-select">
      <label>Theme: </label>
      <select value={theme} onChange={(e) => onChange(e.target.value)}>
        <option>System</option>
        <option>Light</option>
        <option>Dark</option>
      </select>
    </div>
  );
}
