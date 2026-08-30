import ToggleSwitch from '../ui/ToggleSwitch'
import { X, Plus, ArrowRight } from 'lucide-react'

function QuestionEditor({ question, index, onUpdate }) {
  // Kisi bhi field ko update karne ka generic function
  const updateField = (field, value) => {
    onUpdate({ ...question, [field]: value })
  }

  const updateOption = (optIndex, value) => {
    const newOptions = [...question.options]
    newOptions[optIndex] = value
    updateField('options', newOptions)
  }

  const addOption = () => {
    updateField('options', [...question.options, `Option ${question.options.length + 1}`])
  }

  const deleteOption = (optIndex) => {
    if (question.options.length <= 2) return // minimum 2 options rule
    const newOptions = question.options.filter((_, i) => i !== optIndex)
    updateField('options', newOptions)
  }

  const addCondition = () => {
  const newLogic = [
    ...(question.logic || []),
    { id: Date.now(), ifOption: question.options[0] || '', redirectTo: 'Next Question' }
  ]
  updateField('logic', newLogic)
}

const updateCondition = (condId, field, value) => {
  const newLogic = question.logic.map((cond) =>
    cond.id === condId ? { ...cond, [field]: value } : cond
  )
  updateField('logic', newLogic)
}

const deleteCondition = (condId) => {
  updateField('logic', question.logic.filter((cond) => cond.id !== condId))
}

  return (
    <div className="border border-gray-200 rounded-lg p-4 space-y-3">
      <h3 className="text-sm font-bold text-gray-700">Question {index + 1}</h3>

      {/* Title */}
      <div>
        <label className="text-xs font-medium text-gray-500 block mb-1">Title</label>
        <input
          type="text"
          value={question.title}
          onChange={(e) => updateField('title', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
        />
      </div>

      {/* Subtitle */}
      <div>
        <label className="text-xs font-medium text-gray-500 block mb-1">Subtitle</label>
        <input
          type="text"
          value={question.subtitle}
          onChange={(e) => updateField('subtitle', e.target.value)}
          placeholder="Question description..."
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
        />
      </div>

      {/* Options */}
      <div>
        <label className="text-xs font-medium text-gray-500 block mb-1">Options</label>
        <div className="space-y-2">
          {question.options.map((opt, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                type="text"
                value={opt}
                onChange={(e) => updateOption(i, e.target.value)}
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
              <button
                onClick={() => deleteOption(i)}
                disabled={question.options.length <= 2}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-300 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addOption}
          className="mt-2 flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
        >
          <Plus size={14} /> Add Option
        </button>
      </div>

      {/* Additional Comments Toggle */}
      <ToggleSwitch
        checked={question.allowComments}
        onChange={(val) => updateField('allowComments', val)}
        label="Additional Comments"
      />

      {/* Logic Section */}
      <div className="border-t border-gray-100 pt-3">
        <label className="text-xs font-medium text-gray-500 block mb-2">
          Logic (Conditional Redirect)
        </label>

        <div className="space-y-2">
          {(question.logic || []).map((cond) => (
            <div key={cond.id} className="flex items-center gap-1 bg-gray-50 p-2 rounded-lg">
              <span className="text-[10px] text-gray-400">If</span>
              <select
                value={cond.ifOption}
                onChange={(e) => updateCondition(cond.id, 'ifOption', e.target.value)}
                className="flex-1 text-xs border border-gray-300 rounded px-1 py-1 min-w-0"
              >
                {question.options.map((opt, i) => (
                  <option key={i} value={opt}>{opt}</option>
                ))}
              </select>

              <ArrowRight size={12} className="text-gray-400 shrink-0" />

              <input
                type="text"
                value={cond.redirectTo}
                onChange={(e) => updateCondition(cond.id, 'redirectTo', e.target.value)}
                placeholder="Redirect to..."
                className="flex-1 text-xs border border-gray-300 rounded px-1 py-1 min-w-0"
              />

              <button
                onClick={() => deleteCondition(cond.id)}
                className="text-gray-400 hover:text-red-500 shrink-0"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={addCondition}
          className="mt-2 flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
        >
          <Plus size={14} /> Add Condition
        </button>
      </div>

      {/* Submit Button Text */}
      <div>
        <label className="text-xs font-medium text-gray-500 block mb-1">Submit Button Text</label>
        <input
          type="text"
          value={question.submitButtonText}
          onChange={(e) => updateField('submitButtonText', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
        />
      </div>
    </div>
  )
}

export default QuestionEditor