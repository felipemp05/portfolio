const FIELDS = ["cpuPercent", "memoryPercent", "diskPercent"]
export function parseHealthReport(text) {
  if (typeof text !== "string" || text.length > 8192) return null
  try {
    const value = JSON.parse(text.replace(/^\uFEFF/, ""))
    if (!value || typeof value !== "object" || Array.isArray(value) || value.schema !== "pc-health/1") return null
    if (!FIELDS.every(key => typeof value[key] === "number" && Number.isFinite(value[key]) && value[key] >= 0 && value[key] <= 100)) return null
    return Object.fromEntries([["schema", "pc-health/1"], ...FIELDS.map(key => [key, value[key]])])
  } catch { return null }
}

export const SAMPLE_REPORTS = [
  { schema: "pc-health/1", cpuPercent: 25, memoryPercent: 43, diskPercent: 51 },
  { schema: "pc-health/1", cpuPercent: 38, memoryPercent: 92, diskPercent: 62 },
  { schema: "pc-health/1", cpuPercent: 32, memoryPercent: 57, diskPercent: 94 },
]
export function healthStatus(value) { return value >= 90 ? "high" : value >= 75 ? "watch" : "fine" }

export const TERRAIN = ["..#K#..", "S.#.#..", "..#.G..", "....#..", "..#.#.E"]
export const START = { x: 0, y: 1, key: false, gate: false, steps: 0, won: false }
export function moveJourney(state, dx, dy) {
  if (state.won || Math.abs(dx) + Math.abs(dy) !== 1 || !Number.isInteger(dx) || !Number.isInteger(dy)) return state
  const x = state.x + dx, y = state.y + dy, tile = TERRAIN[y]?.[x]
  if (!tile || tile === "#" || (tile === "G" && !state.key)) return state
  const key = state.key || tile === "K", gate = state.gate || tile === "G"
  return { x, y, key, gate, steps: state.steps + 1, won: tile === "E" && gate }
}

export const WORKFLOW_START = [
  { id: 1, kind: "access", status: "pending" },
  { id: 2, kind: "document", status: "review" },
  { id: 3, kind: "permission", status: "done" },
]
export function advanceRequest(rows, id) {
  return rows.map(row => row.id !== id || row.status === "done" ? row :
    { ...row, status: row.status === "pending" ? "review" : "done" })
}

export function routeTask(task, permission) {
  if (task === "reminder") return "rule"
  if (task === "summary") return "local"
  return permission ? "authorized" : "blocked"
}

// A pure example router. No input, output or execution leaves the page.
export function assistantFlow(scenario, permission, prepared) {
  const task = scenario === "routine" || scenario === "voice" ? "reminder" : scenario === "slack" ? "summary" : "external"
  const route = routeTask(task, permission)
  return { route, state: route === "blocked" ? "blocked" : prepared ? "prepared" : "ready" }
}
