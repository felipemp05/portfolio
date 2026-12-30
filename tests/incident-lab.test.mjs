import test from 'node:test';
import assert from 'node:assert/strict';
import {CASES,CASE_IDS,PRIORITIES,newSession,evidenceReady,advanceIncident} from '../lib/incident-lab.mjs';

test('three bilingual, fictional incident scenarios have matching choices and valid required evidence',()=>{
  assert.deepEqual(CASE_IDS,['network','access','service']);
  for(const key of CASE_IDS){
    const c=CASES[key];
    assert.ok(PRIORITIES.includes(c.priority));
    assert.equal(new Set(c.required).size,2);
    for(const field of ['evidence','actions','verify']){
      const es=c.es[field].map(item=>item.id),en=c.en[field].map(item=>item.id);
      assert.deepEqual(es,en);
      assert.equal(new Set(es).size,3);
      for(const lang of ['es','en'])for(const choice of c[lang][field]){
        assert.ok(choice.label.length>0);
        assert.ok(field==='evidence'?choice.output&&choice.note:choice.feedback);
      }
    }
    for(const required of c.required) assert.ok(c.es.evidence.some(x=>x.id===required));
    assert.ok(c.es.actions.some(x=>x.id===c.correctAction));
    assert.ok(c.es.verify.some(x=>x.id===c.correctVerify));
    assert.ok(c.es.summary && c.en.summary && c.es.handoff && c.en.handoff);
  }
});
for(const id of CASE_IDS) test(id+' rejects premature/incorrect actions and completes only after validated handoff',()=>{
  const c=CASES[id];
  const start=newSession(id);
  assert.equal(start.phase,'triage');
  assert.equal(evidenceReady(start),false);
  assert.equal(advanceIncident(start,{kind:'action',id:c.correctAction}),start);
  assert.equal(advanceIncident(start,{kind:'verify',id:c.correctVerify}),start);
  assert.equal(advanceIncident(start,{kind:'continue'}),start);
  assert.equal(advanceIncident(start,{kind:'priority',id:'P0'}),start);
  const wrong=PRIORITIES.find(p=>p!==c.priority);
  let s=advanceIncident(start,{kind:'priority',id:wrong});
  assert.equal(s.phase,'triage');
  assert.equal(s.attempts,1);
  assert.deepEqual(s.feedback,{kind:'priority',id:wrong});
  s=advanceIncident(s,{kind:'priority',id:c.priority});
  assert.equal(s.phase,'evidence');
  assert.equal(s.priority,c.priority);
  assert.equal(s.feedback,null);
  const optional=c.es.evidence.find(x=>!c.required.includes(x.id)).id;
  s=advanceIncident(s,{kind:'evidence',id:optional});
  assert.equal(advanceIncident(s,{kind:'evidence',id:optional}),s);
  s=advanceIncident(s,{kind:'evidence',id:c.required[0]});
  assert.equal(evidenceReady(s),false);
  assert.equal(advanceIncident(s,{kind:'continue'}),s);
  assert.equal(advanceIncident(s,{kind:'evidence',id:'unavailable'}),s);
  s=advanceIncident(s,{kind:'evidence',id:c.required[1]});
  assert.equal(evidenceReady(s),true);
  assert.equal(s.evidence.length,3);
  s=advanceIncident(s,{kind:'continue'});
  assert.equal(s.phase,'action');
  let wrongAction=c.es.actions.find(x=>x.id!==c.correctAction).id;
  s=advanceIncident(s,{kind:'action',id:wrongAction});
  assert.equal(s.phase,'action');
  assert.deepEqual(s.feedback,{kind:'action',id:wrongAction});
  s=advanceIncident(s,{kind:'action',id:c.correctAction});
  assert.equal(s.phase,'verify');
  assert.equal(s.action,c.correctAction);
  let wrongVerify=c.es.verify.find(x=>x.id!==c.correctVerify).id;
  s=advanceIncident(s,{kind:'verify',id:wrongVerify});
  assert.equal(s.phase,'verify');
  assert.deepEqual(s.feedback,{kind:'verify',id:wrongVerify});
  s=advanceIncident(s,{kind:'verify',id:c.correctVerify});
  assert.equal(s.phase,'done');
  assert.equal(s.verification,c.correctVerify);
  assert.equal(s.attempts,6);
  assert.equal(advanceIncident(s,{kind:'verify',id:c.correctVerify}),s);
  assert.deepEqual(start,newSession(id));
});
test('only the simulated device issue is resolved; authorization and major incidents stay open',()=>{
  assert.equal(CASES.network.outcome,'resolved');
  assert.equal(CASES.access.outcome,'waiting');
  assert.equal(CASES.service.outcome,'escalated');
  assert.throws(()=>newSession('unknown'),RangeError);
});
