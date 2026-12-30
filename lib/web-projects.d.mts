export type ProjectId = "acs" | "essencia" | "bioruta";
export type ProjectLang = "es" | "en";
export interface WebProjectCopy {category:string;status:string;description:string;features:string[];note:string}
export interface WebProjectLink {href:string;nofollow:boolean;es:string;en:string}
export interface WebProject {id:ProjectId;name:string;domain:string;temporary:boolean;es:WebProjectCopy;en:WebProjectCopy;links:WebProjectLink[]}
export const INCLUDE_BIORUTA_TEMPORARY:boolean;
export function visibleWebProjects(includeTemporary?:boolean):WebProject[];
