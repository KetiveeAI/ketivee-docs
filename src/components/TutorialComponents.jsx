// src/components/TutorialComponents.jsx
import React from 'react';

// -------------------------
// 1. Tutorial Header Component
// -------------------------
export const TutorialHeader = ({ title, intro, heroGradient = "from-blue-500 to-purple-600", icon }) => (
  <div className={`bg-gradient-to-r ${heroGradient} p-10 rounded-2xl mb-10 text-white shadow-lg`}> 
    <h1 className="text-5xl font-extrabold mb-5 flex items-center gap-4">
      {icon && <span className="text-6xl drop-shadow-lg">{icon}</span>}
      {title}
    </h1>
    <p className="text-xl opacity-95 leading-relaxed max-w-3xl">{intro}</p>
  </div>
);

// -------------------------
// 2. Info / Warning / Success Boxes
// -------------------------
export const InfoBox = ({ type = "info", title, children }) => {
  const styles = {
    info: "bg-blue-50 border-blue-200 text-blue-800",
    warning: "bg-yellow-50 border-yellow-200 text-yellow-800",
    success: "bg-green-50 border-green-200 text-green-800",
    overview: "bg-purple-50 border-purple-200 text-purple-800"
  };

  return (
    <div className={`border-l-4 p-6 rounded-r-xl ${styles[type]} mb-6 shadow-sm`}> 
      {title && <h3 className="font-semibold text-xl mb-3">{title}</h3>}
      <div className="prose prose-sm max-w-none">{children}</div>
    </div>
  );
};

export const WarningBox = ({ children }) => (
  <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6 shadow-sm">
    <div className="flex items-start gap-4">
      <span className="text-3xl">⚠️</span>
      <div className="text-red-800 prose prose-sm max-w-none">{children}</div>
    </div>
  </div>
);

export const SuccessBox = ({ children }) => (
  <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6 shadow-sm">
    <div className="flex items-start gap-4">
      <span className="text-3xl">🎉</span>
      <div className="text-green-800 prose prose-sm max-w-none">{children}</div>
    </div>
  </div>
);

// -------------------------
// 3. Step Card / Timeline
// -------------------------
export const StepCard = ({ number, title, children }) => (
  <div className="relative bg-white border border-gray-200 rounded-2xl p-8 mb-10 shadow-md hover:shadow-xl transition-all">
    <div className="absolute -top-5 left-8 bg-gradient-to-r from-blue-500 to-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-base shadow-lg">
      {number}
    </div>
    <h3 className="text-2xl font-bold text-gray-800 mb-4 mt-2">{title}</h3>
    <div className="prose prose-gray max-w-none">{children}</div>
  </div>
);

export const StepTimeline = ({ steps }) => (
  <div className="relative border-l-2 border-gray-200 pl-6 space-y-10 mb-10">
    {steps.map((step, idx) => (
      <div key={idx} className="relative">
        <div className="absolute -left-3 top-1.5 w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-md"></div>
        <h4 className="text-xl font-semibold mb-2">{step.title}</h4>
        <p className="text-gray-600">{step.description}</p>
      </div>
    ))}
  </div>
);

// -------------------------
// 4. Layout Helpers
// -------------------------
export const GridLayout = ({ columns = 3, children }) => (
  <div className={`grid grid-cols-1 md:grid-cols-${columns} gap-8 mb-10`}>{children}</div>
);

export const TwoColumn = ({ left, right }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-12">
    <div>{left}</div>
    <div>{right}</div>
  </div>
);

export const AlternatingSteps = ({ steps }) => (
  <div className="space-y-16 mb-12">
    {steps.map((step, idx) => (
      <div key={idx} className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
        <div>
          <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
          <p className="text-gray-600 mb-2">{step.description}</p>
        </div>
        {step.image && (
          <img src={step.image} alt={step.title} className="rounded-xl shadow-md" />
        )}
      </div>
    ))}
  </div>
);

// -------------------------
// 5. Cards / Highlights
// -------------------------
export const HighlightCard = ({ icon, title, description, color = "blue" }) => {
  const colors = {
    blue: "from-blue-500 to-blue-600",
    green: "from-green-500 to-green-600",
    purple: "from-purple-500 to-purple-600",
    red: "from-red-500 to-red-600"
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
      <div className={`w-14 h-14 bg-gradient-to-r ${colors[color]} rounded-lg flex items-center justify-center mb-4 text-white text-2xl shadow-md`}>
        {icon}
      </div>
      <h3 className="font-semibold text-xl mb-2">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

// -------------------------
// 6. Code Blocks & Quotes
// -------------------------
export const CodeBlock = ({ language = "bash", title, children }) => (
  <div className="mb-8">
    {title && <div className="bg-gray-800 text-gray-300 px-4 py-2 rounded-t-lg text-sm font-medium">{title}</div>}
    <pre className={`bg-gray-900 text-gray-100 text-sm p-5 ${title ? 'rounded-b-lg' : 'rounded-lg'} overflow-x-auto shadow-md`}>
      <code>{children}</code>
    </pre>
  </div>
);

export const QuoteBlock = ({ quote, author }) => (
  <blockquote className="border-l-4 border-blue-500 pl-6 italic text-gray-700 bg-blue-50 rounded-r-xl p-4 mb-8">
    “{quote}”
    {author && <footer className="mt-2 text-sm text-gray-500">— {author}</footer>}
  </blockquote>
);

// -------------------------
// 7. Requirements & Downloads
// -------------------------
export const RequirementsBox = ({ children }) => (
  <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 text-white mb-10 shadow-lg">
    <h3 className="text-2xl font-bold mb-5 flex items-center gap-3">
      <span>📋</span> Requirements
    </h3>
    <div className="space-y-4">{children}</div>
  </div>
);

export const Requirement = ({ icon, title, description, status = "required" }) => (
  <div className="flex items-center gap-4 p-4 bg-white/10 rounded-xl">
    <span className="text-3xl">{icon}</span>
    <div className="flex-1">
      <div className="font-semibold text-lg">{title}</div>
      <div className="text-sm opacity-90">{description}</div>
    </div>
    <span className={`px-3 py-1 rounded text-xs font-semibold capitalize ${status === 'required' ? 'bg-red-500' : 'bg-blue-500'}`}>
      {status}
    </span>
  </div>
);

export const DownloadBox = ({ children }) => (
  <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
    <h4 className="font-semibold text-lg mb-4">Download Options:</h4>
    <div className="space-y-3">{children}</div>
  </div>
);

export const DownloadButton = ({ href, version, size, primary = false }) => (
  <a 
    href={href} 
    className={`block p-5 rounded-xl border font-medium transition-all shadow-sm ${
      primary 
        ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700' 
        : 'bg-white border-gray-300 hover:bg-gray-50'
    }`}
  >
    <div className="flex justify-between items-center">
      <div>
        <div className="font-semibold">{version}</div>
        <div className="text-sm opacity-75">{size}</div>
      </div>
      <span className="text-xl">⬇️</span>
    </div>
  </a>
);

// -------------------------
// 8. Tips & Images
// -------------------------
export const TipBox = ({ type = "info", children }) => {
  const icons = { pro: "💡", info: "ℹ️", warning: "⚠️" };
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-6">
      <div className="flex items-start gap-4">
        <span className="text-2xl">{icons[type]}</span>
        <div className="text-blue-800 text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  );
};

export const ImagePlaceholder = ({ src, alt, caption, bordered = false, shadow = "none" }) => (
  <figure className="mb-10">
    <img 
      src={src} 
      alt={alt} 
      className={`w-full rounded-xl ${bordered ? 'border border-gray-300' : ''} ${shadow === 'large' ? 'shadow-2xl' : shadow === 'medium' ? 'shadow-md' : ''}`} 
    />
    {caption && <figcaption className="text-center text-sm text-gray-600 mt-3 italic">{caption}</figcaption>}
  </figure>
);

// -------------------------
// 9. Key Takeaways Box
// -------------------------
export const KeyTakeaways = ({ points }) => (
  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-xl mb-10 shadow-sm">
    <h3 className="text-lg font-bold mb-3 flex items-center gap-2">📌 Key Takeaways</h3>
    <ul className="list-disc list-inside space-y-2 text-gray-700">
      {points.map((point, idx) => <li key={idx}>{point}</li>)}
    </ul>
  </div>
);
