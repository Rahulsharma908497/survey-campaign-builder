function ColorInput({ label, value, onChange }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs font-medium text-gray-600">{label}</span>
      <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-2 py-1">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-6 h-6 rounded cursor-pointer border-none"
        />
        <span className="text-xs text-gray-500">{value}</span>
      </div>
    </div>
  )
}

export default ColorInput