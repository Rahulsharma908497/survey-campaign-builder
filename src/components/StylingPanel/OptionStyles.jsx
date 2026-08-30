import ColorInput from '../ui/ColorInput'
import NumberStepper from '../ui/NumberStepper'
import SegmentedControl from '../ui/SegmentedControl'

function OptionStyles({ styling, onUpdate }) {
  const updateField = (field, value) => onUpdate({ ...styling, [field]: value })

  const updateOptionState = (state, field, value) => {
    onUpdate({ ...styling, [state]: { ...styling[state], [field]: value } })
  }

  const updateCornerRadius = (corner, value) => {
    onUpdate({ ...styling, optionCornerRadius: { ...styling.optionCornerRadius, [corner]: value } })
  }

  const updateCommentField = (field, value) => {
    onUpdate({ ...styling, commentStyle: { ...styling.commentStyle, [field]: value } })
  }

  const renderOptionStateControls = (state, label) => {
    const data = styling[state]
    return (
      <div className="space-y-3 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-bold text-gray-700">{label}</h4>
        <ColorInput label="Border Color" value={data.borderColor} onChange={(v) => updateOptionState(state, 'borderColor', v)} />
        <ColorInput label="Text Color" value={data.textColor} onChange={(v) => updateOptionState(state, 'textColor', v)} />
        <ColorInput label="Background Color" value={data.bgColor} onChange={(v) => updateOptionState(state, 'bgColor', v)} />
        <NumberStepper label="Border Width (px)" value={data.borderWidth} onChange={(v) => updateOptionState(state, 'borderWidth', v)} min={0} max={10} />
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-bold text-gray-700">Option List Style</h4>

        <SegmentedControl
          label="Layout"
          value={styling.optionLayout}
          onChange={(v) => updateField('optionLayout', v)}
          options={[
            { label: 'Radio', value: 'radio' },
            { label: 'Checkbox', value: 'checkbox' },
            { label: 'Filled', value: 'filled' },
          ]}
        />

        <NumberStepper label="Option Height (px)" value={styling.optionHeight} onChange={(v) => updateField('optionHeight', v)} min={30} max={100} />
        <NumberStepper label="Option Spacing (px)" value={styling.optionSpacing} onChange={(v) => updateField('optionSpacing', v)} max={30} />

        {/* 👇 Corner Radius ab 4 alag corners hain */}
        <div>
          <p className="text-xs font-medium text-gray-600 mb-2">Corner Radius</p>
          <div className="grid grid-cols-2 gap-2">
            <NumberStepper label="Top Left" value={styling.optionCornerRadius.tl} onChange={(v) => updateCornerRadius('tl', v)} max={50} />
            <NumberStepper label="Top Right" value={styling.optionCornerRadius.tr} onChange={(v) => updateCornerRadius('tr', v)} max={50} />
            <NumberStepper label="Bottom Left" value={styling.optionCornerRadius.bl} onChange={(v) => updateCornerRadius('bl', v)} max={50} />
            <NumberStepper label="Bottom Right" value={styling.optionCornerRadius.br} onChange={(v) => updateCornerRadius('br', v)} max={50} />
          </div>
        </div>
      </div>

      {renderOptionStateControls('optionSelected', 'Selected Option Styling')}
      {renderOptionStateControls('optionUnselected', 'Unselected Option Styling')}

      {/* 👇 NAYA SECTION — Additional Comment Styling */}
      <div className="space-y-3 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-bold text-gray-700">Additional Comment Styling</h4>
        <ColorInput label="Border Color" value={styling.commentStyle.borderColor} onChange={(v) => updateCommentField('borderColor', v)} />
        <ColorInput label="Text Color" value={styling.commentStyle.textColor} onChange={(v) => updateCommentField('textColor', v)} />
        <ColorInput label="Background Color" value={styling.commentStyle.bgColor} onChange={(v) => updateCommentField('bgColor', v)} />
        <NumberStepper label="Border Width (px)" value={styling.commentStyle.borderWidth} onChange={(v) => updateCommentField('borderWidth', v)} min={0} max={10} />
      </div>
    </div>
  )
}

export default OptionStyles