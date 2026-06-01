let audioContext = null

function getContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)()
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume()
  }
  return audioContext
}

function playTone(ctx, freq, startTime, duration, volume = 0.5, type = 'sine') {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.type = type
  osc.frequency.setValueAtTime(freq, startTime)

  gain.gain.setValueAtTime(0, startTime)
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration)

  osc.start(startTime)
  osc.stop(startTime + duration + 0.01)
}

export function playBeeps(volume = 0.7) {
  const ctx = getContext()
  const now = ctx.currentTime
  const v = volume * 0.8
  playTone(ctx, 880, now, 0.1, v * 0.6, 'square')
  playTone(ctx, 880, now + 0.15, 0.1, v * 0.8, 'square')
  playTone(ctx, 1320, now + 0.30, 0.25, v, 'square')
}

export function playBell(volume = 0.7) {
  const ctx = getContext()
  const now = ctx.currentTime
  const v = volume
  playTone(ctx, 523, now, 0.8, v, 'sine')
  playTone(ctx, 1046, now, 0.5, v * 0.5, 'sine')
  playTone(ctx, 1568, now, 0.3, v * 0.25, 'sine')
}

export function playChime(volume = 0.7) {
  const ctx = getContext()
  const now = ctx.currentTime
  const v = volume
  playTone(ctx, 523, now, 0.3, v, 'triangle')
  playTone(ctx, 659, now + 0.15, 0.3, v, 'triangle')
  playTone(ctx, 784, now + 0.30, 0.5, v, 'triangle')
}

export function playDing(volume = 0.7) {
  const ctx = getContext()
  const now = ctx.currentTime
  playTone(ctx, 1047, now, 0.6, volume, 'sine')
}

export function playSound(style = 'beeps', volume = 0.7) {
  try {
    switch (style) {
      case 'bell': return playBell(volume)
      case 'chime': return playChime(volume)
      case 'ding': return playDing(volume)
      default: return playBeeps(volume)
    }
  } catch (e) {
    console.warn('Audio playback failed:', e)
  }
}
