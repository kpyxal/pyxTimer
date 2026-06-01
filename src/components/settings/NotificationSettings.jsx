import { Bell } from 'lucide-react'
import { Toggle } from '../ui/Toggle'
import { Button } from '../ui/Button'
import { useSettingsStore } from '../../stores/settingsStore'
import { useNotifications } from '../../hooks/useNotifications'

export function NotificationSettings() {
  const notifications = useSettingsStore((s) => s.notifications)
  const update = useSettingsStore((s) => s.updateSetting)
  const { requestPermission, isSupported, isGranted } = useNotifications()

  const handleRequest = async () => {
    const granted = await requestPermission()
    if (!granted) alert('Notification permission was denied. Please enable it in your browser settings.')
  }

  return (
    <div className="flex flex-col gap-4">
      {isSupported ? (
        !isGranted ? (
          <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <Bell size={16} className="text-amber-500 shrink-0" />
            <p className="text-sm text-amber-700 dark:text-amber-300 flex-1">Browser notifications are not enabled.</p>
            <Button variant="warning" size="sm" onClick={handleRequest}>Enable</Button>
          </div>
        ) : (
          <Toggle
            id="notif-browser"
            checked={notifications.browser}
            onChange={(v) => update('notifications.browser', v)}
            label="Browser notifications enabled"
          />
        )
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">Browser notifications are not supported.</p>
      )}

      <Toggle
        id="notif-timer"
        checked={notifications.timerComplete}
        onChange={(v) => update('notifications.timerComplete', v)}
        label="Notify on timer completion"
        disabled={!isGranted || !notifications.browser}
      />

      <Toggle
        id="notif-lap"
        checked={notifications.lapMilestone}
        onChange={(v) => update('notifications.lapMilestone', v)}
        label="Notify every 10 laps"
        disabled={!isGranted || !notifications.browser}
      />
    </div>
  )
}
