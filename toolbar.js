(function () {
  if (!document.body || document.documentElement.dataset.sharedToolbarReady === 'true') return;
  document.documentElement.dataset.sharedToolbarReady = 'true';

  var actions = [
    { name: 'search', label: 'Buscar', icon: '<circle cx="10.8" cy="10.8" r="5.8"></circle><path d="m15.2 15.2 4.2 4.2"></path>' },
    { name: 'new', label: 'Nuevo', icon: '<path d="M12 5v14M5 12h14"></path>' },
    { name: 'refresh', label: 'Actualizar', icon: '<path d="M20 7v5h-5"></path><path d="M19 12a7 7 0 1 1-2-4.9L20 12"></path>' },
    { name: 'download', label: 'Descargar', icon: '<path d="M12 3v12"></path><path d="m7 11 5 5 5-5"></path><path d="M5 20h14"></path>' },
    { name: 'copy', label: 'Copiar', icon: '<rect x="8" y="8" width="12" height="12" rx="1.5"></rect><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"></path>' },
    { name: 'clear', label: 'Limpiar', icon: '<path d="M3 12 9 6h11a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-6-6Z"></path><path d="m11 9 6 6m0-6-6 6"></path>' }
  ];
  var legacyIds = {
    search: 'btnBuscarIcon',
    new: 'btnNuevoIcon',
    refresh: 'btnResetIcon',
    download: 'btnExportIcon',
    copy: 'btnCopyIcon',
    clear: 'btnDeleteIcon'
  };
  var css = document.createElement('style');
  css.textContent = [
    '.shared-icon-toolbar{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;order:1;align-self:flex-start;justify-content:flex-end;margin-left:auto;margin-right:0}',
    '.panel-header{position:relative!important}',
    '.panel-header > .shared-icon-toolbar{position:absolute!important;top:.15rem!important;right:.15rem!important;z-index:5!important;max-width:calc(100% - 1.5rem);margin:0!important;flex-wrap:nowrap!important;flex-shrink:0}',
    '@media(max-width:760px){.panel-header > .shared-icon-toolbar{position:relative!important;top:auto!important;right:auto!important;width:100%;margin-top:.75rem!important;justify-content:flex-end!important;flex-wrap:wrap!important}}',
    '.shared-icon-toolbar button[data-action]{display:inline-grid;flex:0 0 40px;width:40px;height:40px;place-items:center;padding:0;border:1px solid rgba(255,255,255,.09);border-radius:10px;color:#e8eef7;background:#111a27;box-shadow:none;cursor:pointer;transition:background .16s ease,border-color .16s ease,transform .16s ease}',
    '.shared-icon-toolbar button[data-action]:hover{transform:translateY(-1px);border-color:rgba(60,151,255,.45);background:rgba(60,151,255,.14)}',
    '.shared-icon-toolbar button[data-action="search"]{border-color:rgba(60,151,255,.55);color:#fff;background:linear-gradient(135deg,#3c97ff,#2b7be6);box-shadow:0 4px 14px rgba(60,151,255,.28)}',
    '.shared-icon-toolbar button[data-action] svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.shared-icon-toolbar-status{position:fixed;right:1rem;bottom:1rem;z-index:9999;max-width:min(28rem,calc(100vw - 2rem));padding:.7rem 1rem;border:1px solid rgba(60,151,255,.35);border-radius:10px;color:#eaf4ff;background:#0d1b2b;box-shadow:0 12px 32px rgba(0,0,0,.35);font:500 .82rem/1.4 Inter,"Segoe UI",Arial,sans-serif}',
    '.shared-icon-toolbar-status[hidden]{display:none}',
    '.shared-table-page-hidden{display:none!important}',
    '.shared-table-pagination{display:flex;align-items:center;justify-content:space-between;gap:.75rem;flex-wrap:wrap;width:100%;margin:.65rem 0 1rem;color:#a6b1c2;font:500 .78rem/1.4 Inter,"Segoe UI",Arial,sans-serif}',
    '.shared-table-pagination button{padding:.5rem .85rem;border:1px solid rgba(60,151,255,.28);border-radius:8px;color:#eaf4ff;background:#111a27;cursor:pointer}',
    '.shared-table-pagination button:hover:not(:disabled){border-color:rgba(60,151,255,.7);background:rgba(60,151,255,.14)}',
    '.shared-table-pagination button:disabled{opacity:.42;cursor:not-allowed}',
    '.shared-table-pagination-controls{display:flex;gap:.5rem}',
    '.shared-table-selection-header,.shared-table-selection-cell{width:120px;min-width:120px;text-align:center!important;vertical-align:middle;white-space:nowrap}',
    '.shared-table-selection-header{padding-left:.6rem!important;color:#e8eef7!important;font-weight:700!important;text-align:left!important;text-transform:uppercase}',
    'table input[type="checkbox"].shared-table-row-select{display:inline-block!important;appearance:auto!important;width:16px!important;height:16px!important;min-height:16px!important;margin:0!important;padding:0!important;accent-color:#3c97ff;vertical-align:middle;cursor:pointer}',
    '.shared-table-row-select:focus-visible{outline:2px solid #8bc5ff;outline-offset:3px}'
  ].join('');
  document.head.appendChild(css);

  function getToolbar() {
    var selectors = [
      '.toolbar-and-status .icon-toolbar',
      '.toolbar-and-status .toolbar',
      '.toolbar-actions',
      '.action-buttons',
      '.header-actions',
      '.toolbar',
      '.icon-toolbar'
    ];
    for (var i = 0; i < selectors.length; i++) {
      var found = document.querySelector(selectors[i]);
      if (found) {
        var statusGroup = found.closest('.toolbar-and-status');
        var panelHeader = document.querySelector('main .panel-header');
        if (statusGroup && panelHeader && !panelHeader.contains(found)) {
          panelHeader.appendChild(found);
        }
        if (panelHeader) {
          var headerToolbar = panelHeader.querySelector(':scope > .shared-icon-toolbar');
          if (!headerToolbar) {
            headerToolbar = document.createElement('div');
            headerToolbar.className = 'icon-toolbar shared-icon-toolbar';
            panelHeader.appendChild(headerToolbar);
          }
          Array.prototype.slice.call(found.children).forEach(function (child) {
            if (child.tagName === 'BUTTON') headerToolbar.appendChild(child);
          });
          if (!found.children.length && found !== headerToolbar) found.remove();
          return headerToolbar;
        }
        return found;
      }
    }

    var bar = document.createElement('div');
    bar.className = 'icon-toolbar shared-icon-toolbar';
    var header = document.querySelector('main .header, main .panel-header, .login-shell .brand');
    if (header) {
      if (header.classList.contains('brand')) header.insertAdjacentElement('afterend', bar);
      else header.appendChild(bar);
      return bar;
    }

    var mount = document.querySelector('main, .login-shell, .panel, body');
    if (mount) mount.insertBefore(bar, mount.firstChild);
    return bar;
  }

  function createButton(action) {
    var button = document.createElement('button');
    button.type = 'button';
    button.dataset.action = action.name;
    return button;
  }

  function actionForButton(button) {
    if (button.dataset.action) return button.dataset.action;
    for (var i = 0; i < actions.length; i++) {
      if (button.id === legacyIds[actions[i].name]) return actions[i].name;
    }
    var label = ((button.title || '') + ' ' + (button.getAttribute('aria-label') || '') + ' ' + button.textContent).toLocaleLowerCase();
    if (/buscar|search/.test(label)) return 'search';
    if (/nuevo|agregar|alta/.test(label)) return 'new';
    if (/actualizar|recargar|reset|guardar|save/.test(label)) return 'refresh';
    if (/descargar|exportar|download/.test(label)) return 'download';
    if (/copiar|copy|editar|modificar/.test(label)) return 'copy';
    if (/limpiar|borrar|eliminar|clear/.test(label)) return 'clear';
    return '';
  }

  function prepareButton(button, action) {
    var definition = actions.find(function (item) { return item.name === action; });
    if (!definition) return;
    button.type = 'button';
    button.dataset.action = action;
    button.classList.add('shared-icon-button');
    if (action === 'search') button.classList.add('shared-icon-primary');
    button.title = definition.label;
    button.setAttribute('aria-label', definition.label);
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = definition.icon;
    button.replaceChildren(svg);
  }

  function prepareToolbar(toolbar) {
    toolbar.classList.add('shared-icon-toolbar');
    var disabledActions = new Set(
      (document.body.getAttribute('data-disabled-toolbar-actions') || '')
        .split(',')
        .map(function (action) { return action.trim(); })
        .filter(Boolean)
    );
    var buttons = Array.prototype.slice.call(toolbar.querySelectorAll('button'));
    var mapped = {};
    buttons.forEach(function (button) {
      var action = actionForButton(button);
      if (action && !mapped[action]) mapped[action] = button;
    });

    if (!Object.keys(mapped).length && buttons.length >= 5) {
      actions.forEach(function (action, index) {
        if (buttons[index]) mapped[action.name] = buttons[index];
      });
    }

    var retainedButtons = new Set(Object.keys(mapped).map(function (action) {
      return mapped[action];
    }));
    buttons.forEach(function (button) {
      if (!retainedButtons.has(button)) button.remove();
    });

    actions.forEach(function (action) {
      var button = mapped[action.name];
      if (disabledActions.has(action.name)) {
        if (button) button.remove();
        return;
      }
      if (!button) {
        button = createButton(action);
        toolbar.appendChild(button);
      }
      prepareButton(button, action.name);
    });

    var pageScripts = Array.prototype.map.call(document.scripts, function (script) {
      return script.textContent || '';
    }).join('\n');
    var hasRouter = /switch\s*\(\s*this\.dataset\.action\s*\)/.test(pageScripts);

    actions.forEach(function (action) {
      if (disabledActions.has(action.name)) return;
      var button = mapped[action.name] || toolbar.querySelector('[data-action="' + action.name + '"]');
      if (!button || button.__sharedToolbarBound) return;
      if (action.name === 'download') {
        button.addEventListener('click', function (event) {
          event.preventDefault();
          event.stopImmediatePropagation();
          runDownload();
        }, true);
        button.__sharedToolbarBound = true;
        return;
      }
      var hasDirectHandler = button.onclick !== null;
      if (button.id) {
        var escapedId = button.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        hasDirectHandler = hasDirectHandler || new RegExp(
          "getElementById\\(['\"]" + escapedId + "['\"]\\)\\s*\\.addEventListener\\(['\"]click['\"]"
        ).test(pageScripts);
      }
      var hasRouterHandler = hasRouter && new RegExp(
        "case\\s*['\"]" + action.name + "['\"]"
      ).test(pageScripts);
      if (!hasDirectHandler && !hasRouterHandler) {
        button.addEventListener('click', function () { runAction(action.name, toolbar); });
      }
      button.__sharedToolbarBound = true;
    });
  }

  var status = document.createElement('div');
  status.className = 'shared-icon-toolbar-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  status.hidden = true;
  document.body.appendChild(status);
  var statusTimer;

  function notify(message) {
    status.textContent = message;
    status.hidden = false;
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(function () { status.hidden = true; }, 3500);
  }

  function mainRoot() {
    return document.querySelector('main') || document.body;
  }

  function pageForms() {
    return Array.prototype.slice.call(mainRoot().querySelectorAll('form'));
  }

  function queryForm() {
    var forms = pageForms();
    return forms.find(function (form) {
      var identity = (form.id || '') + ' ' + (form.getAttribute('name') || '');
      var submit = form.querySelector('button[type="submit"],input[type="submit"]');
      var submitLabel = submit ? (submit.textContent + ' ' + submit.value + ' ' + submit.title) : '';
      return /buscar|search|consulta|filter|filtro|reporte|report|query/i.test(identity)
        || /buscar|consultar|filtrar|generar reporte/i.test(submitLabel);
    });
  }

  function pageControls() {
    return Array.prototype.slice.call(mainRoot().querySelectorAll(
      'input:not([type="hidden"]),select,textarea'
    )).filter(function (field) {
      return !field.disabled && window.getComputedStyle(field).display !== 'none';
    });
  }

  function resetControls() {
    var forms = pageForms();
    forms.forEach(function (form) { form.reset(); });
    pageControls().forEach(function (field) {
      if (field.type === 'checkbox' || field.type === 'radio') field.checked = field.defaultChecked;
      else if (!forms.some(function (form) { return form.contains(field); })) {
        if (field.tagName === 'SELECT') field.selectedIndex = 0;
        else field.value = field.defaultValue || '';
      }
      field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
    });
    return forms;
  }

  function submitForm(form) {
    if (typeof form.requestSubmit === 'function') {
      form.requestSubmit();
      return true;
    }
    var event = new Event('submit', { bubbles: true, cancelable: true });
    var allowed = form.dispatchEvent(event);
    if (allowed && form.getAttribute('action')) form.submit();
    return true;
  }

  function externalButton(pattern, toolbar) {
    return Array.prototype.slice.call(mainRoot().querySelectorAll('button')).find(function (button) {
      if (toolbar.contains(button) || button.closest('.shared-icon-toolbar')) return false;
      var label = (button.textContent + ' ' + button.title + ' ' + (button.getAttribute('aria-label') || '')).trim();
      return pattern.test(label) && !button.disabled;
    });
  }

  function runSearch(toolbar) {
    var form = queryForm();
    if (form) {
      if (form.querySelector('input[type="password"]')) {
        var loginField = form.querySelector('input:not([type="password"]):not([type="hidden"])');
        if (loginField) loginField.focus();
        notify('Usa el botón de acceso para iniciar sesión.');
        return;
      }
      submitForm(form);
      notify('Búsqueda realizada.');
      return;
    }
    var searchButton = externalButton(/buscar|consultar|filtrar/i, toolbar);
    if (searchButton) {
      searchButton.click();
      notify('Búsqueda realizada.');
      return;
    }
    var searchField = mainRoot().querySelector('input[type="search"],input[id*="search" i],input[name*="search" i]');
    if (searchField) {
      searchField.dispatchEvent(new Event('input', { bubbles: true }));
      notify('Búsqueda actualizada.');
      return;
    }
    var controls = pageControls().filter(function (field) {
      return field.type !== 'password' && field.value && field.type !== 'checkbox' && field.type !== 'radio';
    });
    var table = mainRoot().querySelector('table');
    if (table && controls.length) {
      var terms = controls.map(function (field) { return field.value.trim().toLocaleLowerCase(); });
      table.querySelectorAll('tbody tr').forEach(function (row) {
        var matches = terms.every(function (term) { return row.innerText.toLocaleLowerCase().includes(term); });
        row.hidden = !matches;
      });
      notify('Tabla filtrada con los criterios ingresados.');
      return;
    }
    notify('Esta pantalla no tiene filtros de búsqueda.');
  }

  function runNew(toolbar) {
    var createButton = externalButton(/^(nuevo|nuevo registro|agregar|alta|crear)(\b|$)/i, toolbar);
    if (createButton) {
      createButton.click();
      notify('Formulario de nuevo registro listo.');
      return;
    }
    var forms = pageForms();
    var form = forms.find(function (item) { return item.querySelector('input,select,textarea'); });
    if (!form && !pageControls().length) {
      notify('Esta pantalla no tiene un formulario de captura.');
      return;
    }
    resetControls();
    var firstField = pageControls()[0];
    if (firstField) firstField.focus();
    notify('Formulario listo para un registro nuevo.');
  }

  function runRefresh(toolbar) {
    var refreshButton = externalButton(/actualizar|recargar|refresh/i, toolbar);
    if (refreshButton) {
      refreshButton.click();
      notify('Vista actualizada.');
      return;
    }
    var form = queryForm();
    if (form && !form.querySelector('input[type="password"]')) {
      submitForm(form);
      notify('Resultados actualizados.');
      return;
    }
    var searchInput = mainRoot().querySelector('input[type="search"],input[id*="search" i],input[name*="search" i]');
    if (searchInput) {
      searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      notify('Vista actualizada.');
      return;
    }
    window.location.reload();
  }

  function visibleTableRows(selectedOnly) {
    var root = mainRoot();
    var tables = Array.prototype.slice.call(root.querySelectorAll('table'));
    if (!tables.length) tables = Array.prototype.slice.call(document.querySelectorAll('table'));
    var table = selectedOnly
      ? tables.find(function (item) { return item.querySelector('.shared-table-row-select:checked'); })
      : null;
    if (!table) table = tables.find(function (item) { return item.querySelector('thead,th'); });
    var hasRowSelection = !!(table && table.querySelector('.shared-table-row-select'));
    var selectedRows = hasRowSelection && selectedOnly
      ? Array.prototype.slice.call(table.querySelectorAll('tbody tr')).filter(function (row) {
        var checkbox = row.querySelector('.shared-table-row-select');
        return checkbox && checkbox.checked;
      })
      : [];
    if (hasRowSelection && selectedOnly && !selectedRows.length) return [];
    var secretColumns = table ? Array.prototype.map.call(
      table.querySelectorAll('thead th, thead td'),
      function (cell, index) {
        return /password|contrase(?:ñ|n)a|pass/i.test(cell.innerText) || cell.hasAttribute('data-export-ignore')
          ? index
          : -1;
      }
    ).filter(function (index) { return index >= 0; }) : [];
    var rows = table ? Array.prototype.slice.call(table.querySelectorAll('tr')).filter(function (row) {
      var style = window.getComputedStyle(row);
      var hiddenForPagination = row.classList.contains('shared-table-page-hidden');
      var isSelected = !hasRowSelection || !selectedOnly || row.querySelector('th') || selectedRows.indexOf(row) !== -1;
      return isSelected && (style.display !== 'none' || hiddenForPagination) &&
        style.visibility !== 'hidden' && !row.hidden && !row.querySelector('[colspan]');
    }).map(function (row) {
      return Array.prototype.map.call(row.querySelectorAll('th,td'), function (cell, index) {
        return cell.innerText.trim().replace(/\s+/g, ' ');
      }).filter(function (value, index) {
        var cell = row.querySelectorAll('th,td')[index];
        return secretColumns.indexOf(index) < 0 && !cell.classList.contains('shared-table-selection-cell')
          && !cell.classList.contains('shared-table-selection-header')
          && !cell.hasAttribute('data-export-ignore');
      });
    }).filter(function (row) {
      return row.length && row.some(function (cell) { return cell !== ''; });
    }) : [];
    if (rows.length > 1) return rows;
    var controls = pageControls().filter(function (field) {
      return field.type !== 'password' && field.type !== 'file' && field.type !== 'button'
        && field.type !== 'submit' && field.type !== 'reset';
    }).map(function (field) {
      var label = field.id && mainRoot().querySelector('label[for="' + field.id.replace(/"/g, '\\"') + '"]');
      var name = label ? label.innerText.trim() : (field.getAttribute('aria-label') || field.name || field.id || 'Campo');
      var value = field.tagName === 'SELECT'
        ? (field.selectedOptions[0] ? field.selectedOptions[0].textContent.trim() : '')
        : (field.type === 'checkbox' || field.type === 'radio' ? (field.checked ? field.value : '') : field.value.trim());
      return [name, value];
    }).filter(function (entry) { return entry[1] !== ''; });
    return controls.length ? [['Campo', 'Valor']].concat(controls) : [];
  }

  function runDownload() {
    var selectedTables = Array.prototype.slice.call(mainRoot().querySelectorAll('table')).filter(function (table) {
      return !!table.querySelector('.shared-table-row-select:checked');
    });
    var rows = selectedTables.length > 1
      ? rowsForSelectedTables(selectedTables)
      : visibleTableRows(true);
    if (!rows.length) {
      notify('Selecciona al menos un registro para descargar.');
      return;
    }
    var csv = '\uFEFF' + rows.map(function (row) {
      return row.map(function (cell) { return '"' + cell.replace(/"/g, '""') + '"'; }).join(',');
    }).join('\r\n');
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = (document.title || 'reporte').trim().replace(/[\\/:*?"<>|]+/g, '_').replace(/\s+/g, '_') + '.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    notify('Tabla descargada en CSV.');
  }

  function rowsForSelectedTables(tables) {
    var columns = [];
    var records = [];

    tables.forEach(function (table, tableIndex) {
      var headers = Array.prototype.filter.call(
        table.querySelectorAll('thead th, thead td'),
        function (cell) {
          return !cell.classList.contains('shared-table-selection-header')
            && !cell.hasAttribute('data-export-ignore');
        }
      ).map(function (cell, index) {
        return {
          name: cell.innerText.trim().replace(/\s+/g, ' ') || 'Columna ' + (index + 1),
          index: index
        };
      });
      headers.forEach(function (header) {
        if (!/password|contrase(?:ñ|n)a|pass/i.test(header.name) && columns.indexOf(header.name) === -1) {
          columns.push(header.name);
        }
      });

      var section = table.closest('section');
      var heading = section && section.querySelector('h2, h3');
      var tableName = table.getAttribute('aria-label') ||
        (table.caption && table.caption.textContent.trim()) ||
        (heading && heading.textContent.trim()) ||
        table.id || 'Tabla ' + (tableIndex + 1);

      Array.prototype.forEach.call(table.tBodies, function (body) {
        Array.prototype.forEach.call(body.rows, function (row) {
          var checkbox = row.querySelector('.shared-table-row-select');
          if (!checkbox || !checkbox.checked || row.hidden || row.querySelector('[colspan]')) return;
          var style = window.getComputedStyle(row);
          if (style.display === 'none' && !row.classList.contains('shared-table-page-hidden')) return;
          if (style.visibility === 'hidden') return;

          var values = Array.prototype.filter.call(row.cells, function (cell) {
            return !cell.classList.contains('shared-table-selection-cell')
              && !cell.hasAttribute('data-export-ignore');
          }).map(function (cell) {
            return cell.textContent.trim().replace(/\s+/g, ' ');
          });
          var record = {};
          headers.forEach(function (header, index) {
            if (!/password|contrase(?:ñ|n)a|pass/i.test(header.name)) {
              record[header.name] = values[header.index] || '';
            }
          });
          records.push({ table: tableName, values: record });
        });
      });
    });

    return [['Tabla'].concat(columns)].concat(records.map(function (record) {
      return [record.table].concat(columns.map(function (column) {
        return record.values[column] || '';
      }));
    }));
  }

  function runCopy() {
    var rows = visibleTableRows(false);
    if (!rows.length) {
      notify('No hay resultados visibles para copiar.');
      return;
    }
    var text = rows.map(function (row) { return row.join('\t'); }).join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        notify('Tabla copiada al portapapeles.');
      }).catch(function (error) {
        copyFallback(text, error);
      });
      return;
    }
    copyFallback(text);
  }

  function copyFallback(text, error) {
    var input = document.createElement('textarea');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    var copied = document.execCommand('copy');
    input.remove();
    if (copied) {
      notify('Tabla copiada al portapapeles.');
      return;
    }
    if (error) console.error('No se pudo copiar la tabla al portapapeles.', error);
    notify('No se pudo copiar la tabla. Revisa los permisos del navegador.');
  }

  function runClear(toolbar) {
    if (pageForms().length || pageControls().length) {
      resetControls();
      notify('Campos y filtros limpiados; los registros guardados no se modificaron.');
      return;
    }
    mainRoot().querySelectorAll('input[type="checkbox"],input[type="radio"]').forEach(function (field) {
      field.checked = field.defaultChecked;
      field.dispatchEvent(new Event('change', { bubbles: true }));
    });
    notify('Selecciones limpiadas; los registros no se modificaron.');
  }

  function runAction(action, toolbar) {
    switch (action) {
      case 'search': runSearch(toolbar); break;
      case 'new': runNew(toolbar); break;
      case 'refresh': runRefresh(toolbar); break;
      case 'download': runDownload(); break;
      case 'copy': runCopy(); break;
      case 'clear': runClear(toolbar); break;
      default: break;
    }
  }

  function initializeTableSelection() {
    var selectionByTable = new WeakMap();
    var updateScheduled = false;

    function rowKey(row, occurrences) {
      var values = Array.prototype.map.call(row.cells, function (cell) {
        return cell.classList.contains('shared-table-selection-cell')
          ? null
          : cell.textContent.trim().replace(/\s+/g, ' ');
      }).filter(function (value) { return value !== null; });
      var signature = values.join('\u001f');
      var occurrence = occurrences.get(signature) || 0;
      occurrences.set(signature, occurrence + 1);
      return signature + '\u001f' + occurrence;
    }

    function prepareTable(table) {
      if (table.hasAttribute('data-no-row-selection')) return;
      var headerRow = Array.prototype.slice.call(table.rows).reverse().find(function (row) {
        return row.querySelector('th');
      });
      if (!headerRow) return;

      var selectedRows = selectionByTable.get(table);
      if (!selectedRows) {
        selectedRows = new Set();
        selectionByTable.set(table, selectedRows);
      }

      var header = headerRow.querySelector('.shared-table-selection-header');
      if (!header) {
        header = document.createElement('th');
        header.className = 'shared-table-selection-header';
        header.scope = 'col';
        header.textContent = 'Seleccionar';
        headerRow.appendChild(header);
      }

      var occurrences = new Map();
      Array.prototype.forEach.call(table.tBodies, function (body) {
        Array.prototype.forEach.call(body.rows, function (row, index) {
          if (row.querySelector('[colspan]')) return;
          var key = rowKey(row, occurrences);
          var cell = row.querySelector('.shared-table-selection-cell');
          if (!cell) {
            cell = document.createElement('td');
            cell.className = 'shared-table-selection-cell';
            var checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'shared-table-row-select';
            checkbox.setAttribute('aria-label', 'Seleccionar registro ' + (index + 1));
            checkbox.addEventListener('click', function (event) {
              event.stopPropagation();
            });
            checkbox.addEventListener('change', function () {
              var selectedKey = checkbox.dataset.sharedSelectionKey;
              if (checkbox.checked) selectedRows.add(selectedKey);
              else selectedRows.delete(selectedKey);
            });
            cell.appendChild(checkbox);
            row.appendChild(cell);
          }
          var rowCheckbox = cell.querySelector('.shared-table-row-select');
          if (rowCheckbox) {
            rowCheckbox.dataset.sharedSelectionKey = key;
            rowCheckbox.checked = selectedRows.has(key);
          }
        });
      });
    }

    function updateTables() {
      updateScheduled = false;
      Array.prototype.forEach.call(document.querySelectorAll('table'), prepareTable);
    }

    function scheduleUpdate() {
      if (updateScheduled) return;
      updateScheduled = true;
      window.setTimeout(updateTables, 0);
    }

    updateTables();
    var observer = new MutationObserver(scheduleUpdate);
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function initializeTablePagination() {
    var pageSize = 10;
    var states = new Map();
    var updateScheduled = false;

    function rowsForTable(table) {
      return Array.prototype.slice.call(table.querySelectorAll('tbody tr'));
    }

    function hasExistingPager(table) {
      var parent = table.parentElement;
      while (parent && parent !== document.body) {
        var buttons = Array.prototype.slice.call(parent.querySelectorAll('.pagination button, .pager button'));
        if (buttons.some(function (button) {
          return /anterior|siguiente|previous|next/i.test(
            (button.textContent || '') + ' ' + (button.getAttribute('aria-label') || '') + ' ' + button.id
          );
        })) return true;
        parent = parent.parentElement;
      }
      return false;
    }

    function createState(table) {
      var navigation = document.createElement('nav');
      navigation.className = 'shared-table-pagination';
      navigation.setAttribute('aria-label', 'Paginación de resultados');

      var summary = document.createElement('span');
      summary.setAttribute('aria-live', 'polite');
      var controls = document.createElement('span');
      controls.className = 'shared-table-pagination-controls';
      var previous = document.createElement('button');
      previous.type = 'button';
      previous.textContent = 'Anterior';
      var next = document.createElement('button');
      next.type = 'button';
      next.textContent = 'Siguiente';
      controls.append(previous, next);
      navigation.append(summary, controls);
      table.parentNode.insertBefore(navigation, table.nextSibling);

      var state = { table: table, navigation: navigation, summary: summary, previous: previous, next: next, page: 0, rows: [] };
      previous.addEventListener('click', function () {
        state.page -= 1;
        render(state);
      });
      next.addEventListener('click', function () {
        state.page += 1;
        render(state);
      });
      states.set(table, state);
      return state;
    }

    function sameRows(first, second) {
      return first.length === second.length && first.every(function (row, index) {
        return row === second[index];
      });
    }

    function render(state) {
      var allRows = rowsForTable(state.table);
      if (!sameRows(state.rows, allRows)) state.page = 0;
      state.rows = allRows;

      var dataRows = allRows.filter(function (row) {
        return !row.hidden && !row.querySelector('[colspan]');
      });
      var pageCount = Math.max(1, Math.ceil(dataRows.length / pageSize));
      state.page = Math.max(0, Math.min(state.page, pageCount - 1));
      var firstIndex = state.page * pageSize;
      var lastIndex = Math.min(firstIndex + pageSize, dataRows.length);
      var visibleIndex = 0;

      allRows.forEach(function (row) {
        if (row.hidden || row.querySelector('[colspan]')) {
          row.classList.remove('shared-table-page-hidden');
          return;
        }
        if (visibleIndex < firstIndex || visibleIndex >= lastIndex) {
          row.classList.add('shared-table-page-hidden');
        } else {
          row.classList.remove('shared-table-page-hidden');
        }
        visibleIndex += 1;
      });

      var summaryText = dataRows.length
        ? 'Mostrando ' + (firstIndex + 1) + '-' + lastIndex + ' de ' + dataRows.length + ' registros'
        : 'No hay registros para mostrar';
      if (state.summary.textContent !== summaryText) state.summary.textContent = summaryText;
      var parent = state.table.parentElement;
      while (parent && parent !== document.body) {
        var existingSummary = parent.querySelector('.pagination span');
        if (existingSummary && !parent.querySelector('.pagination button') &&
            /mostrando/i.test(existingSummary.textContent)) {
          if (existingSummary.textContent !== summaryText) existingSummary.textContent = summaryText;
          break;
        }
        parent = parent.parentElement;
      }
      state.navigation.style.display = dataRows.length > pageSize ? 'flex' : 'none';
      state.previous.disabled = state.page === 0;
      state.next.disabled = state.page + 1 >= pageCount;
    }

    function updateTables() {
      updateScheduled = false;
      Array.prototype.forEach.call(document.querySelectorAll('main table'), function (table) {
        if (hasExistingPager(table)) return;
        var rows = rowsForTable(table);
        var dataRows = rows.filter(function (row) {
          return !row.hidden && !row.querySelector('[colspan]');
        });
        var state = states.get(table);
        if (!state && dataRows.length <= pageSize) return;
        render(state || createState(table));
      });
      states.forEach(function (state, table) {
        if (!table.isConnected) {
          state.navigation.remove();
          states.delete(table);
        }
      });
    }

    function scheduleUpdate() {
      if (updateScheduled) return;
      updateScheduled = true;
      window.setTimeout(updateTables, 0);
    }

    updateTables();
    var observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        if (mutation.attributeName !== 'hidden' || mutation.target.tagName !== 'TR') return;
        var state = states.get(mutation.target.closest('table'));
        if (state) state.page = 0;
      });
      scheduleUpdate();
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['hidden']
    });
  }

  prepareToolbar(getToolbar());
  initializeTableSelection();
  initializeTablePagination();
})();
