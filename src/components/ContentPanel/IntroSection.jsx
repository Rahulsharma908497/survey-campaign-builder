function IntroSection({ numberOfQuestions, onNumberChange }) {
  const handleChange = (e) => {
    const value = parseInt(e.target.value) || 1
    const clamped = Math.max(1, Math.min(value, 20)) // 1 se 20 tak allowed
    onNumberChange(clamped)
  }

  const increment = () => onNumberChange(Math.min(numberOfQuestions + 1, 20))
  const decrement = () => onNumberChange(Math.max(numberOfQuestions - 1, 1))

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-sm font-semibold text-gray-700 mb-1">Introduction</h2>
      </div>

      <div>
        <label className="text-xs font-medium text-gray-500 block mb-2">
          Number of Survey Questions
        </label>
        <div className="flex items-center gap-2">
          <button
            onClick={decrement}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 font-bold"
          >
            −
          </button>
          <input
            type="number"
            value={numberOfQuestions}
            onChange={handleChange}
            min={1}
            max={20}
            className="w-16 h-9 text-center border border-gray-300 rounded-lg text-sm font-medium"
          />
          <button
            onClick={increment}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 font-bold"
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}

export default IntroSection