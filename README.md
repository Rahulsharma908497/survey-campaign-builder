# Survey Campaign Builder

A simplified Survey Campaign Builder built with React.js and Tailwind CSS that allows users to configure a survey campaign from **Content** and **Styling** tabs, with a **live mobile preview** that updates instantly.

## 🔗 Live Demo

[Live Deployment Link](https://survey-campaign-builder-theta.vercel.app/)

## 🛠️ Tech Stack

- **React.js** – Component architecture & state management
- **Vite** – Build tool and dev server
- **Tailwind CSS** – Styling
- **Lucide React** – Icons

## ✨ Features

### Content Page
- Dynamic number of survey questions (auto add/remove question sections)
- Per-question editor: Title, Subtitle, Options (add/delete, min 2, unlimited), Additional Comments toggle, Submit button text
- Mock conditional logic (Add Condition → Redirect)
- Optional Thank You page (media upload, title, subtitle, CTA button, redirect URL)

### Styling Page
- Appearance: background color, corner radius, display delay, backdrop color/opacity
- Question Title & Subtitle styling: color, font size, bold/italic/underline, alignment, margins
- Option styling: layout (radio/checkbox/filled), height, spacing, corner radius, selected/unselected colors & border width
- Additional Comment field styling
- CTA Button & Cross Button styling
- Thank You page styling: title, subtitle, image, button

### Live Mobile Preview
- Real-time updates with no save/refresh button required
- Reflects all Content and Styling changes instantly

## 📁 Folder Structure
survey-campaign-builder/
├── public/
├── src/
│ ├── components/
│ │ ├── ContentPanel/
│ │ │ ├── IntroSection.jsx # Number of survey pages control
│ │ │ ├── QuestionEditor.jsx # Per-question editor (title, options, logic)
│ │ │ └── ThankYouSection.jsx # Thank You page content config
│ │ ├── StylingPanel/
│ │ │ ├── AppearanceStyles.jsx # Background, corner radius, backdrop
│ │ │ ├── QuestionTextStyles.jsx # Title & subtitle text styling
│ │ │ ├── OptionStyles.jsx # Option list, selected/unselected, comment styling
│ │ │ ├── ButtonStyles.jsx # CTA & Cross button styling
│ │ │ └── ThankYouStyles.jsx # Thank You page styling
│ │ ├── Preview/
│ │ │ └── MobilePreview.jsx # Live mobile preview renderer
│ │ └── ui/
│ │ ├── ColorInput.jsx # Reusable color picker
│ │ ├── ToggleSwitch.jsx # Reusable toggle switch
│ │ ├── NumberStepper.jsx # Reusable number input
│ │ └── SegmentedControl.jsx # Reusable alignment/option selector
│ ├── App.jsx # Main app state & layout
│ ├── main.jsx # React entry point
│ └── index.css # Tailwind import
├── package.json
├── vite.config.js
└── README.md


## 🚀 Setup Instructions

1. Clone the repository
```bash
   git clone https://github.com/Rahulsharma908497/survey-campaign-builder.git
   cd survey-campaign-builder
```

2. Install dependencies
```bash
   npm install
```

3. Run the development server
```bash
   npm run dev
```

4. Open `http://localhost:5173` in your browser

## 📦 Build for Production

```bash
npm run build
```

## 👤 Author

Rahul Sharma