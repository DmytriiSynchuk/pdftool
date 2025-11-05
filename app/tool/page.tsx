"use client"
import { useRef, useState } from 'react'

export default function ToolPage() {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'uploaded' | 'converting' | 'done'>('idle')

  function onSelectFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setFileName(file.name)
    setStatus('uploaded')
  }

  function simulateConvert() {
    if (!fileName) return
    setStatus('converting')
    setTimeout(() => setStatus('done'), 1200)
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-semibold">PDFs, but cuter 💖</h1>
      <p className="mt-2 text-gray-600">Front-end only. No files are uploaded or processed — pinky promise.</p>

      <div className="mt-6 card space-y-4">
        <div className="flex items-center gap-3">
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf"
            onChange={onSelectFile}
            className="block w-full text-sm text-gray-700 file:mr-4 file:rounded-md file:border-0 file:bg-gray-100 file:px-4 file:py-2 file:text-gray-700 file:hover:bg-gray-200"
          />
        </div>

        {fileName && (
          <div className="rounded-md border border-gray-200 p-3 text-sm" aria-live="polite">
            Selected: <span className="font-medium">{fileName}</span>
          </div>
        )}

        <div className="flex items-center gap-3">
          <button className="btn" onClick={simulateConvert} aria-disabled={!fileName || status === 'converting'} disabled={!fileName || status === 'converting'}>
            {status === 'converting' ? 'Making it lovely…' : 'Make it lovely'}
          </button>
          <button className="btn-secondary" aria-disabled>
            Download (soon 💌)
          </button>
        </div>

        <p className="text-xs text-gray-500">
          This is a simulation. The Convert/Download actions do not process or transmit files.
        </p>
      </div>

      <div className="mt-6" aria-live="polite">
        <div className="h-40 w-full rounded-lg border border-dashed border-gray-300 grid place-items-center text-gray-400" role="status">
          {status === 'done' ? 'Preview mock: all prettied up 💫' : 'Preview mock: upload a PDF'}
        </div>
      </div>
    </div>
  )
}


