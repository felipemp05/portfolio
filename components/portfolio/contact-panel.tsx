"use client";
import { useEffect, useState, type FormEvent } from "react";
import "./contact-panel.css";
const content = {
  es:{checking:"Comprobando disponibilidad del formulario…",offline:"El formulario todavía no está configurado. Mientras tanto, puedes consultar mi perfil en GitHub.",github:"Ver perfil de GitHub",name:"Nombre",email:"Correo electrónico",message:"Mensaje",send:"Enviar mensaje",sending:"Enviando…",success:"Mensaje aceptado por el servicio de correo. ¡Gracias por escribirme!",failure:"No se pudo enviar el mensaje. Revisa los campos o inténtalo más tarde.",rate:"Has realizado varios intentos. Espera un minuto antes de volver a intentarlo.",privacy:"Solo se usarán los datos que escribas para responder a tu mensaje."},
  en:{checking:"Checking form availability…",offline:"The contact form is not configured yet. In the meantime, you can visit my GitHub profile.",github:"View GitHub profile",name:"Name",email:"Email address",message:"Message",send:"Send message",sending:"Sending…",success:"The email service accepted your message. Thanks for reaching out!",failure:"Unable to send your message. Check the fields or try again later.",rate:"You have made several attempts. Please wait a minute before trying again.",privacy:"Your information will only be used to respond to your message."}
};
export default function ContactPanel({lang}:{lang:"es"|"en"}) {
  const t=content[lang];
  const [available,setAvailable]=useState<boolean|null>(null);
  const [status,setStatus]=useState<"idle"|"sending"|"success"|"error"|"rate">("idle");
  useEffect(()=>{
    const controller=new AbortController();
    fetch("/api/contact",{cache:"no-store",signal:controller.signal}).then(r=>r.json()).then(d=>setAvailable(d.available===true)).catch(()=>{if(!controller.signal.aborted)setAvailable(false)});
    return ()=>controller.abort();
  },[]);
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const form=event.currentTarget;
    const data=Object.fromEntries(new FormData(form));
    setStatus("sending");
    try{
      const res=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
      const result=await res.json();
      if(res.ok && result.code==="accepted"){form.reset();setStatus("success")}
      else setStatus(res.status===429?"rate":"error");
    }catch{setStatus("error")}
  }
  if(available===null)return <p className="contact-panel-note" role="status">{t.checking}</p>;
  if(!available)return <div className="contact-panel-note">{t.offline} <a href="https://github.com/felipemp05" rel="me noopener noreferrer" target="_blank">{t.github} ↗</a></div>;
  return <form className="contact-panel-form" onSubmit={submit} aria-label={lang==="es"?"Formulario de contacto":"Contact form"}>
    <div className="contact-fields">
      <label>{t.name}<input name="name" autoComplete="name" minLength={2} maxLength={100} required /></label>
      <label>{t.email}<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
    </div>
    <label>{t.message}<textarea name="message" rows={5} minLength={10} maxLength={4000} required /></label>
    <div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    <p className="contact-privacy">{t.privacy}</p>
    <button type="submit" disabled={status==="sending"}>{status==="sending"?t.sending:t.send} ↗</button>
    <p role="status" aria-live="polite" className="contact-result">{status==="success"?t.success:status==="error"?t.failure:status==="rate"?t.rate:""}</p>
  </form>;
}
