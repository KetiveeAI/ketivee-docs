'use client';

import React, { useState } from 'react';

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className={`px-3 py-1 text-xs rounded-lg shadow border border-transparent bg-gray-700 text-white font-semibold hover:bg-gray-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-400 ${copied ? 'opacity-80' : ''}`}
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      }}
      aria-label="Copy code to clipboard"
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

const getCodeFromChildren = (children: React.ReactNode): string => {
  if (typeof children === 'string') {
    return children;
  }
  if (Array.isArray(children)) {
    return children.map(getCodeFromChildren).join('');
  }
  if (React.isValidElement<{ children: React.ReactNode }>(children)) {
    return getCodeFromChildren(children.props.children);
  }
  return '';
};

export function CodeBlock({ children, ...props }: { children: React.ReactNode, [key: string]: any }) {
  const code = getCodeFromChildren(children);
  const language = props['data-language'] || 'text';

  return (
    <div className="my-6 rounded-lg border border-gray-700 shadow-lg bg-[#282c34]">
      <div className="flex justify-between items-center px-4 py-2 border-b border-gray-700">
        <span className="text-gray-400 text-xs font-mono select-none">{language}</span>
        <CopyButton text={code} />
      </div>
      <div className="overflow-x-auto">
        <pre {...props}>
          {children}
        </pre>
      </div>
    </div>
  );
}
