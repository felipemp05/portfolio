import test from 'node:test'
import assert from 'node:assert/strict'
import { advanceRequest, assistantFlow, healthStatus, moveJourney, parseHealthReport, routeTask, SAMPLE_REPORTS, START, WORKFLOW_START } from '../lib/lab-r02.mjs'
test('report accepts only valid bounded numeric metrics and retains no extra fields',()=>{
  const source = {...SAMPLE_REPORTS[0],device:'private-device',username:'private-user'}
  assert.deepEqual(parseHealthReport(JSON.stringify(source)),SAMPLE_REPORTS[0])
  assert.deepEqual(parseHealthReport("\uFEFF"+JSON.stringify(source)),SAMPLE_REPORTS[0])
  for(const bad of ['','{}','null','[]','a'.repeat(8193), JSON.stringify({...source,cpuPercent:'20'}),JSON.stringify({...source, memoryPercent:-1}),JSON.stringify({...source,diskPercent:101})]){
    assert.equal(parseHealthReport(bad),null)
  }
})
test('health thresholds are transparent',()=>{
  for(const [value,expected] of [[0,'fine'],[74.9,'fine'],[75,'watch'],[89.9,'watch'],[90,'high'],[100,'high']])assert.equal(healthStatus(value),expected)
})
test('journey rejects walls, invalid movement, and locked gate, then can be completed',()=>{
  assert.equal(moveJourney(START,-1,0),START)
  assert.equal(moveJourney(START,1,1),START)
  const run=(state,moves)=>moves.reduce((v,[x,y])=>moveJourney(v,x,y),state)
  let journey=run(START,[[1,0],[0,1],[0,1],[1,0],[1,0],[0,-1]])
  assert.deepEqual([journey.x,journey.y],[3,2])
  assert.equal(moveJourney(journey,1,0),journey)
  journey=run(journey,[[0,-1],[0,-1],[0,1],[0,1],[1,0],[1,0],[1,0],[0,1],[0,1]])
  assert.equal(journey.key,true);assert.equal(journey.gate,true);assert.equal(journey.won,true)
  assert.equal(moveJourney(journey,-1,0),journey)
})
test('routing only simulates and blocks external tasks without permission',()=>{
  assert.equal(routeTask('reminder',false),'rule')
  assert.equal(routeTask('summary',false),'local')
  assert.equal(routeTask('external',false),'blocked')
  assert.equal(routeTask('external',true),'authorized')
})
test('tickets progress independently and never reopen without reset',()=>{
  const next=advanceRequest(WORKFLOW_START,1)
  assert.equal(next[0].status,'review')
  assert.equal(WORKFLOW_START[0].status,'pending')
  assert.equal(next[1],WORKFLOW_START[1])
  assert.equal(advanceRequest(next,1)[0].status,'done')
  assert.equal(advanceRequest(WORKFLOW_START,3)[2],WORKFLOW_START[2])
})

test('assistant examples prepare local drafts and cannot bypass the simulated external gate',()=>{
  assert.deepEqual(assistantFlow('routine',false,false),{route:'rule',state:'ready'})
  assert.deepEqual(assistantFlow('voice',false,true),{route:'rule',state:'prepared'})
  assert.deepEqual(assistantFlow('slack',false,true),{route:'local',state:'prepared'})
  assert.deepEqual(assistantFlow('external',false,true),{route:'blocked',state:'blocked'})
  assert.deepEqual(assistantFlow('external',true,false),{route:'authorized',state:'ready'})
  assert.deepEqual(assistantFlow('external',true,true),{route:'authorized',state:'prepared'})
  assert.deepEqual(assistantFlow('external',false,false),{route:'blocked',state:'blocked'})
})
