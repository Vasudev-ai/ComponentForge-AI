'use client';
import { useEffect, useState } from 'react';

interface PreviewFrameProps {
  htmlContent: string;
  device: 'desktop' | 'mobile';
}

export default function PreviewFrame({ htmlContent, device }: PreviewFrameProps) {
  const [srcDoc, setSrcDoc] = useState('');

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setSrcDoc(`
        <html>
          <head>
            <script src="https://cdn.tailwindcss.com"></script>
            <style>
              body { 
                background-color: transparent !important;
                /* Allow for transparent background if component doesn't specify one */
              }
            </style>
          </head>
          <body class="bg-white dark:bg-black">
            ${htmlContent}
          </body>
        </html>
      `);
    }, 250);
    return () => clearTimeout(timeoutId);
  }, [htmlContent]);

  return (
    <div className="w-full h-full bg-muted/20 p-4 flex items-center justify-center">
        <iframe
          srcDoc={srcDoc}
          title="Component Preview"
          sandbox="allow-scripts allow-same-origin"
          className={`h-full bg-card shadow-lg rounded-md border transition-all duration-300 ease-in-out ${
            device === 'mobile' ? 'w-full max-w-[375px]' : 'w-full'
          }`}
        />
    </div>
  );
}
