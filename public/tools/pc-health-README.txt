PC HEALTH 0.1.0 — Felipe Muñoz
=============================
ES / EN

Una utilidad local de diagnóstico de recursos, de solo lectura. No requiere administrador,
paquetes externos ni instalación del agente. Ejecuta una muestra, muestra tres porcentajes
y termina. No guarda informes, enumera procesos, lee archivos de usuario, recopila nombres
del equipo, instala servicios, cambia ajustes ni envía datos a la red.

Requisitos: Python 3.10+ en Windows o Linux. Código fuente inspeccionable (pc-health.py).
Windows, en PowerShell y desde la carpeta de descargas:
  py -3 pc-health.py
Linux, en una terminal desde la carpeta de descargas:
  python3 pc-health.py

Para abrir tus datos en el laboratorio del portfolio (sin subirlos):
  Windows: py -3 pc-health.py --json | Set-Content -Encoding utf8 reporte.json
  Linux:   python3 pc-health.py --json > reporte.json
Selecciona reporte.json en la interfaz. La exportación es voluntaria, con la redirección
anterior. Puedes borrar ese archivo después. La página lo lee solo en memoria.

La CPU es una muestra de 0.75 segundos, la memoria es la proporción usada y el disco
corresponde a la unidad del sistema. Son indicadores orientativos, no una reparación
automática ni una evaluación completa del equipo. No es una herramienta de soporte
empresarial ni un servicio permanente.

EN: A read-only, one-shot, local resource health snapshot for Windows and Linux.
Python 3.10+; no administrator privileges or third-party dependencies. No networking,
process enumeration, user files, device names, installation, configuration changes,
background process, persistence, or automatic report saving. Run the commands above
from the download folder. JSON export uses explicit stdout redirection; choose that
file locally in the portfolio to see the three metrics. This is not a full diagnosis.

Free for personal evaluation and learning; provided as-is, without warranty.
