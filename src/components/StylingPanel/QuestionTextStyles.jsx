import ColorInput from '../ui/ColorInput'
import NumberStepper from '../ui/NumberStepper'
import SegmentedControl from '../ui/SegmentedControl'

function QuestionTextStyles({ styling, onUpdate }) {
  // "questionTitle" ya "subtitle" — dono ke liye reusable update function
  const updateTextStyle = (section, field, value) => {
    onUpdate({
      ...styling,
      [section]: { ...styling[section], [field]: value }
    })
  }

  // Bold/Italic/Underline ko ek saath render karne ke liye chhota component (yahin define kar rahe)
  const renderTextControls = (section, label) => {
    const data = styling[section]
    return (
      <div className="space-y-3 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-bold text-gray-700">{label}</h4>

        <ColorInput
          label="Color"
          value={data.color}
          onChange={(v) => updateTextStyle(section, 'color', v)}
        />

        <NumberStepper
          label="Font Size (px)"
          value={data.fontSize}
          onChange={(v) => updateTextStyle(section, 'fontSize', v)}
          min={8}
          max={60}
        />

        {/* Bold / Italic / Underline toggles */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-600">Style</span>
          <div className="flex gap-1">
            <button
              onClick={() => updateTextStyle(section, 'bold', !data.bold)}
              className={`w-8 h-8 rounded-md text-xs font-bold border ${
                data.bold ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 text-gray-500'
              }`}
            >
              B
            </button>
            <button
              onClick={() => updateTextStyle(section, 'italic', !data.italic)}
              className={`w-8 h-8 rounded-md text-xs italic border ${
                data.italic ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 text-gray-500'
              }`}
            >
              I
            </button>
            <button
              onClick={() => updateTextStyle(section, 'underline', !data.underline)}
              className={`w-8 h-8 rounded-md text-xs underline border ${
                data.underline ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 text-gray-500'
              }`}
            >
              U
            </button>
          </div>
        </div>

        <SegmentedControl
          label="Alignment"
          value={data.align}
          onChange={(v) => updateTextStyle(section, 'align', v)}
          options={[
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ]}
        />

        <div>
          <p className="text-xs font-medium text-gray-600 mb-2">Margin</p>
          <div className="grid grid-cols-2 gap-2">
            <NumberStepper
              label="Top"
              value={data.marginTop}
              onChange={(v) => updateTextStyle(section, 'marginTop', v)}
              max={50}
            />
            <NumberStepper
              label="Bottom"
              value={data.marginBottom}
              onChange={(v) => updateTextStyle(section, 'marginBottom', v)}
              max={50}
            />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {renderTextControls('questionTitle', 'Question Title Styling')}
      {renderTextControls('subtitle', 'Subtitle Styling')}
    </div>
  )
}

export default QuestionTextStyles