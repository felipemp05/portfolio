// Fictional, local incident scenarios. All diagnostic output is predefined; no device/network access.
export const CASES = {
  "network": {
    "ticket": "NET-014",
    "priority": "P3",
    "required": [
      "scope",
      "dns"
    ],
    "correctAction": "restore",
    "correctVerify": "confirm",
    "outcome": "resolved",
    "es": {
      "title": "El portal no abre",
      "category": "Conectividad",
      "impact": "1 persona · hay alternativa",
      "reported": "Hoy · 09:12",
      "summary": "Una persona de atención no puede abrir el portal interno tras cambiar de red. Puede continuar desde un equipo de respaldo. Necesita recuperar su estación habitual.",
      "evidence": [
        {
          "id": "scope",
          "label": "Delimitar alcance",
          "output": "Otros puestos: portal disponible\nEstado general: operativo",
          "note": "El servicio responde para otros usuarios; el problema está aislado."
        },
        {
          "id": "dns",
          "label": "Revisar perfil de red y resolución",
          "output": "Enlace local: activo\nPerfil DNS administrado: ausente\nResolución por nombre: fallo",
          "note": "La evidencia apunta al perfil de red, no a caída del portal."
        },
        {
          "id": "memory",
          "label": "Consultar recursos del equipo",
          "output": "CPU: 21 % · RAM: 48 %\nDisco: espacio disponible",
          "note": "Sin saturación en esta muestra. No explica el fallo de resolución."
        }
      ],
      "actions": [
        {
          "id": "restart",
          "label": "Reiniciar el servidor del portal",
          "feedback": "No hay evidencia de una caída general; afectaría a los demás usuarios."
        },
        {
          "id": "restore",
          "label": "Restaurar el perfil gestionado según el procedimiento autorizado",
          "feedback": "La acción se limita al equipo afectado; documenta el cambio y verifica."
        },
        {
          "id": "bypass",
          "label": "Usar una configuración no gestionada sin autorización",
          "feedback": "Evita improvisar cambios que puedan comprometer la política de red."
        }
      ],
      "verify": [
        {
          "id": "close",
          "label": "Cerrar sin comprobar con el usuario",
          "feedback": "Un cambio aplicado no demuestra recuperación; verifica el síntoma."
        },
        {
          "id": "confirm",
          "label": "Comprobar resolución, abrir el portal y confirmar con la persona",
          "feedback": "Se confirma el servicio desde el equipo afectado y se documenta el resultado."
        },
        {
          "id": "observe",
          "label": "Dejarlo abierto sin registrar el resultado",
          "feedback": "La evidencia permite comprobar y documentar la solución."
        }
      ],
      "handoff": "Perfil gestionado restaurado en la simulación. Prueba de resolución y acceso correctas, confirmación del usuario. Resolución documentada."
    },
    "en": {
      "title": "The portal won't load",
      "category": "Connectivity",
      "impact": "1 person · workaround available",
      "reported": "Today · 09:12",
      "summary": "One service desk employee cannot open the internal portal after changing networks. They can work from a spare workstation but need their normal device back.",
      "evidence": [
        {
          "id": "scope",
          "label": "Establish impact and scope",
          "output": "Other workstations: portal available\nOverall service: operational",
          "note": "The service responds for other users; the issue is isolated."
        },
        {
          "id": "dns",
          "label": "Review network profile and name resolution",
          "output": "Local link: active\nManaged DNS profile: missing\nName resolution: failed",
          "note": "The findings point to the network profile rather than a portal outage."
        },
        {
          "id": "memory",
          "label": "Check device resource usage",
          "output": "CPU: 21% · RAM: 48%\nDisk: space available",
          "note": "No resource saturation in this sample. This doesn't explain the resolution failure."
        }
      ],
      "actions": [
        {
          "id": "restart",
          "label": "Restart the portal server",
          "feedback": "There is no evidence of a wider outage; this would affect other users."
        },
        {
          "id": "restore",
          "label": "Restore the managed profile using the approved procedure",
          "feedback": "Limit the change to the affected device; document it and verify."
        },
        {
          "id": "bypass",
          "label": "Use an unmanaged configuration without approval",
          "feedback": "Avoid ad-hoc changes that may undermine network policy."
        }
      ],
      "verify": [
        {
          "id": "close",
          "label": "Close without checking with the user",
          "feedback": "Applying a change does not demonstrate recovery. Verify the symptom."
        },
        {
          "id": "confirm",
          "label": "Check name resolution, open the portal and confirm with the person",
          "feedback": "Service is confirmed on the affected device and the outcome can be recorded."
        },
        {
          "id": "observe",
          "label": "Leave it open without recording the result",
          "feedback": "The evidence supports checking and documenting the resolution."
        }
      ],
      "handoff": "Managed profile restored in the simulation. Name resolution and portal access confirmed by the user. Resolution documented."
    }
  },
  "access": {
    "ticket": "IAM-027",
    "priority": "P2",
    "required": [
      "scope",
      "role"
    ],
    "correctAction": "authorize",
    "correctVerify": "pending",
    "outcome": "waiting",
    "es": {
      "title": "Acceso denegado al módulo",
      "category": "Identidad y permisos",
      "impact": "4 personas · flujo bloqueado",
      "reported": "Hoy · 10:26",
      "summary": "Cuatro integrantes de un equipo recién asignado pueden iniciar sesión, pero reciben 403 al crear solicitudes. Su trabajo está bloqueado y no tienen alternativa autorizada.",
      "evidence": [
        {
          "id": "password",
          "label": "Comprobar autenticación",
          "output": "Inicio de sesión: correcto\nMFA: válido",
          "note": "La sesión es válida; cambiar contraseñas no concede permisos."
        },
        {
          "id": "scope",
          "label": "Reproducir y delimitar el fallo",
          "output": "Equipo nuevo: 4/4 reciben 403\nEquipo existente: creación correcta",
          "note": "El problema afecta a un grupo, no a toda la aplicación."
        },
        {
          "id": "role",
          "label": "Consultar rol y aprobación",
          "output": "Rol actual: solo lectura\nAprobación registrada: pendiente",
          "note": "Existe una diferencia de permisos y falta autorización del propietario."
        }
      ],
      "actions": [
        {
          "id": "admin",
          "label": "Dar acceso de administrador a todo el equipo",
          "feedback": "Incumple mínimo privilegio; tampoco existe autorización."
        },
        {
          "id": "password",
          "label": "Forzar un cambio de contraseña",
          "feedback": "El inicio de sesión ya funciona; el 403 corresponde a autorización, no autenticación."
        },
        {
          "id": "authorize",
          "label": "Remitir evidencia al propietario del rol y solicitar aprobación del permiso mínimo",
          "feedback": "No concedas permisos por tu cuenta; el propietario debe autorizar el acceso."
        }
      ],
      "verify": [
        {
          "id": "pending",
          "label": "Dejar pendiente de aprobación, avisar al equipo y registrar el siguiente seguimiento",
          "feedback": "El acceso no está solucionado todavía. El ticket conserva responsable y estado real."
        },
        {
          "id": "closed",
          "label": "Marcar resuelto porque ya se identificó la causa",
          "feedback": "Identificar el problema no concede acceso ni permite cerrar como resuelto."
        },
        {
          "id": "share",
          "label": "Compartir una cuenta de otra persona",
          "feedback": "No se deben compartir cuentas para saltarse permisos."
        }
      ],
      "handoff": "Evidencia adjunta a la solicitud de acceso ficticia. El propietario del rol debe aprobar el permiso mínimo. Ticket pendiente, equipo informado y seguimiento documentado."
    },
    "en": {
      "title": "Module access denied",
      "category": "Identity & access",
      "impact": "4 people · workflow blocked",
      "reported": "Today · 10:26",
      "summary": "Four newly assigned team members can sign in, but receive 403 when creating requests. Their work is blocked and they have no approved workaround.",
      "evidence": [
        {
          "id": "password",
          "label": "Check authentication",
          "output": "Sign-in: successful\nMFA: valid",
          "note": "The session is valid. Changing passwords does not grant permission."
        },
        {
          "id": "scope",
          "label": "Reproduce and establish scope",
          "output": "New team: 4/4 receive 403\nExisting team: creation works",
          "note": "The issue affects one group, not the entire application."
        },
        {
          "id": "role",
          "label": "Review role and approval",
          "output": "Current role: read-only\nRecorded approval: pending",
          "note": "There is a permission mismatch and no owner authorization."
        }
      ],
      "actions": [
        {
          "id": "admin",
          "label": "Give the entire team administrator access",
          "feedback": "This violates least privilege and there is no authorization."
        },
        {
          "id": "password",
          "label": "Force a password reset",
          "feedback": "Sign-in already works; a 403 here is authorization, not authentication."
        },
        {
          "id": "authorize",
          "label": "Send evidence to the role owner and request least-privilege approval",
          "feedback": "Do not grant permissions independently. The owner needs to approve access."
        }
      ],
      "verify": [
        {
          "id": "pending",
          "label": "Leave pending approval, inform the team and record the next follow-up",
          "feedback": "Access is not fixed yet. The ticket retains an owner and truthful status."
        },
        {
          "id": "closed",
          "label": "Mark resolved because the cause was identified",
          "feedback": "Identifying the cause doesn't grant access or justify closing as resolved."
        },
        {
          "id": "share",
          "label": "Share another person's account",
          "feedback": "Never share accounts to circumvent permissions."
        }
      ],
      "handoff": "Evidence attached to the fictional access request. The role owner must approve least-privilege access. Ticket pending, team informed and follow-up recorded."
    }
  },
  "service": {
    "ticket": "APP-041",
    "priority": "P1",
    "required": [
      "scope",
      "logs"
    ],
    "correctAction": "escalate",
    "correctVerify": "monitor",
    "outcome": "escalated",
    "es": {
      "title": "El servicio dejó de responder",
      "category": "Aplicaciones y API",
      "impact": "Varias sedes · proceso crítico detenido",
      "reported": "Hoy · 11:48",
      "summary": "El sistema de pedidos rechaza operaciones en varias sedes. No hay alternativa y el flujo crítico está detenido. Informan errores 503 desde equipos diferentes.",
      "evidence": [
        {
          "id": "logs",
          "label": "Consultar estado y registros simulados",
          "output": "API: HTTP 503\n16:48 UTC · dependencia saturada\nCORR-DEMO-041",
          "note": "La API rechaza solicitudes; hay un indicio de dependencia saturada, aún no una causa confirmada."
        },
        {
          "id": "browser",
          "label": "Probar otro navegador en el ejemplo",
          "output": "Navegador alternativo: HTTP 503",
          "note": "El navegador no cambia el resultado; no basta para establecer el alcance."
        },
        {
          "id": "scope",
          "label": "Confirmar alcance e impacto",
          "output": "Sede A: error 503\nSede B: error 503\nFlujo: detenido · alternativa: ninguna",
          "note": "Impacto crítico y transversal: requiere coordinación de incidente mayor."
        }
      ],
      "actions": [
        {
          "id": "escalate",
          "label": "Declarar incidente mayor y escalar al responsable con hora, impacto y correlación",
          "feedback": "El equipo responsable puede investigar con el contexto adecuado, sin cambios a ciegas."
        },
        {
          "id": "restart",
          "label": "Reiniciar todos los servicios sin autorización",
          "feedback": "Sin análisis y control de cambios, puedes empeorar el incidente y perder evidencias."
        },
        {
          "id": "local",
          "label": "Pedir a cada persona que borre la caché",
          "feedback": "El 503 se reproduce en varias sedes; no es un problema aislado de navegador."
        }
      ],
      "verify": [
        {
          "id": "restart",
          "label": "Cerrar porque el responsable recibió el aviso",
          "feedback": "La recepción del aviso no equivale a recuperación."
        },
        {
          "id": "local",
          "label": "Pedir que reintenten indefinidamente",
          "feedback": "Evita duplicar operaciones; comunica un estado claro y coordina el seguimiento."
        },
        {
          "id": "monitor",
          "label": "Mantener abierto con responsable, actualizaciones y validación del flujo cuando se recupere",
          "feedback": "Registra seguimiento y criterio de recuperación; no informes un servicio restaurado sin evidencia."
        }
      ],
      "handoff": "Incidente mayor simulado escalado a operación. Se adjuntaron instalaciones afectadas, hora y correlación de ejemplo. Sigue abierto hasta validar recuperación; requiere actualizaciones."
    },
    "en": {
      "title": "The service stopped responding",
      "category": "Applications & APIs",
      "impact": "Multiple sites · critical workflow stopped",
      "reported": "Today · 11:48",
      "summary": "The order system rejects operations at several locations. There is no workaround and a critical workflow has stopped. Different devices report HTTP 503.",
      "evidence": [
        {
          "id": "logs",
          "label": "Review simulated status and logs",
          "output": "API: HTTP 503\n16:48 UTC · dependency saturated\nCORR-DEMO-041",
          "note": "The API rejects requests. A saturated dependency is a lead, not yet a confirmed root cause."
        },
        {
          "id": "browser",
          "label": "Try another browser in the scenario",
          "output": "Alternative browser: HTTP 503",
          "note": "The browser change does not fix this. It is not enough to establish scope."
        },
        {
          "id": "scope",
          "label": "Confirm scope and impact",
          "output": "Site A: 503 error\nSite B: 503 error\nWorkflow: stopped · workaround: none",
          "note": "Critical, widespread impact calls for major-incident coordination."
        }
      ],
      "actions": [
        {
          "id": "escalate",
          "label": "Declare a major incident and escalate to the owner with time, impact and correlation",
          "feedback": "The owning team can investigate with context, without blind changes."
        },
        {
          "id": "restart",
          "label": "Restart all services without approval",
          "feedback": "Without analysis and change control, you could worsen the incident and lose evidence."
        },
        {
          "id": "local",
          "label": "Ask every person to clear their browser cache",
          "feedback": "The 503 occurs at several sites; this is not an isolated browser problem."
        }
      ],
      "verify": [
        {
          "id": "restart",
          "label": "Close because the owning team received the alert",
          "feedback": "Receiving an alert is not recovery."
        },
        {
          "id": "local",
          "label": "Ask users to retry indefinitely",
          "feedback": "Avoid duplicate operations; communicate a clear status and coordinate follow-up."
        },
        {
          "id": "monitor",
          "label": "Keep it open with an owner, status updates and workflow validation on recovery",
          "feedback": "Record follow-up and recovery criteria. Don't report restored service without evidence."
        }
      ],
      "handoff": "Simulated major incident escalated to operations. Affected sites, timestamp and sample correlation attached. Remains open until recovery is verified; updates required."
    }
  }
};
export const CASE_IDS = Object.freeze(Object.keys(CASES));
export const PRIORITIES = Object.freeze(["P1","P2","P3"]);
export function newSession(caseId = CASE_IDS[0]) {
  if (!CASE_IDS.includes(caseId)) throw new RangeError('Unknown incident');
  return { caseId, phase:'triage', priority:null, evidence:[], action:null, verification:null, attempts:0, feedback:null };
}
export function evidenceReady(session) {
  return CASES[session.caseId]?.required.every(id=>session.evidence.includes(id)) === true;
}
export function advanceIncident(session,event) {
  const c = CASES[session.caseId];
  if (!c || !event || typeof event !== 'object') return session;
  const {kind,id} = event;
  if (session.phase === 'triage' && kind === 'priority' && PRIORITIES.includes(id)) {
    return id===c.priority ? {...session,priority:id,phase:'evidence',feedback:null,attempts:session.attempts+1} : {...session,attempts:session.attempts+1,feedback:{kind:'priority',id}};
  }
  if (session.phase==='evidence' && kind==='evidence' && c.es.evidence.some(e=>e.id===id) && !session.evidence.includes(id)) {
    return {...session,evidence:[...session.evidence,id]};
  }
  if (session.phase==='evidence' && kind==='continue' && evidenceReady(session)) return {...session,phase:'action',feedback:null};
  if (session.phase==='action' && kind==='action' && c.es.actions.some(e=>e.id===id)) {
    return id===c.correctAction ? {...session,phase:'verify',action:id,feedback:null,attempts:session.attempts+1} : {...session,attempts:session.attempts+1,feedback:{kind:'action',id}};
  }
  if (session.phase==='verify' && kind==='verify' && c.es.verify.some(e=>e.id===id)) {
    return id===c.correctVerify ? {...session,phase:'done',verification:id,feedback:null,attempts:session.attempts+1} : {...session,attempts:session.attempts+1,feedback:{kind:'verify',id}};
  }
  return session;
}
