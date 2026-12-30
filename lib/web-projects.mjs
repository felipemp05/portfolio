// Public, user-approved examples only. Toggle the temporary Bioruta card off
// when the demo paths are retired; keep the original Bioruta project private.
export const INCLUDE_BIORUTA_TEMPORARY = true;

const projects = [
  {
    id:"acs", name:"ACS Multiservicios", domain:"acsmultiservicios.com", temporary:false,
    es:{category:"Web corporativa", status:"Demostración", description:"Una presentación clara de servicios de mantenimiento e instalaciones, acompañada de una propuesta visual para el portal de colaboradores.", features:["Catálogo de servicios","Navegación responsive","Prototipo de intranet"], note:"Muestra de interfaz; no es un sistema de autenticación ni una operación de producción."},
    en:{category:"Corporate website", status:"Demonstration", description:"A clear presentation of maintenance and facility services, with a visual prototype of a staff portal.", features:["Service catalog","Responsive navigation","Intranet prototype"], note:"Interface demonstration only; not a production authentication or operational system."},
    links:[{href:"https://acsmultiservicios.com",nofollow:true,es:"Visitar la web",en:"Visit website"}]
  },
  {
    id:"essencia", name:"Essencia Natural Care", domain:"essencianat.com", temporary:false,
    es:{category:"Sitio de marca", status:"Web publicada", description:"Una experiencia web para una marca de cuidado personal, organizada alrededor de su catálogo, identidad visual y canales de contacto.", features:["Presentación de marca","Catálogo visual","Sección de contacto"], note:"Muestra de desarrollo y diseño web."},
    en:{category:"Brand website", status:"Live website", description:"A web experience for a personal care brand, centered on its catalog, visual identity and contact channels.", features:["Brand presentation","Visual catalog","Contact section"], note:"Web development and design showcase."},
    links:[{href:"https://essencianat.com",nofollow:false,es:"Visitar la web",en:"Visit website"}]
  },
  {
    id:"bioruta", name:"Bioruta", domain:"felipemp.dev", temporary:true,
    es:{category:"MVP web y móvil", status:"Demo temporal", description:"Un concepto de recolección programada de reciclables, con solicitudes, puntos y canjes, además de vistas de reciclador y administración.", features:["Solicitudes de recogida","Puntos y canjes","Tres perfiles"], note:"Nombre provisional. Datos ficticios y versiones independientes; no es un servicio activo."},
    en:{category:"Web and mobile MVP", status:"Temporary demo", description:"A scheduled recycling pickup concept with requests, points and rewards, as well as collector and administrator views.", features:["Pickup requests","Points and rewards","Three user roles"], note:"Working name. Fictional data and independent versions; not an active service."},
    links:[{href:"/demobioruta",nofollow:true,es:"Demo móvil",en:"Mobile demo"},{href:"/demobioruta-web",nofollow:true,es:"Demo web",en:"Web demo"}]
  }
];

export function visibleWebProjects(includeTemporary=INCLUDE_BIORUTA_TEMPORARY) {
  return projects.filter(project=>includeTemporary || !project.temporary);
}
