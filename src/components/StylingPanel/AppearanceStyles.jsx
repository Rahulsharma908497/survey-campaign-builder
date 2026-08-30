import ColorInput from '../ui/ColorInput'
import NumberStepper from '../ui/NumberStepper'

function AppearanceStyles({ styling, onUpdate }) {
  const updateField = (field, value) => onUpdate({ ...styling, [field]: value })
  const updateCorner = (corner, value) =>
    onUpdate({ ...styling, cornerRadius: { ...styling.cornerRadius, [corner]: value } })

  return (
    <div className="space-y-4 border border-gray-200 rounded-lg p-4">
      <h3 className="text-sm font-bold text-gray-700">Appearance</h3>

      <ColorInput label="Background Color" value={styling.background} onChange={(v) => updateField('background', v)} />

      <div>
        <p className="text-xs font-medium text-gray-600 mb-2">Corner Radius</p>
        <div className="grid grid-cols-2 gap-2">
          <NumberStepper label="Top Left" value={styling.cornerRadius.tl} onChange={(v) => updateCorner('tl', v)} max={50} />
          <NumberStepper label="Top Right" value={styling.cornerRadius.tr} onChange={(v) => updateCorner('tr', v)} max={50} />
          <NumberStepper label="Bottom Left" value={styling.cornerRadius.bl} onChange={(v) => updateCorner('bl', v)} max={50} />
          <NumberStepper label="Bottom Right" value={styling.cornerRadius.br} onChange={(v) => updateCorner('br', v)} max={50} />
        </div>
      </div>

      <NumberStepper label="Display Delay (sec)" value={styling.displayDelay} onChange={(v) => updateField('displayDelay', v)} max={30} />

      <div>
        <p className="text-xs font-medium text-gray-600 mb-2">Backdrop</p>
        <ColorInput label="Backdrop Color" value={styling.backdropColor} onChange={(v) => updateField('backdropColor', v)} />
        <NumberStepper label="Backdrop Opacity (%)" value={styling.backdropOpacity} onChange={(v) => updateField('backdropOpacity', v)} max={100} />
      </div>
    </div>
  )
}

export default AppearanceStyles