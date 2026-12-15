import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluateCommunication as decide} from '../src/communication-policy.mjs';
const common={provider_verified:true,dispatch_authorized:true,template_approved:true,event_recorded:true,recipient_purpose_allowed:true};
const voluntary={email_verified:true,marketing_consent_active:true,suppression_list_clear:true,campaign_authorized:true,commercial_content_validated:true};
const base={mode:'test',purpose:'voluntary',kind:'welcome',eventKey:'synthetic-01',alreadyQueued:false,elapsedDays:0,facts:{...common,...voluntary}};
test('voluntary sequence requires active consent and stops on revocation, withdrawal, suppression or enrollment',()=>{
 assert.equal(decide(base).eligible,true);assert.equal(decide(base).send,false);
 for(const key of ['consent_revoked','marketing_suppressed','withdrawal_recorded','enrollment_confirmed'])assert.equal(decide({...base,facts:{...base.facts,[key]:true}}).reason,'marketing_stopped');
 assert.equal(decide({...base,facts:{...base.facts,marketing_consent_active:false}}).eligible,false);
 assert.equal(decide({...base,kind:'choice',elapsedDays:20}).reason,'not_due');assert.equal(decide({...base,kind:'choice',elapsedDays:21}).eligible,true);
});
test('transactional contact verification does not require marketing consent',()=>{
 const r=decide({...base,purpose:'transactional',kind:'contact_verify',facts:{...common,contact_request_explicit:true,privacy_notice_recorded:true,marketing_consent_active:false,consent_revoked:true}});assert.equal(r.eligible,true);assert.equal(r.send,false);
});
test('payment and enrollment messages require actual upstream evidence',()=>{
 for(const kind of ['payment_verified','enrollment_confirmed','payment_instructions','contract_copy','installment_reminder'])assert.equal(decide({...base,purpose:'transactional',kind}).eligible,false,kind);
 const r=decide({...base,purpose:'transactional',kind:'payment_verified',facts:{...common,email_verified:true,bank_reconciliation_verified:true}});assert.equal(r.eligible,true);assert.equal(r.send,false);
});
test('unknown templates, closed commercial gate, duplicate event and absent provider fail closed',()=>{
 assert.equal(decide({...base,kind:'unknown'}).reason,'unknown_template');assert.equal(decide({...base,alreadyQueued:true}).reason,'deduplication_not_confirmed');assert.equal(decide({...base,alreadyQueued:undefined}).eligible,false);assert.equal(decide({...base,mode:'commercial',commercialGateOpen:false}).reason,'commercial_gate_closed');assert.equal(decide({...base,facts:{...base.facts,provider_verified:false}}).eligible,false);
 assert.equal(decide({...base,mode:'commercial',commercialGateOpen:true}).send,false);assert.equal(decide(null).send,false);
});
