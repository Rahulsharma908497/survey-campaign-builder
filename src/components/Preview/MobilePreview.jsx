import { useState } from 'react'
import { X } from 'lucide-react'

function MobilePreview({ data }) {
  const [selectedOptions, setSelectedOptions] = useState({})

  const toggleSelect = (questionId, optIndex) => {
    setSelectedOptions((prev) => ({ ...prev, [questionId]: optIndex }))
  }

  const { styling } = data

  return (
    // 👇 Outer wrapper — backdrop yahan render hoga phone ke peeche
    <div className="relative w-96 h-176 flex items-center justify-center">

      {/* Backdrop Layer */}
      <div
        className="absolute inset-0 rounded-xl"
        style={{
          backgroundColor: styling.backdropColor,
          opacity: styling.backdropOpacity / 100,
        }}
      />

      {/* Phone Frame */}
      <div
        className="relative z-10 w-80 h-160 bg-white rounded-4xl shadow-2xl border-8 border-black overflow-hidden"
        style={{
          background: styling.background,
          borderTopLeftRadius: styling.cornerRadius.tl,
          borderTopRightRadius: styling.cornerRadius.tr,
          borderBottomLeftRadius: styling.cornerRadius.bl,
          borderBottomRightRadius: styling.cornerRadius.br,
        }}
      >
        {styling.crossButton.enabled && (
          <button
            className="absolute top-3 right-3 z-10"
            style={{ color: styling.crossButton.color }}
          >
            <X size={styling.crossButton.size} />
          </button>
        )}

        <div className="p-5 h-full overflow-y-auto space-y-4 pt-10">
          {data.questions.map((q) => (
            <div key={q.id} className="border-b border-gray-100 pb-3">
              <h3
                style={{
                  color: styling.questionTitle.color,
                  fontSize: `${styling.questionTitle.fontSize}px`,
                  fontWeight: styling.questionTitle.bold ? 'bold' : 'normal',
                  fontStyle: styling.questionTitle.italic ? 'italic' : 'normal',
                  textDecoration: styling.questionTitle.underline ? 'underline' : 'none',
                  textAlign: styling.questionTitle.align,
                  marginTop: styling.questionTitle.marginTop,
                  marginBottom: styling.questionTitle.marginBottom,
                }}
              >
                {q.title}
              </h3>

              {q.subtitle && (
                <p
                  style={{
                    color: styling.subtitle.color,
                    fontSize: `${styling.subtitle.fontSize}px`,
                    fontWeight: styling.subtitle.bold ? 'bold' : 'normal',
                    fontStyle: styling.subtitle.italic ? 'italic' : 'normal',
                    textDecoration: styling.subtitle.underline ? 'underline' : 'none',
                    textAlign: styling.subtitle.align,
                    marginTop: styling.subtitle.marginTop,
                    marginBottom: styling.subtitle.marginBottom,
                  }}
                >
                  {q.subtitle}
                </p>
              )}

              <div
                className="mt-2"
                style={{ display: 'flex', flexDirection: 'column', gap: `${styling.optionSpacing}px` }}
              >
                {q.options.map((opt, i) => {
                  const isSelected = selectedOptions[q.id] === i
                  const optStyle = isSelected ? styling.optionSelected : styling.optionUnselected

                  return (
                    <button
                      key={i}
                      onClick={() => toggleSelect(q.id, i)}
                      className="text-left px-3 flex items-center gap-2 transition-colors"
                      style={{
                        height: `${styling.optionHeight}px`,
                        borderTopLeftRadius: styling.optionCornerRadius.tl,
                        borderTopRightRadius: styling.optionCornerRadius.tr,
                        borderBottomLeftRadius: styling.optionCornerRadius.bl,
                        borderBottomRightRadius: styling.optionCornerRadius.br,
                        borderWidth: `${optStyle.borderWidth}px`,
                        borderStyle: 'solid',
                        borderColor: optStyle.borderColor,
                        color: optStyle.textColor,
                        backgroundColor: optStyle.bgColor,
                        fontSize: '14px',
                      }}
                    >
                      {styling.optionLayout === 'radio' && (
                        <span
                          className="w-3.5 h-3.5 rounded-full border-2 shrink-0"
                          style={{ borderColor: optStyle.textColor, backgroundColor: isSelected ? optStyle.textColor : 'transparent' }}
                        />
                      )}
                      {styling.optionLayout === 'checkbox' && (
                        <span
                          className="w-3.5 h-3.5 rounded border-2 shrink-0"
                          style={{ borderColor: optStyle.textColor, backgroundColor: isSelected ? optStyle.textColor : 'transparent' }}
                        />
                      )}
                      {opt}
                    </button>
                  )
                })}
              </div>

              {/* Additional Comments — ab customizable styling ke saath */}
              {q.allowComments && (
                <textarea
                  placeholder="Additional comments..."
                  className="mt-2 w-full px-3 py-2 text-sm resize-none"
                  rows={2}
                  readOnly
                  style={{
                    borderWidth: `${styling.commentStyle.borderWidth}px`,
                    borderStyle: 'solid',
                    borderColor: styling.commentStyle.borderColor,
                    color: styling.commentStyle.textColor,
                    backgroundColor: styling.commentStyle.bgColor,
                    borderRadius: '8px',
                  }}
                />
              )}

              <button
                style={{
                  display: 'block',
                  width: styling.ctaButton.fullWidth ? '100%' : '60%',
                  marginTop: '12px',
                  marginBottom: '0px',
                  marginLeft: styling.ctaButton.align === 'right' ? 'auto' : (styling.ctaButton.align === 'center' ? 'auto' : '0px'),
                  marginRight: styling.ctaButton.align === 'left' ? 'auto' : (styling.ctaButton.align === 'center' ? 'auto' : '0px'),
                  backgroundColor: styling.ctaButton.bgColor,
                  color: styling.ctaButton.textColor,
                  borderColor: styling.ctaButton.borderColor,
                  borderWidth: `${styling.ctaButton.borderWidth}px`,
                  borderStyle: 'solid',
                  fontSize: `${styling.ctaButton.fontSize}px`,
                  height: `${styling.ctaButton.height}px`,
                  borderTopLeftRadius: styling.ctaButton.cornerRadius.tl,
                  borderTopRightRadius: styling.ctaButton.cornerRadius.tr,
                  borderBottomLeftRadius: styling.ctaButton.cornerRadius.bl,
                  borderBottomRightRadius: styling.ctaButton.cornerRadius.br,
                  paddingLeft: '16px',
                  paddingRight: '16px',
                }}
              >
                {q.submitButtonText}
              </button>
            </div>
          ))}

          {data.thankYou.enabled && (
            <div className="mt-6 pt-4 border-t-2 border-dashed border-gray-200 text-center">
              <p className="text-[10px] text-gray-400 mb-2">— Thank You Page Preview —</p>

              {data.thankYou.mediaUrl && (
                <img
                  src={data.thankYou.mediaUrl}
                  alt="thank you"
                  className="object-cover rounded-lg mx-auto"
                  style={{
                    width: `${styling.thankYouStyle.image.width}px`,
                    height: `${styling.thankYouStyle.image.height}px`,
                    marginTop: `${styling.thankYouStyle.image.marginTop}px`,
                    marginBottom: `${styling.thankYouStyle.image.marginBottom}px`,
                  }}
                />
              )}

              <h3
                style={{
                  color: styling.thankYouStyle.title.color,
                  fontSize: `${styling.thankYouStyle.title.fontSize}px`,
                  fontWeight: styling.thankYouStyle.title.bold ? 'bold' : 'normal',
                  fontStyle: styling.thankYouStyle.title.italic ? 'italic' : 'normal',
                  textDecoration: styling.thankYouStyle.title.underline ? 'underline' : 'none',
                  textAlign: styling.thankYouStyle.title.align,
                  marginTop: styling.thankYouStyle.title.marginTop,
                  marginBottom: styling.thankYouStyle.title.marginBottom,
                }}
              >
                {data.thankYou.title}
              </h3>

              <p
                style={{
                  color: styling.thankYouStyle.subtitle.color,
                  fontSize: `${styling.thankYouStyle.subtitle.fontSize}px`,
                  fontWeight: styling.thankYouStyle.subtitle.bold ? 'bold' : 'normal',
                  fontStyle: styling.thankYouStyle.subtitle.italic ? 'italic' : 'normal',
                  textDecoration: styling.thankYouStyle.subtitle.underline ? 'underline' : 'none',
                  textAlign: styling.thankYouStyle.subtitle.align,
                  marginTop: styling.thankYouStyle.subtitle.marginTop,
                  marginBottom: styling.thankYouStyle.subtitle.marginBottom,
                }}
              >
                {data.thankYou.subtitle}
              </p>

              <button
                style={{
                  display: 'block',
                  width: styling.thankYouStyle.button.fullWidth ? '100%' : '60%',
                  marginTop: '12px',
                  marginBottom: '0px',
                  marginLeft: styling.thankYouStyle.button.align === 'right' ? 'auto' : (styling.thankYouStyle.button.align === 'center' ? 'auto' : '0px'),
                  marginRight: styling.thankYouStyle.button.align === 'left' ? 'auto' : (styling.thankYouStyle.button.align === 'center' ? 'auto' : '0px'),
                  backgroundColor: styling.thankYouStyle.button.bgColor,
                  color: styling.thankYouStyle.button.textColor,
                  borderColor: styling.thankYouStyle.button.borderColor,
                  borderWidth: '1px',
                  borderStyle: 'solid',
                  fontSize: `${styling.thankYouStyle.button.fontSize}px`,
                  height: `${styling.thankYouStyle.button.height}px`,
                  borderRadius: `${styling.thankYouStyle.button.cornerRadius}px`,
                  paddingLeft: '16px',
                  paddingRight: '16px',
                }}
              >
                {data.thankYou.ctaText}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MobilePreview