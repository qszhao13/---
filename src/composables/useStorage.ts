import type { GameRecord, GameState } from '../types/game'

const RECORDS_KEY = 'endless-life-records'
const CURRENT_KEY = 'endless-life-current'

export function useStorage() {
  function saveRecord(record: GameRecord) {
    const records = getRecords()
    records.push(record)
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records))
  }

  function getRecords(): GameRecord[] {
    const raw = localStorage.getItem(RECORDS_KEY)
    if (!raw) return []
    try {
      return JSON.parse(raw)
    } catch {
      return []
    }
  }

  function deleteRecord(id: string) {
    const records = getRecords().filter(r => r.id !== id)
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records))
  }

  function saveCurrentGame(state: GameState) {
    localStorage.setItem(CURRENT_KEY, JSON.stringify(state))
  }

  function loadCurrentGame(): GameState | null {
    const raw = localStorage.getItem(CURRENT_KEY)
    if (!raw) return null
    try {
      return JSON.parse(raw)
    } catch {
      return null
    }
  }

  function clearCurrentGame() {
    localStorage.removeItem(CURRENT_KEY)
  }

  return {
    saveRecord,
    getRecords,
    deleteRecord,
    saveCurrentGame,
    loadCurrentGame,
    clearCurrentGame,
  }
}
