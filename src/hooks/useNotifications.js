import { useSettingsStore } from '../stores/settingsStore'

export function useNotifications() {
  const notifications = useSettingsStore((s) => s.notifications)
  const updateSetting = useSettingsStore((s) => s.updateSetting)

  const requestPermission = async () => {
    if (!('Notification' in window)) return false
    const result = await Notification.requestPermission()
    const granted = result === 'granted'
    updateSetting('notifications.browser', granted)
    return granted
  }

  const notify = (title, body) => {
    if (!notifications.browser || !notifications.timerComplete) return
    if (Notification.permission !== 'granted') return
    try {
      new Notification(title, {
        body,
        icon: '/favicon.svg',
        badge: '/favicon.svg',
      })
    } catch {
      // Notifications not supported in this context
    }
  }

  const isSupported = 'Notification' in window
  const isGranted = isSupported && Notification.permission === 'granted'

  return { notify, requestPermission, isSupported, isGranted }
}
