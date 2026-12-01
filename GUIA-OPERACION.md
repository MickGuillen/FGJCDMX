# Guía de operación

## Abrir el proyecto

Desde PowerShell, en la carpeta del proyecto:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File ".\abrir-proyecto.ps1" -Modo real
```

Para entrar al modo de demostración, cambia `real` por `demo`. El lanzador primero verifica los archivos y los datos base; si encuentra errores, no abre la aplicación.

También puedes ejecutar solo la revisión:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File ".\verificar-proyecto.ps1"
```

Las advertencias de claves repetidas en `database.json` no eliminan datos automáticamente. Revisa las claves indicadas antes de corregirlas.

## Importar y mantener archivos

1. Abre **Archivos importados** desde el menú.
2. Usa **Subir archivos** para importar Excel o CSV.
3. Antes de guardar, revisa la vista previa: filas nuevas, existentes, repetidas, pendientes, encabezados no reconocidos y las páginas HTML vinculadas. Confirma para aplicar ese archivo; cancelar detiene los archivos restantes de la selección. El filtro omite filas con la misma clave o contenido equivalente aunque cambien mayúsculas, acentos, espacios, o el orden de filas y hojas. También reconoce un Excel ya importado aunque se cambie el nombre del archivo. Los registros con claves diferentes se conservan aunque compartan descripciones.
4. Revisa el resultado y las filas pendientes. Las hojas que no se puedan reconocer con seguridad quedan pendientes en vez de enviarse a una tabla incorrecta.
5. Los datos confirmados se agregan al conjunto compartido que corresponda. Todas las páginas que consumen ese conjunto pueden consultarlos; en **Archivos importados**, los enlaces **Abrir páginas principales** muestran las vistas relacionadas, incluidas consultas y módulos que usan el mismo catálogo.
6. Usa **Reprocesar** cuando quieras volver a procesar un archivo después de una mejora o corrección.
7. Si eliminas un archivo, se quitan sus datos exclusivos; los registros que también existan en otra fuente se conservan.

Los modos **real** y **demo** mantienen almacenamientos separados. No restaures un respaldo real en demo ni al revés.

Las hojas reconocidas se envían a su catálogo correspondiente; no se crean filas en catálogos distintos por inferencia. Las vistas de enlaces y de unidades administrativas (incluida la versión v2) también muestran los datos importados. Los módulos operativos que guardan movimientos en claves locales independientes requieren una hoja reconocida para ese módulo; si no se identifica con seguridad, queda pendiente para revisión.

Después de importar, reprocesar o eliminar, **Deshacer último cambio** restaura la operación más reciente de esta pestaña. El punto de recuperación se guarda en `sessionStorage` y se conserva al recargar la página, pero puede desaparecer al cerrar la pestaña o el navegador. Si no se puede guardar el punto de recuperación, la operación no se aplica.

## Respaldar o trasladar datos

En **Archivos importados**:

- Pulsa **Descargar respaldo** para guardar un JSON con los datos del modo actual.
- Para recuperarlo en el mismo modo, pulsa **Restaurar respaldo** y selecciona ese JSON.
- La restauración pide confirmación, reemplaza las claves incluidas y conserva las demás claves locales. Recarga la página después.

El respaldo no incluye credenciales de acceso, pero puede contener información personal o institucional. No está cifrado: almacénalo y compártelo solo por medios autorizados.

## Alcance del almacenamiento

Los datos se guardan en el almacenamiento local del navegador y del equipo. No se sincronizan automáticamente entre perfiles o computadoras. El JSON permite trasladar datos manualmente; no sustituye una base de datos central.

Para que varios operadores compartan cambios en tiempo real se necesita desplegar un servicio central con API, base de datos, permisos y respaldos del servidor. El lanzador y el verificador no crean ese servicio.
