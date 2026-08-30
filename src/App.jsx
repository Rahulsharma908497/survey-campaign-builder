import { useState } from 'react'
import MobilePreview from './components/Preview/MobilePreview'
import IntroSection from './components/ContentPanel/IntroSection'
import QuestionEditor from './components/ContentPanel/QuestionEditor'
import ThankYouSection from './components/ContentPanel/ThankYouSection'
import AppearanceStyles from './components/StylingPanel/AppearanceStyles'
import QuestionTextStyles from './components/StylingPanel/QuestionTextStyles'
import OptionStyles from './components/StylingPanel/OptionStyles'
import ButtonStyles from './components/StylingPanel/ButtonStyles'
import ThankYouStyles from './components/StylingPanel/ThankYouStyles'

function App() {
  const [activeTab, setActiveTab] = useState('content')

  const [surveyData, setSurveyData] = useState({
    intro: { numberOfQuestions: 1 },
    questions: [
      { id: 1, title: 'Que.1', subtitle: '', options: ['Option 1', 'Option 2'], allowComments: false, submitButtonText: 'Submit', logic: [] }
    ],
    thankYou: { enabled: false, mediaUrl: '', title: 'Thank You!', subtitle: '', ctaText: 'Done', redirectUrl: '' },

    styling: {
      background: '#ffffff',
      cornerRadius: { tl: 8, tr: 8, bl: 8, br: 8 },
      displayDelay: 0,
      backdropColor: '#000000',
      backdropOpacity: 50,

      questionTitle: {
        color: '#111111', fontSize: 18, bold: true, italic: false, underline: false,
        align: 'left', marginTop: 0, marginBottom: 8
      },
      subtitle: {
        color: '#6b7280', fontSize: 13, bold: false, italic: false, underline: false,
        align: 'left', marginTop: 0, marginBottom: 8
      },

      // 👇 borderWidth naya add hua
      optionSelected: { borderColor: '#2563eb', textColor: '#2563eb', bgColor: '#eff6ff', borderWidth: 2 },
      optionUnselected: { borderColor: '#d1d5db', textColor: '#374151', bgColor: '#ffffff', borderWidth: 1 },
      optionLayout: 'radio',
      optionHeight: 44,
      optionSpacing: 8,

      // 👇 ab object hai (single number nahi)
      optionCornerRadius: { tl: 8, tr: 8, bl: 8, br: 8 },

      // 👇 NAYA SECTION — Additional Comment Styling
      commentStyle: {
        borderColor: '#e5e7eb', textColor: '#374151', bgColor: '#ffffff', borderWidth: 1
      },

      ctaButton: {
        fullWidth: true, borderColor: '#2563eb', textColor: '#ffffff', bgColor: '#2563eb',
        fontSize: 14, height: 44, align: 'center',
        borderWidth: 1,                                  // 👈 naya
        cornerRadius: { tl: 8, tr: 8, bl: 8, br: 8 }      // 👈 ab object hai
      },

      crossButton: { enabled: true, color: '#9ca3af', size: 20 },

      thankYouStyle: {
        title: { color: '#111111', fontSize: 20, bold: true, italic: false, underline: false, align: 'center', marginTop: 0, marginBottom: 8 },
        subtitle: { color: '#6b7280', fontSize: 13, bold: false, italic: false, underline: false, align: 'center', marginTop: 0, marginBottom: 8 },
        image: { width: 80, height: 80, marginTop: 0, marginBottom: 12 },
        button: { fullWidth: true, borderColor: '#16a34a', textColor: '#ffffff', bgColor: '#16a34a', fontSize: 14, height: 44, cornerRadius: 8, align: 'center' }
      }
    }
  })

  const handleNumberOfQuestionsChange = (newCount) => {
    setSurveyData((prev) => {
      const currentQuestions = [...prev.questions]
      const currentCount = currentQuestions.length
      if (newCount > currentCount) {
        for (let i = currentCount; i < newCount; i++) {
          currentQuestions.push({
            id: Date.now() + i,
            title: `Que. ${i + 1}`,
            subtitle: '',
            options: ['Option 1', 'Option 2'],
            allowComments: false,
            submitButtonText: 'Submit',
            logic: []
          })
        }
      } else if (newCount < currentCount) {
        currentQuestions.length = newCount
      }
      return { ...prev, intro: { numberOfQuestions: newCount }, questions: currentQuestions }
    })
  }

  const updateQuestion = (index, updatedQuestion) => {
    setSurveyData((prev) => {
      const newQuestions = [...prev.questions]
      newQuestions[index] = updatedQuestion
      return { ...prev, questions: newQuestions }
    })
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-1/2 overflow-y-auto p-6">
        <h1 className="text-xl font-bold mb-4">Survey Campaign Builder</h1>

        <div className="flex gap-2 mb-6 bg-white p-1 rounded-lg w-fit shadow-sm">
          <button
            onClick={() => setActiveTab('content')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition ${
              activeTab === 'content' ? 'bg-blue-600 text-white' : 'text-gray-600'
            }`}
          >
            Content
          </button>
          <button
            onClick={() => setActiveTab('styling')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition ${
              activeTab === 'styling' ? 'bg-blue-600 text-white' : 'text-gray-600'
            }`}
          >
            Styling
          </button>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm space-y-6">
          {activeTab === 'content' && (
            <>
              <IntroSection
                numberOfQuestions={surveyData.intro.numberOfQuestions}
                onNumberChange={handleNumberOfQuestionsChange}
              />
              <hr className="border-gray-200" />
              <div className="space-y-3">
                <h2 className="text-sm font-semibold text-gray-700">Questions</h2>
                {surveyData.questions.map((q, index) => (
                  <QuestionEditor
                    key={q.id}
                    question={q}
                    index={index}
                    onUpdate={(updated) => updateQuestion(index, updated)}
                  />
                ))}
              </div>
              <hr className="border-gray-200" />
              <ThankYouSection
                thankYou={surveyData.thankYou}
                onUpdate={(updated) => setSurveyData((prev) => ({ ...prev, thankYou: updated }))}
              />
            </>
          )}

          {activeTab === 'styling' && (
            <div className="space-y-4">
              <AppearanceStyles
                styling={surveyData.styling}
                onUpdate={(updated) => setSurveyData((prev) => ({ ...prev, styling: updated }))}
              />
              <QuestionTextStyles
                styling={surveyData.styling}
                onUpdate={(updated) => setSurveyData((prev) => ({ ...prev, styling: updated }))}
              />
              <OptionStyles
                styling={surveyData.styling}
                onUpdate={(updated) => setSurveyData((prev) => ({ ...prev, styling: updated }))}
              />
              <ButtonStyles
                styling={surveyData.styling}
                onUpdate={(updated) => setSurveyData((prev) => ({ ...prev, styling: updated }))}
              />
              <ThankYouStyles
                styling={surveyData.styling}
                onUpdate={(updated) => setSurveyData((prev) => ({ ...prev, styling: updated }))}
              />
            </div>
          )}
        </div>
      </div>

      <div className="w-1/2 flex items-center justify-center bg-gray-200">
        <MobilePreview data={surveyData} />
      </div>
    </div>
  )
}

export default App