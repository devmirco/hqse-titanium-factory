// Pure eligibility evaluation. No transport, personal data or delivery side effects.
const GLOBAL_REQUIRED=Object.freeze(['provider_verified','dispatch_authorized','template_approved','event_recorded','recipient_purpose_allowed']);
const MARKETING_REQUIRED=Object.freeze(['email_verified','marketing_consent_active','suppression_list_clear','campaign_authorized','commercial_content_validated']);
const MARKETING_STOP=Object.freeze(['consent_revoked','marketing_suppressed','withdrawal_recorded','enrollment_confirmed']);
const TRANSACTIONAL=Object.freeze({
 contact_verify:['contact_request_explicit','privacy_notice_recorded','provider_verified'],
 application_received:['email_verified','application_submitted'],
 orientation_requested:['email_verified','orientation_request_explicit'],
 orientation_confirmed:['email_verified','appointment_confirmed'],
 requirements_followup:['email_verified','human_review_recorded','application_active'],
 contract_copy:['email_verified','contract_acceptance_verified','legal_gate_passed','durable_copy_available'],
 payment_instructions:['email_verified','contract_acceptance_verified','payment_instructions_verified','commercial_gate_open'],
 payment_verified:['email_verified','bank_reconciliation_verified'],
 enrollment_confirmed:['email_verified','enrollment_confirmed','course_availability_verified','commercial_gate_open'],
 installment_reminder:['email_verified','installment_unpaid','contract_active','commercial_gate_open'],
 withdrawal_received:['email_verified','withdrawal_request_recorded']
});
const VOLUNTARY=Object.freeze({welcome:0,roles:2,program:5,time:9,questions:14,choice:21});
export function evaluateCommunication(input){
 const deny=reason=>({eligible:false,reason,send:false});
 if(!input||typeof input!=='object'||!['test','commercial'].includes(input.mode)||!['transactional','voluntary'].includes(input.purpose))return deny('invalid_context');
 const facts=input.facts;
 if(!facts||typeof facts!=='object'||Array.isArray(facts))return deny('invalid_facts');
 const has=k=>Object.hasOwn(facts,k)&&facts[k]===true;
 const kind=input.kind;
 if(typeof kind!=='string')return deny('unknown_template');
 const trans=input.purpose==='transactional';
 if(trans?!Object.hasOwn(TRANSACTIONAL,kind):!Object.hasOwn(VOLUNTARY,kind))return deny('unknown_template');
 if(input.eventKey==null||typeof input.eventKey!=='string'||!/^[a-zA-Z0-9:_-]{1,160}$/.test(input.eventKey))return deny('invalid_event_key');
 if(input.alreadyQueued!==false)return deny('deduplication_not_confirmed');
 if(input.mode==='commercial'&&input.commercialGateOpen!==true)return deny('commercial_gate_closed');
 if(!trans){
  if(MARKETING_STOP.some(has))return deny('marketing_stopped');
  if(!Number.isInteger(input.elapsedDays)||input.elapsedDays< VOLUNTARY[kind])return deny('not_due');
 }
 const required=[...GLOBAL_REQUIRED,...(trans?TRANSACTIONAL[kind]:MARKETING_REQUIRED)];
 const missing=[...new Set(required)].filter(k=>!has(k));
 if(missing.length)return {...deny('requirements_missing'),missing};
 return {eligible:true,reason:input.mode==='test'?'synthetic_eligibility_only':'eligible_for_future_authorized_queue',send:false,purpose:input.purpose,kind,eventKey:input.eventKey};
}
