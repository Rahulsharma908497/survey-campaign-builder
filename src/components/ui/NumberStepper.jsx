function NumberStepper({ label, value, onChange, min = 0, max = 200 }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs font-medium text-gray-600">{label}</span>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-16 border border-gray-300 rounded-lg px-2 py-1 text-xs text-center"
      />
    </div>
  )
}

export default NumberStepper