import ColorInput from '../ui/ColorInput'
import NumberStepper from '../ui/NumberStepper'
import SegmentedControl from '../ui/SegmentedControl'
import ToggleSwitch from '../ui/ToggleSwitch'

function ButtonStyles({ styling, onUpdate }) {
  const updateCta = (field, value) => onUpdate({ ...styling, ctaButton: { ...styling.ctaButton, [field]: value } })
  const updateCross = (field, value) => onUpdate({ ...styling, crossButton: { ...styling.crossButton, [field]: value } })

  const updateCtaCorner = (corner, value) => {
    onUpdate({ ...styling, ctaButton: { ...styling.ctaButton, cornerRadius: { ...styling.ctaButton.cornerRadius, [corner]: value } } })
  }

  return (
    <div className="space-y-4">
      {/* CTA Button */}
      <div className="space-y-3 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-bold text-gray-700">CTA Button Styling</h4>

        <ToggleSwitch
          label="Occupy Full Width"
          checked={styling.ctaButton.fullWidth}
          onChange={(v) => updateCta('fullWidth', v)}
        />

        <ColorInput label="Border Color" value={styling.ctaButton.borderColor} onChange={(v) => updateCta('borderColor', v)} />
        <ColorInput label="Text Color" value={styling.ctaButton.textColor} onChange={(v) => updateCta('textColor', v)} />
        <ColorInput label="Background Color" value={styling.ctaButton.bgColor} onChange={(v) => updateCta('bgColor', v)} />

        <NumberStepper label="Font Size (px)" value={styling.ctaButton.fontSize} onChange={(v) => updateCta('fontSize', v)} min={10} max={30} />
        <NumberStepper label="Height (px)" value={styling.ctaButton.height} onChange={(v) => updateCta('height', v)} min={30} max={80} />

        {/* 👇 Border Width naya add hua */}
        <NumberStepper label="Border Width (px)" value={styling.ctaButton.borderWidth} onChange={(v) => updateCta('borderWidth', v)} min={0} max={10} />

        {/* 👇 Corner Radius ab 4 alag corners hain */}
        <div>
          <p className="text-xs font-medium text-gray-600 mb-2">Corner Radius</p>
          <div className="grid grid-cols-2 gap-2">
            <NumberStepper label="Top Left" value={styling.ctaButton.cornerRadius.tl} onChange={(v) => updateCtaCorner('tl', v)} max={50} />
            <NumberStepper label="Top Right" value={styling.ctaButton.cornerRadius.tr} onChange={(v) => updateCtaCorner('tr', v)} max={50} />
            <NumberStepper label="Bottom Left" value={styling.ctaButton.cornerRadius.bl} onChange={(v) => updateCtaCorner('bl', v)} max={50} />
            <NumberStepper label="Bottom Right" value={styling.ctaButton.cornerRadius.br} onChange={(v) => updateCtaCorner('br', v)} max={50} />
          </div>
        </div>

        <SegmentedControl
          label="Alignment"
          value={styling.ctaButton.align}
          onChange={(v) => updateCta('align', v)}
          options={[
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ]}
        />
      </div>

      {/* Cross Button */}
      <div className="space-y-3 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-bold text-gray-700">Cross Button Styling</h4>

        <ToggleSwitch
          label="Enable Cross Button"
          checked={styling.crossButton.enabled}
          onChange={(v) => updateCross('enabled', v)}
        />

        {styling.crossButton.enabled && (
          <>
            <ColorInput label="Cross Color" value={styling.crossButton.color} onChange={(v) => updateCross('color', v)} />
            <NumberStepper label="Size (px)" value={styling.crossButton.size} onChange={(v) => updateCross('size', v)} min={10} max={40} />
          </>
        )}
      </div>
    </div>
  )
}

export default ButtonStyles