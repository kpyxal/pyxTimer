import { useState, useRef } from 'react'
import { Download, Upload, Trash2, AlertTriangle } from 'lucide-react'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'
import { useHistoryStore } from '../../stores/historyStore'
import { useSettingsStore } from '../../stores/settingsStore'
import { downloadJSON } from '../../utils/csvExport'

export function DataManagement({ onToast }) {
  const [clearModal, setClearModal] = useState(false)
  const [confirmText, setConfirmText] = useState('')
  const fileRef = useRef(null)

  const { exportJSON, importJSON, clearAll } = useHistoryStore()
  const { resetToDefaults } = useSettingsStore()

  const handleExport = () => {
    downloadJSON(exportJSON(), `pyxtimer-backup-${new Date().toISOString().slice(0, 10)}.json`)
    onToast?.('All data exported', 'success')
  }

  const handleImport = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const result = importJSON(ev.target.result)
      if (result.success) {
        onToast?.('History imported successfully', 'success')
      } else {
        onToast?.('Import failed: ' + result.error, 'error')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const handleClearAll = () => {
    if (confirmText !== 'CONFIRM') return
    clearAll(null)
    resetToDefaults()
    setClearModal(false)
    setConfirmText('')
    onToast?.('All data cleared', 'info')
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-2">
        <Button variant="secondary" size="sm" onClick={handleExport}>
          <Download size={14} /> Export All (JSON)
        </Button>
        <Button variant="secondary" size="sm" onClick={() => fileRef.current?.click()}>
          <Upload size={14} /> Import JSON
        </Button>
        <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button variant="ghost" size="sm" onClick={() => clearAll('stopwatch')} className="text-red-500 dark:text-red-400">
          <Trash2 size={14} /> Clear Stopwatch
        </Button>
        <Button variant="ghost" size="sm" onClick={() => clearAll('timer')} className="text-red-500 dark:text-red-400">
          <Trash2 size={14} /> Clear Timer
        </Button>
      </div>

      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <Button
          variant="ghost"
          size="sm"
          fullWidth
          onClick={() => setClearModal(true)}
          className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
        >
          <AlertTriangle size={14} /> Clear All Data & Reset Settings
        </Button>
      </div>

      <Modal
        isOpen={clearModal}
        onClose={() => { setClearModal(false); setConfirmText('') }}
        title="Clear all data"
      >
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          This will permanently delete all history and reset all settings to defaults. Type <strong>CONFIRM</strong> to proceed.
        </p>
        <input
          type="text"
          placeholder="Type CONFIRM"
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleClearAll()}
          className="input mb-4"
          autoFocus
        />
        <div className="flex gap-3">
          <Button variant="ghost" fullWidth onClick={() => { setClearModal(false); setConfirmText('') }}>Cancel</Button>
          <Button variant="danger" fullWidth onClick={handleClearAll} disabled={confirmText !== 'CONFIRM'}>Clear All</Button>
        </div>
      </Modal>
    </div>
  )
}
