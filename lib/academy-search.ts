import type {Language,Lesson,LessonCard} from "./academy"

// Only index the localized glossary terms and a few curated aliases, not the
// entire lesson body or glossary definitions.
const aliases:Record<string,Record<Language,readonly string[]>>={
 "automatizacion-ci-regresiones":{es:["integración continua"],en:["continuous integration"]},
 "ia-revision-contrato-api":{es:["inteligencia artificial","AI"],en:["artificial intelligence","IA"]},
 "cuentas-seguras-y-phishing":{
  es:["suplantación de identidad","doble factor","2FA"],
  en:["impersonation","two factor authentication","2FA"],
 },
 "ia-como-companera-de-depuracion":{
  es:["inteligencia artificial","AI"],
  en:["artificial intelligence","IA"],
 },
 "ia-para-escribir-pruebas-unitarias":{
  es:["inteligencia artificial","AI"],
  en:["artificial intelligence","IA"],
 },
}

const wholeWords=new Set(["ia","ai","mfa","csv","2fa","ci"])

function normalize(value:string){
 return value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
}

export function lessonSearchTerms(lesson:Pick<Lesson,"slug"|"glossary">,lang:Language):string[]{
 return [...lesson.glossary.map(entry=>entry.term[lang]),...(aliases[lesson.slug]?.[lang]??[])]
}

export function searchWords(query:string):string[]{
 return normalize(query).match(/[a-z0-9]+/g)??[]
}

export function matchesLesson(item:LessonCard,categoryLabel:string,words:readonly string[]):boolean{
 const index=normalize([item.title,item.summary,categoryLabel,...item.searchTerms].join(" "))
 const tokens=new Set(index.match(/[a-z0-9]+/g)??[])
 return words.every(word=>wholeWords.has(word)?tokens.has(word):index.includes(word))
}
