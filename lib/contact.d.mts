export type ContactInput = { name:string; email:string; message:string };
export type ContactConfig = { token:string; from:string; to:string };
export function config(env:Record<string,string|undefined>):ContactConfig|null;
export function validateContact(value:unknown):ContactInput|null;
export function sendContact(input:ContactInput,settings:ContactConfig,fetcher?:typeof fetch):Promise<boolean>;
