import ToggleSwitch from '../ui/ToggleSwitch'

function ThankYouSection({ thankYou, onUpdate }) {
  const updateField = (field, value) => {
    onUpdate({ ...thankYou, [field]: value })
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    // Local preview ke liye temporary URL banate hain
    const url = URL.createObjectURL(file)
    updateField('mediaUrl', url)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-700">Thank You Page</h2>
        <ToggleSwitch
          checked={thankYou.enabled}
          onChange={(val) => updateField('enabled', val)}
        />
      </div>

      {thankYou.enabled && (
        <div className="space-y-3 border border-gray-200 rounded-lg p-4">
          {/* Upload Media */}
          <div>
            <label className="text-xs font-medium text-gray-500 block mb-1">
              Upload Media (PNG, JPG, GIF, Lottie)
            </label>
            <input
              type="file"
              accept="image/png, image/jpeg, image/gif, .json"
              onChange={handleFileUpload}
              className="text-xs w-full border border-gray-300 rounded-lg px-3 py-2"
            />
            {thankYou.mediaUrl && (
              <img
                src={thankYou.mediaUrl}
                alt="preview"
                className="mt-2 w-16 h-16 object-cover rounded-lg border border-gray-200"
              />
            )}
          </div>

          {/* Title */}
          <div>
            <label className="text-xs font-medium text-gray-500 block mb-1">Title</label>
            <input
              type="text"
              value={thankYou.title}
              onChange={(e) => updateField('title', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          {/* Subtitle */}
          <div>
            <label className="text-xs font-medium text-gray-500 block mb-1">Subtitle</label>
            <input
              type="text"
              value={thankYou.subtitle}
              onChange={(e) => updateField('subtitle', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          {/* CTA Button Text */}
          <div>
            <label className="text-xs font-medium text-gray-500 block mb-1">CTA Button Text</label>
            <input
              type="text"
              value={thankYou.ctaText}
              onChange={(e) => updateField('ctaText', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          {/* Redirect URL */}
          <div>
            <label className="text-xs font-medium text-gray-500 block mb-1">Redirect URL</label>
            <input
              type="text"
              value={thankYou.redirectUrl}
              onChange={(e) => updateField('redirectUrl', e.target.value)}
              placeholder="https://example.com"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default ThankYouSection