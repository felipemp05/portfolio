import test from 'node:test';
import assert from 'node:assert/strict';
import {config, validateContact,sendContact} from '../lib/contact.mjs';
const valid={name:'Test Person',email:'test@example.invalid',message:'This is a dummy test message.',website:''};
const settings={token:'dummy',from:'sender@example.invalid',to:'recipient@example.invalid'};
test('contact stays disabled without all three private config values',()=>{assert.equal(config({}),null);assert.equal(config({RESEND_API_KEY:'dummy',CONTACT_TO:'test@example.invalid'}),null);assert.deepEqual(config({RESEND_API_KEY:'dummy',CONTACT_FROM:settings.from,CONTACT_TO:settings.to}),settings)});
test('reject forged, short, oversized, honeypot and injected inputs',()=>{for(const x of [null,{}, {...valid,website:'bot'},{...valid,email:'x'},{...valid,email:'x@y.com\r\nBcc:elsewhere@example.invalid'},{...valid,name:'x'},{...valid,message:'short'},{...valid,message:'a'.repeat(4001)}])assert.equal(validateContact(x),null)});
test('valid contact preserves only approved fields',()=>{assert.deepEqual(validateContact({...valid,untrusted:true}),{name:valid.name,email:valid.email,message:valid.message})});
test('provider acknowledgement required; dummy tests do not send external messages',async()=>{let captured;const mock=async(url,options)=>{captured={url,options};return new Response(JSON.stringify({id:'test-id'}),{status:200})};assert.equal(await sendContact(valid,settings,mock),true);assert.equal(captured.url,'https://api.resend.com/emails');assert.equal(JSON.parse(captured.options.body).reply_to,valid.email);assert.equal(await sendContact(valid,settings,async()=>new Response('{}',{status:200})),false);assert.equal(await sendContact(valid,settings,async()=>new Response('{}',{status:500})),false)});
