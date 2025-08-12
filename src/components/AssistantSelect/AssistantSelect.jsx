function AssistantSelect({ assistant, onChange }) {
  return (
    <select value={assistant} onChange={(e) => onChange(e.target.value)}>
      <option>Gemini 2.0 Flash</option>
      <option>GPT-4</option>
      <option>Claude</option>
    </select>
  );
}

export default AssistantSelect;
