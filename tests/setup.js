import '@testing-library/jest-dom'

// Mock localStorage
const localStorageMock = (() => {
  let store = {}
  return {
    getItem: (key) => store[key] ?? null,
    setItem: (key, value) => { store[key] = String(value) },
    removeItem: (key) => { delete store[key] },
    clear: () => { store = {} },
  }
})()

Object.defineProperty(window, 'localStorage', { value: localStorageMock })

// Mock AudioContext
window.AudioContext = class {
  createOscillator() { return { connect() {}, start() {}, stop() {}, type: '', frequency: { setValueAtTime() {} } } }
  createGain() { return { connect() {}, gain: { setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} } } }
  get currentTime() { return 0 }
  get destination() { return {} }
  resume() {}
  get state() { return 'running' }
}
