import ColorInput from '../ui/ColorInput'
import NumberStepper from '../ui/NumberStepper'
import SegmentedControl from '../ui/SegmentedControl'
import ToggleSwitch from '../ui/ToggleSwitch'

function ThankYouStyles({ styling, onUpdate }) {
  const tys = styling.thankYouStyle

  const updateTextField = (section, field, value) => {
    onUpdate({
      ...styling,
      thankYouStyle: {
        ...tys,
        [section]: { ...tys[section], [field]: value }
      }
    })
  }

  const updateImageField = (field, value) => {
    onUpdate({
      ...styling,
      thankYouStyle: { ...tys, image: { ...tys.image, [field]: value } }
    })
  }

  const updateButtonField = (field, value) => {
    onUpdate({
      ...styling,
      thankYouStyle: { ...tys, button: { ...tys.button, [field]: value } }
    })
  }

  const renderTextBlock = (section, label) => {
    const data = tys[section]
    return (
      <div className="space-y-3 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-bold text-gray-700">{label}</h4>

        <ColorInput label="Color" value={data.color} onChange={(v) => updateTextField(section, 'color', v)} />
        <NumberStepper label="Font Size (px)" value={data.fontSize} onChange={(v) => updateTextField(section, 'fontSize', v)} min={8} max={60} />

        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-600">Style</span>
          <div className="flex gap-1">
            <button
              onClick={() => updateTextField(section, 'bold', !data.bold)}
              className={`w-8 h-8 rounded-md text-xs font-bold border ${data.bold ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 text-gray-500'}`}
            >B</button>
            <button
              onClick={() => updateTextField(section, 'italic', !data.italic)}
              className={`w-8 h-8 rounded-md text-xs italic border ${data.italic ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 text-gray-500'}`}
            >I</button>
            <button
              onClick={() => updateTextField(section, 'underline', !data.underline)}
              className={`w-8 h-8 rounded-md text-xs underline border ${data.underline ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 text-gray-500'}`}
            >U</button>
          </div>
        </div>

        <SegmentedControl
          label="Alignment"
          value={data.align}
          onChange={(v) => updateTextField(section, 'align', v)}
          options={[
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ]}
        />

        <div>
          <p className="text-xs font-medium text-gray-600 mb-2">Margin</p>
          <div className="grid grid-cols-2 gap-2">
            <NumberStepper label="Top" value={data.marginTop} onChange={(v) => updateTextField(section, 'marginTop', v)} max={50} />
            <NumberStepper label="Bottom" value={data.marginBottom} onChange={(v) => updateTextField(section, 'marginBottom', v)} max={50} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {renderTextBlock('title', 'Thank You — Title Styling')}
      {renderTextBlock('subtitle', 'Thank You — Subtitle Styling')}

      {/* Image Styling */}
      <div className="space-y-3 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-bold text-gray-700">Image Styling</h4>
        <NumberStepper label="Width (px)" value={tys.image.width} onChange={(v) => updateImageField('width', v)} min={20} max={300} />
        <NumberStepper label="Height (px)" value={tys.image.height} onChange={(v) => updateImageField('height', v)} min={20} max={300} />
        <div className="grid grid-cols-2 gap-2">
          <NumberStepper label="Margin Top" value={tys.image.marginTop} onChange={(v) => updateImageField('marginTop', v)} max={50} />
          <NumberStepper label="Margin Bottom" value={tys.image.marginBottom} onChange={(v) => updateImageField('marginBottom', v)} max={50} />
        </div>
      </div>

      {/* Button Styling */}
      <div className="space-y-3 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-bold text-gray-700">Thank You Button Styling</h4>
        <ToggleSwitch label="Occupy Full Width" checked={tys.button.fullWidth} onChange={(v) => updateButtonField('fullWidth', v)} />
        <ColorInput label="Border Color" value={tys.button.borderColor} onChange={(v) => updateButtonField('borderColor', v)} />
        <ColorInput label="Text Color" value={tys.button.textColor} onChange={(v) => updateButtonField('textColor', v)} />
        <ColorInput label="Background Color" value={tys.button.bgColor} onChange={(v) => updateButtonField('bgColor', v)} />
        <NumberStepper label="Font Size (px)" value={tys.button.fontSize} onChange={(v) => updateButtonField('fontSize', v)} min={10} max={30} />
        <NumberStepper label="Height (px)" value={tys.button.height} onChange={(v) => updateButtonField('height', v)} min={30} max={80} />
        <NumberStepper label="Corner Radius (px)" value={tys.button.cornerRadius} onChange={(v) => updateButtonField('cornerRadius', v)} max={50} />
        <SegmentedControl
          label="Alignment"
          value={tys.button.align}
          onChange={(v) => updateButtonField('align', v)}
          options={[
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ]}
        />
      </div>
    </div>
  )
}

export default ThankYouStyles