(function (root) {
  var document = root.document;
  if (!document.body) {
    var chatbotUrl = document.currentScript && document.currentScript.src;
    if (chatbotUrl) {
      document.addEventListener('DOMContentLoaded', function () {
        var chatbotScript = document.createElement('script');
        chatbotScript.src = chatbotUrl;
        document.body.appendChild(chatbotScript);
      }, { once: true });
    }
    return;
  }

  var styles = [
    '#lia-chat{--lia-bg:#0d1724;--lia-panel:#111b29;--lia-text:#e8eef7;--lia-muted:#9cb1c6;--lia-accent:#3c97ff;position:fixed;right:24px;bottom:24px;z-index:100000;color:var(--lia-text);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;font-size:14px}',
    '#lia-chat *{box-sizing:border-box}',
    '#lia-chat button,#lia-chat input{font:inherit}',
    '#lia-chat-launcher{display:flex;align-items:center;gap:10px;padding:12px 16px;border:1px solid rgba(255,255,255,.16);border-radius:999px;color:#fff;background:linear-gradient(135deg,#3c97ff,#2563eb);box-shadow:0 12px 34px rgba(0,0,0,.36);font-weight:700;cursor:pointer;transition:transform .18s ease,filter .18s ease}',
    '#lia-chat-launcher:hover{transform:translateY(-2px);filter:brightness(1.08)}',
    '#lia-chat-launcher:focus-visible,#lia-chat button:focus-visible,#lia-chat input:focus-visible{outline:3px solid #93c5fd;outline-offset:3px}',
    '#lia-chat-launcher svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '#lia-chat-window{position:absolute;right:0;bottom:68px;display:flex;flex-direction:column;width:min(380px,calc(100vw - 32px));height:min(540px,calc(100vh - 112px));overflow:hidden;border:1px solid rgba(255,255,255,.12);border-radius:18px;background:var(--lia-panel);box-shadow:0 24px 70px rgba(0,0,0,.5)}',
    '#lia-chat-window[hidden]{display:none}',
    '.lia-chat-header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 16px;background:linear-gradient(120deg,#13263b,#101a29);border-bottom:1px solid rgba(255,255,255,.08)}',
    '.lia-chat-brand{display:flex;align-items:center;gap:11px;min-width:0}',
    '.lia-chat-avatar{display:grid;place-items:center;flex:none;width:38px;height:38px;border-radius:13px;background:rgba(60,151,255,.18);font-size:20px;animation:fgj-avatar-wave 2.8s ease-in-out infinite}',
    '.lia-chat-brand strong{display:block;font-size:15px}',
    '.lia-chat-brand span{display:block;margin-top:3px;color:var(--lia-muted);font-size:12px}',
    '.lia-chat-status{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:6px;color:var(--lia-muted);font-size:10px;line-height:1.3}',
    '.lia-chat-live{max-width:210px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.lia-chat-close{display:grid;place-items:center;width:34px;height:34px;border:0;border-radius:9px;color:var(--lia-muted);background:transparent;font-size:23px;cursor:pointer}',
    '.lia-chat-close:hover{color:#fff;background:rgba(255,255,255,.08)}',
    '.lia-chat-messages{display:flex;flex:1;flex-direction:column;gap:12px;overflow:auto;padding:16px;background:radial-gradient(circle at 100% 0,rgba(60,151,255,.07),transparent 40%),var(--lia-bg)}',
    '.lia-chat-message{max-width:88%;padding:11px 13px;border:1px solid rgba(255,255,255,.08);border-radius:14px;background:#172333;color:var(--lia-text);line-height:1.5;overflow-wrap:anywhere;white-space:pre-wrap}',
    '.lia-chat-message[data-from="user"]{align-self:flex-end;border-color:rgba(60,151,255,.22);background:#17345a}',
    '.lia-chat-message[data-from="bot"]{align-self:flex-start}',
    '.lia-chat-message[data-typing="true"]{color:var(--lia-muted);font-style:italic}',
    '.lia-chat-tools-container{flex:0 0 auto}',
    '.lia-chat-tools-toggle{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;width:100%;min-height:36px;padding:7px 12px;border:0;border-bottom:1px solid rgba(255,255,255,.07);color:#cfe2fa;background:var(--lia-panel);font-size:11px;font-weight:600;text-align:left;cursor:pointer}',
    '.lia-chat-tools-toggle:hover{background:#172333}',
    '.lia-chat-tools-toggle:focus-visible{outline:2px solid #73b5ff;outline-offset:-2px}',
    '.lia-chat-tools-chevron{transition:transform .18s ease}',
    '.lia-chat-tools-toggle[aria-expanded="true"] .lia-chat-tools-chevron{transform:rotate(180deg)}',
    '.lia-chat-toolbox{position:absolute;top:auto;left:0;right:0;bottom:80px;z-index:5;max-height:min(260px,calc(100% - 210px));overflow:auto;border:1px solid rgba(255,255,255,.1);border-radius:12px 12px 0 0;background:var(--lia-panel);box-shadow:0 14px 28px rgba(0,0,0,.42);overscroll-behavior:contain}',
    '.lia-chat-toolbox[hidden]{display:none}',
    '.lia-chat-tools{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;padding:4px 7px;border-bottom:1px solid rgba(255,255,255,.07);background:var(--lia-panel)}',
    '.lia-chat-tools button{display:flex;min-width:0;min-height:44px;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:2px 1px;border:1px solid rgba(60,151,255,.22);border-radius:8px;color:#dcecff;background:rgba(60,151,255,.07);font-size:9px;line-height:1.1;text-align:center;cursor:pointer}',
    '.lia-chat-tools button:hover{border-color:rgba(60,151,255,.6);background:rgba(60,151,255,.16)}',
    '.lia-chat-tools button span:first-child{font-size:14px}',
    '.lia-chat-tools button span:last-child{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.lia-chat-message-links{display:grid;gap:5px;margin:9px 0 0;padding:0;list-style:none}',
    '.lia-chat-message-links a{display:block;padding:7px 9px;border-radius:8px;color:#cfe6ff;text-decoration:none;background:rgba(60,151,255,.1)}',
    '.lia-chat-message-links a:hover{background:rgba(60,151,255,.2)}',
    '.lia-assistant-missing-field{outline:2px solid #ffbd4a!important;outline-offset:2px!important;box-shadow:0 0 0 5px rgba(255,189,74,.15)!important}',
    '#lia-chat-launcher{animation:fgj-launcher-glow 3.8s ease-in-out infinite}',
    '#lia-chat-launcher svg{animation:fgj-launcher-wave 3.8s ease-in-out infinite;transform-origin:50% 50%}',
    '#lia-chat-window:not([hidden]){animation:fgj-panel-in .22s ease-out both;transform-origin:bottom right}',
    '.lia-chat-message{animation:fgj-message-in .2s ease-out both}',
    '@keyframes fgj-launcher-glow{0%,100%{box-shadow:0 12px 34px rgba(0,0,0,.36)}50%{box-shadow:0 12px 36px rgba(60,151,255,.38)}}',
    '@keyframes fgj-launcher-wave{0%,82%,100%{transform:rotate(0)}87%{transform:rotate(-12deg)}92%{transform:rotate(10deg)}97%{transform:rotate(-5deg)}}',
    '@keyframes fgj-avatar-wave{0%,100%{transform:rotate(0) scale(1)}15%{transform:rotate(-8deg) scale(1.05)}30%{transform:rotate(7deg) scale(1.05)}45%{transform:rotate(0) scale(1)}}',
    '@keyframes fgj-panel-in{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}',
    '@keyframes fgj-message-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}',
    '.lia-chat-form{display:flex;align-items:center;gap:8px;padding:12px;border-top:1px solid rgba(255,255,255,.08);background:var(--lia-panel)}',
    '.lia-chat-form input{width:100%;min-width:0;padding:11px 12px;border:1px solid rgba(255,255,255,.13);border-radius:11px;color:var(--lia-text);background:#0d1724}',
    '.lia-chat-form input::placeholder{color:#8499b1}',
    '.lia-chat-form button{display:grid;place-items:center;flex:none;width:42px;height:42px;border:0;border-radius:11px;color:#fff;background:#287fe5;cursor:pointer}',
    '.lia-chat-form button:hover{background:#3c97ff}',
    '.lia-chat-form button:disabled{opacity:.55;cursor:wait}',
    '.lia-chat-form svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '@media(max-width:480px){#lia-chat{right:12px;bottom:12px}#lia-chat-window{right:-2px;bottom:64px;height:min(570px,calc(100vh - 96px))}#lia-chat-launcher{padding:11px 14px}}',
    '@media(prefers-reduced-motion:reduce){#lia-chat *,#lia-chat *::before,#lia-chat *::after{scroll-behavior:auto!important;animation:none!important;transition:none!important}}'
  ].join('');
  var style = document.createElement('style');
  style.textContent = styles;
  document.head.appendChild(style);

  var host = document.createElement('div');
  host.id = 'lia-chat';
  host.innerHTML =   '<section id="lia-chat-window" aria-label="Asistente Lexi" aria-modal="false" role="dialog" hidden>' +
  '<header class="lia-chat-header"><div class="lia-chat-brand"><div class="lia-chat-avatar" aria-hidden="true">⚖️</div><div><strong>Lexi</strong><span>Tu aliada de la Fiscalía · FGJCDMX</span><div class="lia-chat-status" aria-live="polite"><span class="lia-chat-live" data-live-summary></span></div></div></div><button class="lia-chat-close" type="button" aria-label="Cerrar asistente">×</button></header>' +
  '<div class="lia-chat-tools-container"><button class="lia-chat-tools-toggle" type="button" aria-label="Mostrar herramientas" aria-controls="lia-chat-toolbox" aria-expanded="false"><span>Herramientas</span><span class="lia-chat-tools-chevron" aria-hidden="true">⌄</span></button>' +
  '<div class="lia-chat-toolbox" id="lia-chat-toolbox" hidden><div class="lia-chat-tools" role="group" aria-label="Herramientas de Lexi"><button type="button" data-tool="guide" aria-label="Guía de pantalla" title="Guía de pantalla"><span aria-hidden="true">🧭</span><span>Guía</span></button><button type="button" data-tool="modules" aria-label="Buscar módulo" title="Buscar módulo"><span aria-hidden="true">🔎</span><span>Módulo</span></button><button type="button" data-tool="data" aria-label="Buscar en catálogos" title="Buscar en catálogos"><span aria-hidden="true">📁</span><span>Datos</span></button><button type="button" data-tool="review" aria-label="Revisar formulario" title="Revisar formulario"><span aria-hidden="true">✓</span><span>Revisar</span></button><button type="button" data-tool="help" aria-label="Ayuda" title="Ayuda"><span aria-hidden="true">💡</span><span>Ayuda</span></button></div></div></div>' +
    '<div class="lia-chat-messages" role="log" aria-live="polite" aria-relevant="additions"></div>' +
    '<form class="lia-chat-form"><input type="text" maxlength="1000" autocomplete="off" aria-label="Escribe tu pregunta" placeholder="Escribe tu duda..." required><button type="submit" aria-label="Enviar mensaje"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg></button></form></section>' +
    '<button id="lia-chat-launcher" type="button" aria-label="Abrir Lexi" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"></path></svg>Lexi</button>';
  document.body.appendChild(host);

  var windowEl = host.querySelector('#lia-chat-window');
  var launcher = host.querySelector('#lia-chat-launcher');
  var closeButton = host.querySelector('.lia-chat-close');
  var toolsToggle = host.querySelector('.lia-chat-tools-toggle');
  var toolbox = host.querySelector('.lia-chat-toolbox');
  var messages = host.querySelector('.lia-chat-messages');
  var form = host.querySelector('.lia-chat-form');
  var input = form.querySelector('input');
  var sendButton = form.querySelector('button');
  var toolButtons = host.querySelectorAll('.lia-chat-tools button');
  var liveSummary = host.querySelector('[data-live-summary]');
  var busy = false;
  var pendingToolAction = '';
  var conversation = [];
  var datasetLabels = {
    inventarios: 'Bienes',
    marcas: 'Marcas',
    modelos: 'Modelos',
    unidades: 'Unidades administrativas',
    usuariosCIC: 'Usuarios',
    inmuebles: 'Inmuebles',
    enlaces: 'Enlaces',
    sistemas: 'Sistemas operativos',
    antivirus: 'Antivirus',
    office: 'Versiones de Office',
    procesadores: 'Procesadores',
    capacidadesHD: 'Capacidades de almacenamiento',
    cantidadRAM: 'Memorias RAM'
  };
  var privateInfoPattern = /\b(datos? personales|informacion personal|datos? privados|informacion privada|contrase(?:na|nas)|passwords?|credenciales?|correos?(?: electronicos?)?|emails?|telefonos?|celulares?|domicilios?|direcciones?|numeros? de empleado|employee numbers?|nombres? de (?:usuario|empleado|persona)|nombre completo|apellidos?|direcciones? mac|numeros? de serie|seriales?|series? de|numeros? de inventario|codigos? de inventario|resguardos?|responsables?|asignados? a|ip(?:s)?)\b|\bquien (?:es|tiene|usa|ocupa)\b/i;
  var searchableCatalogFields = {
    marcas: ['name'],
    modelos: ['name', 'marca'],
    sistemas: ['name'],
    antivirus: ['name'],
    office: ['name'],
    procesadores: ['name'],
    capacidadesHD: ['name'],
    cantidadRAM: ['name']
  };

  function addMessage(text, from, typing) {
    var message = document.createElement('div');
    message.className = 'lia-chat-message';
    message.dataset.from = from;
    if (typing) message.dataset.typing = 'true';
    message.textContent = text;
    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
    return message;
  }

  function setOpen(open) {
    windowEl.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    if (open) {
      refreshSystemStatus();
      input.focus();
      if (!messages.children.length) {
        addMessage('¡Hola! Soy Lexi 😊, tu aliada digital de la Fiscalía. Puedo guiarte, encontrar módulos, consultar catálogos generales o revisar un formulario.', 'bot');
      }
    } else {
      launcher.focus();
    }
  }

  function pageDetails() {
    var heading = document.querySelector('main h1, main h2') || document.querySelector('h1, h2');
    var title = heading ? heading.textContent.trim() : document.title.trim();
    var labels = Array.prototype.slice.call(document.querySelectorAll('main label, main .section-title, main button, main th, main a[href]'))
      .filter(function (element) {
        return element.getClientRects().length > 0 && !element.closest('#lia-chat') && !element.closest('#logoutButton');
      })
      .map(function (element) { return element.textContent.trim().replace(/\s+/g, ' '); })
      .filter(Boolean);
    var uniqueLabels = labels.filter(function (label, index) { return labels.indexOf(label) === index; }).slice(0, 35);
    var pageActions = uniqueLabels.slice(0, 12);
    return { title: title, labels: uniqueLabels, actions: pageActions };
  }

  function normalize(text) {
    return text.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  }

  function isDemoMode() {
    return root.APP_DATA_MODE === 'demo';
  }

  function getActiveDatasets() {
    var database = root.APP_DATABASE;
    if (!database || typeof database !== 'object') return [];
    return Object.keys(database).filter(function (key) {
      return Array.isArray(database[key]) && !/todaslasbases/i.test(key);
    }).map(function (key) {
      return { key: key, label: datasetLabels[key] || key.replace(/([a-z])([A-Z])/g, '$1 $2') };
    });
  }

  function refreshSystemStatus() {
    liveSummary.textContent = 'Catálogos generales disponibles en esta página';
  }

  function buildDataReport() {
    return 'Lexi solo puede consultar nombres de catálogos generales en esta página. No expone datos personales, credenciales ni registros particulares.';
  }

  function containsPrivateInfo(text) {
    return privateInfoPattern.test(normalize(text)) ||
      /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text) ||
      /\b(?:\d[ -]?){9,}\d\b/.test(text) ||
      /\b(?:\d{1,3}\.){3}\d{1,3}\b/.test(text) ||
      /\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/i.test(text);
  }

  function flattenSearchableRecord(record, datasetKey) {
    var fields = [];
    var allowedFields = searchableCatalogFields[datasetKey] || [];
    if (!record || typeof record !== 'object' || Array.isArray(record)) {
      return { text: '', fields: fields };
    }
    allowedFields.forEach(function (key) {
      var value = record[key];
      if (value === null || value === undefined || typeof value === 'object' || typeof value === 'function') return;
      var text = String(value).trim();
      if (text) fields.push({ key: key, value: text });
    });
    return {
      text: fields.map(function (field) { return field.value; }).join(' ').toLocaleLowerCase('es'),
      fields: fields
    };
  }

  function searchDataAndReply(query) {
    var searchTerm = normalize(query);
    if (searchTerm.length < 2) {
      addMessage('Escribe al menos dos caracteres para buscar en los datos actuales.', 'bot');
      return;
    }
    if (query.length > 120) {
      addMessage('La búsqueda admite hasta 120 caracteres. Intenta con un término más breve.', 'bot');
      return;
    }
    var database = root.APP_DATABASE;
    var datasets = getActiveDatasets().filter(function (dataset) {
      return Object.prototype.hasOwnProperty.call(searchableCatalogFields, dataset.key);
    });
    if (!database || !datasets.length) {
      addMessage('No hay catálogos generales disponibles para consultar. No puedo mostrar registros particulares ni datos personales.', 'bot');
      return;
    }

    var terms = searchTerm.split(/\s+/).filter(function (term) { return term.length > 1; });
    if (!terms.length) {
      addMessage('Escribe una palabra de al menos dos caracteres para buscar en los datos actuales.', 'bot');
      return;
    }
    var matches = [];
    datasets.forEach(function (dataset) {
      database[dataset.key].forEach(function (record) {
        var searchable = flattenSearchableRecord(record, dataset.key);
        if (terms.every(function (term) { return searchable.text.includes(term); })) {
          matches.push({ dataset: dataset.label, fields: searchable.fields });
        }
      });
    });

    if (!matches.length) {
      addMessage('No encontré coincidencias en los catálogos generales. Prueba con una marca, modelo o nombre de software.', 'bot');
      return;
    }

    var resultText = 'Encontré ' + matches.length + ' coincidencia(s) en los datos activos:\n' +
      matches.slice(0, 5).map(function (match) {
        var title = match.fields.filter(function (field) { return field.key === 'name'; })[0];
        var details = match.fields.filter(function (field) { return field.key !== 'name'; }).map(function (field) {
          var label = field.key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]/g, ' ');
          var value = field.value.length > 80 ? field.value.slice(0, 77) + '…' : field.value;
          return label + ': ' + value;
        }).join(' · ');
        return '\n• ' + match.dataset + ' · ' + (title ? title.value : 'Elemento del catálogo') +
          (details ? '\n  ' + details : '');
      }).join('');
    if (matches.length > 5) {
      resultText += '\n\nMostrando 5 de ' + matches.length + '. Afina la búsqueda para reducir resultados.';
    }
    addMessage(resultText, 'bot');
  }

  function localReply(question) {
    var q = normalize(question);
    var details = pageDetails();
    var actionsText = details.actions.length ? details.actions.join(', ') : 'los controles disponibles en esta pantalla';
    var asksImport = /\b(archivo|archivos|subir|importar|cargar|carga|csv|tsv|json)\b/.test(q);
    var asksExport = /\b(descargar|exportar|reporte|copiar)\b/.test(q);
    if (/\b(cuantos|cuantas|total de|registros cargados|datos activos|archivos importados)\b/.test(q)) {
      return buildDataReport();
    }
    if (asksImport && !asksExport) {
      return getHelpGuideResponse('importar');
    }
    if (asksExport) {
      return getHelpGuideResponse('exportar');
    }
    if (asksImport) {
      return getHelpGuideResponse('importar');
    }
    if (/\b(sin resultados|sin registros|no encuentro|no puedo encontrar|no veo|no aparece|no aparecen|no sale|no salen|no se muestran|no hay datos|datos borrados|se borro|desaparecieron)\b/.test(q)) {
      return getHelpGuideResponse('sin-resultados');
    }
    if (/\b(contrasena|password|clave|no puedo entrar|no tengo acceso|acceso denegado)\b/.test(q)) {
      return getHelpGuideResponse('acceso');
    }
    if (/\b(error|fallo|no funciona|no responde|no guarda|no puedo guardar|se quedo cargando)\b/.test(q)) {
      return 'Vamos a ubicarlo sin cambiar tus datos: verifica que estés en el módulo correcto, lee el aviso que aparece en pantalla y revisa los campos obligatorios. Si el problema continúa, vuelve a revisar los mensajes de la aplicación. No compartas contraseñas ni datos sensibles.';
    }
    if (/\b(hola|buenos dias|buenas tardes|buenas noches|hey|que tal)\b/.test(q)) {
      return '¡Hola! 😊 Qué gusto saludarte. ¿En qué parte de "' + details.title + '" te echo una mano?';
    }
    if (/\b(gracias|muchas gracias|te agradezco)\b/.test(q)) {
      return '¡Con mucho gusto! 😊 Aquí estaré si te surge otra duda.';
    }
    if (/\b(que puedo hacer|para que sirve|que hace esta pagina|que puedo consultar|ayuda|como funciona)\b/.test(q)) {
      return 'Estás en "' + details.title + '". En esta pantalla encontrarás opciones como: ' + actionsText + '. Si me dices qué necesitas hacer, te guío paso a paso.';
    }
    if (/\b(buscar|busqueda|consultar|consulta|filtrar|filtro)\b/.test(q)) {
      return getHelpGuideResponse('consulta') + '\n\nEn esta pantalla, los controles visibles incluyen: ' + actionsText + '.';
    }
    if (/\b(nuevo|crear|registrar|alta|agregar|capturar)\b/.test(q)) {
      return getHelpGuideResponse('captura');
    }
    if (/\b(limpiar|borrar|reiniciar|restablecer|vaciar)\b/.test(q)) {
      return 'Puedes usar la opción "Limpiar" para restablecer los campos y resultados de esta pantalla. Revisa antes si tienes datos que quieras conservar.';
    }
    if (/\b(contrasena|password|clave)\b/.test(q)) {
      return 'Por seguridad, no compartas tu contraseña en el chat. En la pantalla actual puedes seguir las indicaciones del formulario; Lexi no puede verificar ni restablecer accesos.';
    }
    if (/\b(menu|ir a|navegar|donde encuentro|otra pagina|otra pantalla)\b/.test(q)) {
      var links = Array.prototype.slice.call(document.querySelectorAll('.sidebar a[href], nav a[href]'))
        .filter(function (link) {
          return link.getClientRects().length > 0 && !link.closest('#lia-chat') &&
            !isAdministrationLink(link) && !/inicio-sesion\.html/i.test(link.getAttribute('href') || '');
        })
        .map(function (link) { return link.textContent.trim().replace(/\s+/g, ' '); })
        .filter(Boolean);
      var uniqueLinks = links.filter(function (label, index) { return links.indexOf(label) === index; }).slice(0, 15);
      return uniqueLinks.length
        ? 'Puedes moverte desde el menú lateral. Algunas opciones disponibles son: ' + uniqueLinks.join(', ') + '. ¿Qué sección buscas?'
        : 'Usa el menú de navegación de la aplicación para cambiar de sección. ¿Qué función buscas?';
    }
    return 'Puedo orientarte sobre "' + details.title + '" y las opciones de esta pantalla. También puedes usar las herramientas de arriba para pedirme una guía, encontrar módulos, consultar catálogos generales o revisar campos obligatorios. Esta versión funciona sin IA conectada; si me dices qué botón o campo te genera duda, intento orientarte.';
  }

  function getHelpGuideResponse(topic) {
    var guides = {
      consulta: {
        title: 'Consultar un bien',
        steps: [
          'Abre "Buscar módulo" y localiza la pantalla de consulta que necesitas.',
          'Completa uno o más criterios disponibles, como inventario o número de serie.',
          'Pulsa el botón de búsqueda o consulta de esa pantalla y revisa la tabla.',
          'Si no aparece, prueba la guía "No encuentro resultados".'
        ]
      },
      captura: {
        title: 'Capturar o modificar información',
        steps: [
          'Abre el módulo correspondiente desde el menú o "Buscar módulo".',
          'Usa la opción para crear un registro o selecciona el registro que vas a modificar.',
          'Completa los campos obligatorios indicados en pantalla y pulsa "Revisar formulario" antes de continuar.',
          'Verifica los datos y usa el botón de guardar disponible. Confirma el mensaje del sistema antes de volver a intentarlo.'
        ]
      },
      importar: {
        title: 'Importar archivos',
        steps: [
          'Abre la sección de carga o administración de archivos desde el menú.',
          'Usa un archivo .xlsx, .xlsm, .csv, .tsv, .txt delimitado o .json de hasta 25 MB; el formato .xls antiguo no está admitido.',
          'Comprueba que el archivo corresponda a un conjunto de datos de la aplicación y que incluya encabezados reconocibles.',
          'Después de cargarlo, espera la confirmación y revisa el resumen de datos. La aplicación actualiza la base activa al aplicar los archivos importados.'
        ]
      },
      exportar: {
        title: 'Descargar o copiar resultados',
        steps: [
          'Primero realiza la consulta y confirma que la tabla muestra los resultados que necesitas.',
          'Si la pantalla permite seleccionar registros, selecciona los que quieras incluir.',
          'Usa "Descargar" o "Copiar" en la barra de herramientas y sigue el aviso que aparezca.',
          'Comprueba que el archivo se haya descargado o que el contenido se haya copiado antes de cerrar la pantalla.'
        ]
      },
      'sin-resultados': {
        title: 'No encuentro resultados',
        steps: [
          'Revisa que estés en el módulo correcto y que los criterios correspondan al tipo de búsqueda.',
          'Quita filtros que no sean necesarios y prueba con un identificador exacto, si lo tienes.',
          'Confirma que el archivo que contiene esos datos se haya cargado y que la aplicación haya terminado de actualizarse.',
          'Si sigue sin aparecer, revisa que los datos se hayan cargado correctamente. No compartas datos personales ni contraseñas en el chat.'
        ]
      },
      acceso: {
        title: 'Acceso y contraseñas',
        steps: [
          'Comprueba que escribiste el usuario correctamente y que no esté activado Bloq Mayús.',
          'No escribas ni compartas tu contraseña en este chat.',
          'Lexi no puede restablecer cuentas ni cambiar permisos.',
          'No escribas ni compartas credenciales en el chat.'
        ]
      }
    };
    var guide = guides[topic];
    if (!guide) return 'No encontré esa guía. Dime en el chat qué necesitas consultar y te orientaré.';
    return guide.title + '\n' + guide.steps.map(function (step, index) {
      return (index + 1) + '. ' + step;
    }).join('\n');
  }

  function guideCurrentPage() {
    var details = pageDetails();
    var summary = details.actions.length
      ? 'En esta pantalla, "' + details.title + '", puedes trabajar con: ' + details.actions.slice(0, 8).join(', ') + '.'
      : 'La pantalla actual es "' + details.title + '".';
    addMessage(summary + ' Dime qué quieres hacer y te indico los pasos generales.', 'bot');
  }

  function getNavigationSection(link) {
    var navItem = link.closest('.nav-item');
    if (!navItem) return 'Otros';
    var trigger = Array.prototype.slice.call(navItem.children).filter(function (child) {
      return child.tagName === 'A' && child.classList.contains('has-submenu');
    })[0];
    return trigger ? trigger.textContent.trim().replace(/\s+/g, ' ') : 'Otros';
  }

  function isAdministrationLink(link) {
    return normalize(getNavigationSection(link)) === 'administracion' ||
      normalize(link.textContent.trim()) === 'administracion';
  }

  function getNavigationModules() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.sidebar a[href], nav a[href]'));
    var seen = {};
    return links.reduce(function (modules, link) {
      var label = link.textContent.trim().replace(/\s+/g, ' ');
      var href = link.getAttribute('href') || '';
      if (!label || !href || href === '#' || isAdministrationLink(link) || /inicio-sesion\.html/i.test(href)) return modules;
      var url;
      try {
        url = new URL(href, root.location.href);
      } catch (error) {
        return modules;
      }
      if (url.origin !== root.location.origin || !/\.html?$/i.test(url.pathname) || seen[url.pathname]) return modules;
      seen[url.pathname] = true;
      modules.push({ label: label, url: url.href, section: getNavigationSection(link) });
      return modules;
    }, []);
  }

  function getNavigationGroups() {
    var groups = [];
    getNavigationModules().forEach(function (module) {
      var section = module.section || 'Otros';
      var group = groups.filter(function (candidate) { return candidate.label === section; })[0];
      if (!group) {
        group = { label: section, modules: [] };
        groups.push(group);
      }
      group.modules.push(module);
    });
    return groups;
  }

  function getNavigationSectionDescription(section) {
    var normalizedSection = normalize(section);
    if (normalizedSection === 'catalogos') return 'Consulta y captura de catálogos generales.';
    if (normalizedSection === 'movimientos ssiu') return 'Flujos de entrada, entrega, recepción y baja de bienes.';
    if (normalizedSection === 'movimientos ua') return 'Movimientos y resguardos relacionados con unidades administrativas.';
    if (normalizedSection === 'consultas') return 'Búsquedas de bienes, datos técnicos y reportes.';
    return 'Pantallas disponibles en la aplicación.';
  }

  function addModuleGuide() {
    var groups = getNavigationGroups();
    var message = document.createElement('div');
    message.className = 'lia-chat-message';
    message.dataset.from = 'bot';
    if (!groups.length) {
      message.textContent = 'No encontré módulos disponibles en esta página.';
    } else {
      message.appendChild(document.createTextNode('Guía general de módulos. Abre una sección y pulsa "Guía" para que te explique las opciones de esa pantalla.'));
      groups.forEach(function (group) {
        var heading = document.createElement('p');
        var title = document.createElement('strong');
        title.textContent = group.label + ': ';
        heading.appendChild(title);
        heading.appendChild(document.createTextNode(getNavigationSectionDescription(group.label)));
        message.appendChild(heading);
        var list = document.createElement('ul');
        list.className = 'lia-chat-message-links';
        group.modules.forEach(function (module) {
          var item = document.createElement('li');
          var link = document.createElement('a');
          link.href = module.url;
          link.textContent = module.label;
          item.appendChild(link);
          list.appendChild(item);
        });
        message.appendChild(list);
      });
    }
    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
  }

  function isAllModulesGuideRequest(question) {
    var normalizedQuestion = normalize(question);
    return /\b(guia general|guias? (?:de )?(?:todos? los? )?modulos?|lista de modulos|modulos disponibles|todas las secciones|(?:informacion|datos) de todos? los? modulos?)\b/.test(normalizedQuestion) ||
      /\b(?:que|cuales) (?:son )?(?:los? )?modulos\b/.test(normalizedQuestion);
  }

  function addModuleSearchReply(query) {
    var searchTerm = normalize(query);
    var matches = getNavigationModules().filter(function (module) {
      return searchTerm.split(/\s+/).every(function (term) {
        return normalize(module.label).includes(term);
      });
    });
    var message = document.createElement('div');
    message.className = 'lia-chat-message';
    message.dataset.from = 'bot';
    if (!matches.length) {
      message.textContent = 'No encontré un módulo con ese nombre. Prueba con otra palabra.';
    } else {
      message.appendChild(document.createTextNode('Encontré estas secciones relacionadas:'));
      var list = document.createElement('ul');
      list.className = 'lia-chat-message-links';
      matches.slice(0, 8).forEach(function (module) {
        var item = document.createElement('li');
        var link = document.createElement('a');
        link.href = module.url;
        link.textContent = module.label;
        item.appendChild(link);
        list.appendChild(item);
      });
      message.appendChild(list);
      if (matches.length > 8) {
        message.appendChild(document.createTextNode('\nHay más resultados; prueba con una búsqueda más específica.'));
      }
    }
    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
  }

  function reviewCurrentForm() {
    var controls = Array.prototype.slice.call(document.querySelectorAll('main input:not([type="hidden"]), main select, main textarea'))
      .filter(function (field) { return !field.disabled && field.getClientRects().length > 0; });
    if (!controls.length) {
      addMessage('No encontré un formulario en esta pantalla. Puedes usar "Buscar módulo" para ir a una sección de captura o consulta.', 'bot');
      return;
    }

    function getFieldLabel(field) {
      return field.labels && field.labels.length ? field.labels[0] : field.closest('label');
    }

    var requiredControls = controls.filter(function (field) {
      var label = getFieldLabel(field);
      return field.required || field.getAttribute('aria-required') === 'true' ||
        !!(label && (label.querySelector('.required') || /\*/.test(label.textContent)));
    });
    var missing = [];
    var reviewedRadioGroups = {};
    requiredControls.forEach(function (field) {
      if (field.type === 'radio') {
        var groupKey = field.name || 'radio-' + controls.indexOf(field);
        if (reviewedRadioGroups[groupKey]) return;
        reviewedRadioGroups[groupKey] = true;
        var groupIsChecked = controls.some(function (candidate) {
          return candidate.type === 'radio' && candidate.checked &&
            (field.name ? candidate.name === field.name : candidate === field);
        });
        if (!groupIsChecked) missing.push(field);
        return;
      }
      if (field.type === 'checkbox' ? !field.checked : !String(field.value || '').trim()) {
        missing.push(field);
      }
    });

    if (!requiredControls.length) {
      addMessage('Encontré ' + controls.length + ' campos visibles, pero ninguno está marcado explícitamente como obligatorio. Revisa las indicaciones de la pantalla antes de guardar o consultar.', 'bot');
      return;
    }
    if (!missing.length) {
      addMessage('¡Bien! Los ' + requiredControls.length + ' campos que la página marca como obligatorios están completos. Esto no envía ni guarda el formulario.', 'bot');
      return;
    }

    var labels = missing.map(function (field) {
      var label = getFieldLabel(field);
      return label ? label.textContent.trim().replace(/\s+/g, ' ') : (field.name || field.id || 'Campo sin etiqueta');
    });
    missing.forEach(function (field) {
      field.classList.add('lia-assistant-missing-field');
      field.addEventListener('input', function () { field.classList.remove('lia-assistant-missing-field'); }, { once: true });
      field.addEventListener('change', function () { field.classList.remove('lia-assistant-missing-field'); }, { once: true });
    });
    addMessage('Te faltan estos campos obligatorios: ' + labels.join(', ') + '. Te llevé al primero para que lo revises. No he enviado ni guardado nada.', 'bot');
    missing[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
    missing[0].focus();
  }

  function getAssistantEndpoint() {
    var endpoint = root.FGJ_ASSISTANT_API_URL;
    if (typeof endpoint !== 'string' || !endpoint.trim()) return '';
    try {
      var parsed = new URL(endpoint, root.location.href);
      if (parsed.protocol !== 'https:' && parsed.origin !== root.location.origin) {
        throw new Error('El endpoint del asistente debe usar HTTPS.');
      }
      if (parsed.protocol !== 'https:' && parsed.origin === root.location.origin && root.location.protocol === 'https:') {
        throw new Error('Una página HTTPS no puede usar un endpoint HTTP.');
      }
      return parsed.href;
    } catch (error) {
      console.error('Configuración inválida para el endpoint del asistente.', error);
      throw error;
    }
  }

  async function getReply(question) {
    var endpoint = getAssistantEndpoint();
    if (!endpoint) return localReply(question);

    var details = pageDetails();
    var response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: question,
        page: { title: details.title, url: root.location.pathname, labels: details.labels },
        dataSummary: buildDataReport(),
        history: conversation.slice(-8)
      })
    });
    if (!response.ok) throw new Error('El servicio de ayuda respondió con HTTP ' + response.status + '.');
    var data = await response.json();
    if (!data || typeof data.reply !== 'string' || !data.reply.trim()) {
      throw new Error('El servicio de ayuda devolvió una respuesta vacía o con formato incorrecto.');
    }
    return data.reply.trim();
  }

  function collapseToolbox() {
    toolbox.hidden = true;
    toolsToggle.setAttribute('aria-expanded', 'false');
    toolsToggle.setAttribute('aria-label', 'Mostrar herramientas');
  }

  async function sendQuestion(question) {
    var cleaned = question.trim();
    if (!cleaned || busy) return;
    if (containsPrivateInfo(cleaned)) {
      pendingToolAction = '';
      addMessage('Solicitud sobre información protegida', 'user');
      input.value = '';
      addMessage('Por privacidad, no puedo proporcionar ni buscar datos personales, credenciales o información de registros individuales. Puedo ayudarte con preguntas generales y catálogos generales.', 'bot');
      input.focus();
      return;
    }

    if (isAllModulesGuideRequest(cleaned)) {
      pendingToolAction = '';
      addMessage(cleaned, 'user');
      input.value = '';
      addModuleGuide();
      input.focus();
      return;
    }

    var action = pendingToolAction;
    pendingToolAction = '';
    if (action) {
      addMessage(cleaned, 'user');
      input.value = '';
      if (action === 'module-search') {
        addModuleSearchReply(cleaned);
      } else if (action === 'data-search') {
        searchDataAndReply(cleaned);
      }
      input.focus();
      return;
    }

    addMessage(cleaned, 'user');
    conversation.push({ role: 'user', content: cleaned });
    input.value = '';
    busy = true;
    sendButton.disabled = true;
    input.disabled = true;
    var typing = addMessage('Lexi está preparando una respuesta…', 'bot', true);
    try {
      var reply = await getReply(cleaned);
      typing.remove();
      addMessage(reply, 'bot');
      conversation.push({ role: 'assistant', content: reply });
    } catch (error) {
      console.error('No se pudo obtener una respuesta del asistente.', error);
      typing.remove();
      addMessage(localReply(cleaned) + '\n\nNo pude conectar con el servicio de ayuda. Puedes intentarlo de nuevo más tarde.', 'bot');
      conversation.push({ role: 'assistant', content: localReply(cleaned) });
    } finally {
      busy = false;
      sendButton.disabled = false;
      input.disabled = false;
      input.focus();
    }
  }

  launcher.addEventListener('click', function () { setOpen(windowEl.hidden); });
  closeButton.addEventListener('click', function () { setOpen(false); });
  toolsToggle.addEventListener('click', function () {
    var isOpen = toolbox.hidden;
    toolbox.hidden = !isOpen;
    toolsToggle.setAttribute('aria-expanded', String(isOpen));
    toolsToggle.setAttribute('aria-label', isOpen ? 'Ocultar herramientas' : 'Mostrar herramientas');
  });
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    sendQuestion(input.value);
  });
  Array.prototype.forEach.call(toolButtons, function (button) {
    button.addEventListener('click', function () {
      if (button.dataset.tool === 'guide') {
        pendingToolAction = '';
        collapseToolbox();
        guideCurrentPage();
        input.focus();
        return;
      }
      if (button.dataset.tool === 'review') {
        pendingToolAction = '';
        collapseToolbox();
        reviewCurrentForm();
        return;
      }
      if (button.dataset.tool === 'help') {
        pendingToolAction = '';
        collapseToolbox();
        addModuleGuide();
        input.focus();
        return;
      }
      if (button.dataset.tool === 'modules') {
        pendingToolAction = 'module-search';
        collapseToolbox();
        addMessage('¿Qué módulo o sección buscas? Escribe su nombre en el chat, por ejemplo: "inventario" o "unidad administrativa".', 'bot');
        input.focus();
        return;
      }
      pendingToolAction = 'data-search';
      collapseToolbox();
      addMessage('¿Qué catálogo buscas? Escribe una marca, modelo o nombre de software. Solo consulto catálogos generales; no muestro datos personales ni registros particulares.', 'bot');
      input.focus();
    });
  });
  root.addEventListener('fgj:database-changed', refreshSystemStatus);
  root.addEventListener('storage', function (event) {
    var demoMode = isDemoMode();
    var activeImportKey = demoMode ? 'fgj_demo_imported_database' : 'fgj_imported_database';
    if (event.key !== activeImportKey && !(event.key === null && !demoMode)) return;
    refreshSystemStatus();
    if (!windowEl.hidden) {
      addMessage('Detecté cambios en los archivos. Voy a actualizar la pantalla para consultar los datos más recientes.', 'bot');
    }
    root.setTimeout(function () { root.location.reload(); }, 500);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !windowEl.hidden) setOpen(false);
  });
})(window);
