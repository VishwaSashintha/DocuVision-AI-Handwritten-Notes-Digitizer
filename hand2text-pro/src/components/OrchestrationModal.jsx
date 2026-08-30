import React, { useContext } from 'react'
import { X, Zap, MessageSquare, Play, Upload, Wrench, Sparkles, Bot } from 'lucide-react'
import { AppContext } from '../context/AppContext'

const ProcessingSteps = [
  { label: 'Uploading', icon: Upload },
  { label: 'Preprocessing (OpenCV)', icon: Wrench },
  { label: 'Extracting Text (CRNN)', icon: Sparkles },
  { label: 'Summarizing (NLP)', icon: Bot }
]

const OrchestrationModal = ({ onClose, onStart }) => {
  const { processingMode, setProcessingMode, processingStep } = useContext(AppContext)

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fadeIn transition-colors duration-300">
      <div className="card-glass w-full max-w-md p-6 max-h-[92vh] flex flex-col justify-between overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-100 light:text-slate-900">Processing Options</h2>
            <p className="text-slate-400 light:text-slate-600 text-xs mt-0.5">Choose how to process your document</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-700/50 light:hover:bg-slate-200/50 rounded-lg transition-all text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selection */}
        <div className="space-y-2.5 mb-4">
          {/* Full Transcription */}
          <label 
            onClick={() => setProcessingMode('transcription')}
            className={`flex items-start gap-3 p-3 border-2 rounded-lg cursor-pointer transition-all ${
              processingMode === 'transcription' 
                ? 'border-indigo-500/50 bg-indigo-500/10' 
                : 'border-slate-600/30 light:border-slate-300/30 hover:border-slate-500/40 hover:bg-slate-700/20 light:hover:bg-slate-200/20'
            }`}
          >
            <input
              type="radio"
              name="mode"
              value="transcription"
              checked={processingMode === 'transcription'}
              onChange={(e) => setProcessingMode(e.target.value)}
              className="mt-0.5 w-4 h-4 cursor-pointer text-indigo-600 accent-indigo-600"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-slate-700/40 light:bg-slate-200/40 rounded-md">
                  <Zap className="w-4 h-4 text-indigo-400 light:text-indigo-600" />
                </div>
                <h3 className="font-semibold text-sm text-white light:text-slate-900">Full Transcription</h3>
              </div>
              <p className="text-slate-400 light:text-slate-600 text-xs mt-1 leading-relaxed">
                Extract all handwritten text with maximum detail and formatting preservation.
              </p>
            </div>
          </label>

          {/* AI-Powered Summarization */}
          <label 
            onClick={() => setProcessingMode('summarization')}
            className={`flex items-start gap-3 p-3 border-2 rounded-lg cursor-pointer transition-all ${
              processingMode === 'summarization' 
                ? 'border-indigo-500/50 bg-indigo-500/10' 
                : 'border-slate-600/30 light:border-slate-300/30 hover:border-slate-500/40 hover:bg-slate-700/20 light:hover:bg-slate-200/20'
            }`}
          >
            <input
              type="radio"
              name="mode"
              value="summarization"
              checked={processingMode === 'summarization'}
              onChange={(e) => setProcessingMode(e.target.value)}
              className="mt-0.5 w-4 h-4 cursor-pointer text-indigo-600 accent-indigo-600"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-slate-700/40 light:bg-slate-200/40 rounded-md">
                  <MessageSquare className="w-4 h-4 text-indigo-400 light:text-indigo-600" />
                </div>
                <h3 className="font-semibold text-sm text-white light:text-slate-900">AI-Powered Summarization</h3>
              </div>
              <p className="text-slate-400 light:text-slate-600 text-xs mt-1 leading-relaxed">
                Get a concise summary of key points and action items from your notes.
              </p>
            </div>
          </label>
        </div>

        {/* Processing Steps Preview */}
        <div className="mb-4 p-3 bg-slate-700/20 light:bg-slate-200/20 rounded-lg border border-slate-600/30 light:border-slate-300/30 transition-colors duration-300">
          <p className="text-[11px] font-semibold text-slate-400 light:text-slate-600 uppercase mb-2.5 tracking-wider">Processing Pipeline</p>
          <div className="grid grid-cols-2 gap-2">
            {ProcessingSteps.map((step, idx) => {
              const IconComponent = step.icon
              const isActive = idx <= processingStep
              return (
                <div 
                  key={idx} 
                  className={`flex items-center gap-2 p-1.5 rounded-md text-xs transition-all ${
                    isActive 
                      ? 'bg-slate-700/40 light:bg-slate-300/40 text-white light:text-slate-900' 
                      : 'text-slate-400 light:text-slate-500'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 transition-all ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-700 light:bg-slate-200 text-slate-400 light:text-slate-600'
                    }`}
                  >
                    {idx < processingStep ? '✓' : idx + 1}
                  </div>
                  <span className={`truncate text-xs ${isActive ? 'font-medium' : ''}`}>
                    {step.label}
                  </span>
                  <IconComponent className="w-3 h-3 text-slate-400 light:text-slate-500 shrink-0 ml-auto" />
                </div>
              )
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary flex-1 py-2.5 text-sm font-semibold"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onStart}
            className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm font-semibold py-2.5 shadow-lg shadow-indigo-600/30"
          >
            <Play className="w-4 h-4 fill-current" />
            Start Processing
          </button>
        </div>
      </div>
    </div>
  )
}

export default OrchestrationModal
