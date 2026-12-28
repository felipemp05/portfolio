export type HealthReport = { schema: "pc-health/1"; cpuPercent: number; memoryPercent: number; diskPercent: number }
export type Journey = { x: number; y: number; key: boolean; gate: boolean; steps: number; won: boolean }
export type Request = { id: number; kind: "access" | "document" | "permission"; status: "pending" | "review" | "done" }
export function parseHealthReport(text: string): HealthReport | null
export const SAMPLE_REPORTS: HealthReport[]
export function healthStatus(value: number): "high" | "watch" | "fine"
export const TERRAIN: string[]
export const START: Journey
export function moveJourney(state: Journey, dx: number, dy: number): Journey
export const WORKFLOW_START: Request[]
export function advanceRequest(rows: Request[], id: number): Request[]
export function routeTask(task: "reminder" | "summary" | "external", permission: boolean): "rule" | "local" | "authorized" | "blocked"

export function assistantFlow(scenario: "routine" | "slack" | "external" | "voice", permission: boolean, prepared: boolean): {
  route: "rule" | "local" | "authorized" | "blocked"; state: "ready" | "prepared" | "blocked";
}
