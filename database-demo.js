/* Registros ficticios para presentaciones. Nunca se combinan con database.js. */
(function (root) {
  var parameters = new URLSearchParams(root.location.search);
  if (parameters.get('datos') === 'demo') {
    root.sessionStorage.setItem('fgj_data_mode', 'demo');
  } else if (parameters.get('datos') === 'real') {
    root.sessionStorage.setItem('fgj_data_mode', 'real');
  }

  var demoMode = root.sessionStorage.getItem('fgj_data_mode') === 'demo';
  var demoUnit = 'UNIDAD DEMOSTRATIVA - SOPORTE TÉCNICO';
  var demoArea = 'ÁREA DEMOSTRATIVA - EQUIPO DE CÓMPUTO';
  var activeExampleIndex = 0;
  root.APP_DATA_MODE = demoMode ? 'demo' : 'real';
  var databaseDemoScriptUrl = root.document.currentScript.src;
  var pageFileName = root.location.pathname.split('/').pop().toLocaleLowerCase();
  if (root.APP_DATABASE && !Array.isArray(root.APP_DATABASE.usuariosCIC)) {
    root.APP_DATABASE.usuariosCIC = [];
  }
  if (root.APP_DATABASE && !Array.isArray(root.APP_DATABASE.unidades)) {
    root.APP_DATABASE.unidades = [];
  }
  if (pageFileName !== 'inicio-sesion.html' && !root.document.querySelector('script[data-lia-chat]')) {
    var liaChatScript = root.document.createElement('script');
    liaChatScript.src = new root.URL('chatbot.js', databaseDemoScriptUrl).href;
    liaChatScript.dataset.liaChat = 'true';
    root.document.head.appendChild(liaChatScript);
  }
  var dashboardMenuStyles = root.document.createElement('link');
  dashboardMenuStyles.rel = 'stylesheet';
  dashboardMenuStyles.href = new root.URL('dashboard-menu.css', databaseDemoScriptUrl).href;
  dashboardMenuStyles.dataset.sharedDashboardMenu = 'true';
  root.document.head.appendChild(dashboardMenuStyles);
  var responsiveStyles = root.document.createElement('link');
  responsiveStyles.rel = 'stylesheet';
  responsiveStyles.href = new root.URL('responsive.css', databaseDemoScriptUrl).href;
  responsiveStyles.dataset.sharedResponsive = 'true';
  root.document.head.appendChild(responsiveStyles);

  root.APP_DATABASE_DEMO = {
    marcas: [
      { id: 'DEMO-MAR-001', name: 'DEMO-MARCA ALFA', status: 1, count: 4 },
      { id: 'DEMO-MAR-002', name: 'DEMO-MARCA BETA', status: 1, count: 3 },
      { id: 'DEMO-MAR-003', name: 'DEMO-MARCA GAMMA', status: 1, count: 2 }
    ],
    modelos: [
      { id: 'DEMO-MOD-001', name: 'DEMO-ESCRITORIO A1', marca: 'DEMO-MARCA ALFA', status: 1, count: 3 },
      { id: 'DEMO-MOD-002', name: 'DEMO-PORTÁTIL B1', marca: 'DEMO-MARCA BETA', status: 1, count: 2 },
      { id: 'DEMO-MOD-003', name: 'DEMO-MONITOR C1', marca: 'DEMO-MARCA GAMMA', status: 1, count: 2 }
    ],
    inventarios: [
      { id: 'DEMO-INV-001', inventario: 'DEMO-INV-2026-001', descripcion: 'COMPUTADORA DE ESCRITORIO DEMO', marca: 'DEMO-MARCA ALFA', modelo: 'DEMO-ESCRITORIO A1', serie: 'DEMO-SER-001', status: 1, area: demoUnit, ubicacion: 'SALA DEMO 01', unidad: 'DEMO-UA-001', numEmpleado: 'DEMO-EMP-001', inmueble: 'DEMO-INM-001', ip: '192.0.2.10', mac: 'DEMO-MAC-001' },
      { id: 'DEMO-INV-002', inventario: 'DEMO-INV-2026-002', descripcion: 'COMPUTADORA DE ESCRITORIO DEMO', marca: 'DEMO-MARCA ALFA', modelo: 'DEMO-ESCRITORIO A1', serie: 'DEMO-SER-002', status: 1, area: demoUnit, ubicacion: 'SALA DEMO 01', unidad: 'DEMO-UA-001', numEmpleado: 'DEMO-EMP-002', inmueble: 'DEMO-INM-001' },
      { id: 'DEMO-INV-003', inventario: 'DEMO-INV-2026-003', descripcion: 'COMPUTADORA PORTÁTIL DEMO', marca: 'DEMO-MARCA BETA', modelo: 'DEMO-PORTÁTIL B1', serie: 'DEMO-SER-003', status: 1, area: demoArea, ubicacion: 'SALA DEMO 02', unidad: 'DEMO-UA-001', numEmpleado: 'DEMO-EMP-001', inmueble: 'DEMO-INM-001' },
      { id: 'DEMO-INV-004', inventario: 'DEMO-INV-2026-004', descripcion: 'MONITOR DEMOSTRATIVO', marca: 'DEMO-MARCA GAMMA', modelo: 'DEMO-MONITOR C1', serie: 'DEMO-SER-004', status: 1, area: demoUnit, ubicacion: 'SALA DEMO 01', unidad: 'DEMO-UA-001', numEmpleado: 'DEMO-EMP-003', inmueble: 'DEMO-INM-001' },
      { id: 'DEMO-INV-005', inventario: 'DEMO-INV-2026-005', descripcion: 'COMPUTADORA PORTÁTIL DEMO', marca: 'DEMO-MARCA BETA', modelo: 'DEMO-PORTÁTIL B1', serie: 'DEMO-SER-005', status: 1, area: demoArea, ubicacion: 'SALA DEMO 02', unidad: 'DEMO-UA-001', numEmpleado: 'DEMO-EMP-002', inmueble: 'DEMO-INM-001' },
      { id: 'DEMO-INV-006', inventario: 'DEMO-INV-2026-006', descripcion: 'MONITOR DEMOSTRATIVO', marca: 'DEMO-MARCA GAMMA', modelo: 'DEMO-MONITOR C1', serie: 'DEMO-SER-006', status: 0, area: demoArea, ubicacion: 'ALMACÉN DEMO', unidad: 'DEMO-UA-001', numEmpleado: 'DEMO-EMP-003', inmueble: 'DEMO-INM-001' }
    ],
    unidades: [
      { id: 'DEMO-UA-001', clave: 'DEMO-UA-001', name: demoUnit, nombre: demoUnit, status: 1, inmueble: 'DEMO-INM-001', enlace: 'DEMO-ENL-001' },
      { id: 'DEMO-UA-002', clave: 'DEMO-UA-002', name: demoArea, nombre: demoArea, status: 1, inmueble: 'DEMO-INM-001', enlace: 'DEMO-ENL-002' }
    ],
    usuariosCIC: [
      { idUsuario: 'DEMO-USR-001', id: 'DEMO-USR-001', firstName: 'Alex', lastName: 'Ejemplo', secondLastName: 'Uno', fullName: 'Alex Ejemplo Uno', employeeNumber: 'DEMO-EMP-001', numeroEmpleado: 'DEMO-EMP-001', status: 'ACTIVO', role: 'USUARIO DEMO', phone: '0000000001', email: 'usuario.demo1@example.invalid', description: demoUnit, affiliation: demoUnit + ' / USUARIO DEMO', area: demoUnit },
      { idUsuario: 'DEMO-USR-002', id: 'DEMO-USR-002', firstName: 'Sam', lastName: 'Ejemplo', secondLastName: 'Dos', fullName: 'Sam Ejemplo Dos', employeeNumber: 'DEMO-EMP-002', numeroEmpleado: 'DEMO-EMP-002', status: 'ACTIVO', role: 'CAPTURISTA DEMO', phone: '0000000002', email: 'usuario.demo2@example.invalid', description: demoArea, affiliation: demoArea + ' / CAPTURISTA DEMO', area: demoArea },
      { idUsuario: 'DEMO-USR-003', id: 'DEMO-USR-003', firstName: 'Taylor', lastName: 'Ejemplo', secondLastName: 'Tres', fullName: 'Taylor Ejemplo Tres', employeeNumber: 'DEMO-EMP-003', numeroEmpleado: 'DEMO-EMP-003', status: 'INACTIVO', role: 'CONSULTA DEMO', phone: '0000000003', email: 'usuario.demo3@example.invalid', description: demoUnit, affiliation: demoUnit + ' / CONSULTA DEMO', area: demoUnit }
    ],
    inmuebles: [
      { id: 'DEMO-INM-001', clave: 'DEMO-INM-001', name: 'INMUEBLE DEMOSTRATIVO UNO', nombreInmueble: 'INMUEBLE DEMOSTRATIVO UNO', domicilio: 'DOMICILIO FICTICIO PARA PRESENTACIÓN', ubicacion: 'DOMICILIO FICTICIO PARA PRESENTACIÓN', cp: '00000', status: 1 },
      { id: 'DEMO-INM-002', clave: 'DEMO-INM-002', name: 'INMUEBLE DEMOSTRATIVO DOS', nombreInmueble: 'INMUEBLE DEMOSTRATIVO DOS', domicilio: 'DOMICILIO FICTICIO PARA PRESENTACIÓN', ubicacion: 'DOMICILIO FICTICIO PARA PRESENTACIÓN', cp: '00000', status: 1 }
    ],
    enlaces: [
      { id: 'DEMO-ENL-001', clave: 'DEMO-ENL-001', name: 'ENLACE DE RED DEMOSTRATIVO 01', status: 1 },
      { id: 'DEMO-ENL-002', clave: 'DEMO-ENL-002', name: 'ENLACE DE RED DEMOSTRATIVO 02', status: 1 }
    ],
    sistemas: [
      { id: 'DEMO-SO-001', clave: 'DEMO-SO-001', name: 'SISTEMA OPERATIVO DEMO A', descripcion: 'REGISTRO FICTICIO PARA PRESENTACIÓN', status: 1 },
      { id: 'DEMO-SO-002', clave: 'DEMO-SO-002', name: 'SISTEMA OPERATIVO DEMO B', descripcion: 'REGISTRO FICTICIO PARA PRESENTACIÓN', status: 1 }
    ],
    antivirus: [
      { id: 'DEMO-AV-001', clave: 'DEMO-AV-001', name: 'ANTIVIRUS DEMOSTRATIVO A', status: 1 },
      { id: 'DEMO-AV-002', clave: 'DEMO-AV-002', name: 'ANTIVIRUS DEMOSTRATIVO B', status: 1 }
    ],
    office: [
      { id: 'DEMO-OFF-001', clave: 'DEMO-OFF-001', name: 'SUITE OFIMÁTICA DEMOSTRATIVA A', status: 1 },
      { id: 'DEMO-OFF-002', clave: 'DEMO-OFF-002', name: 'SUITE OFIMÁTICA DEMOSTRATIVA B', status: 1 }
    ],
    procesadores: [
      { id: 'DEMO-CPU-001', clave: 'DEMO-CPU-001', name: 'PROCESADOR DEMOSTRATIVO A', status: 1 },
      { id: 'DEMO-CPU-002', clave: 'DEMO-CPU-002', name: 'PROCESADOR DEMOSTRATIVO B', status: 1 }
    ],
    capacidadesHD: [
      { id: 'DEMO-HD-001', clave: 'DEMO-HD-001', name: 'ALMACENAMIENTO DEMO 512 GB', status: 1 },
      { id: 'DEMO-HD-002', clave: 'DEMO-HD-002', name: 'ALMACENAMIENTO DEMO 1 TB', status: 1 }
    ],
    cantidadRAM: [
      { id: 'DEMO-RAM-001', clave: 'DEMO-RAM-001', name: 'MEMORIA DEMO 16 GB', status: 1 },
      { id: 'DEMO-RAM-002', clave: 'DEMO-RAM-002', name: 'MEMORIA DEMO 32 GB', status: 1 }
    ],
    catalogosUsuario: {
      area: [
        { value: 'DEMO-AREA-001', label: demoArea },
        { value: 'DEMO-AREA-002', label: 'ÁREA DEMOSTRATIVA - OPERACIÓN' }
      ],
      rolUsuario: [
        { value: 'DEMO-ROL-001', label: 'ROL DEMOSTRATIVO - USUARIO' },
        { value: 'DEMO-ROL-002', label: 'ROL DEMOSTRATIVO - CAPTURISTA' }
      ],
      subArea: [
        { value: 'DEMO-SUB-001', label: 'SUBÁREA DEMOSTRATIVA - SOPORTE' },
        { value: 'DEMO-SUB-002', label: 'SUBÁREA DEMOSTRATIVA - CONTROL' }
      ],
      departamento: [
        { value: 'DEMO-DEP-001', label: 'DEPARTAMENTO DEMOSTRATIVO - SISTEMAS' },
        { value: 'DEMO-DEP-002', label: 'DEPARTAMENTO DEMOSTRATIVO - INVENTARIO' }
      ],
      unidadesAdministrativasBase: [
        { value: 'DEMO-BASE-001', label: 'U.A. BASE DEMOSTRATIVA - SEDE 1' },
        { value: 'DEMO-BASE-002', label: 'U.A. BASE DEMOSTRATIVA - SEDE 2' }
      ],
      unidadesAdministrativas: [
        { value: 'DEMO-UA-001', label: demoUnit },
        { value: 'DEMO-UA-002', label: demoArea }
      ],
      areasUA: [
        { value: 'DEMO-AREA-UA-001', label: 'ÁREA U.A. DEMOSTRATIVA - SALA 1' },
        { value: 'DEMO-AREA-UA-002', label: 'ÁREA U.A. DEMOSTRATIVA - SALA 2' }
      ]
    }
  };

  function demoNumber(index) {
    return String(index + 1).padStart(3, '0');
  }

  function demoRecordAt(records, index) {
    return records[index % records.length];
  }

  function expandDemoList(existing, count, createRecord) {
    var records = [];
    for (var index = 0; index < count; index += 1) {
      records.push(Object.assign(createRecord(index), existing[index] || {}));
    }
    return records;
  }

  function demoStatus(index) {
    return (index + 1) % 5 === 0 ? 0 : 1;
  }

  var existingBrands = root.APP_DATABASE_DEMO.marcas;
  root.APP_DATABASE_DEMO.marcas = expandDemoList(existingBrands, 50, function (index) {
    return {
      id: 'DEMO-MAR-' + demoNumber(index),
      name: 'DEMO-MARCA ' + demoNumber(index),
      status: demoStatus(index),
      count: index + 1,
      descripcion: 'MARCA FICTICIA PARA PRESENTACIÓN ' + demoNumber(index)
    };
  });

  var existingModels = root.APP_DATABASE_DEMO.modelos;
  root.APP_DATABASE_DEMO.modelos = expandDemoList(existingModels, 50, function (index) {
    return {
      id: 'DEMO-MOD-' + demoNumber(index),
      name: 'DEMO-MODELO ' + demoNumber(index),
      marca: root.APP_DATABASE_DEMO.marcas[index].name,
      status: demoStatus(index),
      count: index + 1,
      descripcion: 'MODELO FICTICIO PARA PRESENTACIÓN ' + demoNumber(index),
      caracterModelo: 'CARACTERÍSTICAS FICTICIAS PARA PRESENTACIÓN ' + demoNumber(index),
      observaModelo: 'OBSERVACIÓN FICTICIA DEL MODELO ' + demoNumber(index)
    };
  });
  root.APP_DATABASE_DEMO.modelos.forEach(function (model, index) {
    model.caracterModelo = model.caracterModelo || 'CARACTERÍSTICAS FICTICIAS PARA PRESENTACIÓN ' + demoNumber(index);
    model.observaModelo = model.observaModelo || 'OBSERVACIÓN FICTICIA DEL MODELO ' + demoNumber(index);
  });

  var existingUnits = root.APP_DATABASE_DEMO.unidades;
  root.APP_DATABASE_DEMO.unidades = expandDemoList(existingUnits, 50, function (index) {
    var id = 'DEMO-UA-' + demoNumber(index);
    var name = 'UNIDAD DEMOSTRATIVA ' + demoNumber(index);
    return {
      id: id,
      clave: id,
      name: name,
      nombre: name,
      status: demoStatus(index),
      inmueble: 'DEMO-INM-' + demoNumber(index),
      enlace: 'DEMO-ENL-' + demoNumber(index)
    };
  });

  var givenNames = ['Alex', 'Sam', 'Taylor', 'Jordan', 'Casey', 'Riley', 'Morgan', 'Cameron', 'Avery', 'Drew'];
  var familyNames = ['Ejemplo', 'Muestra', 'Ficticio', 'Demostrativo', 'Prueba'];
  var existingUsers = root.APP_DATABASE_DEMO.usuariosCIC;
  root.APP_DATABASE_DEMO.usuariosCIC = expandDemoList(existingUsers, 50, function (index) {
    var number = demoNumber(index);
    var firstName = givenNames[index % givenNames.length] + ' ' + demoNumber(index);
    var lastName = familyNames[Math.floor(index / givenNames.length) % familyNames.length] + ' ' + demoNumber(index);
    var secondLastName = 'Demo ' + number;
    var unit = root.APP_DATABASE_DEMO.unidades[index].name;
    var role = 'ROL DEMOSTRATIVO ' + number;
    return {
      idUsuario: 'DEMO-USR-' + number,
      id: 'DEMO-USR-' + number,
      firstName: firstName,
      lastName: lastName,
      secondLastName: secondLastName,
      fullName: firstName + ' ' + lastName + ' ' + secondLastName,
      employeeNumber: 'DEMO-EMP-' + number,
      numeroEmpleado: 'DEMO-EMP-' + number,
      status: (index + 1) % 4 === 0 ? 'INACTIVO' : 'ACTIVO',
      role: role,
      phone: '000000' + String(index + 1).padStart(4, '0'),
      email: 'usuario.demo' + number + '@example.invalid',
      description: unit,
      affiliation: unit + ' / ' + role,
      area: unit,
      subArea: 'SUBÁREA DEMOSTRATIVA ' + number,
      departamento: 'DEPARTAMENTO DEMOSTRATIVO ' + number,
      unidadAdministrativa: unit
    };
  });

  var existingBuildings = root.APP_DATABASE_DEMO.inmuebles;
  root.APP_DATABASE_DEMO.inmuebles = expandDemoList(existingBuildings, 50, function (index) {
    var number = demoNumber(index);
    return {
      id: 'DEMO-INM-' + number,
      clave: 'DEMO-INM-' + number,
      name: 'INMUEBLE DEMOSTRATIVO ' + number,
      nombreInmueble: 'INMUEBLE DEMOSTRATIVO ' + number,
      domicilio: 'DOMICILIO FICTICIO ' + number + ', CIUDAD DEMOSTRATIVA',
      ubicacion: 'SEDE DEMOSTRATIVA ' + number,
      cp: '000' + String(index + 1).padStart(2, '0'),
      status: demoStatus(index)
    };
  });

  var existingLinks = root.APP_DATABASE_DEMO.enlaces;
  root.APP_DATABASE_DEMO.enlaces = expandDemoList(existingLinks, 50, function (index) {
    var number = demoNumber(index);
    return {
      id: 'DEMO-ENL-' + number,
      clave: 'DEMO-ENL-' + number,
      name: 'ENLACE DE RED DEMOSTRATIVO ' + number,
      status: demoStatus(index),
      descripcion: 'ENLACE FICTICIO DE PRUEBA ' + number
    };
  });

  root.APP_DATABASE_DEMO.unidades.forEach(function (unit) {
    var building = root.APP_DATABASE_DEMO.inmuebles.find(function (item) {
      return item.id === unit.inmueble || item.clave === unit.inmueble;
    });
    var link = root.APP_DATABASE_DEMO.enlaces.find(function (item) {
      return item.id === unit.enlace || item.clave === unit.enlace;
    });
    unit.domicilioInmueble = building && building.domicilio || 'DOMICILIO FICTICIO ' + unit.id.slice(-3) + ', CIUDAD DEMOSTRATIVA';
    unit.nombreEnlace = link && link.name || 'ENLACE DE RED DEMOSTRATIVO ' + unit.id.slice(-3);
  });

  [
    ['sistemas', 'DEMO-SO-', 'SISTEMA OPERATIVO DEMOSTRATIVO '],
    ['antivirus', 'DEMO-AV-', 'ANTIVIRUS DEMOSTRATIVO '],
    ['office', 'DEMO-OFF-', 'SUITE OFIMÁTICA DEMOSTRATIVA '],
    ['procesadores', 'DEMO-CPU-', 'PROCESADOR DEMOSTRATIVO '],
    ['capacidadesHD', 'DEMO-HD-', 'ALMACENAMIENTO DEMO '],
    ['cantidadRAM', 'DEMO-RAM-', 'MEMORIA DEMO ']
  ].forEach(function (definition) {
    var existing = root.APP_DATABASE_DEMO[definition[0]];
    root.APP_DATABASE_DEMO[definition[0]] = expandDemoList(existing, 50, function (index) {
      var number = demoNumber(index);
      return {
        id: definition[1] + number,
        clave: definition[1] + number,
        name: definition[2] + number,
        descripcion: definition[2] + number,
        status: demoStatus(index)
      };
    });
    root.APP_DATABASE_DEMO[definition[0]].forEach(function (item) {
      item.descripcion = item.name;
    });
  });

  var previousInventory = root.APP_DATABASE_DEMO.inventarios;
  root.APP_DATABASE_DEMO.inventarios = expandDemoList(previousInventory, 50, function (index) {
    var number = demoNumber(index);
    var model = root.APP_DATABASE_DEMO.modelos[index];
    var unit = root.APP_DATABASE_DEMO.unidades[index];
    var user = root.APP_DATABASE_DEMO.usuariosCIC[index];
    var date = new Date(Date.UTC(2026, 10, 14 + index)).toISOString().slice(0, 10);
    var inventory = 'DEMO-INV-2026-' + number;
    return {
      id: 'DEMO-INV-' + number,
      claveInventario: 'DEMO-CLAVE-' + number,
      inventario: inventory,
      numeroInventario: inventory,
      descripcion: 'BIEN FICTICIO PARA PRESENTACIÓN ' + number,
      marca: model.marca,
      modelo: model.name,
      serie: 'DEMO-SER-' + number,
      status: demoStatus(index),
      area: unit.name,
      ubicacion: 'SALA DEMOSTRATIVA ' + number,
      unidad: unit.id,
      ua: unit.name,
      numEmpleado: user.employeeNumber,
      numeroEmpleado: user.employeeNumber,
      inmueble: unit.inmueble,
      enlace: unit.enlace,
      fecha: date,
      fechaAlta: date,
      fechaRegistro: date,
      fechaAdquisicion: date,
      fechaMovimiento: date,
      tipoInventario: 'instrumental',
      tipoBien: 'Equipo de cómputo DEMO',
      tipo: 'EQUIPO DE CÓMPUTO DEMO',
      cveInventarioAnt: 'DEMO-INV-2025-' + number,
      inventarioAnterior: 'DEMO-INV-2025-' + number,
      ip: '192.0.2.' + (10 + index),
      mac: '02:00:00:00:00:' + number.slice(-2),
      variantes: 'CONFIGURACIÓN DEMOSTRATIVA ' + number,
      sistema: root.APP_DATABASE_DEMO.sistemas[index].name,
      antivirus: root.APP_DATABASE_DEMO.antivirus[index].name,
      office: root.APP_DATABASE_DEMO.office[index].name,
      procesador: root.APP_DATABASE_DEMO.procesadores[index].name,
      capacidadHD: root.APP_DATABASE_DEMO.capacidadesHD[index].name,
      cantidadRAM: root.APP_DATABASE_DEMO.cantidadRAM[index].name,
      observaciones: 'REGISTRO FICTICIO COMPLETO ' + number
    };
  });
  root.APP_DATABASE_DEMO.inventarios.forEach(function (item, index) {
    var number = demoNumber(index);
    var model = demoRecordAt(root.APP_DATABASE_DEMO.modelos, index);
    var unit = root.APP_DATABASE_DEMO.unidades[index % root.APP_DATABASE_DEMO.unidades.length];
    var user = root.APP_DATABASE_DEMO.usuariosCIC[index % root.APP_DATABASE_DEMO.usuariosCIC.length];
    var date = item.fecha || new Date(Date.UTC(2026, 10, 14 + index)).toISOString().slice(0, 10);
    item.modelo = model.name;
    item.marca = model.marca;
    item.descripcion = item.descripcion || 'BIEN FICTICIO PARA PRESENTACIÓN ' + number;
    item.fecha = date;
    item.fechaAlta = item.fechaAlta || date;
    item.fechaRegistro = item.fechaRegistro || date;
    item.fechaAdquisicion = item.fechaAdquisicion || date;
    item.fechaMovimiento = item.fechaMovimiento || date;
    item.FechaUbicacionUA = date;
    item.fechaUbicacionUA = date;
    item.UbicaFinalBien = 'UBICACIÓN FINAL DEMOSTRATIVA ' + number;
    item.ubicaFinalBien = item.UbicaFinalBien;
    item.tipoInventario = index % 2 ? 'consumo' : 'instrumental';
    item.tipoBien = index % 2 ? 'Material de consumo DEMO' : 'Equipo de cómputo DEMO';
    item.tipo = item.tipoBien.toLocaleUpperCase();
    if (index % 2) item.descripcion = 'MATERIAL DE CONSUMO DEMO ' + number;
    if (index % 2) {
      item.cveInventarioAnt = 'No';
      item.inventarioAnterior = 'No';
    }
    item.ubicacion = item.ubicacion || 'SALA DEMOSTRATIVA ' + number;
    item.area = unit.name;
    item.unidad = unit.id;
    item.ua = unit.name;
    item.numEmpleado = user.employeeNumber;
    item.numeroEmpleado = user.employeeNumber;
    item.inmueble = unit.inmueble;
    item.enlace = unit.enlace;
    item.ip = item.ip || '192.0.2.' + (10 + index);
    item.mac = item.mac || '02:00:00:00:00:' + number.slice(-2);
    item.sistema = item.sistema || root.APP_DATABASE_DEMO.sistemas[index].name;
    item.sistemaOperativo = item.sistemaOperativo || item.sistema;
    item.antivirus = item.antivirus || root.APP_DATABASE_DEMO.antivirus[index].name;
    item.office = item.office || root.APP_DATABASE_DEMO.office[index].name;
    item.procesador = item.procesador || root.APP_DATABASE_DEMO.procesadores[index].name;
    item.capacidadHD = item.capacidadHD || root.APP_DATABASE_DEMO.capacidadesHD[index].name;
    item.cantidadRAM = item.cantidadRAM || root.APP_DATABASE_DEMO.cantidadRAM[index].name;
    item.observaciones = item.observaciones || 'REGISTRO FICTICIO COMPLETO ' + number;
    item.status = demoStatus(index);
    item.claveModelo = model.id;
  });
  root.APP_DATABASE_DEMO.modelos.forEach(function (model, index) {
    var inventory = root.APP_DATABASE_DEMO.inventarios.find(function (item) {
      return item.modelo === model.name;
    });
    model.cveInventario = inventory && inventory.inventario || 'DEMO-INV-2026-' + demoNumber(index);
    model.inventario = model.cveInventario;
    model.colorByN = model.colorByN || String(index + 1);
    model.observaciones = model.observaciones || model.observaModelo;
  });

  Object.keys(root.APP_DATABASE_DEMO.catalogosUsuario).forEach(function (catalogKey) {
    var existing = root.APP_DATABASE_DEMO.catalogosUsuario[catalogKey];
    root.APP_DATABASE_DEMO.catalogosUsuario[catalogKey] = expandDemoList(existing, 50, function (index) {
      var number = demoNumber(index);
      var label = catalogKey.toUpperCase() + ' DEMOSTRATIVA ' + number;
      return { value: 'DEMO-' + catalogKey.toUpperCase() + '-' + number, label: label };
    });
  });

  function initializeDashboardMenu() {
    var pagePath = root.location.pathname.toLowerCase();
    if (!pagePath.endsWith('dashboard.html') && !pagePath.endsWith('inicio-sesion.html')) {
      root.document.documentElement.classList.add('dashboard-typography-standard');
      root.document.body.classList.add('dashboard-typography-standard');
    }

    var sidebar = root.document.querySelector('.sidebar');
    if (!sidebar) return;

    var nav = sidebar.querySelector('.nav');
    if (!nav) return;

    var brand = sidebar.querySelector('.brand');
    if (!brand) {
      brand = root.document.createElement('div');
      sidebar.insertBefore(brand, nav);
    }
    brand.className = 'brand';
    brand.innerHTML = '<div><h1>FISCALÍA GENERAL DE<br>JUSTICIA CIUDAD DE<br>MEXICO</h1></div>';
    sidebar.insertBefore(brand, sidebar.firstChild);
    if (!nav.id) nav.id = 'dashboard-navigation';
    var mobileMenuButton = sidebar.querySelector('.mobile-menu-toggle');
    if (!mobileMenuButton) {
      mobileMenuButton = root.document.createElement('button');
      mobileMenuButton.type = 'button';
      mobileMenuButton.className = 'mobile-menu-toggle';
      mobileMenuButton.textContent = 'Menú';
      mobileMenuButton.setAttribute('aria-label', 'Abrir menú de navegación');
      mobileMenuButton.setAttribute('aria-controls', nav.id);
      mobileMenuButton.setAttribute('aria-expanded', 'false');
      sidebar.insertBefore(mobileMenuButton, nav);
    }

    var footer = sidebar.querySelector('.sidebar-footer');
    if (!footer) {
      footer = root.document.createElement('div');
      sidebar.appendChild(footer);
    }
    footer.className = 'sidebar-footer';
    var statusButton = footer.querySelector('button');
    if (!statusButton) {
      statusButton = root.document.createElement('button');
      footer.appendChild(statusButton);
    }
    statusButton.type = 'button';
    statusButton.textContent = 'Sesion Activa';
    sidebar.appendChild(footer);
    sidebar.classList.add('dashboard-menu-sidebar');
    sidebar.parentElement.classList.add('dashboard-menu-layout');
    root.document.body.classList.add('dashboard-menu-page');
    initializeDashboardImport(nav);

    if (root.document.documentElement.dataset.dashboardMenuInteractionsReady === 'true') return;
    root.document.documentElement.dataset.dashboardMenuInteractionsReady = 'true';
    root.document.addEventListener('click', function (event) {
      var target = event.target;
      var menuToggle = target && target.closest
        ? target.closest('.dashboard-menu-sidebar .mobile-menu-toggle')
        : null;
      if (menuToggle) {
        var isOpen = sidebar.classList.toggle('mobile-menu-open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
        menuToggle.textContent = isOpen ? 'Cerrar' : 'Menú';
        return;
      }

      var trigger = target && target.closest
        ? target.closest('.dashboard-menu-sidebar .nav-item > a.has-submenu')
        : null;
      if (trigger) {
        event.preventDefault();
        event.stopPropagation();
        trigger.parentElement.classList.toggle('submenu-open');
        return;
      }

      var navLink = target && target.closest
        ? target.closest('.dashboard-menu-sidebar .nav a')
        : null;
      if (navLink && !navLink.classList.contains('has-submenu')) {
        sidebar.classList.remove('mobile-menu-open');
        mobileMenuButton.setAttribute('aria-expanded', 'false');
        mobileMenuButton.setAttribute('aria-label', 'Abrir menú de navegación');
        mobileMenuButton.textContent = 'Menú';
      }

      if (!target || !target.closest || !target.closest('.dashboard-menu-sidebar .nav-item')) {
        sidebar.querySelectorAll('.nav-item.submenu-open').forEach(function (item) {
          item.classList.remove('submenu-open');
        });
        if (!target || !target.closest || !target.closest('.dashboard-menu-sidebar')) {
          sidebar.classList.remove('mobile-menu-open');
          mobileMenuButton.setAttribute('aria-expanded', 'false');
          mobileMenuButton.setAttribute('aria-label', 'Abrir menú de navegación');
          mobileMenuButton.textContent = 'Menú';
        }
      }
    }, true);
  }

  var importedDatabaseStorageKey = 'fgj_imported_database';
  var activeImportStorageKey = demoMode
    ? 'fgj_demo_' + importedDatabaseStorageKey.slice(4)
    : importedDatabaseStorageKey;
  var importRecoveryStorageKey = 'fgj_import_recovery_' + (demoMode ? 'demo' : 'real');
  root.addEventListener('storage', function (event) {
    if (event.key === activeImportStorageKey) root.location.reload();
  });
  var importDatasetAliases = {
    inventarios: ['inventario', 'inventarios', 'bienes', 'activos', 'basealanv00r02', 'basepruebaalan', 'equiposalta siaparrendamiento2026'],
    marcas: ['marca', 'marcas', 'catalogomarca', 'catalogomarcas'],
    modelos: ['modelo', 'modelos', 'catalogomodelo', 'catalogomodelos'],
    inmuebles: ['inmueble', 'inmuebles', 'catalogoinmueble', 'catalogoinmuebles'],
    enlaces: ['enlace', 'enlaces', 'catalogoenlace', 'catalogoenlaces'],
    sistemas: ['sistema', 'sistemas', 'sistemaoperativo', 'sistemasoperativos', 'versionsisoperativos'],
    antivirus: ['antivirus', 'versionantivirus'],
    office: ['office', 'msoffice', 'versionmsoffice'],
    procesadores: ['procesador', 'procesadores', 'cpuprocesador'],
    capacidadesHD: ['capacidadhd', 'capacidadeshd', 'discosduros'],
    cantidadRAM: ['cantidadram', 'memoria', 'memoriasram'],
    unidades: ['unidad', 'unidades', 'unidadadministrativa', 'unidadesadministrativas'],
    usuariosCIC: ['usuario', 'usuarios', 'usuariocic', 'usuarioscic', 'altabajausuariocic']
  };
  var importDatasetTargetPages = {
    inventarios: [
      { label: 'Inventario', file: 'codigoinventario.html' },
      { label: 'Inventario v2', file: 'codigoinventariov2.html' },
      { label: 'Consulta de bienes', file: 'consultabien.html' },
      { label: 'Bienes por número de empleado', file: 'consultabienespornumeroempleado.html' },
      { label: 'Bienes por UA', file: 'consultabienesporua.html' },
      { label: 'Datos técnicos por UA', file: 'consultadatostecnicosporua.html' },
      { label: 'Bienes por IP', file: 'consultadebienesporip.html' },
      { label: 'Bienes por UA y usuario', file: 'consultadebienesporuaporusuario.html' },
      { label: 'Cierres por UA', file: 'consultadecierresua.html' },
      { label: 'Consulta por modelo y marca', file: 'consultapormodelomarcainventario.html' },
      { label: 'Consulta por modelo', file: 'consultapormodelototal.html' },
      { label: 'Total de bienes', file: 'consultatotaldebienes.html' },
      { label: 'Total de bienes v2', file: 'consultatotaldebienesver2.html' },
      { label: 'Datos técnicos del bien', file: 'datostecnicosdebien.html' },
      { label: 'Entrega a UA', file: 'entregaaua.html' },
      { label: 'Reporte total de bienes', file: 'extraerreportetotaldebienesversion2.html' },
      { label: 'Modelos', file: 'modelo.html' },
      { label: 'Movimientos en UA', file: 'movimientosenua.html' },
      { label: 'Resguardo de bien', file: 'resguardodebien.html' }
    ],
    marcas: [
      { label: 'Marcas', file: 'marca.html' },
      { label: 'Marcas v2', file: 'marca-v2.html' },
      { label: 'Modelos', file: 'modelo.html' },
      { label: 'Modelos v2', file: 'modelov2.html' },
      { label: 'Entrega a UA', file: 'entregaaua.html' }
    ],
    modelos: [
      { label: 'Modelos', file: 'modelo.html' },
      { label: 'Modelos v2', file: 'modelov2.html' },
      { label: 'Entrega a UA', file: 'entregaaua.html' }
    ],
    inmuebles: [
      { label: 'Inmuebles', file: 'inmueble.html' },
      { label: 'Inmuebles v2', file: 'inmueblev2.html' },
      { label: 'Unidades administrativas', file: 'ua.html' }
    ],
    enlaces: [
      { label: 'Enlaces', file: 'enlace.html' },
      { label: 'Enlaces v2', file: 'enlacev2.html' },
      { label: 'Unidades administrativas', file: 'ua.html' }
    ],
    sistemas: [
      { label: 'Sistemas operativos', file: 'versionsisoperativos.html' },
      { label: 'Sistemas operativos v2', file: 'versionsisoperativosv2.html' }
    ],
    antivirus: [
      { label: 'Antivirus', file: 'versionantivirus.html' },
      { label: 'Antivirus v2', file: 'versionantivirusv2.html' }
    ],
    office: [
      { label: 'Office', file: 'versionmsoffice.html' },
      { label: 'Office v2', file: 'versionmsofficev2.html' }
    ],
    procesadores: [
      { label: 'Procesadores', file: 'cpuprocesador.html' },
      { label: 'Procesadores v2', file: 'cpuprocesadorv2.html' }
    ],
    capacidadesHD: [
      { label: 'Capacidad de disco', file: 'capacidadhd.html' },
      { label: 'Capacidad de disco v2', file: 'capacidadhdv2.html' }
    ],
    cantidadRAM: [
      { label: 'Memoria RAM', file: 'cantidadram.html' },
      { label: 'Memoria RAM v2', file: 'cantidadramv2.html' }
    ],
    unidades: [
      { label: 'Unidades administrativas', file: 'ua.html' },
      { label: 'Unidades administrativas v2', file: 'uav2.html' },
      { label: 'Bienes por número de empleado', file: 'consultabienespornumeroempleado.html' },
      { label: 'Datos técnicos por UA', file: 'consultadatostecnicosporua.html' },
      { label: 'Entrega a UA', file: 'entregaaua.html' },
      { label: 'Movimientos en UA', file: 'movimientosenua.html' }
    ],
    usuariosCIC: [
      { label: 'Usuarios CIC', file: 'altabajausuariocic.html' },
      { label: 'Consulta de usuarios CIC', file: 'consultacambiopasswordusuariocic.html' },
      { label: 'Panel principal', file: 'dashboard.html' }
    ]
  };
  var importFieldAliases = {
    inventarios: {
      cveinventario: 'inventario', claveinventario: 'inventario', numeroinventario: 'inventario',
      numerodeinventario: 'inventario', numdeinventario: 'inventario', nodeinventario: 'inventario', codigo: 'inventario',
      codigodeinventario: 'inventario', codigoactivo: 'inventario', numinventario: 'inventario',
      noinventario: 'inventario', ninventario: 'inventario', codinventario: 'inventario', codigoinventario: 'inventario',
      idinventario: 'inventario', cvebien: 'inventario', clavebien: 'inventario',
      descbien: 'descripcion', desctipoinventario: 'descripcion', descripcionbien: 'descripcion',
      descripciondelbien: 'descripcion', descripcionactivofijo: 'descripcion', tipoactivo: 'descripcion',
      tipoequipo: 'descripcion', descripcionsbien: 'descripcion',
      nombremarca: 'marca', descmarca: 'marca', marcamodelo: 'marca', marcaequipo: 'marca', cvemarca: 'marca',
      nombremodelo: 'modelo', descrmodelo: 'modelo', modelequipo: 'modelo', cvemodelo: 'claveModelo',
      numserie: 'serie', numeroserie: 'serie', numerodeserie: 'serie', serienumero: 'serie',
      noserie: 'serie', serial: 'serie', serialnumber: 'serie',
      area: 'area', areaasignada: 'area', ua: 'area', uaadmva: 'area',
      uaadministrativa: 'area', uadministrativa: 'area', areaadministrativa: 'area',
      unidadadministrativa: 'area', adscripcion: 'area',
      unidadadministrativaasignada: 'area', uaresponsable: 'area', arearesponsable: 'area',
      ubicacion: 'ubicacion', ubicacionbien: 'ubicacion', ubicacionactual: 'ubicacion',
      unidad: 'unidad', numempleado: 'numEmpleado', numeroempleado: 'numEmpleado',
      inmueble: 'inmueble', ip: 'ip', direccionip: 'ip', mac: 'mac', direccionmac: 'mac',
      estado: 'status', estatus: 'status', statusbien: 'status', statusinventario: 'status', estatusinventario: 'status',
      areaubicaa: 'ubicacion', areaubicuaa: 'ubicacion', areaubicauaa: 'ubicacion',
      areaubicacionua: 'ubicacion', fechaubicacionua: 'FechaUbicacionUA',
      ubicacionfinal: 'UbicaFinalBien', ubicacionfinalbien: 'UbicaFinalBien', ubicafinalbien: 'UbicaFinalBien',
      cveinventarioant: 'cveInventarioAnt', inventarioanterior: 'cveInventarioAnt',
      fecharegistro: 'fechaRegistro', fechaalta: 'fechaAlta',
      fechaadquisicion: 'fechaAdquisicion', fechamovimiento: 'fechaMovimiento',
      tipoinventario: 'tipoInventario', tipobien: 'tipoBien',
      sistemoperativo: 'sistemaOperativo', sistemaoperativo: 'sistemaOperativo',
      versionantivirus: 'antivirus', versionoffice: 'office',
      procesador: 'procesador', capacidadhd: 'capacidadHD', cantidadram: 'cantidadRAM',
      observaciones: 'observaciones', claveunidad: 'unidad'
    },
    marcas: {
      cvemarca: 'id', idmarca: 'id', clavemarca: 'id', codigomarca: 'id', codigo: 'id', clave: 'id', id: 'id',
      descmarca: 'name', nombremarca: 'name', descripcionmarca: 'name',
      marca: 'name', nombre: 'name', descripcion: 'name',
      statusmarca: 'status', estatusmarca: 'status', estado: 'status', estatus: 'status',
      cantidad: 'count', total: 'count'
    },
    modelos: {
      cvemodelo: 'id', idmodelo: 'id', clavemodelo: 'id', codigomodelo: 'id', codigo: 'id', clave: 'id', id: 'id',
      descrmodelo: 'name', descmodelo: 'name', nombremodelo: 'name',
      descripcionmodelo: 'name', modelo: 'name', nombre: 'name',
      descripcion: 'name', marcamodelo: 'marca', statusmodelo: 'status',
      caractermodelo: 'caracterModelo', caracteristicasmodelo: 'caracterModelo',
      observacionmodelo: 'observaModelo', observacionesmodelo: 'observaciones',
      cveinventario: 'cveInventario', codigoinventario: 'inventario',
      estado: 'status', estatus: 'status'
    },
    inmuebles: {
      cveinmueble: 'id', idinmueble: 'id', claveinmueble: 'clave', codigoinmueble: 'id', codigo: 'id', id: 'id',
      nombreinmueble: 'name', descrinmueble: 'name', descripcioninmueble: 'name',
      inmueble: 'name', nombre: 'name', descripcion: 'name',
      direccion: 'domicilio', domicilio: 'domicilio', codigopostal: 'cp',
      cp: 'cp', statusinmueble: 'status', estatusinmueble: 'status', estado: 'status', estatus: 'status'
    },
    enlaces: {
      cveenlace: 'id', idenlace: 'id', claveenlace: 'clave', codigoenlace: 'id', codigo: 'id', id: 'id',
      nombreenlace: 'name', nomenlace: 'name', descenlace: 'name', enlace: 'name',
      nombre: 'name', descripcion: 'name', statusenlace: 'status', estado: 'status', estatus: 'status',
      appaterno: 'apellidoPaterno', apellidopaterno: 'apellidoPaterno',
      paterno: 'apellidoPaterno', paternoenlace: 'apellidoPaterno',
      apmaterno: 'apellidoMaterno', apellidomaterno: 'apellidoMaterno', materno: 'apellidoMaterno',
      maternoenlace: 'apellidoMaterno',
      redenlace: 'redEnlace', red: 'redEnlace', email: 'email', emailenlace: 'email', correoenlace: 'email',
      nomresp: 'nombreResponsable', nombreresponsable: 'nombreResponsable',
      appaterno1: 'apellidoPaternoResponsable', apellidopaterno1: 'apellidoPaternoResponsable',
      paternoresp: 'apellidoPaternoResponsable', patresp: 'apellidoPaternoResponsable',
      appaternoresp: 'apellidoPaternoResponsable',
      apmaterno1: 'apellidoMaternoResponsable', apellidomaterno1: 'apellidoMaternoResponsable',
      maternoresp: 'apellidoMaternoResponsable', matresp: 'apellidoMaternoResponsable',
      apmaternoresp: 'apellidoMaternoResponsable',
      redresp: 'redResponsable', emailresp: 'emailResponsable', correoresp: 'emailResponsable',
      numempleado: 'employeeNumber', numempenlace: 'employeeNumber',
      numempresp: 'employeeNumberResponsable', numempleadoresponsable: 'employeeNumberResponsable',
      puestoenlace: 'puestoEnlace', puestoresp: 'puestoResponsable',
      puestoresponsable: 'puestoResponsable'
    },
    sistemas: {
      cvesistoperativo: 'id', cvesistema: 'id', idsistema: 'id', codigosistema: 'id', codigo: 'id', id: 'id',
      descrsistoperativo: 'name', descripcionsistoperativo: 'name', descripcionsistema: 'name',
      nombresistema: 'name', sistema: 'name', sistemaoperativo: 'name',
      nombre: 'name', descripcion: 'name', statussistema: 'status', estado: 'status', estatus: 'status'
    },
    antivirus: {
      cveantivirus: 'id', idantivirus: 'id', codigo: 'id', id: 'id',
      descrantivirus: 'name', descripcionantivirus: 'name',
      nombreantivirus: 'name', antivirus: 'name', nombre: 'name',
      descripcion: 'name', statusantivirus: 'status', estado: 'status', estatus: 'status'
    },
    office: {
      cveoffice: 'id', idoffice: 'id', codigo: 'id', id: 'id', descrmsoffice: 'name', descripcionmsoffice: 'name',
      nombreoffice: 'name', office: 'name', version: 'name',
      nombre: 'name', descripcion: 'name', statusoffice: 'status', estado: 'status', estatus: 'status'
    },
    procesadores: {
      cveprocesador: 'id', idprocesador: 'id', codigo: 'id', id: 'id',
      descrprocesador: 'name', descripcionprocesador: 'name',
      nombreprocesador: 'name', procesador: 'name', nombre: 'name',
      descripcion: 'name', statusprocesador: 'status', estado: 'status', estatus: 'status'
    },
    capacidadesHD: {
      cvecapacidadhd: 'id', idcapacidadhd: 'id', codigo: 'id', id: 'id',
      descrcapacidadhd: 'name', descripcioncapacidadhd: 'name',
      capacidadhd: 'name', capacidad: 'name', nombre: 'name',
      descripcion: 'name', statuscapacidadhd: 'status', estado: 'status', estatus: 'status'
    },
    cantidadRAM: {
      cveram: 'id', idram: 'id', codigo: 'id', id: 'id', descrram: 'name', descripcionram: 'name', cantidadram: 'name',
      cantidad: 'name', nombre: 'name', descripcion: 'name', statusram: 'status', estado: 'status', estatus: 'status'
    },
    unidades: {
      cveunidad: 'id', claveunidad: 'clave', codigounidad: 'id', codigo: 'id', id: 'id', nombreunidad: 'name',
      descunidad: 'name', unidadadministrativa: 'name', statusunidad: 'status', estado: 'status', estatus: 'status',
      cveinmuebleua: 'clave', claveua: 'clave', cvefiscalia: 'cveFiscalia', cveagencia: 'cveAgencia',
      cveinmueblefbis: 'cveInmuebleFbis', cveinmuebleage: 'cveInmuebleAge',
      descrua: 'name', descripcua: 'name', nomcortoua: 'nombreCortoUA',
      cveuapadre: 'cveUAPadre', cveenlaceadmvo: 'enlace', enlaceua: 'enlace',
      statusua: 'status', cveorden: 'cveOrden', domicilioinmueble: 'domicilioInmueble',
      nombreenlace: 'nombreEnlace', inmueble: 'inmueble', claveinmueble: 'inmueble', enlace: 'enlace'
    },
    usuariosCIC: {
      cveusuario: 'id', idusuario: 'idUsuario', nempleado: 'employeeNumber',
      nemp: 'employeeNumber', noemp: 'employeeNumber', numempleado: 'employeeNumber',
      numeroempleado: 'employeeNumber', numerodeempleado: 'employeeNumber',
      numdeempleado: 'employeeNumber', noempleado: 'employeeNumber',
      nodeempleado: 'employeeNumber', numemp: 'employeeNumber',
      employeenumber: 'employeeNumber', employeeid: 'employeeNumber',
      nombrecompleto: 'fullName', nombrecompletousuario: 'fullName',
      nombredelusuario: 'fullName', nombreusuario: 'fullName', nombre: 'fullName',
      fullname: 'fullName', name: 'fullName', nombres: 'firstName', firstname: 'firstName',
      apellidopaterno: 'lastName', apellido1: 'lastName', lastname: 'lastName',
      apellidomaterno: 'secondLastName', apellido2: 'secondLastName', secondlastname: 'secondLastName',
      adscripcion: 'description', afiliacion: 'description',
      area: 'area', areaadministrativa: 'area', unidadadministrativa: 'area',
      departamento: 'description', subarea: 'subArea',
      cargo: 'role', puesto: 'role',
      rol: 'role', rolusuario: 'role', role: 'role',
      correo: 'email', email: 'email', correoelectronico: 'email',
      telefono: 'phone', statususuario: 'status'
    }
  };
  var importSchemaFieldCache = new WeakMap();

  function normalizeImportName(value) {
    return String(value == null ? '' : value)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
  }

  function normalizeImportHeader(value) {
    return String(value == null ? '' : value)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(function (word) {
        return word && ['de', 'del', 'la', 'las', 'el', 'los', 'para', 'por'].indexOf(word) === -1;
      })
      .join('');
  }

  function importTargetPagesForDatasets(datasetNames) {
    var destinations = [];
    datasetNames.forEach(function (dataset) {
      (importDatasetTargetPages[dataset] || []).forEach(function (destination) {
        if (!destinations.some(function (existing) { return existing.file === destination.file; })) {
          destinations.push(destination);
        }
      });
    });
    return destinations;
  }

  function importSchemaRecords(dataset, database) {
    var records = Array.isArray(database[dataset]) ? database[dataset] : [];
    var demoRecords = root.APP_DATABASE_DEMO && Array.isArray(root.APP_DATABASE_DEMO[dataset])
      ? root.APP_DATABASE_DEMO[dataset]
      : [];
    return database === root.APP_DATABASE_DEMO ? records : records.concat(demoRecords);
  }

  function importSchemaFields(dataset, database) {
    var databaseFields = importSchemaFieldCache.get(database);
    if (!databaseFields) {
      databaseFields = {};
      importSchemaFieldCache.set(database, databaseFields);
    }
    if (!databaseFields[dataset]) {
      var fields = {};
      importSchemaRecords(dataset, database).forEach(function (record) {
        if (!record || typeof record !== 'object') return;
        Object.keys(record).forEach(function (key) {
          var normalized = normalizeImportName(key);
          if (!Object.prototype.hasOwnProperty.call(fields, normalized)) fields[normalized] = key;
        });
      });
      databaseFields[dataset] = fields;
    }
    return databaseFields[dataset];
  }

  function setImportStatus(statusElement, message, isError) {
    statusElement.textContent = message;
    statusElement.dataset.state = isError ? 'error' : 'working';
    statusElement.classList.add('is-visible');
  }

  function initializeDashboardImport(nav) {
    var sidebar = nav.closest('.dashboard-menu-sidebar');
    var menuItem = (sidebar || nav).querySelector('.dashboard-import-item');
    var statusElement = root.document.querySelector('.dashboard-import-status');
    if (!statusElement) {
      statusElement = root.document.createElement('div');
      statusElement.className = 'dashboard-import-status';
      statusElement.setAttribute('role', 'status');
      statusElement.setAttribute('aria-live', 'polite');
      root.document.body.appendChild(statusElement);
    }

    var manager = root.document.querySelector('.dashboard-import-manager');
    if (!manager) {
      manager = root.document.createElement('div');
      manager.className = 'dashboard-import-manager';
      manager.setAttribute('aria-hidden', 'true');
      manager.innerHTML =
        '<div class="dashboard-import-backdrop" data-import-close></div>' +
        '<section class="dashboard-import-dialog" role="dialog" aria-modal="true" aria-labelledby="dashboardImportTitle">' +
          '<header class="dashboard-import-header">' +
            '<div><h2 id="dashboardImportTitle">Archivos importados</h2></div>' +
            '<button type="button" class="dashboard-import-close" data-import-close aria-label="Cerrar">Cerrar</button>' +
          '</header>' +
          '<div class="dashboard-import-actions">' +
            '<button type="button" class="dashboard-import-upload" data-import-upload>Subir archivos</button>' +
            '<input type="file" data-import-files accept="*/*" multiple hidden>' +
            '<button type="button" class="dashboard-import-backup" data-import-undo hidden>Deshacer último cambio</button>' +
            '<button type="button" class="dashboard-import-backup" data-import-backup-export>Descargar respaldo</button>' +
            '<button type="button" class="dashboard-import-backup" data-import-backup-restore>Restaurar respaldo</button>' +
            '<input type="file" data-import-backup-file accept=".json,application/json" hidden>' +
          '</div>' +
          '<p class="dashboard-import-backup-note">Puedes deshacer el último cambio mientras esta pestaña siga abierta. El respaldo manual es de este modo, no incluye credenciales y puede contener datos personales; guárdalo de forma segura.</p>' +
          '<p class="dashboard-import-manager-feedback" role="status" aria-live="polite"></p>' +
          '<h3 class="dashboard-import-section-title" data-import-mode-title></h3>' +
          '<div class="dashboard-import-file-list" data-import-file-list></div>' +
        '</section>';
      root.document.body.appendChild(manager);
    }

    var fileInput = manager.querySelector('[data-import-files]');
    var backupInput = manager.querySelector('[data-import-backup-file]');
    var feedback = manager.querySelector('.dashboard-import-manager-feedback');
    var fileList = manager.querySelector('[data-import-file-list]');
    var returnFocusElement = null;

    function closeManager() {
      manager.classList.remove('is-open');
      manager.setAttribute('aria-hidden', 'true');
      root.document.body.classList.remove('dashboard-import-open');
      if (returnFocusElement && typeof returnFocusElement.focus === 'function') {
        returnFocusElement.focus();
      }
    }

    if (manager.dataset.importManagerInitialized !== 'true') {
      manager.dataset.importManagerInitialized = 'true';
      manager.querySelector('[data-import-upload]').addEventListener('click', function () {
        fileInput.click();
      });
      manager.querySelector('[data-import-backup-export]').addEventListener('click', function () {
        downloadImportBackup(manager, statusElement);
      });
      manager.querySelector('[data-import-backup-restore]').addEventListener('click', function () {
        backupInput.click();
      });
      manager.querySelector('[data-import-undo]').addEventListener('click', function () {
        undoLastImportChange(manager, statusElement);
      });
      backupInput.addEventListener('change', function () {
        var backupFile = backupInput.files && backupInput.files[0];
        backupInput.value = '';
        restoreImportBackup(backupFile, manager, statusElement).catch(function (error) {
          console.error('No se pudo restaurar el respaldo.', error);
          feedback.textContent = error.message || 'No se pudo restaurar el respaldo.';
          setImportStatus(statusElement, feedback.textContent, true);
        });
      });
      manager.addEventListener('click', function (event) {
        if (event.target.closest && event.target.closest('[data-import-close]')) closeManager();
      });
      manager.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') closeManager();
      });
      fileList.addEventListener('click', function (event) {
        var deleteButton = event.target.closest && event.target.closest('[data-delete-imported-file]');
        if (deleteButton) {
          deleteImportedFile(deleteButton.dataset.importedFileId, manager, statusElement);
          return;
        }
        var reprocessButton = event.target.closest && event.target.closest('[data-reprocess-imported-file]');
        if (reprocessButton) {
          reprocessImportedFile(reprocessButton.dataset.importedFileId, manager, statusElement);
        }
      });
      fileInput.addEventListener('change', function () {
        var files = Array.prototype.slice.call(fileInput.files || []);
        fileInput.value = '';
        handleImportFiles(files, manager, statusElement, { skipDuplicateExcel: true }).catch(function (error) {
          console.error('No se pudieron procesar los archivos seleccionados.', error);
          feedback.textContent = error.message || 'No se pudieron procesar los archivos seleccionados.';
          setImportStatus(statusElement, feedback.textContent, true);
        });
      });
    }
    if (!menuItem) {
      menuItem = root.document.createElement('div');
      menuItem.className = 'nav-item dashboard-import-item';
      var trigger = root.document.createElement('a');
      trigger.href = '#';
      trigger.className = 'dashboard-import-trigger';
      trigger.textContent = 'Subir archivos';
      trigger.setAttribute('aria-label', 'Subir y administrar archivos');
      menuItem.appendChild(trigger);

      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        returnFocusElement = trigger;
        manager.classList.add('is-open');
        manager.setAttribute('aria-hidden', 'false');
        root.document.body.classList.add('dashboard-import-open');
        try {
          refreshImportArchiveList(manager, statusElement);
        } catch (error) {
          console.error('No se pudo cargar la lista de archivos importados.', error);
          feedback.textContent = error.message || 'No se pudo cargar la lista de archivos importados.';
          setImportStatus(statusElement, feedback.textContent, true);
        }
        manager.querySelector('[data-import-upload]').focus();
      });
    }

    var sidebarFooter = sidebar && sidebar.querySelector('.sidebar-footer');
    if (sidebarFooter) {
      var sessionStatusButton = sidebarFooter.querySelector('button');
      sidebarFooter.insertBefore(menuItem, sessionStatusButton);
    } else {
      var logoutItem = nav.querySelector('#logoutButton');
      nav.insertBefore(menuItem, logoutItem ? logoutItem.parentElement.nextSibling : null);
    }

    if (root.APP_DATABASE_IMPORT_ERROR) {
      setImportStatus(statusElement, root.APP_DATABASE_IMPORT_ERROR, true);
    }
  }

  function readStoredDatabaseImports() {
    var stored = root.localStorage.getItem(importedDatabaseStorageKey);
    if (stored === null) return {};
    var imports = JSON.parse(stored);
    if (!imports || typeof imports !== 'object' || Array.isArray(imports)) {
      throw new Error('El archivo de importación guardado tiene un formato no válido.');
    }
    return imports;
  }

  function readImportArchive() {
    var imports = readStoredDatabaseImports();
    if (imports.version === 2) {
      if (!imports.baseImports || typeof imports.baseImports !== 'object' ||
          Array.isArray(imports.baseImports) || !Array.isArray(imports.files)) {
        throw new Error('El administrador de archivos guardado tiene un formato no válido.');
      }
      imports.files.forEach(function (file) {
        if (!file || typeof file.id !== 'string' || typeof file.name !== 'string' ||
            !file.datasets || typeof file.datasets !== 'object' || Array.isArray(file.datasets)) {
          throw new Error('Uno de los archivos importados tiene metadatos no válidos.');
        }
      });
      return imports;
    }

    var baseImports = {};
    Object.keys(imports).forEach(function (key) {
      if (Array.isArray(imports[key])) baseImports[key] = imports[key];
    });
    return { version: 2, baseImports: baseImports, files: [] };
  }

  function writeImportArchive(archive) {
    try {
      root.localStorage.setItem(importedDatabaseStorageKey, JSON.stringify(archive));
    } catch (error) {
      throw new Error('No se pudieron guardar los cambios en este navegador. Revisa el espacio disponible e inténtalo de nuevo.');
    }
  }

  function cloneImportValue(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function readImportRecovery() {
    var stored = root.sessionStorage.getItem(importRecoveryStorageKey);
    if (stored === null) return null;
    var recovery;
    try {
      recovery = JSON.parse(stored);
    } catch (error) {
      throw new Error('El punto de recuperación no se puede leer. No se modificaron datos.');
    }
    if (!recovery || recovery.version !== 1 ||
        recovery.mode !== (demoMode ? 'demo' : 'real') ||
        ['import', 'delete', 'reprocess'].indexOf(recovery.action) === -1) {
      throw new Error('El punto de recuperación no es válido para este modo.');
    }
    if (recovery.action === 'import' &&
        (typeof recovery.fileId !== 'string' || !Array.isArray(recovery.previousFiles) ||
         typeof recovery.previousArchiveMissing !== 'boolean' ||
         typeof recovery.previousArchiveLegacy !== 'boolean')) {
      throw new Error('El punto de recuperación de importación está incompleto.');
    }
    if (recovery.action === 'delete' &&
        (recovery.fileId === 'legacy'
          ? !recovery.baseImports || typeof recovery.baseImports !== 'object' || Array.isArray(recovery.baseImports)
          : !recovery.file || typeof recovery.file.id !== 'string' || !Number.isFinite(recovery.fileIndex))) {
      throw new Error('El punto de recuperación de eliminación está incompleto.');
    }
    if (recovery.action === 'reprocess' &&
        (!recovery.file || typeof recovery.file.id !== 'string' || recovery.file.id !== recovery.fileId)) {
      throw new Error('El punto de recuperación de reprocesamiento está incompleto.');
    }
    return recovery;
  }

  function saveImportRecovery(recovery) {
    var previous = root.sessionStorage.getItem(importRecoveryStorageKey);
    try {
      root.sessionStorage.setItem(importRecoveryStorageKey, JSON.stringify(recovery));
    } catch (error) {
      throw new Error('No se pudo guardar el punto de recuperación de esta pestaña. No se aplicó el cambio; cierra otras pestañas o libera espacio e inténtalo de nuevo.');
    }
    return previous;
  }

  function restoreImportRecovery(previous) {
    try {
      if (previous === null) root.sessionStorage.removeItem(importRecoveryStorageKey);
      else root.sessionStorage.setItem(importRecoveryStorageKey, previous);
    } catch (error) {
      throw new Error('No se pudo restaurar el punto de recuperación anterior.');
    }
  }

  function persistImportArchiveChange(archive, recovery, persistBrands, archiveValueOverride) {
    var previousArchive = root.localStorage.getItem(importedDatabaseStorageKey);
    var previousBrands = root.localStorage.getItem('fgj_marcas');
    var previousRecovery = null;
    if (recovery) previousRecovery = saveImportRecovery(recovery);

    try {
      if (archiveValueOverride === null) {
        root.localStorage.removeItem(importedDatabaseStorageKey);
      } else if (typeof archiveValueOverride === 'string') {
        root.localStorage.setItem(importedDatabaseStorageKey, archiveValueOverride);
      } else {
        writeImportArchive(archive);
      }
      root.APP_DATABASE_IMPORT_ERROR = null;
      applyStoredDatabaseImports(root.APP_DATABASE);
      if (root.APP_DATABASE_IMPORT_ERROR) throw new Error(root.APP_DATABASE_IMPORT_ERROR);
      if (persistBrands && Array.isArray(root.APP_DATABASE.marcas)) {
        root.localStorage.setItem('fgj_marcas', JSON.stringify(root.APP_DATABASE.marcas));
      }
    } catch (error) {
      var rollbackError = null;
      try {
        if (previousArchive === null) root.localStorage.removeItem(importedDatabaseStorageKey);
        else root.localStorage.setItem(importedDatabaseStorageKey, previousArchive);
        root.APP_DATABASE_IMPORT_ERROR = null;
        applyStoredDatabaseImports(root.APP_DATABASE);
        if (root.APP_DATABASE_IMPORT_ERROR) throw new Error(root.APP_DATABASE_IMPORT_ERROR);
        if (previousBrands === null) root.localStorage.removeItem('fgj_marcas');
        else root.localStorage.setItem('fgj_marcas', previousBrands);
      } catch (restoreError) {
        rollbackError = restoreError;
      }
      if (recovery) {
        try {
          restoreImportRecovery(previousRecovery);
        } catch (recoveryError) {
          rollbackError = recoveryError;
        }
      }
      if (rollbackError) {
        throw new Error('No se pudo completar el cambio ni revertirlo por completo. Detén nuevas importaciones y revisa los datos locales antes de continuar.');
      }
      throw error;
    }
  }

  function importRecoveryDescription(recovery) {
    if (recovery.action === 'import') return 'la importación de ' + (recovery.fileName || 'archivo');
    if (recovery.action === 'delete') return 'la eliminación de ' + (recovery.fileName || 'archivo');
    return 'el reprocesamiento de ' + (recovery.fileName || 'archivo');
  }

  function isSensitiveBackupKey(key) {
    return /(loginusers|currentuser|password|credential|token|secret)/.test(normalizeImportName(key));
  }

  function getActiveBackupKey(storageKey) {
    if (root.APP_DATA_MODE === 'demo') {
      if (storageKey.indexOf('fgj_demo_') !== 0) return null;
      return 'fgj_' + storageKey.slice('fgj_demo_'.length);
    }
    if (storageKey.indexOf('fgj_') !== 0 || storageKey.indexOf('fgj_demo_') === 0) return null;
    return storageKey;
  }

  function createImportBackup() {
    var data = {};
    for (var index = 0; index < root.localStorage.length; index += 1) {
      var storageKey = root.localStorage.key(index);
      if (!storageKey) continue;
      var logicalKey = getActiveBackupKey(storageKey);
      if (!logicalKey || isSensitiveBackupKey(logicalKey)) continue;
      var value = root.localStorage.getItem(logicalKey);
      if (value !== null) data[logicalKey] = value;
    }
    return {
      format: 'fgj-project-local-backup',
      version: 1,
      mode: root.APP_DATA_MODE === 'demo' ? 'demo' : 'real',
      createdAt: new Date().toISOString(),
      data: data
    };
  }

  function downloadImportBackup(manager, statusElement) {
    var feedback = manager.querySelector('.dashboard-import-manager-feedback');
    try {
      var backup = createImportBackup();
      var blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      var url = root.URL.createObjectURL(blob);
      var link = root.document.createElement('a');
      var timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      link.href = url;
      link.download = 'respaldo-proyecto-' + backup.mode + '-' + timestamp + '.json';
      root.document.body.appendChild(link);
      link.click();
      link.remove();
      root.setTimeout(function () { root.URL.revokeObjectURL(url); }, 1000);
      feedback.textContent = 'Respaldo descargado (' + Object.keys(backup.data).length + ' elementos de almacenamiento).';
      setImportStatus(statusElement, 'Respaldo del modo ' + backup.mode + ' descargado.', false);
    } catch (error) {
      console.error('No se pudo descargar el respaldo.', error);
      feedback.textContent = 'No se pudo descargar el respaldo: ' + (error.message || 'error desconocido.');
      setImportStatus(statusElement, feedback.textContent, true);
    }
  }

  function validateBackupImportData(value) {
    var archive;
    try {
      archive = JSON.parse(value);
    } catch (error) {
      throw new Error('El respaldo contiene datos de importación dañados.');
    }
    if (!archive || typeof archive !== 'object' || Array.isArray(archive)) {
      throw new Error('El respaldo contiene datos de importación no válidos.');
    }
    if (archive.version === 2) {
      if (!archive.baseImports || typeof archive.baseImports !== 'object' ||
          Array.isArray(archive.baseImports) || !Array.isArray(archive.files)) {
        throw new Error('El respaldo contiene un archivo de importación no válido.');
      }
      archive.files.forEach(function (file) {
        if (!file || typeof file.id !== 'string' || typeof file.name !== 'string' ||
            !file.datasets || typeof file.datasets !== 'object' || Array.isArray(file.datasets)) {
          throw new Error('El respaldo contiene metadatos de un archivo importado no válidos.');
        }
      });
    } else if (!Object.keys(archive).every(function (key) {
      return Array.isArray(archive[key]);
    })) {
      throw new Error('El respaldo contiene un formato de importación no compatible.');
    }
  }

  function validateImportBackup(backup, fileSize) {
    if (fileSize > 25 * 1024 * 1024) {
      throw new Error('El respaldo supera el límite permitido de 25 MB.');
    }
    if (!backup || backup.format !== 'fgj-project-local-backup' || backup.version !== 1 ||
        (backup.mode !== 'real' && backup.mode !== 'demo') ||
        backup.mode !== (root.APP_DATA_MODE === 'demo' ? 'demo' : 'real')) {
      throw new Error('El respaldo no corresponde a este proyecto o al modo actual.');
    }
    if (!backup.data || typeof backup.data !== 'object' || Array.isArray(backup.data)) {
      throw new Error('El contenido del respaldo no tiene un formato válido.');
    }
    var keys = Object.keys(backup.data);
    if (!keys.length) throw new Error('El respaldo no contiene datos para restaurar.');
    keys.forEach(function (key) {
      if (key.indexOf('fgj_') !== 0 || key.indexOf('fgj_demo_') === 0 || isSensitiveBackupKey(key) ||
          typeof backup.data[key] !== 'string') {
        throw new Error('El respaldo contiene una clave no permitida o datos no válidos.');
      }
      if (key === importedDatabaseStorageKey) validateBackupImportData(backup.data[key]);
    });
    return keys;
  }

  function restoreImportBackup(file, manager, statusElement) {
    var feedback = manager.querySelector('.dashboard-import-manager-feedback');
    if (!file) return Promise.resolve();
    if (file.size > 25 * 1024 * 1024) {
      return Promise.reject(new Error('El respaldo supera el límite permitido de 25 MB.'));
    }
    return file.text().then(function (text) {
      var backup;
      try {
        backup = JSON.parse(text);
      } catch (error) {
        throw new Error('El archivo seleccionado no contiene un JSON válido.');
      }
      var keys = validateImportBackup(backup, file.size);
      if (!root.confirm(
        'Se reemplazarán los datos guardados para las claves incluidas en este respaldo. ' +
        'Las demás claves locales no se modificarán. ¿Deseas continuar?'
      )) return;

      var previousRecovery = root.sessionStorage.getItem(importRecoveryStorageKey);
      root.sessionStorage.removeItem(importRecoveryStorageKey);
      var previous = {};
      keys.forEach(function (key) {
        previous[key] = root.localStorage.getItem(key);
      });
      try {
        keys.forEach(function (key) {
          root.localStorage.setItem(key, backup.data[key]);
        });
      } catch (error) {
        var rollbackError = null;
        keys.forEach(function (key) {
          try {
            if (previous[key] === null) root.localStorage.removeItem(key);
            else root.localStorage.setItem(key, previous[key]);
          } catch (restoreError) {
            rollbackError = restoreError;
          }
        });
        try {
          restoreImportRecovery(previousRecovery);
        } catch (recoveryError) {
          rollbackError = recoveryError;
        }
        if (rollbackError) {
          throw new Error('Falló la restauración y no se pudieron revertir todos los cambios. Revisa los datos locales antes de continuar.');
        }
        throw new Error('No se pudo restaurar el respaldo; los datos anteriores se conservaron. Revisa el espacio disponible.');
      }
      feedback.textContent = 'Respaldo aplicado. Recarga la página para actualizar todas las tablas.';
      setImportStatus(statusElement, 'Respaldo restaurado en el modo ' + backup.mode + '.', false);
    }).catch(function (error) {
      throw error;
    });
  }

  function importArchiveHasDataset(archive, dataset) {
    return Array.isArray(archive.baseImports[dataset]) || archive.files.some(function (file) {
      return Array.isArray(file.datasets[dataset]);
    });
  }

  function formatImportFileSize(size) {
    if (!Number.isFinite(size) || size <= 0) return 'Tamaño no disponible';
    if (size < 1024) return size + ' bytes';
    if (size < 1024 * 1024) return (size / 1024).toFixed(1) + ' KB';
    return (size / (1024 * 1024)).toFixed(1) + ' MB';
  }

  function renderImportFile(fileList, file, isLegacy) {
    var item = root.document.createElement('article');
    item.className = 'dashboard-import-file';

    var information = root.document.createElement('div');
    information.className = 'dashboard-import-file-information';
    var name = root.document.createElement('strong');
    name.className = 'dashboard-import-file-name';
    name.textContent = file.name;
    information.appendChild(name);

    var metadata = root.document.createElement('span');
    metadata.className = 'dashboard-import-file-metadata';
    if (isLegacy) {
      metadata.textContent = 'Importación previa; no se conserva el archivo original.';
    } else {
      var importedAt = new Date(file.importedAt);
      metadata.textContent = formatImportFileSize(file.size) + ' · ' +
        (Number.isNaN(importedAt.getTime()) ? 'Fecha no disponible' : importedAt.toLocaleString('es-MX'));
      if (Number(file.duplicateRecordCount) > 0) {
        metadata.textContent += ' · ' + file.duplicateRecordCount + ' filas duplicadas omitidas';
      }
      if (Array.isArray(file.unprocessedTables) && file.unprocessedTables.length) {
        var pendingRows = file.unprocessedTables.reduce(function (count, table) {
          return count + (Number(table.rowCount) || 0);
        }, 0);
        metadata.textContent += ' · Importación parcial: ' + pendingRows + ' fila(s) pendiente(s)';
      }
    }
    information.appendChild(metadata);

    var destinations = importTargetPagesForDatasets(
      Object.keys(file.datasets || {}).filter(function (dataset) {
        return Array.isArray(file.datasets[dataset]) && file.datasets[dataset].length;
      })
    );
    if (destinations.length) {
      var destinationList = root.document.createElement('div');
      destinationList.className = 'dashboard-import-file-destinations';
      var destinationLabel = root.document.createElement('span');
      destinationLabel.className = 'dashboard-import-file-destinations-label';
      destinationLabel.textContent = 'Abrir páginas principales:';
      destinationList.appendChild(destinationLabel);
      destinations.forEach(function (destination) {
        var link = root.document.createElement('a');
        link.href = new root.URL(destination.file, databaseDemoScriptUrl).href;
        link.textContent = destination.label;
        destinationList.appendChild(link);
      });
      information.appendChild(destinationList);
    }

    var actions = root.document.createElement('div');
    actions.className = 'dashboard-import-file-actions';
    if (!isLegacy && /\.(xlsx|xlsm)$/i.test(file.name)) {
      var reprocessButton = root.document.createElement('button');
      reprocessButton.type = 'button';
      reprocessButton.className = 'dashboard-import-update';
      reprocessButton.dataset.reprocessImportedFile = 'true';
      reprocessButton.dataset.importedFileId = file.id;
      reprocessButton.textContent = 'Reprocesar';
      actions.appendChild(reprocessButton);
    }

    var deleteButton = root.document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'dashboard-import-delete';
    deleteButton.dataset.deleteImportedFile = 'true';
    deleteButton.dataset.importedFileId = isLegacy ? 'legacy' : file.id;
    deleteButton.textContent = 'Eliminar';
    actions.appendChild(deleteButton);
    item.append(information, actions);
    fileList.appendChild(item);
  }

  function refreshImportArchiveList(manager, statusElement) {
    var archive = readImportArchive();
    var fileList = manager.querySelector('[data-import-file-list]');
    var modeTitle = manager.querySelector('[data-import-mode-title]');
    fileList.replaceChildren();
    modeTitle.textContent = 'Archivos importados';

    var legacyDatasets = Object.keys(archive.baseImports).filter(function (key) {
      return Array.isArray(archive.baseImports[key]);
    }).reduce(function (datasets, key) {
      datasets[key] = archive.baseImports[key];
      return datasets;
    }, {});
    if (Object.keys(legacyDatasets).length) {
      renderImportFile(fileList, {
        id: 'legacy',
        name: 'Datos importados anteriormente',
        size: 0,
        datasets: legacyDatasets
      }, true);
    }
    archive.files.forEach(function (file) {
      renderImportFile(fileList, file, false);
    });

    var feedback = manager.querySelector('.dashboard-import-manager-feedback');
    feedback.textContent = fileList.childElementCount
      ? fileList.childElementCount + ' archivo(s) guardado(s).'
      : 'Todavía no hay archivos importados.';
    var undoButton = manager.querySelector('[data-import-undo]');
    if (undoButton) {
      try {
        var recovery = readImportRecovery();
        undoButton.hidden = !recovery;
        undoButton.disabled = !recovery;
        if (recovery) undoButton.textContent = 'Deshacer ' + importRecoveryDescription(recovery);
      } catch (error) {
        undoButton.hidden = false;
        undoButton.disabled = true;
        feedback.textContent = error.message;
        setImportStatus(statusElement, error.message, true);
      }
    }
    if (statusElement && root.APP_DATABASE_IMPORT_ERROR) {
      setImportStatus(statusElement, root.APP_DATABASE_IMPORT_ERROR, true);
    }
  }

  function formatImportPreview(file, result) {
    var lines = ['Vista previa: ' + file.name];
    var datasetSummary = Object.keys(result.newRecordsByDataset).map(function (dataset) {
      return dataset + ': ' + (result.newRecordsByDataset[dataset] || 0) + ' nuevas, ' +
        (result.existingRecordsByDataset[dataset] || 0) + ' ya existentes';
    });
    if (datasetSummary.length) lines.push(datasetSummary.join(' · '));
    var destinations = importTargetPagesForDatasets(Object.keys(result.newRecordsByDataset));
    if (destinations.length) {
      lines.push('Páginas principales vinculadas: ' + destinations.map(function (destination) {
        return destination.label + ' (' + destination.file + ')';
      }).join(', ') + '.');
    }
    if (!datasetSummary.length) lines.push('No se detectaron filas para las tablas conocidas.');
    if (result.duplicateRecordCount) {
      lines.push('Registros repetidos que se omitirán: ' + result.duplicateRecordCount + '.');
    }
    if (result.skippedRecordCount) {
      lines.push('Filas sin clave requerida que quedarán pendientes: ' + result.skippedRecordCount + '.');
    }
    if (result.unprocessedTables.length) {
      var pendingRows = result.unprocessedTables.reduce(function (count, table) {
        return count + (Number(table.rowCount) || 0);
      }, 0);
      var pendingNames = result.unprocessedTables.slice(0, 5).map(function (table) {
        return String(table.name || 'Hoja sin nombre') + ' (' + (Number(table.rowCount) || 0) + ')';
      }).join(', ');
      lines.push('Pendiente de revisión: ' + result.unprocessedTables.length + ' hoja(s), ' +
        pendingRows + ' fila(s): ' + pendingNames +
        (result.unprocessedTables.length > 5 ? ', ...' : '') + '.');
    }
    if (result.unmappedHeaders.length) {
      lines.push('Columnas conservadas con su encabezado original: ' +
        result.unmappedHeaders.slice(0, 6).join(', ') +
        (result.unmappedHeaders.length > 6 ? ', ...' : '') + '.');
    }
    if (result.preservedExistingFile) {
      lines.push('Este nombre ya existe; se integrará con los datos importados anteriormente.');
    }
    lines.push('El archivo solo se guardará después de confirmar. ¿Deseas continuar?');
    return lines.join('\n');
  }

  async function handleImportFiles(files, manager, statusElement, options) {
    if (!files.length) return;
    var feedback = manager.querySelector('.dashboard-import-manager-feedback');
    var importedCount = 0;
    var cancelledImport = false;
    var skippedDuplicateCount = 0;
    var skippedDuplicateRecordCount = 0;
    var skippedRecordCount = 0;
    var preservedExistingFileCount = 0;
    var newRecordsByDataset = {};
    var existingRecordsByDataset = {};
    var unmappedHeaders = [];
    var unprocessedTables = [];
    var failures = [];

    for (var index = 0; index < files.length; index += 1) {
      setImportStatus(statusElement, 'Preparando vista previa de ' + files[index].name + '…', false);
      feedback.textContent = 'Validando ' + files[index].name + ' (' + (index + 1) + ' de ' + files.length + ')…';
      try {
        var previewOptions = Object.assign({}, options || {}, { previewOnly: true });
        var prepared = await importDatabaseFile(files[index], previewOptions);
        if (prepared.duplicate) {
          skippedDuplicateCount += 1;
          continue;
        }
        if (!root.confirm(formatImportPreview(files[index], prepared))) {
          cancelledImport = true;
          break;
        }
        var result = commitPreparedImport(prepared);
        importedCount += 1;
        if (result.preservedExistingFile) preservedExistingFileCount += 1;
        skippedDuplicateRecordCount += result.duplicateRecordCount || 0;
        skippedRecordCount += result.skippedRecordCount || 0;
        (result.unmappedHeaders || []).forEach(function (header) {
          if (unmappedHeaders.indexOf(header) === -1) unmappedHeaders.push(header);
        });
        (result.unprocessedTables || []).forEach(function (table) {
          unprocessedTables.push(table);
        });
        Object.keys(result.newRecordsByDataset).forEach(function (dataset) {
          newRecordsByDataset[dataset] = (newRecordsByDataset[dataset] || 0) + result.newRecordsByDataset[dataset];
        });
        Object.keys(result.existingRecordsByDataset).forEach(function (dataset) {
          existingRecordsByDataset[dataset] =
            (existingRecordsByDataset[dataset] || 0) + result.existingRecordsByDataset[dataset];
        });
      } catch (error) {
        console.error('No se pudo importar ' + files[index].name + '.', error);
        failures.push(files[index].name + ': ' + (error.message || 'error de importación'));
      }
    }

    refreshImportArchiveList(manager, statusElement);
    if (importedCount) {
      var updatedSummary = Object.keys(newRecordsByDataset).map(function (dataset) {
        return dataset + ': ' + (newRecordsByDataset[dataset] || 0) + ' nuevas, ' +
          (existingRecordsByDataset[dataset] || 0) + ' con clave ya existente';
      }).join(' · ');
      var message = updatedSummary
        ? 'Importación aplicada (' + updatedSummary + '). La página se recargará para mostrar los cambios.'
        : 'No se aplicaron filas reconocibles a las tablas.';
      var destinations = importTargetPagesForDatasets(Object.keys(newRecordsByDataset));
      if (destinations.length) {
        message += ' Datos disponibles en: ' + destinations.map(function (destination) {
          return destination.label + ' (' + destination.file + ')';
        }).join(', ') + '.';
      }
      if (skippedRecordCount) {
        message += ' ' + skippedRecordCount + ' filas sin número de empleado o clave de inventario no se aplicaron a las tablas.';
      }
      if (skippedDuplicateRecordCount) {
        message += ' Se omitieron ' + skippedDuplicateRecordCount + ' filas duplicadas.';
      }
      if (skippedDuplicateCount) {
        message += ' Se omitieron ' + skippedDuplicateCount + ' archivo(s) Excel duplicado(s).';
      }
      if (preservedExistingFileCount) {
        message += ' Se conservaron e integraron los registros anteriores de archivos con el mismo nombre.';
      }
      if (unmappedHeaders.length) {
        var headersToShow = unmappedHeaders.slice(0, 8).map(function (header) {
          return '"' + header + '"';
        }).join(', ');
        message += ' Se guardaron con su encabezado original las columnas sin equivalencia: ' +
          headersToShow + (unmappedHeaders.length > 8 ? ' y ' + (unmappedHeaders.length - 8) + ' más.' : '.');
      }
      if (unprocessedTables.length) {
        var unprocessedRowCount = unprocessedTables.reduce(function (count, table) {
          return count + (Number(table.rowCount) || 0);
        }, 0);
        var unprocessedNames = unprocessedTables.map(function (table) {
          return table.name + ' (' + (Number(table.rowCount) || 0) + ' filas)';
        }).join(', ');
        message += ' IMPORTACIÓN PARCIAL: ' + unprocessedTables.length + ' hoja(s) o grupo(s) con ' +
          unprocessedRowCount + ' filas pendientes no se cargaron en las tablas; se conservaron para revisión: ' +
          unprocessedNames + '.';
      }
      if (failures.length) message += ' Errores: ' + failures.join(' · ');
      if (cancelledImport) message += ' Se canceló el resto de la selección; no se aplicaron los archivos no confirmados.';
      feedback.textContent = message;
      setImportStatus(statusElement, message, failures.length > 0 || unprocessedTables.length > 0);
      root.setTimeout(function () { root.location.reload(); }, 1400);
      return;
    }

    if (skippedDuplicateCount && !failures.length) {
      var duplicateMessage = 'Se omitieron ' + skippedDuplicateCount + ' archivo(s) Excel duplicado(s); ya estaban cargados.';
      if (cancelledImport) duplicateMessage += ' Se canceló el resto de la selección.';
      feedback.textContent = duplicateMessage;
      setImportStatus(statusElement, duplicateMessage, false);
      return;
    }

    if (cancelledImport && !failures.length) {
      var cancelledMessage = 'Importación cancelada; no se aplicaron cambios.';
      feedback.textContent = cancelledMessage;
      setImportStatus(statusElement, cancelledMessage, false);
      return;
    }

    var errorMessage = failures.length ? failures.join(' · ') : 'No se seleccionaron archivos compatibles.';
    feedback.textContent = errorMessage;
    setImportStatus(statusElement, errorMessage, true);
  }

  function deleteImportedFile(fileId, manager, statusElement) {
    var archive;
    try {
      archive = readImportArchive();
    } catch (error) {
      console.error('No se pudo leer el administrador de archivos.', error);
      setImportStatus(statusElement, error.message, true);
      return;
    }
    var fileIndex = archive.files.findIndex(function (file) { return file.id === fileId; });
    var selectedFile = fileIndex === -1 ? null : archive.files[fileIndex];
    if (fileId !== 'legacy' && !selectedFile) {
      setImportStatus(statusElement, 'No se encontró el archivo seleccionado.', true);
      return;
    }
    var fileName = fileId === 'legacy' ? 'los datos importados anteriormente' : selectedFile.name;
    if (!root.confirm(
      '¿Eliminar ' + fileName + ' y los datos que solo provienen de ese archivo? ' +
      'Los registros que también existan en otra base o Excel se conservarán.'
    )) return;

    var hadImportedBrands = importArchiveHasDataset(archive, 'marcas');
    var recovery = {
      version: 1,
      mode: demoMode ? 'demo' : 'real',
      action: 'delete',
      fileId: fileId,
      fileName: fileName,
      createdAt: new Date().toISOString()
    };
    if (fileId === 'legacy') {
      recovery.baseImports = cloneImportValue(archive.baseImports);
      archive.baseImports = {};
    } else {
      recovery.file = cloneImportValue(selectedFile);
      recovery.fileIndex = fileIndex;
      archive.files = archive.files.filter(function (file) { return file.id !== fileId; });
    }

    try {
      persistImportArchiveChange(
        archive,
        recovery,
        hadImportedBrands || importArchiveHasDataset(archive, 'marcas')
      );
      refreshImportArchiveList(manager, statusElement);
      var message = 'Archivo eliminado y sus datos exclusivos quitados. Los registros que también existen en otras fuentes se conservaron. Puedes deshacer esta acción en esta pestaña; se actualizarán las tablas.';
      manager.querySelector('.dashboard-import-manager-feedback').textContent = message;
      setImportStatus(statusElement, message, false);
      root.setTimeout(function () { root.location.reload(); }, 1200);
    } catch (error) {
      console.error('No se pudo eliminar el archivo importado.', error);
      setImportStatus(statusElement, error.message || 'No se pudo eliminar el archivo importado.', true);
      manager.querySelector('.dashboard-import-manager-feedback').textContent =
        error.message || 'No se pudo eliminar el archivo importado.';
    }
  }

  function undoLastImportChange(manager, statusElement) {
    try {
      var recovery = readImportRecovery();
      if (!recovery) throw new Error('No hay cambios recientes para deshacer en esta pestaña.');
      if (!root.confirm(
        '¿Deshacer ' + importRecoveryDescription(recovery) + '? ' +
        'Se restaurará el estado guardado antes de esa operación.'
      )) return;

      var archive = readImportArchive();
      var hadImportedBrands = importArchiveHasDataset(archive, 'marcas');
      var restoredArchiveValue;
      if (recovery.action === 'import') {
        var importedIndex = archive.files.findIndex(function (file) { return file.id === recovery.fileId; });
        if (importedIndex === -1) throw new Error('El archivo importado ya no está en el administrador; no se modificaron datos.');
        archive.files.splice(importedIndex, 1);
        (recovery.previousFiles || []).slice().sort(function (first, second) {
          return first.index - second.index;
        }).forEach(function (previous) {
          if (!previous.file || archive.files.some(function (file) { return file.id === previous.file.id; })) {
            throw new Error('No se pudo restaurar de forma segura la versión anterior del archivo.');
          }
          archive.files.splice(
            Math.max(0, Math.min(Number(previous.index) || 0, archive.files.length)),
            0,
            previous.file
          );
        });
        restoredArchiveValue = recovery.previousArchiveMissing
          ? null
          : recovery.previousArchiveLegacy
            ? JSON.stringify(archive.baseImports)
            : JSON.stringify(archive);
      } else if (recovery.action === 'delete') {
        if (recovery.fileId === 'legacy') {
          if (Object.keys(archive.baseImports).length) {
            throw new Error('Hay datos importados posteriormente; no se reemplazaron para evitar perderlos.');
          }
          archive.baseImports = recovery.baseImports;
        } else {
          if (!recovery.file || archive.files.some(function (file) {
            return file.id === recovery.file.id || file.name === recovery.fileName;
          })) {
            throw new Error('Ya existe una versión del archivo o el punto de recuperación está incompleto.');
          }
          archive.files.splice(
            Math.max(0, Math.min(Number(recovery.fileIndex) || 0, archive.files.length)),
            0,
            recovery.file
          );
        }
      } else {
        var reprocessIndex = archive.files.findIndex(function (file) { return file.id === recovery.fileId; });
        if (reprocessIndex === -1 || !recovery.file) {
          throw new Error('No se encontró el archivo reprocesado; no se modificaron datos.');
        }
        archive.files[reprocessIndex] = recovery.file;
      }

      persistImportArchiveChange(
        archive,
        null,
        hadImportedBrands || importArchiveHasDataset(archive, 'marcas'),
        restoredArchiveValue
      );
      root.sessionStorage.removeItem(importRecoveryStorageKey);
      refreshImportArchiveList(manager, statusElement);
      var message = 'Se deshizo ' + importRecoveryDescription(recovery) + '. Las tablas se actualizarán.';
      manager.querySelector('.dashboard-import-manager-feedback').textContent = message;
      setImportStatus(statusElement, message, false);
      root.setTimeout(function () { root.location.reload(); }, 1000);
    } catch (error) {
      console.error('No se pudo deshacer el último cambio de importación.', error);
      var message = error.message || 'No se pudo deshacer el último cambio.';
      manager.querySelector('.dashboard-import-manager-feedback').textContent = message;
      setImportStatus(statusElement, message, true);
    }
  }

  function reprocessImportedFile(fileId, manager, statusElement) {
    try {
      var archive = readImportArchive();
      var importedFile = archive.files.find(function (file) { return file.id === fileId; });
      if (!importedFile) throw new Error('No se encontró el Excel seleccionado.');

      var previousFile = cloneImportValue(importedFile);
      var hadImportedBrands = importArchiveHasDataset(archive, 'marcas');
      var duplicateRecordCount = Number(importedFile.duplicateRecordCount) || 0;
      var retriedRecordCount = 0;
      var pendingTables = [];
      var tablesToRetry = Array.isArray(importedFile.unprocessedTables) ? importedFile.unprocessedTables : [];
      tablesToRetry.forEach(function (table) {
        var result = recordsFromImportTable(table, root.APP_DATABASE);
        if (!result) {
          pendingTables.push(table);
          return;
        }
        var existingRecords = Array.isArray(importedFile.datasets[result.dataset])
          ? importedFile.datasets[result.dataset]
          : [];
        var mergedRecords = mergeImportedRecords(existingRecords, result.records, result.dataset);
        duplicateRecordCount += existingRecords.length + result.records.length - mergedRecords.length;
        retriedRecordCount += result.records.length;
        importedFile.datasets[result.dataset] = mergedRecords;
        if (result.unprocessedRows && result.unprocessedRows.length) {
          pendingTables.push(pendingImportTable(
            table,
            [result.headerRow].concat(result.unprocessedRows),
            'Hay filas sin una clave de registro requerida.',
            result.unprocessedRows.length
          ));
        }
      });
      importedFile.unprocessedTables = pendingTables;
      Object.keys(importedFile.datasets).forEach(function (dataset) {
        var records = importedFile.datasets[dataset];
        if (!Array.isArray(records)) return;
        var uniqueRecords = mergeImportedRecords([], records, dataset);
        duplicateRecordCount += records.length - uniqueRecords.length;
        importedFile.datasets[dataset] = uniqueRecords;
      });
      importedFile.duplicateRecordCount = duplicateRecordCount;

      persistImportArchiveChange(archive, {
        version: 1,
        mode: demoMode ? 'demo' : 'real',
        action: 'reprocess',
        fileId: importedFile.id,
        fileName: importedFile.name,
        file: previousFile,
        createdAt: new Date().toISOString()
      }, hadImportedBrands || importArchiveHasDataset(archive, 'marcas'));
      refreshImportArchiveList(manager, statusElement);

      var message = 'Reprocesamiento completado para ' + importedFile.name + '.';
      if (retriedRecordCount) {
        message += ' Se volvieron a procesar ' + retriedRecordCount + ' filas pendientes.';
      }
      if (duplicateRecordCount) {
        message += ' Se mantienen ' + duplicateRecordCount + ' filas duplicadas omitidas desde la importación.';
      } else {
        message += ' No se encontraron filas duplicadas.';
      }
      if (pendingTables.length) {
        var pendingRowCount = pendingTables.reduce(function (count, table) {
          return count + (Number(table.rowCount) || 0);
        }, 0);
        message += ' La importación sigue parcial: ' + pendingTables.length + ' hoja(s) o grupo(s) con ' +
          pendingRowCount + ' filas requieren revisión de encabezados o claves.';
      }
      message += ' Puedes deshacer esta acción en esta pestaña; se actualizarán las tablas.';
      manager.querySelector('.dashboard-import-manager-feedback').textContent = message;
      setImportStatus(statusElement, message, pendingTables.length > 0);
      root.setTimeout(function () { root.location.reload(); }, 1200);
    } catch (error) {
      console.error('No se pudo reprocesar el Excel importado.', error);
      var message = error.message || 'No se pudo reprocesar el Excel importado.';
      manager.querySelector('.dashboard-import-manager-feedback').textContent = message;
      setImportStatus(statusElement, message, true);
    }
  }

  function importedCatalogValue(record, fields) {
    for (var index = 0; index < fields.length; index += 1) {
      var value = record && record[fields[index]];
      if (value !== undefined && value !== null && value !== '') return value;
    }
    return '';
  }

  function importedCatalogStatus(value) {
    if (value === 1 || value === true || /^(1|true|activo|activa|alta)$/i.test(String(value))) return 'ACTIVO';
    if (value === 0 || value === false || /^(0|false|inactivo|inactiva|baja)$/i.test(String(value))) return 'INACTIVO';
    return value == null || value === '' ? '-' : String(value);
  }

  function renderImportedCatalogRows(tbody, records, columns, emptyMessage) {
    if (!tbody) return;
    tbody.replaceChildren();
    if (!records.length) {
      var emptyRow = root.document.createElement('tr');
      var emptyCell = root.document.createElement('td');
      emptyCell.colSpan = columns.length;
      emptyCell.textContent = emptyMessage;
      emptyRow.appendChild(emptyCell);
      tbody.appendChild(emptyRow);
      return;
    }

    records.forEach(function (record) {
      var row = root.document.createElement('tr');
      columns.forEach(function (column) {
        var cell = root.document.createElement('td');
        var value = importedCatalogValue(record, column.fields);
        cell.textContent = column.status ? importedCatalogStatus(value) : (value === '' ? '-' : String(value));
        row.appendChild(cell);
      });
      tbody.appendChild(row);
    });
  }

  function renderImportedCatalogOptions(select, records, placeholder, valueFields, labelFields) {
    if (!select) return;
    select.replaceChildren();
    var placeholderOption = root.document.createElement('option');
    placeholderOption.value = '';
    placeholderOption.textContent = placeholder;
    select.appendChild(placeholderOption);
    records.forEach(function (record) {
      var value = importedCatalogValue(record, valueFields);
      var label = importedCatalogValue(record, labelFields);
      if (value === '' || label === '') return;
      var option = root.document.createElement('option');
      option.value = String(value);
      option.textContent = String(label);
      select.appendChild(option);
    });
  }

  function renderImportedCatalogPages(database) {
    if (!database || !root.document) return;

    if (pageFileName === 'enlace.html' || pageFileName === 'enlacev2.html') {
      var linkRecords = Array.isArray(database.enlaces) ? database.enlaces : [];
      var linkColumns = [
        { fields: ['clave', 'id'] },
        { fields: ['name', 'nombreEnlace'] },
        { fields: ['apellidoPaterno'] },
        { fields: ['apellidoMaterno'] },
        { fields: ['redEnlace'] },
        { fields: ['email'] },
        { fields: ['nombreResponsable'] },
        { fields: ['apellidoPaternoResponsable'] },
        { fields: ['apellidoMaternoResponsable'] }
      ];
      if (pageFileName === 'enlace.html') {
        linkColumns.push(
          { fields: ['redResponsable'] },
          { fields: ['emailResponsable'] },
          { fields: ['status'], status: true }
        );
      }
      var linkBody = root.document.querySelector('main .table-wrap tbody');
      renderImportedCatalogRows(linkBody, linkRecords, linkColumns, 'Sin registros disponibles');
      var linkSummary = root.document.querySelector('main .summary');
      if (linkSummary) linkSummary.textContent = 'Mostrando ' + linkRecords.length + ' registros';
    }

    if (pageFileName === 'ua.html') {
      var uaRecords = Array.isArray(database.unidades) ? database.unidades : [];
      var uaLinks = Array.isArray(database.enlaces) ? database.enlaces : [];
      var uaBuildings = Array.isArray(database.inmuebles) ? database.inmuebles : [];
      var uaBody = root.document.getElementById('uaTable');
      renderImportedCatalogOptions(
        root.document.getElementById('edificio'),
        uaBuildings,
        'Selecciona una opcion',
        ['id', 'clave'],
        ['name', 'nombreInmueble']
      );
      renderImportedCatalogOptions(
        root.document.getElementById('enlaceUa'),
        uaLinks,
        'Selecciona una opcion',
        ['id', 'clave'],
        ['name', 'nombreEnlace']
      );
      if (uaBody) {
        uaBody.replaceChildren();
        if (!uaRecords.length) {
          renderImportedCatalogRows(uaBody, [], [
            { fields: [] }, { fields: [] }, { fields: [] }, { fields: [] }, { fields: [] }, { fields: [] }
          ], 'Sin registros disponibles en las bases autorizadas');
        } else {
          uaRecords.forEach(function (unit) {
            var buildingKey = importedCatalogValue(unit, ['inmueble', 'cveInmuebleFbis', 'cveInmuebleAge']);
            var building = uaBuildings.find(function (item) {
              return String(importedCatalogValue(item, ['id', 'clave'])) === String(buildingKey);
            });
            var linkKey = importedCatalogValue(unit, ['enlace', 'cveEnlaceAdmvo']);
            var link = uaLinks.find(function (item) {
              return String(importedCatalogValue(item, ['id', 'clave'])) === String(linkKey);
            });
            var values = [
              '+',
              importedCatalogValue(unit, ['clave', 'id']),
              importedCatalogValue(unit, ['name', 'descripcionUA']),
              importedCatalogValue(unit, ['nombreCortoUA', 'name']),
              importedCatalogValue(unit, ['domicilioInmueble', 'domicilio']) ||
                importedCatalogValue(building, ['domicilio', 'ubicacion']) || '-',
              importedCatalogValue(unit, ['nombreEnlace']) || importedCatalogValue(link, ['name', 'nombreEnlace']) || '-'
            ];
            var row = root.document.createElement('tr');
            values.forEach(function (value) {
              var cell = root.document.createElement('td');
              cell.textContent = value == null || value === '' ? '-' : String(value);
              row.appendChild(cell);
            });
            uaBody.appendChild(row);
          });
        }
      }
    }

    if (pageFileName === 'uav2.html') {
      var units = Array.isArray(database.unidades) ? database.unidades : [];
      var unitColumns = [
        { fields: ['clave', 'id'] },
        { fields: ['cveFiscalia'] },
        { fields: ['cveAgencia'] },
        { fields: ['cveInmuebleFbis', 'inmueble'] },
        { fields: ['cveInmuebleAge'] },
        { fields: ['name', 'descripcionUA'] },
        { fields: ['nombreCortoUA', 'name'] },
        { fields: ['cveUAPadre'] },
        { fields: ['enlace', 'cveEnlaceAdmvo'] },
        { fields: ['status'], status: true },
        { fields: ['cveOrden'] }
      ];
      renderImportedCatalogRows(root.document.getElementById('uaTableBody'), units, unitColumns, 'Sin registros disponibles');
      var unitFooter = root.document.querySelector('.table-footer');
      if (unitFooter) unitFooter.textContent = 'Mostrando ' + units.length + ' registros';
    }
  }

  root.document.addEventListener('DOMContentLoaded', function () {
    renderImportedCatalogPages(root.APP_DATABASE);
  });

  function applyStoredDatabaseImports(database) {
    try {
      if (!root.APP_DATABASE_BASE) {
        root.APP_DATABASE_BASE = {};
        Object.keys(database).forEach(function (key) {
          if (Array.isArray(database[key])) {
            root.APP_DATABASE_BASE[key] = database[key].map(function (record) {
              return record && typeof record === 'object' ? Object.assign({}, record) : record;
            });
          }
        });
      }
      var archive = readImportArchive();
      var base = root.APP_DATABASE_BASE;
      if (base) {
        Object.keys(base).forEach(function (key) {
          if (Array.isArray(base[key]) && Array.isArray(database[key])) {
            database[key] = base[key].map(function (record) {
              return record && typeof record === 'object' ? Object.assign({}, record) : record;
            });
          }
        });
      }
      Object.keys(archive.baseImports).forEach(function (key) {
        if (Array.isArray(database[key]) && Array.isArray(archive.baseImports[key])) {
          database[key] = archive.baseImports[key];
        }
      });
      archive.files.forEach(function (file) {
        Object.keys(file.datasets).forEach(function (key) {
          if (Array.isArray(database[key]) && Array.isArray(file.datasets[key])) {
            database[key] = mergeImportedRecords(database[key], file.datasets[key], key);
          }
        });
      });
      if (Array.isArray(database.inventarios)) {
        database.inventariosTodasLasBases = database.inventarios;
        if (root.APP_DATABASES) root.APP_DATABASES.inventarios = database.inventarios;
      }
      importSchemaFieldCache = new WeakMap();
      if (importArchiveHasDataset(archive, 'marcas') && Array.isArray(database.marcas)) {
        root.localStorage.setItem('fgj_marcas', JSON.stringify(database.marcas));
      }
      renderImportedCatalogPages(database);
      root.dispatchEvent(new root.CustomEvent('fgj:database-changed', {
        detail: { mode: root.APP_DATA_MODE }
      }));
    } catch (error) {
      root.APP_DATABASE_IMPORT_ERROR = 'No se pudieron cargar los datos importados: ' + error.message;
      console.error(root.APP_DATABASE_IMPORT_ERROR, error);
    }
  }

  function importCellValue(value, field) {
    if (field === 'status') {
      var status = normalizeImportName(value);
      if (['activo', 'activa', 'vigente', 'true', 'si', '1'].indexOf(status) !== -1) return 1;
      if (['inactivo', 'inactiva', 'baja', 'false', 'no', '0'].indexOf(status) !== -1) return 0;
    }
    if ((field === 'inventario' || field === 'serie') && typeof value === 'number') {
      return String(value);
    }
    if (/fecha|date/i.test(field) && typeof value === 'number' && value > 20000 && value < 100000) {
      return new Date(Date.UTC(1899, 11, 30) + value * 86400000).toISOString().slice(0, 10);
    }
    return value;
  }

  function importFieldForHeader(header, dataset, database) {
    var normalized = normalizeImportName(header);
    var schemaFields = importSchemaFields(dataset, database);
    var aliases = importFieldAliases[dataset] || {};
    var compactHeader = normalizeImportHeader(header);
    var aliasField = aliases[normalized] || aliases[compactHeader];
    if (!aliasField) {
      var partialFields = Object.keys(aliases).filter(function (alias) {
        return alias.length >= 6 &&
          (normalized.indexOf(alias) !== -1 || compactHeader.indexOf(alias) !== -1);
      }).map(function (alias) {
        return aliases[alias];
      }).filter(function (field, index, fields) {
        return fields.indexOf(field) === index;
      });
      if (partialFields.length === 1) aliasField = partialFields[0];
    }
    if (aliasField) {
      if (dataset === 'usuariosCIC') return aliasField;
      var aliasKey = normalizeImportName(aliasField);
      return schemaFields[aliasKey] || aliasField;
    }

    var exactField = schemaFields[normalized];
    if (exactField) return exactField;
    return null;
  }

  function resolveImportDataset(sheetName, headers, database) {
    var nameHints = Array.isArray(sheetName) ? sheetName : [sheetName];
    var normalizedNames = nameHints.map(normalizeImportHeader);
    var candidates = [];
    Object.keys(importDatasetAliases).forEach(function (dataset) {
      if (!Array.isArray(database[dataset])) return;
      var isNameMatch = normalizedNames.some(function (normalizedName) {
        return normalizedName === normalizeImportHeader(dataset) ||
          importDatasetAliases[dataset].some(function (alias) {
            return normalizedName === normalizeImportHeader(alias);
          });
      });
      var mappedFields = headers.map(function (header) {
        return importFieldForHeader(header, dataset, database);
      }).filter(Boolean);
      var uniqueFields = Array.from(new Set(mappedFields.map(normalizeImportName)));
      if (!uniqueFields.length) return;

      var identityFields = dataset === 'inventarios'
        ? ['inventario', 'claveinventario', 'numeroinventario', 'cveinventario']
        : dataset === 'usuariosCIC'
          ? ['employeenumber', 'numeroempleado', 'numempleado', 'idusuario', 'id']
          : ['id', 'clave'];
      var hasIdentity = uniqueFields.some(function (field) {
        return identityFields.indexOf(field) !== -1;
      });
      var hasDetails = uniqueFields.some(function (field) {
        return identityFields.indexOf(field) === -1;
      });
      if (!hasDetails || (!hasIdentity && !(isNameMatch && dataset !== 'inventarios'))) return;
      if (!isNameMatch && !hasIdentity) return;

      candidates.push({
        dataset: dataset,
        score: uniqueFields.length + (hasIdentity ? 3 : 0) + (isNameMatch ? 2 : 0)
      });
    });
    if (!candidates.length) return null;
    candidates.sort(function (first, second) { return second.score - first.score; });
    if (candidates.length > 1 && candidates[0].score === candidates[1].score) return null;
    return candidates[0].dataset;
  }

  function tableRowsForImport(table) {
    if (Array.isArray(table.rows)) return table.rows;
    if (!Array.isArray(table.records) || !table.records.length) return [];
    var headers = [];
    table.records.forEach(function (record) {
      if (record && typeof record === 'object' && !Array.isArray(record)) {
        Object.keys(record).forEach(function (key) {
          if (headers.indexOf(key) === -1) headers.push(key);
        });
      }
    });
    return [headers].concat(table.records.map(function (record) {
      return headers.map(function (header) { return record && record[header] != null ? record[header] : ''; });
    }));
  }

  function pendingImportTable(table, rows, reason, rowCount) {
    return {
      name: String(table.name || 'Hoja sin nombre'),
      sourceName: String(table.sourceName || ''),
      rows: rows.map(function (row) { return row.slice(); }),
      reason: reason,
      rowCount: rowCount
    };
  }

  function recordsFromImportTable(table, database) {
    var rows = tableRowsForImport(table).filter(function (row) {
      return Array.isArray(row) && row.some(function (value) { return value !== '' && value != null; });
    });
    if (!rows.length) return null;

    var bestHeaderIndex = -1;
    var bestFields = [];
    var dataset = null;
    var limit = Math.min(rows.length, 30);
    for (var headerIndex = 0; headerIndex < limit; headerIndex += 1) {
      var header = rows[headerIndex];
      var matchedDataset = resolveImportDataset([table.name, table.sourceName], header, database);
      if (!matchedDataset) continue;
      var fields = header.map(function (value) {
        return importFieldForHeader(value, matchedDataset, database);
      });
      var mappedCount = fields.filter(Boolean).length;
      if (mappedCount > bestFields.filter(Boolean).length) {
        bestHeaderIndex = headerIndex;
        bestFields = fields;
        dataset = matchedDataset;
      }
    }

    var minimumFields = 2;
    if (!dataset || bestHeaderIndex === -1 || bestFields.filter(Boolean).length < minimumFields) return null;

    var importedRecords = [];
    var unprocessedRows = [];
    var unmappedHeaders = [];
    var headerRow = rows[bestHeaderIndex];
    headerRow.forEach(function (header, columnIndex) {
      if (bestFields[columnIndex] || header == null || !String(header).trim()) return;
      var originalHeader = String(header).trim();
      if (unmappedHeaders.indexOf(originalHeader) === -1) unmappedHeaders.push(originalHeader);
    });
    var skippedRecordCount = 0;
    for (var rowIndex = bestHeaderIndex + 1; rowIndex < rows.length; rowIndex += 1) {
      var values = rows[rowIndex];
      var record = {};
      bestFields.forEach(function (field, columnIndex) {
        var value = values[columnIndex];
        if (field && value !== '' && value != null) record[field] = importCellValue(value, field);
      });
      headerRow.forEach(function (header, columnIndex) {
        if (bestFields[columnIndex] || header == null || !String(header).trim()) return;
        var value = values[columnIndex];
        if (value !== '' && value != null) {
          var originalHeader = String(header).trim();
          record[originalHeader] = importCellValue(value, normalizeImportName(originalHeader));
        }
      });
      if (dataset === 'inventarios') {
        var inventoryCode = record.inventario || record.claveInventario || record.numeroInventario;
        if (inventoryCode) {
          record.inventario = record.inventario || inventoryCode;
          record.claveInventario = record.claveInventario || inventoryCode;
          record.numeroInventario = record.numeroInventario || inventoryCode;
          record.cveInventario = record.cveInventario || inventoryCode;
        }
        if (record.descripcion && !record.descTipoInventario) record.descTipoInventario = record.descripcion;
        if (record.status !== undefined && record.statusInventario === undefined) record.statusInventario = record.status;
        if (record.area) {
          if (!record.ua) record.ua = record.area;
          if (!record.unidadAdministrativa) record.unidadAdministrativa = record.area;
          if (!record.UAAdmva) record.UAAdmva = record.area;
        }
        if (record.ubicacion) {
          if (!record.AreaUbicaUAA) record.AreaUbicaUAA = record.ubicacion;
          if (!record.areaUbicaUAA) record.areaUbicaUAA = record.ubicacion;
        }
        if (record.FechaUbicacionUA && !record.fechaUbicacionUA) {
          record.fechaUbicacionUA = record.FechaUbicacionUA;
        }
        if (record.UbicaFinalBien && !record.ubicaFinalBien) {
          record.ubicaFinalBien = record.UbicaFinalBien;
        }
      }
      if (dataset === 'usuariosCIC') {
        if (!record.fullName) {
          record.fullName = [record.firstName, record.lastName, record.secondLastName]
            .filter(function (part) { return String(part == null ? '' : part).trim(); })
            .join(' ');
        }
        record.employeeNumber = String(record.employeeNumber == null ? '' : record.employeeNumber).trim();
        if (!record.id && record.employeeNumber) record.id = record.employeeNumber;
        if (!record.idUsuario && record.employeeNumber) record.idUsuario = record.employeeNumber;
        if (record.employeeNumber) {
          if (!record.numeroEmpleado) record.numeroEmpleado = record.employeeNumber;
          if (!record.numEmpleado) record.numEmpleado = record.employeeNumber;
        }
        if (record.description && !record.departamento) record.departamento = record.description;
        if (record.area && !record.unidadAdministrativa) record.unidadAdministrativa = record.area;
        if (!record.affiliation) {
          record.affiliation = [record.area, record.role, record.description]
            .filter(function (part) { return String(part == null ? '' : part).trim(); })
            .join(' / ');
        }
        if (!record.employeeNumber) {
          skippedRecordCount += 1;
          unprocessedRows.push(values);
          return;
        }
      }
      if (dataset === 'inventarios' && !importIdentity(record, dataset)) {
        skippedRecordCount += 1;
        unprocessedRows.push(values);
      } else if (Object.keys(record).length) {
        importedRecords.push(record);
      }
    }
    return importedRecords.length || unprocessedRows.length
      ? {
          dataset: dataset,
          records: importedRecords,
          skippedRecordCount: skippedRecordCount,
          unmappedHeaders: unmappedHeaders,
          headerRow: headerRow,
          unprocessedRows: unprocessedRows
        }
      : null;
  }

  function parseDelimitedText(text, delimiter) {
    var rows = [];
    var row = [];
    var value = '';
    var quoted = false;
    for (var index = 0; index < text.length; index += 1) {
      var character = text[index];
      if (character === '"') {
        if (quoted && text[index + 1] === '"') {
          value += '"';
          index += 1;
        } else {
          quoted = !quoted;
        }
      } else if (!quoted && character === delimiter) {
        row.push(value);
        value = '';
      } else if (!quoted && (character === '\n' || character === '\r')) {
        if (character === '\r' && text[index + 1] === '\n') index += 1;
        row.push(value);
        if (row.some(function (cell) { return cell !== ''; })) rows.push(row);
        row = [];
        value = '';
      } else {
        value += character;
      }
    }
    row.push(value);
    if (row.some(function (cell) { return cell !== ''; })) rows.push(row);
    return rows;
  }

  function delimitedRows(text) {
    var firstLine = text.split(/\r?\n/).find(function (line) { return line.trim(); }) || '';
    var delimiters = [',', ';', '\t'];
    var delimiter = delimiters.map(function (candidate) {
      var quoted = false;
      var count = 0;
      for (var index = 0; index < firstLine.length; index += 1) {
        if (firstLine[index] === '"') {
          if (quoted && firstLine[index + 1] === '"') index += 1;
          else quoted = !quoted;
        } else if (!quoted && firstLine[index] === candidate) {
          count += 1;
        }
      }
      return {
        value: candidate,
        count: count
      };
    }).sort(function (left, right) { return right.count - left.count; })[0].value;
    return parseDelimitedText(text.replace(/^\uFEFF/, ''), delimiter);
  }

  function normalizeZipPath(path) {
    var segments = [];
    path.split('/').forEach(function (segment) {
      if (!segment || segment === '.') return;
      if (segment === '..') segments.pop();
      else segments.push(segment);
    });
    return segments.join('/');
  }

  async function readZipEntry(bytes, path) {
    var view = new DataView(bytes);
    var endOffset = Math.max(0, bytes.byteLength - 65557);
    var endRecord = -1;
    for (var cursor = bytes.byteLength - 22; cursor >= endOffset; cursor -= 1) {
      if (view.getUint32(cursor, true) === 0x06054b50) {
        endRecord = cursor;
        break;
      }
    }
    if (endRecord < 0) throw new Error('El archivo Excel no contiene un ZIP válido.');

    var entryCount = view.getUint16(endRecord + 10, true);
    var directoryOffset = view.getUint32(endRecord + 16, true);
    var directoryCursor = directoryOffset;
    var decoder = new TextDecoder();
    for (var entryIndex = 0; entryIndex < entryCount; entryIndex += 1) {
      if (view.getUint32(directoryCursor, true) !== 0x02014b50) {
        throw new Error('No se pudo leer el índice del archivo Excel.');
      }
      var flags = view.getUint16(directoryCursor + 8, true);
      var method = view.getUint16(directoryCursor + 10, true);
      var compressedSize = view.getUint32(directoryCursor + 20, true);
      var uncompressedSize = view.getUint32(directoryCursor + 24, true);
      var fileNameLength = view.getUint16(directoryCursor + 28, true);
      var extraLength = view.getUint16(directoryCursor + 30, true);
      var commentLength = view.getUint16(directoryCursor + 32, true);
      var localOffset = view.getUint32(directoryCursor + 42, true);
      var entryName = decoder.decode(new Uint8Array(bytes, directoryCursor + 46, fileNameLength));
      if (entryName === path) {
        if (flags & 1) throw new Error('El archivo Excel está protegido con contraseña.');
        if (compressedSize === 0xffffffff || uncompressedSize === 0xffffffff || localOffset === 0xffffffff) {
          throw new Error('Este archivo Excel usa una variante ZIP que no es compatible.');
        }
        if (uncompressedSize > 50 * 1024 * 1024) {
          throw new Error('Una hoja del archivo Excel supera el límite de 50 MB descomprimidos.');
        }
        var localNameLength = view.getUint16(localOffset + 26, true);
        var localExtraLength = view.getUint16(localOffset + 28, true);
        var dataOffset = localOffset + 30 + localNameLength + localExtraLength;
        var compressed = bytes.slice(dataOffset, dataOffset + compressedSize);
        if (method === 0) return compressed;
        if (method !== 8 || typeof DecompressionStream !== 'function') {
          throw new Error('El navegador no puede descomprimir este archivo Excel.');
        }
        var stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        return new Response(stream).arrayBuffer();
      }
      directoryCursor += 46 + fileNameLength + extraLength + commentLength;
    }
    return null;
  }

  function parseXml(text, label) {
    if (/<!DOCTYPE|<!ENTITY/i.test(text)) {
      throw new Error('El archivo Excel contiene declaraciones XML no permitidas (' + label + ').');
    }
    var documentNode = new DOMParser().parseFromString(text, 'application/xml');
    if (documentNode.getElementsByTagName('parsererror').length) {
      throw new Error('El archivo Excel contiene XML no válido (' + label + ').');
    }
    return documentNode;
  }

  function xmlText(element, localName, namespace) {
    return Array.from(element.getElementsByTagNameNS(namespace, localName))
      .map(function (node) { return node.textContent || ''; }).join('');
  }

  function spreadsheetColumnIndex(reference) {
    var letters = String(reference || '').match(/^[A-Z]+/i);
    if (!letters) return -1;
    return letters[0].toUpperCase().split('').reduce(function (index, letter) {
      return index * 26 + letter.charCodeAt(0) - 64;
    }, 0) - 1;
  }

  async function parseXlsxFile(file) {
    var bytes = await file.arrayBuffer();
    var mainNamespace = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
    var relationshipNamespace = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
    var workbookBuffer = await readZipEntry(bytes, 'xl/workbook.xml');
    var relationshipsBuffer = await readZipEntry(bytes, 'xl/_rels/workbook.xml.rels');
    if (!workbookBuffer || !relationshipsBuffer) throw new Error('El archivo no contiene un libro Excel compatible.');
    var workbook = parseXml(new TextDecoder().decode(workbookBuffer), 'libro');
    var relationships = parseXml(new TextDecoder().decode(relationshipsBuffer), 'relaciones');
    var sharedStrings = [];
    var sharedBuffer = await readZipEntry(bytes, 'xl/sharedStrings.xml');
    if (sharedBuffer) {
      var sharedXml = parseXml(new TextDecoder().decode(sharedBuffer), 'cadenas');
      sharedStrings = Array.from(sharedXml.getElementsByTagNameNS(mainNamespace, 'si')).map(function (item) {
        return xmlText(item, 't', mainNamespace);
      });
    }

    var relationshipTargets = {};
    Array.from(relationships.getElementsByTagNameNS('http://schemas.openxmlformats.org/package/2006/relationships', 'Relationship'))
      .forEach(function (item) {
        relationshipTargets[item.getAttribute('Id')] = item.getAttribute('Target');
      });
    var workbookSheets = Array.from(workbook.getElementsByTagNameNS(mainNamespace, 'sheet'));
    var tables = [];
    for (var sheetIndex = 0; sheetIndex < workbookSheets.length; sheetIndex += 1) {
      var sheet = workbookSheets[sheetIndex];
      var relationshipId = sheet.getAttributeNS(relationshipNamespace, 'id') || sheet.getAttribute('r:id');
      var target = relationshipTargets[relationshipId];
      if (!target) continue;
      var sheetPath = normalizeZipPath(target.charAt(0) === '/' ? target.slice(1) : 'xl/' + target);
      var sheetBuffer = await readZipEntry(bytes, sheetPath);
      if (!sheetBuffer) continue;
      var sheetXml = parseXml(new TextDecoder().decode(sheetBuffer), sheet.getAttribute('name'));
      var xmlRows = Array.from(sheetXml.getElementsByTagNameNS(mainNamespace, 'sheetData')[0]
        ? sheetXml.getElementsByTagNameNS(mainNamespace, 'sheetData')[0].getElementsByTagNameNS(mainNamespace, 'row')
        : []);
      var rows = xmlRows.map(function (xmlRow) {
        var row = [];
        var cells = Array.from(xmlRow.getElementsByTagNameNS(mainNamespace, 'c'));
        cells.forEach(function (cell, cellPosition) {
          var columnIndex = spreadsheetColumnIndex(cell.getAttribute('r'));
          if (columnIndex < 0) columnIndex = cellPosition;
          var cellType = cell.getAttribute('t');
          var valueNode = cell.getElementsByTagNameNS(mainNamespace, 'v')[0];
          var value = valueNode ? valueNode.textContent : '';
          if (cellType === 's') value = sharedStrings[Number(value)] || '';
          else if (cellType === 'inlineStr') value = xmlText(cell, 't', mainNamespace);
          else if (cellType === 'b') value = value === '1' ? 1 : 0;
          else if (cellType !== 'str' && value !== '' && !isNaN(Number(value))) value = Number(value);
          row[columnIndex] = value;
        });
        return row.map(function (value) { return value == null ? '' : value; });
      });
      tables.push({ name: sheet.getAttribute('name') || 'Hoja ' + (sheetIndex + 1), rows: rows });
    }
    return tables;
  }

  function importRecordsFromJson(value, fileName) {
    if (Array.isArray(value)) {
      if (!value.length) return [];
      if (Array.isArray(value[0])) return [{ name: fileName, rows: value }];
      if (value[0] && typeof value[0] === 'object') return [{ name: fileName, records: value }];
      throw new Error('El JSON debe contener filas con encabezados o registros.');
    }
    if (!value || typeof value !== 'object') throw new Error('El archivo JSON no contiene registros.');
    var tables = [];
    Object.keys(value).forEach(function (key) {
      if (Array.isArray(value[key])) tables.push({ name: key, records: value[key] });
    });
    if (!tables.length && Array.isArray(value.records)) {
      tables.push({ name: value.dataset || value.sheet || fileName, records: value.records });
    }
    if (!tables.length) throw new Error('El JSON debe contener una lista de registros o tablas por nombre.');
    return tables;
  }

  async function parseImportFile(file) {
    if (!file || file.size > 25 * 1024 * 1024) {
      throw new Error('El archivo supera el límite de 25 MB.');
    }
    var extension = String(file.name).split('.').pop().toLowerCase();
    if (extension === 'xlsx' || extension === 'xlsm') {
      var excelTables = await parseXlsxFile(file);
      var sourceName = file.name.replace(/\.[^.]+$/, '');
      excelTables.forEach(function (table) { table.sourceName = sourceName; });
      return excelTables;
    }
    if (extension === 'csv' || extension === 'tsv' || extension === 'txt') {
      var textBuffer = await file.arrayBuffer();
      var textDecoder = new TextDecoder('utf-8');
      var text = textDecoder.decode(textBuffer);
      if (text.indexOf('\uFFFD') !== -1) text = new TextDecoder('windows-1252').decode(textBuffer);
      var rows = delimitedRows(text);
      return [{ name: file.name.replace(/\.[^.]+$/, ''), rows: rows }];
    }
    if (extension === 'json') {
      var text = (await file.text()).replace(/^\uFEFF/, '');
      var value;
      try {
        value = JSON.parse(text);
      } catch (error) {
        throw new Error('El archivo JSON tiene sintaxis no válida.');
      }
      return importRecordsFromJson(value, file.name.replace(/\.[^.]+$/, ''));
    }
    if (extension === 'xls') {
      throw new Error('El formato Excel .xls antiguo no se puede leer. Guarda el libro como .xlsx o CSV e inténtalo de nuevo.');
    }
    throw new Error('Formato no compatible. Usa Excel .xlsx, CSV, TSV, TXT delimitado o JSON.');
  }

  function importIdentity(record, dataset) {
    var keys = dataset === 'inventarios'
      ? ['inventario', 'claveInventario', 'numeroInventario', 'id']
      : dataset === 'usuariosCIC'
        ? ['employeeNumber', 'numeroEmpleado', 'numEmpleado', 'idUsuario', 'id']
        : ['id', 'clave', 'name', 'nombre'];
    for (var index = 0; index < keys.length; index += 1) {
      var value = record[keys[index]];
      if (value !== undefined && value !== null && String(value).trim()) return normalizeImportName(value);
    }
    return '';
  }

  function importDatasetsMatch(first, second) {
    if (!first || !second || typeof first !== 'object' || typeof second !== 'object' ||
        Array.isArray(first) || Array.isArray(second)) return false;
    var firstKeys = Object.keys(first).sort();
    var secondKeys = Object.keys(second).sort();
    if (JSON.stringify(firstKeys) !== JSON.stringify(secondKeys)) return false;
    return firstKeys.every(function (dataset) {
      return importRecordCollectionsMatch(first[dataset], second[dataset]);
    });
  }

  function normalizedImportComparisonValue(value) {
    if (Array.isArray(value)) {
      return {
        type: 'array',
        values: value.map(normalizedImportComparisonValue)
      };
    }
    if (typeof value === 'string') {
      return value.normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
    }
    if (!value || typeof value !== 'object') return value;
    var entries = Object.keys(value).map(function (key) {
      return [normalizeImportName(key), normalizedImportComparisonValue(value[key])];
    }).sort(function (firstEntry, secondEntry) {
      var firstValue = JSON.stringify(firstEntry);
      var secondValue = JSON.stringify(secondEntry);
      return firstValue < secondValue ? -1 : firstValue > secondValue ? 1 : 0;
    });
    return { type: 'object', entries: entries };
  }

  function importRecordFingerprint(record) {
    return JSON.stringify(normalizedImportComparisonValue(record));
  }

  function importRecordCollectionsMatch(first, second) {
    if (!Array.isArray(first) || !Array.isArray(second) || first.length !== second.length) return false;
    var firstFingerprints = first.map(importRecordFingerprint).sort();
    var secondFingerprints = second.map(importRecordFingerprint).sort();
    return JSON.stringify(firstFingerprints) === JSON.stringify(secondFingerprints);
  }

  function importPendingTablesMatch(first, second) {
    function tableFingerprint(table) {
      if (!table || typeof table !== 'object' || !Array.isArray(table.rows)) {
        return importRecordFingerprint(table);
      }
      var normalizedTable = Object.assign({}, table, {
        rows: table.rows.map(importRecordFingerprint).sort()
      });
      return importRecordFingerprint(normalizedTable);
    }
    if (!Array.isArray(first) || !Array.isArray(second) || first.length !== second.length) return false;
    var firstFingerprints = first.map(tableFingerprint).sort();
    var secondFingerprints = second.map(tableFingerprint).sort();
    return JSON.stringify(firstFingerprints) === JSON.stringify(secondFingerprints);
  }

  function mergeImportedRecords(existingRecords, importedRecords, dataset) {
    var merged = [];
    var recordIndexes = new Map();
    var allRecords = existingRecords.filter(function (record) {
      return record && typeof record === 'object';
    }).concat(importedRecords);
    allRecords.forEach(function (record) {
      if (!record || typeof record !== 'object') return;
      var identity = importIdentity(record, dataset);
      var mergeKey = identity
        ? 'identity:' + identity
        : 'record:' + importRecordFingerprint(record);
      if (!recordIndexes.has(mergeKey)) {
        recordIndexes.set(mergeKey, merged.length);
        merged.push(Object.assign({}, record));
        return;
      }
      var matchIndex = recordIndexes.get(mergeKey);
      merged[matchIndex] = Object.assign({}, merged[matchIndex], record);
    });
    return merged;
  }

  async function importDatabaseFile(file, options) {
    var database = root.APP_DATABASE;
    if (!database || typeof database !== 'object') throw new Error('No se encontró la base de datos de esta página.');
    var expectedArchiveValue = root.localStorage.getItem(importedDatabaseStorageKey);
    var tables = await parseImportFile(file);
    var archive = readImportArchive();
    var previousArchiveLegacy = expectedArchiveValue !== null &&
      JSON.parse(expectedArchiveValue).version !== 2;
    var hadImportedBrands = importArchiveHasDataset(archive, 'marcas');
    var isExcel = /\.(xlsx|xlsm)$/i.test(file.name);
    var datasets = {};
    var importedCount = 0;
    var duplicateRecordCount = 0;
    var skippedRecordCount = 0;
    var unmappedHeaders = [];
    var unprocessedTables = [];
    var processedTableNames = [];
    tables.forEach(function (table) {
      var tableName = String(table.name || 'Hoja sin nombre');
      if (processedTableNames.indexOf(tableName) === -1) processedTableNames.push(tableName);
      var result = recordsFromImportTable(table, database);
      if (!result) {
        var unrecognizedRows = tableRowsForImport(table).filter(function (row) {
          return Array.isArray(row) && row.some(function (value) { return value !== '' && value != null; });
        });
        if (unrecognizedRows.length) {
          unprocessedTables.push(pendingImportTable(
            table,
            unrecognizedRows,
            'No se reconocieron los encabezados de esta hoja.',
            unrecognizedRows.length
          ));
        }
        return;
      }
      var key = result.dataset;
      skippedRecordCount += result.skippedRecordCount || 0;
      if (result.unprocessedRows && result.unprocessedRows.length) {
        unprocessedTables.push(pendingImportTable(
          table,
          [result.headerRow].concat(result.unprocessedRows),
          'Hay filas sin una clave de registro requerida.',
          result.unprocessedRows.length
        ));
      }
      (result.unmappedHeaders || []).forEach(function (header) {
        if (unmappedHeaders.indexOf(header) === -1) unmappedHeaders.push(header);
      });
      var existingRecords = Array.isArray(datasets[key]) ? datasets[key] : [];
      var mergedRecords = mergeImportedRecords(existingRecords, result.records, key);
      duplicateRecordCount += existingRecords.length + result.records.length - mergedRecords.length;
      datasets[key] = mergedRecords;
      importedCount += result.records.length;
    });
    if (!importedCount && !unprocessedTables.length) {
      throw new Error('No reconocí tablas de la base de datos. Usa nombres de hojas y encabezados compatibles (por ejemplo Inventario, Marca, Modelo o Sistemas).');
    }

    var newRecordsByDataset = {};
    var existingRecordsByDataset = {};
    Object.keys(datasets).forEach(function (dataset) {
      var currentRecords = Array.isArray(database[dataset]) ? database[dataset] : [];
      var newCount = 0;
      var existingCount = 0;
      datasets[dataset].forEach(function (record) {
        var identity = importIdentity(record, dataset);
        var alreadyExists = currentRecords.some(function (currentRecord) {
          if (!currentRecord || typeof currentRecord !== 'object') return false;
          if (identity) return importIdentity(currentRecord, dataset) === identity;
          return importRecordFingerprint(currentRecord) === importRecordFingerprint(record);
        });
        if (alreadyExists) existingCount += 1;
        else newCount += 1;
      });
      newRecordsByDataset[dataset] = newCount;
      existingRecordsByDataset[dataset] = existingCount;
    });

    if (isExcel && options && options.skipDuplicateExcel) {
      var duplicate = archive.files.some(function (existingFile) {
        return importDatasetsMatch(existingFile.datasets, datasets) &&
          importPendingTablesMatch(existingFile.unprocessedTables || [], unprocessedTables);
      });
      if (duplicate) return { duplicate: true, datasets: {}, skippedRecordCount: skippedRecordCount };
    }

    var existingFiles = archive.files.filter(function (existingFile) {
      return existingFile.name === file.name;
    });
    var previousFiles = existingFiles.map(function (existingFile) {
      return {
        index: archive.files.indexOf(existingFile),
        file: cloneImportValue(existingFile)
      };
    });
    if (existingFiles.length) {
      var mergedDatasets = {};
      existingFiles.forEach(function (existingFile) {
        Object.keys(existingFile.datasets).forEach(function (dataset) {
          if (!Array.isArray(existingFile.datasets[dataset])) return;
          var existingRecords = Array.isArray(mergedDatasets[dataset]) ? mergedDatasets[dataset] : [];
          mergedDatasets[dataset] = mergeImportedRecords(
            existingRecords,
            existingFile.datasets[dataset],
            dataset
          );
        });
      });
      Object.keys(datasets).forEach(function (dataset) {
        var existingRecords = Array.isArray(mergedDatasets[dataset]) ? mergedDatasets[dataset] : [];
        mergedDatasets[dataset] = mergeImportedRecords(existingRecords, datasets[dataset], dataset);
      });
      datasets = mergedDatasets;

      var currentTableNames = new Set(processedTableNames);
      var priorUnprocessedTables = [];
      existingFiles.forEach(function (existingFile) {
        (Array.isArray(existingFile.unprocessedTables) ? existingFile.unprocessedTables : []).forEach(function (table) {
          if (!currentTableNames.has(table.name)) priorUnprocessedTables.push(table);
        });
      });
      unprocessedTables = priorUnprocessedTables.concat(unprocessedTables);
    }

    archive.files = archive.files.filter(function (existingFile) {
      return existingFile.name !== file.name;
    });
    var importedFile = {
      id: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10),
      name: file.name,
      size: Number(file.size) || 0,
      importedAt: new Date().toISOString(),
      duplicateRecordCount: duplicateRecordCount,
      datasets: datasets,
      unprocessedTables: unprocessedTables
    };
    archive.files.push(importedFile);
    var uniqueRecordCount = Object.keys(newRecordsByDataset).reduce(function (count, dataset) {
      return count + newRecordsByDataset[dataset] + existingRecordsByDataset[dataset];
    }, 0);
    var prepared = {
      count: uniqueRecordCount,
      newRecordsByDataset: newRecordsByDataset,
      existingRecordsByDataset: existingRecordsByDataset,
      duplicateRecordCount: duplicateRecordCount,
      preservedExistingFile: existingFiles.length > 0,
      skippedRecordCount: skippedRecordCount,
      unmappedHeaders: unmappedHeaders,
      unprocessedTables: unprocessedTables,
      archive: archive,
      importedFile: importedFile,
      expectedArchiveValue: expectedArchiveValue,
      previousArchiveMissing: expectedArchiveValue === null,
      previousArchiveLegacy: previousArchiveLegacy,
      previousFiles: previousFiles,
      persistBrands: hadImportedBrands || importArchiveHasDataset(archive, 'marcas')
    };
    return options && options.previewOnly ? prepared : commitPreparedImport(prepared);
  }

  function commitPreparedImport(prepared) {
    if (root.localStorage.getItem(importedDatabaseStorageKey) !== prepared.expectedArchiveValue) {
      throw new Error('Los datos cambiaron mientras revisabas la vista previa. Vuelve a seleccionar el archivo para validar la versión actual.');
    }
    persistImportArchiveChange(prepared.archive, {
      version: 1,
      mode: demoMode ? 'demo' : 'real',
      action: 'import',
      fileId: prepared.importedFile.id,
      fileName: prepared.importedFile.name,
      previousFiles: prepared.previousFiles,
      previousArchiveMissing: prepared.previousArchiveMissing,
      previousArchiveLegacy: prepared.previousArchiveLegacy,
      createdAt: new Date().toISOString()
    }, prepared.persistBrands);
    return prepared;
  }

  function enhanceSessionActivity() {
    var statusButtons = Array.from(root.document.querySelectorAll('.sidebar-footer button')).filter(function (button) {
      return normalize(button.textContent) === 'sesion activa';
    });
    if (!statusButtons.length) return;

    var style = root.document.createElement('style');
    style.textContent = [
      '.sidebar-footer button.session-status-inactive{border-color:transparent!important;background:linear-gradient(180deg,rgba(250,204,21,.2),rgba(234,179,8,.08))!important;color:#fef3c7!important;box-shadow:none!important}',
      '.sidebar-footer button.session-status-inactive:hover{background:linear-gradient(180deg,rgba(250,204,21,.28),rgba(234,179,8,.12))!important}'
    ].join('');
    root.document.head.appendChild(style);

    var idleTimer;
    var idleTimeout = 60000;

    function setActive(active) {
      statusButtons.forEach(function (button) {
        button.textContent = active ? 'Sesión Activa' : 'Sesión Inactiva';
        button.classList.toggle('session-status-inactive', !active);
        button.setAttribute('aria-label', active ? 'Sesión activa' : 'Sesión inactiva');
        button.title = active ? 'Actividad reciente' : 'Sin actividad reciente';
      });
    }

    function registerActivity() {
      setActive(true);
      root.clearTimeout(idleTimer);
      idleTimer = root.setTimeout(function () {
        setActive(false);
      }, idleTimeout);
    }

    ['pointermove', 'pointerdown', 'keydown', 'touchstart', 'scroll'].forEach(function (eventName) {
      root.document.addEventListener(eventName, registerActivity, { passive: true });
    });
    root.document.addEventListener('visibilitychange', function () {
      if (!root.document.hidden) registerActivity();
    });

    registerActivity();
  }

  if (!demoMode) {
    applyStoredDatabaseImports(root.APP_DATABASE);
    root.document.addEventListener('DOMContentLoaded', function () {
      initializeDashboardMenu();
      enhanceStatusLabels();
      enhanceSessionActivity();
    });
    return;
  }

  root.APP_DATABASE_REAL = root.APP_DATABASE;
  root.APP_DATABASE = root.APP_DATABASE_DEMO;

  var storage = root.Storage.prototype;
  if (!storage.__fgjDemoStorage) {
    var originalGetItem = storage.getItem;
    var originalSetItem = storage.setItem;
    var originalRemoveItem = storage.removeItem;
    var originalKey = storage.key;
    var originalClear = storage.clear;

    function demoKey(storageObject, key) {
      var value = String(key);
      return storageObject === root.localStorage
        && root.sessionStorage.getItem('fgj_data_mode') === 'demo'
        && value.indexOf('fgj_') === 0
        ? 'fgj_demo_' + value.slice(4)
        : value;
    }

    storage.getItem = function (key) {
      return originalGetItem.call(this, demoKey(this, key));
    };
    storage.setItem = function (key, value) {
      if (this === root.localStorage && root.APP_DEMO_FILLING && String(key).indexOf('fgj_') === 0) return;
      return originalSetItem.call(this, demoKey(this, key), value);
    };
    storage.removeItem = function (key) {
      return originalRemoveItem.call(this, demoKey(this, key));
    };
    storage.clear = function () {
      if (this !== root.localStorage || root.sessionStorage.getItem('fgj_data_mode') !== 'demo') {
        return originalClear.call(this);
      }
      for (var index = this.length - 1; index >= 0; index -= 1) {
        var key = originalKey.call(this, index);
        if (key && key.indexOf('fgj_demo_') === 0) originalRemoveItem.call(this, key);
      }
    };
    Object.defineProperty(storage, '__fgjDemoStorage', { value: true });
  }

  applyStoredDatabaseImports(root.APP_DATABASE);

  function demoDate(index) {
    var date = new Date(Date.UTC(2026, 10, 14 + index));
    return String(date.getUTCDate()).padStart(2, '0') + '/' +
      String(date.getUTCMonth() + 1).padStart(2, '0') + '/' + date.getUTCFullYear();
  }

  var demoInventories = root.APP_DATABASE_DEMO.inventarios;
  var demoUsers = root.APP_DATABASE_DEMO.usuariosCIC;
  var demoBajas = [];
  var demoEntregas = [];
  var demoRecepciones = [];
  var demoResguardos = [];
  var demoReuso = [];
  var demoExistencias = [];

  demoInventories.forEach(function (item, index) {
    var number = demoNumber(index);
    var user = demoUsers[index % demoUsers.length];
    var folio = 'DEMO-BAJ-2026-' + number;
    demoBajas.push({
      folio: folio,
      estado: index % 2 ? 'nueva' : 'existente',
      values: {
        folio: folio, fecha: demoDate(index), expediente: 'DEMO-EXP-' + number, area: item.area,
        firmante: user.fullName, puesto: user.role, rad: 'DEMO-RAD-' + number,
        subdirector: demoUsers[(index + 1) % demoUsers.length].fullName, auxiliar: 'AUXILIAR DEMO ' + number,
        radAuxiliar: 'DEMO-RAD-AUX-' + number, tipo: index % 2 ? 'Mobiliario' : 'Equipo de Computo',
        inventario: item.inventario, modelo: item.modelo, marca: item.marca,
        causa: 'CAUSA FICTICIA DE BAJA ' + number, documentos: 'DEMO-DOC-' + number, oficio: 'DEMO-OF-' + number
      }
    });

    folio = 'DEMO-ENT-2026-' + number;
    demoEntregas.push({
      folio: folio,
      registro: index % 2 ? 'nueva' : 'existente',
      values: {
        folio: folio, fecha: demoDate(index), unidad: item.area,
        nombre: user.firstName, paterno: user.lastName, materno: user.secondLastName,
        rad: 'DEMO-RAD-' + number, puesto: user.role,
        tipoBien: index % 2 ? 'Mobiliario' : 'Equipamiento Tecnológico',
        modelo: item.modelo, inventario: item.inventario, marca: item.marca,
        descripcion: item.descripcion, recibe: demoUsers[(index + 1) % demoUsers.length].fullName,
        salida: 'DEMO-SAL-' + number
      }
    });

    folio = 'DEMO-REC-2026-' + number;
    demoRecepciones.push({
      folio: folio,
      estado: index % 2 ? 'nuevo' : 'existente',
      values: {
        folio: folio, fecha: demoDate(index), ua: item.area,
        enviaNombre: user.firstName, enviaPaterno: user.lastName, enviaMaterno: user.secondLastName,
        enviaRad: 'DEMO-RAD-' + number, enviaPuesto: user.role,
        recibeNombre: demoUsers[(index + 1) % demoUsers.length].firstName,
        recibePaterno: demoUsers[(index + 1) % demoUsers.length].lastName,
        recibeMaterno: demoUsers[(index + 1) % demoUsers.length].secondLastName,
        recibeRad: 'DEMO-RAD-REC-' + number, recibePuesto: 'CAPTURISTA DEMO ' + number,
        observaciones: 'RECEPCIÓN FICTICIA COMPLETA ' + number,
        tipo: index % 2 ? 'Mobiliario' : 'Equipo de computo',
        inventario: item.inventario, serie: item.serie, condicion: index % 2 ? 'Bueno' : 'En revisión'
      }
    });

    demoResguardos.push({
      inventory: item.inventario, serial: item.serie, brand: item.marca, model: item.modelo,
      status: item.status ? 'ACTIVO' : 'INACTIVO', description: item.descripcion,
      employee: user.employeeNumber, employeeDetails: user.employeeNumber, guardian: user.fullName,
      firstName: user.firstName, paternalName: user.lastName, maternalName: user.secondLastName,
      startDate: '2026-11-14', area: item.area, position: user.role,
      email: user.email, phone: user.phone, rfc: 'DEMO-RFC-' + number,
      network: 'DEMO-RED-' + number, domainUser: 'DEMO\\usuario' + number,
      personType: 'PERSONAL DEMOSTRATIVO ' + number, personFunction: user.role,
      observations: 'RESGUARDO FICTICIO COMPLETO ' + number, savedAt: '2026-11-14T12:00:00.000Z'
    });

    folio = 'DEMO-REU-2026-' + number;
    demoReuso.push({
      folio: folio,
      entrada: index % 2 ? 'nuevo' : 'existente',
      values: {
        lote: 'DEMO-LOTE-' + number, modelo: item.modelo, marca: item.marca,
        descripcion: item.descripcion, fecha: demoDate(index), plazo: String(12 + index % 24),
        tipoLote: index % 2 ? 'Donacion' : 'Re-uso',
        observaciones: 'LOTE DE RE-ÚSO FICTICIO ' + number
      }
    });

    demoExistencias.push({
      lote: 'DEMO-LOTE-EXI-' + number, modelo: item.modelo, marca: item.marca,
      tipoLote: index % 2 ? 'Bien usado' : 'Bien nuevo', descripcion: item.descripcion,
      garantia: demoDate(index + 365), plazo: String(12 + index % 24)
    });
  });

  var demoRecords = {
    fgj_login_users: { demo: 'demo2026' },
    fgj_marcas: root.APP_DATABASE_DEMO.marcas,
    fgj_usuarios_cic: root.APP_DATABASE_DEMO.usuariosCIC,
    fgj_bajas_inventario: demoBajas,
    fgj_entregas_ua: demoEntregas,
    fgj_recepciones_ssiu: demoRecepciones,
    fgj_resguardos_bienes: demoResguardos,
    fgj_entrada_bienes_reuso: demoReuso,
    fgj_entrada_bienes_existencias: {
      values: [
        'DEMO-EXI-2026-001', 'DEMO-CON-2026-001', '2026-11-14', 'Compra', '50000',
        'PROVEEDOR DEMOSTRATIVO 001', demoUsers[0].firstName, demoUsers[0].lastName,
        demoUsers[0].secondLastName, demoUsers[0].phone, demoUsers[0].email,
        'CONTACTO FICTICIO COMPLETO PARA PRESENTACIÓN',
        'DEMO-LOTE-EXI-001', demoInventories[0].modelo, demoInventories[0].marca,
        'Bien nuevo', demoInventories[0].descripcion, '2027-11-14', '12'
      ],
      origen: 'nuevo',
      goods: demoExistencias,
      updatedAt: '2026-11-14T12:00:00.000Z'
    }
  };

  function mergeDemoValue(seedValue, storedValue) {
    if (Array.isArray(seedValue) && Array.isArray(storedValue)) {
      var seedHasRecords = seedValue.some(function (value) { return value && typeof value === 'object'; });
      var storedHasRecords = storedValue.some(function (value) { return value && typeof value === 'object'; });
      if (!seedHasRecords && !storedHasRecords) {
        if (seedValue.length !== storedValue.length) return seedValue;
        return seedValue.map(function (value, index) {
          return storedValue[index] === '' || storedValue[index] == null ? value : storedValue[index];
        });
      }
      var records = seedValue.slice();
      storedValue.forEach(function (storedRecord) {
        var storedValues = storedRecord && storedRecord.values;
        var storedKey = storedRecord && (storedRecord.folio || storedRecord.inventory || storedRecord.lote ||
          storedRecord.employeeNumber || storedRecord.id ||
          (storedValues && (storedValues.folio || storedValues.lote)));
        var matchIndex = storedKey ? records.findIndex(function (record) {
          var values = record && record.values;
          var key = record && (record.folio || record.inventory || record.lote ||
            record.employeeNumber || record.id || (values && (values.folio || values.lote)));
          return key === storedKey;
        }) : -1;
        if (matchIndex === -1) {
          records.push(storedRecord);
          return;
        }
        records[matchIndex] = mergeDemoValue(records[matchIndex], storedRecord);
      });
      return records;
    }
    if (seedValue && storedValue && typeof seedValue === 'object' && typeof storedValue === 'object') {
      var merged = Array.isArray(seedValue) ? seedValue.slice() : Object.assign({}, seedValue);
      Object.keys(storedValue).forEach(function (key) {
        if (Object.prototype.hasOwnProperty.call(seedValue, key)) {
          merged[key] = mergeDemoValue(seedValue[key], storedValue[key]);
        } else if (storedValue[key] !== '' && storedValue[key] != null) {
          merged[key] = storedValue[key];
        }
      });
      return merged;
    }
    return storedValue === '' || storedValue == null ? seedValue : storedValue;
  }

  Object.keys(demoRecords).forEach(function (key) {
    var stored = root.localStorage.getItem(key);
    if (stored === null) {
      root.localStorage.setItem(key, JSON.stringify(demoRecords[key]));
      return;
    }
    var merged = mergeDemoValue(demoRecords[key], JSON.parse(stored));
    if (key === 'fgj_resguardos_bienes' && Array.isArray(merged)) {
      merged.forEach(function (record) {
        var dateMatch = record && /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(record.startDate || '');
        if (dateMatch) record.startDate = dateMatch[3] + '-' + dateMatch[2] + '-' + dateMatch[1];
        if (record && record.inventory === 'DEMO-INV-2026-001') {
          if (record.personType === 'Servidor público') record.personType = 'PERSONAL DEMOSTRATIVO 001';
          if (record.personFunction === 'Usuario') record.personFunction = 'USUARIO DEMO';
        }
      });
    }
    if (key === 'fgj_entregas_ua' && Array.isArray(merged)) {
      merged.forEach(function (record) {
        var match = record && /^DEMO-ENT-2026-(\d+)$/.exec(record.folio || '');
        if (match && record.values &&
            ['Equipo de cómputo', 'Equipo de cómputo DEMO', 'Material de consumo DEMO'].indexOf(record.values.tipoBien) !== -1) {
          record.values.tipoBien = Number(match[1]) % 2 ? 'Mobiliario' : 'Equipamiento Tecnológico';
        }
      });
    }
    if (key === 'fgj_recepciones_ssiu' && Array.isArray(merged)) {
      merged.forEach(function (record) {
        var match = record && /^DEMO-REC-2026-(\d+)$/.exec(record.folio || '');
        if (match && record.values &&
            ['Equipo de cómputo', 'Equipo de computo', 'Equipo de cómputo DEMO', 'Material de consumo DEMO'].indexOf(record.values.tipo) !== -1) {
          record.values.tipo = Number(match[1]) % 2 ? 'Mobiliario' : 'Equipo de computo';
        }
      });
    }
    if (key === 'fgj_entrada_bienes_reuso' && Array.isArray(merged)) {
      merged.forEach(function (record) {
        if (record && record.values && record.values.tipoLote === 'Equipo de cómputo') {
          record.values.tipoLote = 'Re-uso';
        }
      });
    }
    root.localStorage.setItem(key, JSON.stringify(merged));
  });

  var demoSuggestions = {
    inventario: root.APP_DATABASE_DEMO.inventarios.map(function (item) { return item.inventario; }),
    serie: root.APP_DATABASE_DEMO.inventarios.map(function (item) { return item.serie; }),
    marca: root.APP_DATABASE_DEMO.marcas.map(function (item) { return item.name; }),
    modelo: root.APP_DATABASE_DEMO.modelos.map(function (item) { return item.name; }),
    empleado: root.APP_DATABASE_DEMO.usuariosCIC.map(function (item) { return item.employeeNumber; }).concat('DEMO-EMP-004'),
    persona: root.APP_DATABASE_DEMO.usuariosCIC.map(function (item) { return item.fullName; }),
    unidad: root.APP_DATABASE_DEMO.unidades.map(function (item) { return item.name; }),
    inmueble: root.APP_DATABASE_DEMO.inmuebles.map(function (item) { return item.name; }),
    enlace: root.APP_DATABASE_DEMO.enlaces.map(function (item) { return item.name; }),
    folio: demoBajas.map(function (item) { return item.folio; }),
    lote: demoReuso.map(function (item) { return item.values.lote; })
  };

  function normalize(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase();
  }

  function getFieldText(field) {
    var label = field.id && root.document.querySelector('label[for="' + field.id + '"]');
    var parentLabel = field.closest('label');
    return normalize([
      field.id, field.name, field.placeholder,
      label && label.textContent, parentLabel && parentLabel.textContent,
      field.getAttribute('aria-label')
    ].join(' '));
  }

  function getSuggestionSeed(field) {
    var text = getFieldText(field);
    if (/sub\s+dir(?:\.|\s)|subdirector(?!a)/.test(text)) return demoSuggestions.persona;
    if (/lote/.test(text)) return demoSuggestions.lote;
    if (/folio/.test(text)) return demoSuggestions.folio;
    if (/descripcion|detalle/.test(text)) return root.APP_DATABASE_DEMO.inventarios.map(function (item) { return item.descripcion; });
    if (!/sub\s+dir(?:\.|\s)|subdirector(?!a)/.test(text) && /inventario|cve.*bien|clave.*bien|codigo.*bien|codigo tipo/.test(text)) return demoSuggestions.inventario;
    if (/serie/.test(text)) return demoSuggestions.serie;
    if (/marca/.test(text)) return demoSuggestions.marca;
    if (/modelo/.test(text)) return demoSuggestions.modelo;
    if (/numero.*empleado|num.*empleado|empleado/.test(text)) return demoSuggestions.empleado;
    if (/correo|email|e-mail/.test(text)) return root.APP_DATABASE_DEMO.usuariosCIC.map(function (item) { return item.email; });
    if (/ip asignada|direccion ip/.test(text)) return root.APP_DATABASE_DEMO.inventarios.map(function (item) { return item.ip; });
    if (/telefono|tel contacto/.test(text)) return root.APP_DATABASE_DEMO.usuariosCIC.map(function (item) { return item.phone; });
    if (/unidad administrativa|\bua\b|\bunidad\b/.test(text)) return demoSuggestions.unidad;
    if (/inmueble|edificio|domicilio/.test(text)) return demoSuggestions.inmueble;
    if (/enlace/.test(text)) return demoSuggestions.enlace;
    if (/apellido.*materno|materno/.test(text)) return ['Uno', 'Dos', 'Tres'];
    if (/apellido|paterno/.test(text)) return ['Ejemplo', 'Muestra', 'Ficticio'];
    if (/nombre completo|nombre.*resguardante|nombre.*firmante/.test(text)) {
      return root.APP_DATABASE_DEMO.usuariosCIC.map(function (item) { return item.fullName; });
    }
    if (/nombre/.test(text) && !/recibe|envia|dirigido|solicita|responsable|firmante/.test(text)) {
      return root.APP_DATABASE_DEMO.usuariosCIC.map(function (item) { return item.firstName; });
    }
    if (/rad/.test(text)) return ['DEMO-RAD-001', 'DEMO-RAD-002'];
    if (/nombre|responsable|resguardante|firmante|recibe|envia|dirigido|solicita/.test(text)) {
      return root.APP_DATABASE_DEMO.usuariosCIC.map(function (item) { return item.fullName; });
    }
    if (/area|adscripcion/.test(text)) return root.APP_DATABASE_DEMO.unidades.map(function (item) { return item.name; });
    if (/puesto|cargo|rol/.test(text)) return ['USUARIO DEMO', 'CAPTURISTA DEMO', 'RESPONSABLE DEMO'];
    if (/observacion|causa|descripcion|documento|oficio|expediente/.test(text)) {
      return ['REGISTRO FICTICIO PARA PRESENTACIÓN', 'EQUIPO DEMOSTRATIVO EN BUEN ESTADO', 'EJEMPLO DE CAPTURA DEMO'];
    }
    if (/password|contrasena/.test(text)) return ['Demo-2026!'];
    return ['DEMO-DATO-001', 'DEMO-DATO-002', 'DEMO-DATO-003'];
  }

  function makeFiftyOptions(values, prefix) {
    var options = [];
    (values || []).forEach(function (value) {
      if (value != null && value !== '' && options.indexOf(String(value)) === -1 && options.length < 50) {
        options.push(String(value));
      }
    });
    for (var index = 0; options.length < 50; index += 1) {
      options.push(prefix + demoNumber(index));
    }
    return options.slice(0, 50);
  }

  function getSuggestions(field) {
    var text = getFieldText(field);
    if (field.type === 'date') {
      return makeFiftyOptions(root.APP_DATABASE_DEMO.inventarios.map(function (item) { return item.fecha; }), '2026-');
    }
    if (field.type === 'number') {
      return Array.from({ length: 50 }, function (_, index) { return String(index + 1); });
    }
    if (field.type === 'password') {
      return Array.from({ length: 50 }, function (_, index) { return 'Demo-2026-' + demoNumber(index) + '!'; });
    }
    var path = root.location.pathname.toLowerCase();
    if (/folio/.test(text)) {
      if (path.endsWith('bajadeinventario.html')) return demoBajas.map(function (item) { return item.folio; });
      if (path.endsWith('entregaaua.html')) return demoEntregas.map(function (item) { return item.folio; });
      if (path.endsWith('recepcionssiu.html')) return demoRecepciones.map(function (item) { return item.folio; });
      if (path.endsWith('entradadebienesaexistencias.html')) {
        return Array.from({ length: 50 }, function (_, index) { return 'DEMO-EXI-2026-' + demoNumber(index); });
      }
      if (path.endsWith('cambioetiquetasporgarantia.html')) {
        return Array.from({ length: 50 }, function (_, index) { return 'DEMO-CAM-2026-' + demoNumber(index); });
      }
    }
    if (/lote/.test(text) && path.endsWith('entradadebienesaexistencias.html')) {
      return demoExistencias.map(function (item) { return item.lote; });
    }
    var values = getSuggestionSeed(field);
    if (!values.length) return values;
    return makeFiftyOptions(values, 'DEMO-' + (field.id || 'DATO').toUpperCase() + '-');
  }

  function getSelectChoices(field) {
    var text = getFieldText(field);
    var path = root.location.pathname.toLowerCase();
    if (path.endsWith('consultapormodelototal.html')) return [];
    if ((path.endsWith('entregaaua.html') && field.id === 'tipoBien') ||
        (path.endsWith('recepcionssiu.html') && field.id === 'tipo')) return [];
    if (path.endsWith('entradadebienesaexistencias.html') && field.id === 'tipoLote') {
      return Array.from(new Set(demoExistencias.map(function (item) { return item.tipoLote; }))).map(function (value) {
        return { value: value, label: value };
      });
    }
    if (path.endsWith('enlace.html') && field.tagName === 'SELECT') {
      var pageSelects = Array.from(root.document.querySelectorAll('main select'));
      var selectIndex = pageSelects.indexOf(field);
      if (selectIndex === 0) return [];
      if (selectIndex === 1) {
        return root.APP_DATABASE_DEMO.unidades.map(function (item) { return { value: item.name, label: item.name }; });
      }
      if (selectIndex === 2) {
        return root.APP_DATABASE_DEMO.usuariosCIC.map(function (item) { return { value: item.fullName, label: item.fullName }; });
      }
    }
    if (path.endsWith('modelo.html') && field.id === 'nombreInventarioField') {
      return root.APP_DATABASE_DEMO.inventarios.map(function (item) {
        return { value: item.descripcion, label: item.descripcion };
      });
    }
    if (field.id === 'codigo' || /inventario anterior/.test(text) ||
        field.id === 'tipoInventario' || field.id === 'tipoAdquisicion' ||
        ['fechaFiltro', 'bienes', 'datosTecnicos', 'tiposBien', 'areaFisica', 'reporte', 'detalle'].indexOf(field.id) !== -1) return [];
    if (/status|estatus|estado|registro|origen/.test(text)) return [];
    if (field.id === 'area' && root.location.pathname.toLowerCase().endsWith('bajadeinventario.html')) {
      return root.APP_DATABASE_DEMO.unidades.map(function (item) { return { value: item.name, label: item.name }; });
    }
    if (field.id === 'tipoPersona') {
      return Array.from({ length: 50 }, function (_, index) {
        var value = 'PERSONAL DEMOSTRATIVO ' + demoNumber(index);
        return { value: value, label: value };
      });
    }
    if (field.id === 'funcionPersona') {
      return makeFiftyOptions(root.APP_DATABASE_DEMO.usuariosCIC.map(function (item) { return item.role; }), 'FUNCIÓN DEMO ').map(function (value) {
        return { value: value, label: value };
      });
    }
    if (field.id === 'clase') {
      return root.APP_DATABASE_DEMO.inventarios.map(function (item) { return { value: item.descripcion, label: item.descripcion }; });
    }
    var userCatalog = root.APP_DATABASE_DEMO.catalogosUsuario[field.id];
    if (userCatalog) return userCatalog.map(function (item) { return { value: item.value, label: item.label }; });
    if (!/sub\s+dir(?:\.|\s)|subdirector(?!a)/.test(text) && /inventario|cve.*bien|clave.*bien/.test(text)) {
      return root.APP_DATABASE_DEMO.inventarios.map(function (item) { return { value: item.inventario, label: item.inventario }; });
    }
    if (/modelo/.test(text)) return root.APP_DATABASE_DEMO.modelos.map(function (item) { return { value: item.name, label: item.name }; });
    if (/marca/.test(text)) return root.APP_DATABASE_DEMO.marcas.map(function (item) { return { value: item.name, label: item.name }; });
    if (/unidad administrativa|\bua\b|\bunidad\b/.test(text)) {
      return root.APP_DATABASE_DEMO.unidades.map(function (item) { return { value: item.name, label: item.name }; });
    }
    if (/inmueble|edificio/.test(text)) return root.APP_DATABASE_DEMO.inmuebles.map(function (item) { return { value: item.id, label: item.name }; });
    if (/enlace/.test(text)) return root.APP_DATABASE_DEMO.enlaces.map(function (item) { return { value: item.id, label: item.name }; });
    if (/area|adscripcion/.test(text)) return root.APP_DATABASE_DEMO.unidades.map(function (item) {
      return { value: item.name, label: item.name };
    });
    if (/puesto|cargo|rol/.test(text)) return makeFiftyOptions(
      root.APP_DATABASE_DEMO.usuariosCIC.map(function (item) { return item.role; }),
      'ROL DEMOSTRATIVO '
    ).map(function (value) {
      return { value: value, label: value };
    });
    if (/condicion/.test(text)) return makeFiftyOptions(['Bueno', 'En revisión'], 'CONDICIÓN DEMO ').map(function (value) { return { value: value, label: value }; });
    if (/tipo lote/.test(text)) return makeFiftyOptions(['Bien nuevo', 'Bien usado'], 'BIEN DEMO ').map(function (value) {
      return { value: value, label: value };
    });
    if (/tipo/.test(text)) return makeFiftyOptions(
      root.APP_DATABASE_DEMO.inventarios.map(function (item) { return item.tipoBien; }),
      'TIPO DE BIEN DEMO '
    ).map(function (value) { return { value: value, label: value }; });
    return Array.from({ length: 50 }, function (_, index) {
      var value = 'DEMO-OPCION-' + demoNumber(index);
      return { value: value, label: value };
    });
  }

  function getExampleValue(field, index) {
    var text = getFieldText(field);
    var path = root.location.pathname.toLowerCase();
    var demoInventory = demoRecordAt(root.APP_DATABASE_DEMO.inventarios, activeExampleIndex);
    var demoUser = demoRecordAt(root.APP_DATABASE_DEMO.usuariosCIC, activeExampleIndex);
    var catalogExamples = [
      { page: 'cantidadram.html', key: 'cantidadRAM', description: 'f_desc' },
      { page: 'cantidadramv2.html', key: 'cantidadRAM', code: 'f_clave', description: 'f_desc' },
      { page: 'capacidadhd.html', key: 'capacidadesHD', description: 'f_nombre' },
      { page: 'capacidadhdv2.html', key: 'capacidadesHD', code: 'f_clave', description: 'f_desc' },
      { page: 'cpuprocesador.html', key: 'procesadores', description: 'f_nombre' },
      { page: 'cpuprocesadorv2.html', key: 'procesadores', code: 'f_clave', description: 'f_desc' },
      { page: 'versionmsoffice.html', key: 'office', description: 'f_nombre' },
      { page: 'versionmsofficev2.html', key: 'office', code: 'f_clave', description: 'f_desc' }
    ];
    var catalogExample = catalogExamples.find(function (item) { return path.endsWith(item.page); });
    if (catalogExample) {
      var catalogRecord = demoRecordAt(root.APP_DATABASE_DEMO[catalogExample.key], activeExampleIndex);
      if (field.id === catalogExample.description) return catalogRecord.name;
      if (catalogExample.code && field.id === catalogExample.code) return catalogRecord.clave || catalogRecord.id;
    }
    if (path.endsWith('modelo.html')) {
      var firstModel = demoRecordAt(root.APP_DATABASE_DEMO.modelos, activeExampleIndex);
      var modelInventory = root.APP_DATABASE_DEMO.inventarios.find(function (item) {
        return item.modelo === firstModel.name;
      });
      if (field.id === 'idField') return firstModel.id;
      if (field.id === 'descField' || field.id === 'searchInput') return firstModel.name;
      if (field.id === 'codigoInventarioField') return modelInventory && modelInventory.inventario || '';
      if (field.id === 'descripcionField') return firstModel.descripcion || modelInventory && modelInventory.descripcion || '';
      if (field.id === 'observacionField') return firstModel.observaModelo;
    }
    if (path.endsWith('enlacev2.html')) {
      var firstLink = demoRecordAt(root.APP_DATABASE_DEMO.enlaces, activeExampleIndex);
      var firstLinkUser = demoRecordAt(root.APP_DATABASE_DEMO.usuariosCIC, activeExampleIndex);
      var responsible = demoRecordAt(root.APP_DATABASE_DEMO.usuariosCIC, (activeExampleIndex + 1) % root.APP_DATABASE_DEMO.usuariosCIC.length);
      var linkValues = {
        'clave-enlace': firstLink.id,
        'nombre-enlace': firstLinkUser.firstName,
        'paterno-enlace': firstLinkUser.lastName,
        'materno-enlace': firstLinkUser.secondLastName,
        'red-enlace': 'DEMO\\usuario' + demoNumber(activeExampleIndex),
        'email-enlace': firstLinkUser.email,
        'nombre-resp': responsible.firstName,
        'paterno-resp': responsible.lastName,
        'materno-resp': responsible.secondLastName,
        'red-resp': 'DEMO\\usuario' + demoNumber((activeExampleIndex + 1) % root.APP_DATABASE_DEMO.usuariosCIC.length),
        'email-resp': responsible.email,
        'num-emp-enlace': firstLinkUser.employeeNumber,
        'num-emp-resp': responsible.employeeNumber,
        'puesto-enlace': firstLinkUser.role,
        'puesto-resp': responsible.role
      };
      if (Object.prototype.hasOwnProperty.call(linkValues, field.id)) return linkValues[field.id];
    }
    if (path.endsWith('enlace.html')) {
      var link = demoRecordAt(root.APP_DATABASE_DEMO.enlaces, activeExampleIndex);
      var linkUser = demoRecordAt(root.APP_DATABASE_DEMO.usuariosCIC, activeExampleIndex);
      var responsibleUser = demoRecordAt(root.APP_DATABASE_DEMO.usuariosCIC, (activeExampleIndex + 1) % root.APP_DATABASE_DEMO.usuariosCIC.length);
      var linkInputs = Array.from(root.document.querySelectorAll('main input:not([type="hidden"]):not([type="radio"]):not([type="checkbox"])'));
      var linkValuesByPosition = [
        link.id, linkUser.firstName, linkUser.lastName, linkUser.secondLastName,
        linkUser.email, linkUser.role,
        responsibleUser.lastName + ' ' + responsibleUser.secondLastName,
        responsibleUser.firstName, responsibleUser.lastName, responsibleUser.secondLastName,
        responsibleUser.email, responsibleUser.role
      ];
      var linkInputPosition = linkInputs.indexOf(field);
      if (linkInputPosition !== -1) return linkValuesByPosition[linkInputPosition] || '';
    }
    if (path.endsWith('altabajausuariocic.html') && field.id === 'userSearchInput') {
      return demoUser.employeeNumber;
    }
    if (path.endsWith('codigoinventariov2.html')) {
      if (field.id === 'idTipo') return demoInventory.id;
      if (field.id === 'claveTipo') return demoInventory.inventario;
      if (field.id === 'descTipo') return demoInventory.descripcion;
    }
    if (path.endsWith('codigoinventario.html')) {
      var inventoryInputs = Array.from(root.document.querySelectorAll('main input.filter-input'));
      var inventoryInputPosition = inventoryInputs.indexOf(field);
      if (inventoryInputPosition === 0) return demoInventory.inventario;
      if (inventoryInputPosition === 1) return demoInventory.cveInventarioAnt || demoInventory.inventarioAnterior;
      if (field.id === 'searchInput') return demoInventory.descripcion;
    }
    if (path.endsWith('consultabien.html')) {
      if (field.id === 'numero') {
        return activeExampleIndex % 2 ? demoInventory.inventario : demoInventory.id;
      }
      if (field.id === 'registroAnterior') return demoInventory.cveInventarioAnt;
    }
    if (path.endsWith('marca.html') || path.endsWith('marca-v2.html')) {
      var firstBrand = demoRecordAt(root.APP_DATABASE_DEMO.marcas, activeExampleIndex);
      if (field.id === 'idMarcaInput' || field.id === 'idFieldMar' || field.id === 'idMarca' || field.id === 'cveMarca') return firstBrand.id;
      if (field.id === 'descSearchInput' || field.id === 'descFieldMar' || field.id === 'descMarca' || field.id === 'nombreMarca') return firstBrand.name;
    }
    if (path.endsWith('inmueblev2.html')) {
      var firstBuilding = demoRecordAt(root.APP_DATABASE_DEMO.inmuebles, activeExampleIndex);
      if (field.id === 'f_clave') return firstBuilding.id;
      if (field.id === 'f_nombre') return firstBuilding.name;
      if (field.id === 'f_domicilio') return firstBuilding.domicilio;
      if (field.id === 'f_cp') return firstBuilding.cp;
    }
    if (path.endsWith('versionsisoperativos.html')) {
      var firstSystem = demoRecordAt(root.APP_DATABASE_DEMO.sistemas, activeExampleIndex);
      if (field.id === 'cveSistema') return firstSystem.id;
      if (field.id === 'nombreSistema') return firstSystem.name;
      if (field.id === 'descSistema') return firstSystem.descripcion;
    }
    if (path.endsWith('uav2.html')) {
      var firstUnit = demoRecordAt(root.APP_DATABASE_DEMO.unidades, activeExampleIndex);
      var unitNumber = demoNumber(activeExampleIndex);
      var criteriaRow = field.closest('.criteria-row');
      var criteriaLabel = criteriaRow && criteriaRow.querySelector('span')
        ? criteriaRow.querySelector('span').textContent.trim().toLowerCase()
        : '';
      var criteriaValues = {
        'cveinmuebleua': firstUnit.id + '-INM',
        'clave ua': firstUnit.id,
        'clave agencia': 'DEMO-AGE-' + unitNumber,
        'clave inmueble': firstUnit.inmueble,
        'descrua': firstUnit.name,
        'nomcortoua': 'UA-' + unitNumber,
        'clave ua padre': 'DEMO-UA-000',
        'enlace ua': firstUnit.enlace,
        'clave orden': String(activeExampleIndex + 1)
      };
      if (field.id === 'oficinaUa' || field.id === 'descrUa') return firstUnit.name;
      if (field.id === 'nombreCorto') return 'UA-' + unitNumber;
      if (criteriaLabel && criteriaValues[criteriaLabel]) return criteriaValues[criteriaLabel];
    }
    if (path.endsWith('consultacambiopasswordusuariocic.html')) {
      if (field.id === 'searchInput') return demoUser.employeeNumber;
      if (field.id === 'idUsuario') return demoUser.idUsuario;
    }
    if (path.endsWith('consultadebienesporuaporusuario.html') && field.type === 'date') {
      return String(demoRecordAt(demoResguardos, activeExampleIndex).startDate || '').slice(0, 10);
    }
    if (path.endsWith('inmueble.html')) {
      var building = demoRecordAt(root.APP_DATABASE_DEMO.inmuebles, activeExampleIndex);
      if (field.id === 'idMarca') return building.id;
      if (field.id === 'codigoPostal') return building.cp;
      if (field.id === 'busquedaDomicilio') return building.domicilio;
    }
    if (path.endsWith('versionantivirusv2.html')) {
      var antivirus = demoRecordAt(root.APP_DATABASE_DEMO.antivirus, activeExampleIndex);
      if (field.id === 'idAntivirus') return antivirus.id;
      if (field.id === 'nombreAntivirus') return antivirus.name;
    }
    if (path.endsWith('inicio-sesion.html')) {
      if (field.type === 'password') return 'demo2026';
      if (/usuario|user|cuenta/.test(text)) return 'demo';
    }
    if (/registro anterior/.test(text)) return demoInventory.cveInventarioAnt;
    if (field.id === 'numero' && path.endsWith('consultabien.html')) {
      return demoInventory.inventario;
    }
    if (field.type === 'date') {
      return demoInventory.fecha;
    }
    if (field.type === 'email') return demoUser.email;
    if (field.type === 'tel') return demoUser.phone;
    if (field.type === 'number') return '1';
    var suggestions = getSuggestions(field);
    if (suggestions.length && !/^DEMO-DATO-/.test(suggestions[activeExampleIndex % suggestions.length])) {
      return suggestions[activeExampleIndex % suggestions.length];
    }
    if (/fecha/.test(text)) return demoInventory.fecha;
    if (/nombre/.test(text)) return demoUser.firstName;
    if (/apellido.*materno|materno/.test(text)) return demoUser.secondLastName;
    if (/apellido|paterno/.test(text)) return demoUser.lastName;
    if (/\bstatus\b|estatus|condicion/.test(text)) return isCurrentExampleActive() ? 'ACTIVO' : 'INACTIVO';
    if (/tipo/.test(text)) return demoInventory.tipoBien;
    if (/clave|codigo|cve/.test(text)) return 'DEMO-CAT-' + demoNumber(activeExampleIndex);
    if (/marca/.test(text)) return demoRecordAt(root.APP_DATABASE_DEMO.marcas, activeExampleIndex).name;
    if (/modelo/.test(text)) return demoRecordAt(root.APP_DATABASE_DEMO.modelos, activeExampleIndex).name;
    if (/descripcion|observacion|detalle/.test(text)) return demoInventory.descripcion;
    if (suggestions.length) return suggestions[activeExampleIndex % suggestions.length];
    return 'DEMO-DATO-' + demoNumber(activeExampleIndex);
  }

  function findDemoSearchButton(scope) {
    if (root.location.pathname.toLowerCase().endsWith('enlacev2.html')) {
      return scope.querySelector('.btn-search');
    }
    if (root.location.pathname.toLowerCase().endsWith('enlace.html')) {
      return scope.querySelector('.icon-btn[title="Buscar"]');
    }
    var buttons = Array.from(scope.querySelectorAll('button, input[type="button"], input[type="submit"]'));
    var toolbarSearch = buttons.find(function (button) {
      return button.dataset && button.dataset.action === 'search' && !button.disabled;
    });
    if (toolbarSearch) return toolbarSearch;

    return buttons.find(function (button) {
      if (button.disabled) return false;
      var label = normalize([
        button.textContent, button.id, button.getAttribute('aria-label'),
        button.getAttribute('title'), button.type
      ].join(' '));
      return /\bbuscar\b|\bsearch\b|\bconsultar\b|\bconsulta\b|\bfiltrar\b|\bfilter\b|\bgenerar reporte\b/.test(label);
    }) || null;
  }

  function isCurrentExampleActive() {
    var path = root.location.pathname.toLowerCase();
    var lists = [
      ['cantidadram.html', 'cantidadRAM'], ['cantidadramv2.html', 'cantidadRAM'],
      ['capacidadhd.html', 'capacidadesHD'], ['capacidadhdv2.html', 'capacidadesHD'],
      ['cpuprocesador.html', 'procesadores'], ['cpuprocesadorv2.html', 'procesadores'],
      ['versionmsoffice.html', 'office'], ['versionmsofficev2.html', 'office'],
      ['modelo.html', 'modelos'], ['marca.html', 'marcas'], ['marca-v2.html', 'marcas'],
      ['inmueble.html', 'inmuebles'], ['inmueblev2.html', 'inmuebles'],
      ['enlace.html', 'enlaces'], ['enlacev2.html', 'enlaces'],
      ['versionantivirus.html', 'antivirus'], ['versionantivirusv2.html', 'antivirus'],
      ['versionsisoperativos.html', 'sistemas'], ['versionsisoperativosv2.html', 'sistemas'],
      ['ua.html', 'unidades'], ['uav2.html', 'unidades']
    ];
    var match = lists.find(function (item) { return path.endsWith(item[0]); });
    var records = match
      ? root.APP_DATABASE_DEMO[match[1]]
      : /inventario|consultabien|consultadatostecnicos|consultatotaldebienes|consultadebienes/.test(path)
        ? root.APP_DATABASE_DEMO.inventarios
        : /usuariocic|usuario/.test(path)
          ? root.APP_DATABASE_DEMO.usuariosCIC
          : null;
    if (!records || !records.length) return demoStatus(activeExampleIndex) === 1;
    var value = demoRecordAt(records, activeExampleIndex).status;
    if (value === undefined || value === null || value === '') return demoStatus(activeExampleIndex) === 1;
    return value === true || value === 1 || /^(1|true|activo|alta)$/i.test(String(value));
  }

  function applyDemoSelection(field, options) {
    var path = root.location.pathname.toLowerCase();
    var records = root.APP_DATABASE_DEMO.inventarios;
    var preferredValue = '';

    if (path.endsWith('consultadatostecnicosporua.html')) {
      var technicalInventory = demoRecordAt(records, activeExampleIndex);
      preferredValue = {
        fechaFiltro: activeExampleIndex % 2 ? 'asignacion' : 'alta',
        bienes: isCurrentExampleActive() ? 'activos' : 'todos',
        datosTecnicos: activeExampleIndex % 2 ? 'basicos' : 'todos',
        tiposBien: technicalInventory.tipoInventario === 'instrumental' ? 'equipo' : 'todos',
        areaFisica: 'todas'
      }[field.id] || '';
    } else if (path.endsWith('consultapormodelomarcainventario.html')) {
      var firstInventory = demoRecordAt(records, activeExampleIndex);
      preferredValue = {
        inventario: firstInventory.inventario,
        marca: firstInventory.marca,
        modelo: firstInventory.modelo
      }[field.id] || '';
    } else if (path.endsWith('consultatotaldebienesver2.html') && field.id === 'tipo') {
      var selectedArea = root.document.getElementById('area').value;
      var areaInventory = records.find(function (item) { return item.area === selectedArea; });
      preferredValue = areaInventory && areaInventory.descripcion || '';
    } else if (path.endsWith('consultabienespornumeroempleado.html')) {
      if (field.id === 'clase') {
        var selectedUnit = root.document.getElementById('ua').value;
        var matchingInventory = records.find(function (item) { return item.area === selectedUnit; });
        preferredValue = matchingInventory && matchingInventory.descripcion || '';
      }
    } else if (path.endsWith('consultadebienesporuaporusuario.html')) {
      var assignedInventory = demoRecordAt(records, activeExampleIndex);
      var assignedUser = demoRecordAt(demoResguardos, activeExampleIndex);
      if (field.id === 'ua') preferredValue = assignedInventory.area;
      if (field.id === 'usuario') preferredValue = assignedUser.employee;
    } else if (path.endsWith('consultabienesporua.html') || path.endsWith('consultadecierresua.html')) {
      var unitInventory = demoRecordAt(records, activeExampleIndex);
      if (field.id === 'ua') {
        preferredValue = demoRecordAt(root.APP_DATABASE_DEMO.unidades, activeExampleIndex).name;
      } else if (field.id === 'tipoInventario') {
        preferredValue = path.endsWith('consultadecierresua.html')
          ? (unitInventory.tipoInventario === 'consumo' ? 'Consumo' : 'Instrumental')
          : unitInventory.tipoInventario;
      }
    } else if (path.endsWith('consultapormodelototal.html')) {
      var exampleInventory = demoRecordAt(records, activeExampleIndex);
      var section = field.closest('.section');
      var typeSelect = section && section.querySelector('select');
      preferredValue = field === typeSelect ? exampleInventory.descripcion : exampleInventory.modelo;
    } else if (path.endsWith('modelo.html')) {
      var firstModel = demoRecordAt(root.APP_DATABASE_DEMO.modelos, activeExampleIndex);
      var matchingModelInventory = records.find(function (item) { return item.modelo === firstModel.name; });
      preferredValue = {
        nombreInventarioField: matchingModelInventory && matchingModelInventory.descripcion,
        marcaField: firstModel.marca
      }[field.id] || '';
    } else if (path.endsWith('enlace.html')) {
      var pageSelects = Array.from(root.document.querySelectorAll('main select'));
      var selectIndex = pageSelects.indexOf(field);
      if (selectIndex === 0) {
        preferredValue = isCurrentExampleActive()
          ? 'Activo' : 'Inactivo';
      }
      if (selectIndex === 1) preferredValue = demoRecordAt(root.APP_DATABASE_DEMO.unidades, activeExampleIndex).name;
      if (selectIndex === 2) preferredValue = demoRecordAt(
        root.APP_DATABASE_DEMO.usuariosCIC,
        (activeExampleIndex + 1) % root.APP_DATABASE_DEMO.usuariosCIC.length
      ).fullName;
    }

    var statusFlowSelect = path.endsWith('cambioetiquetasporgarantia.html') && field.id === 'status';
    if (!preferredValue && !statusFlowSelect && /status|estatus|estado|registro/.test(getFieldText(field))) {
      var isActive = isCurrentExampleActive();
      var statusPattern = isActive ? /^(activo|alta|1|true)$/ : /^(inactivo|baja|0|false)$/;
      var statusOption = options.find(function (option) {
        return statusPattern.test(normalize(option.value || option.textContent));
      });
      if (statusOption) preferredValue = statusOption.value;
    }

    var preferredOption = options.find(function (option) {
      return preferredValue && option.value === preferredValue;
    });
    var demoOptions = options.filter(function (option) {
      return !option.disabled && option.value && /demo/i.test(option.value + ' ' + option.textContent);
    });
    var demoOption = demoOptions.length ? demoOptions[activeExampleIndex % demoOptions.length] : null;
    var exampleOption = preferredOption || demoOption;
    if (!exampleOption) {
      var exampleOptionValue = field.id === 'codigo'
        ? (activeExampleIndex % 2 ? 'inventario' : 'codigo')
        : (/inventario anterior/.test(getFieldText(field)) ? (activeExampleIndex % 2 ? 'no' : 'si')
          : field.id === 'tipoInventario' ? 'instrumental'
            : /status|estatus|estado/.test(getFieldText(field)) ? 'activo' : '');
      exampleOption = options.find(function (option) {
        return normalize(option.value) === normalize(exampleOptionValue);
      });
    }
    if (!exampleOption && !preferredValue) {
      var selectableOptions = options.filter(function (option) {
        return !option.disabled && option.value &&
          !/seleccion|elige|choose|select/i.test(option.value + ' ' + option.textContent);
      });
      if (selectableOptions.length) {
        exampleOption = selectableOptions[activeExampleIndex % selectableOptions.length];
      }
    }
    if (exampleOption) {
      field.value = exampleOption.value;
      field.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  function enableDemoQueries() {
    var path = root.location.pathname.toLowerCase();
    if (path.endsWith('uav2.html')) {
      var searchButtons = Array.from(root.document.querySelectorAll('.search-button, [aria-label="Buscar"], [title="Buscar"]'));
      if (!searchButtons.length) return;
      searchButtons.forEach(function (button) {
        button.addEventListener('click', function () {
          renderImportedCatalogPages(root.APP_DATABASE);
        });
      });
      return;
    }

    if (path.endsWith('consultadatostecnicosporua.html')) {
      var form = root.document.getElementById('consultaTecnicaForm');
      var results = root.document.querySelector('.empty-state');
      if (!form || !results) return;

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var selectedUnit = root.document.getElementById('ua').value;
        var startDate = root.document.getElementById('fechaInicio').value;
        var endDate = root.document.getElementById('fechaFinal').value;
        var dateField = root.document.getElementById('fechaFiltro').value === 'asignacion'
          ? 'fechaMovimiento' : 'fechaAlta';
        var includeActiveOnly = root.document.getElementById('bienes').value === 'activos';
        var includeEquipmentOnly = root.document.getElementById('tiposBien').value === 'equipo';
        var selectedPhysicalArea = root.document.getElementById('areaFisica').value;
        var inventory = root.APP_DATABASE_DEMO.inventarios.filter(function (item) {
          var date = item[dateField] || '';
          return (!selectedUnit || item.unidad === selectedUnit || item.area === selectedUnit) &&
            (!startDate || date >= startDate) &&
            (!endDate || date <= endDate) &&
            (!includeEquipmentOnly || item.tipoInventario === 'instrumental') &&
            (!selectedPhysicalArea || selectedPhysicalArea === 'todas' || item.ubicacion === selectedPhysicalArea) &&
            (!includeActiveOnly || Number(item.status) === 1);
        });
        var columns = [
          ['inventario', 'Inventario'], ['descripcion', 'Descripción'], ['marca', 'Marca'],
          ['modelo', 'Modelo'], ['serie', 'Número de serie'], ['status', 'Estatus'],
          ['fechaAlta', 'Fecha de alta'], ['fechaMovimiento', 'Fecha de asignación'],
          ['area', 'Unidad administrativa'], ['ubicacion', 'Área física'],
          ['sistemaOperativo', 'Sistema operativo'], ['antivirus', 'Antivirus'],
          ['office', 'MS Office'], ['procesador', 'Procesador'], ['capacidadHD', 'Disco duro'],
          ['cantidadRAM', 'Memoria RAM']
        ];
        if (root.document.getElementById('datosTecnicos').value === 'basicos') {
          columns = columns.slice(0, 10);
        }
        results.classList.remove('empty-state');
        results.replaceChildren();
        var message = root.document.createElement('p');
        message.setAttribute('role', 'status');
        message.textContent = 'Se encontraron ' + inventory.length + ' bienes para el reporte técnico.';
        results.appendChild(message);

        var table = root.document.createElement('table');
        var head = root.document.createElement('thead');
        var headerRow = root.document.createElement('tr');
        columns.forEach(function (column) {
          var cell = root.document.createElement('th');
          cell.textContent = column[1];
          headerRow.appendChild(cell);
        });
        head.appendChild(headerRow);
        var body = root.document.createElement('tbody');
        inventory.forEach(function (item) {
          var row = root.document.createElement('tr');
          columns.forEach(function (column) {
            var cell = root.document.createElement('td');
            var value = column[0] === 'status'
              ? (Number(item.status) === 1 ? 'ACTIVO' : 'INACTIVO')
              : item[column[0]];
            cell.textContent = value == null || value === '' ? 'No especificado' : String(value);
            row.appendChild(cell);
          });
          body.appendChild(row);
        });
        table.append(head, body);
        results.appendChild(table);
      });

      var searchButton = root.document.querySelector('[data-action="search"]');
      if (searchButton) searchButton.addEventListener('click', function () {
        form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      });
      return;
    }

    if (path.endsWith('consultabienespornumeroempleado.html')) {
      var button = root.document.querySelector('[data-action="search"]');
      var tableBody = root.document.querySelector('tbody');
      if (!button || !tableBody) return;
      button.addEventListener('click', function () {
        var selectedUnit = root.document.getElementById('ua').value;
        var selectedClass = root.document.getElementById('clase').value;
        var inventory = root.APP_DATABASE_DEMO.inventarios.filter(function (item) {
          return (!selectedUnit || item.area === selectedUnit) &&
            (!selectedClass || item.descripcion === selectedClass);
        });
        var users = root.APP_DATABASE_DEMO.usuariosCIC;
        tableBody.replaceChildren();
        inventory.forEach(function (item, index) {
          var user = users.find(function (candidate) {
            return candidate.employeeNumber === item.numEmpleado ||
              candidate.employeeNumber === item.numeroEmpleado;
          }) || users[index % users.length];
          var values = [
            user.lastName, user.secondLastName, user.firstName,
            user.employeeNumber, user.role,
            user.status || (Number(item.status) === 1 ? 'ACTIVO' : 'INACTIVO')
          ];
          var row = root.document.createElement('tr');
          values.forEach(function (value) {
            var cell = root.document.createElement('td');
            cell.textContent = value == null || value === '' ? 'No especificado' : String(value);
            row.appendChild(cell);
          });
          tableBody.appendChild(row);
        });
      });
      return;
    }

    if (path.endsWith('enlace.html')) {
      var searchButton = root.document.querySelector('.icon-btn[title="Buscar"]');
      var linksBody = root.document.querySelector('.table-wrap tbody');
      var summary = root.document.querySelector('.summary');
      if (!searchButton || !linksBody || !summary) return;

      searchButton.addEventListener('click', function () {
        var users = root.APP_DATABASE_DEMO.usuariosCIC;
        var units = root.APP_DATABASE_DEMO.unidades;
        var inputFields = Array.from(root.document.querySelectorAll('main input:not([type="hidden"]):not([type="radio"]):not([type="checkbox"])'));
        var inputs = inputFields.map(function (field) { return field.value.trim().toLowerCase(); });
        var selects = Array.from(root.document.querySelectorAll('main select')).map(function (field) {
          return field.value.trim().toLowerCase();
        });
        var results = root.APP_DATABASE_DEMO.enlaces.map(function (link, index) {
          var user = users[index % users.length];
          var responsible = users[(index + 1) % users.length];
          var rowInputs = [
            link.id, user.firstName, user.lastName, user.secondLastName,
            user.email, user.role, responsible.lastName + ' ' + responsible.secondLastName,
            responsible.firstName, responsible.lastName, responsible.secondLastName,
            responsible.email, responsible.role
          ];
          return {
            inputs: rowInputs,
            unit: units[index % units.length].name,
            responsible: responsible.fullName,
            status: Number(link.status) === 1 ? 'activo' : 'inactivo',
            cells: [
              link.id, user.firstName, user.lastName, user.secondLastName,
              'DEMO\\usuario' + demoNumber(index), user.email,
              responsible.firstName, responsible.lastName, responsible.secondLastName,
              'DEMO\\usuario' + demoNumber((index + 1) % users.length),
              responsible.email, Number(link.status) === 1 ? 'ACTIVO' : 'INACTIVO'
            ]
          };
        }).filter(function (row) {
          return inputs.every(function (value, index) {
            return !value || String(row.inputs[index] || '').toLowerCase().includes(value);
          }) &&
            (!selects[0] || row.status === selects[0]) &&
            (!selects[1] || row.unit.toLowerCase().includes(selects[1])) &&
            (!selects[2] || row.responsible.toLowerCase().includes(selects[2]));
        });

        linksBody.replaceChildren();
        results.forEach(function (result) {
          var row = root.document.createElement('tr');
          result.cells.forEach(function (value) {
            var cell = root.document.createElement('td');
            cell.textContent = value == null || value === '' ? 'No especificado' : String(value);
            row.appendChild(cell);
          });
          linksBody.appendChild(row);
        });
        if (!results.length) {
          var emptyRow = root.document.createElement('tr');
          var emptyCell = root.document.createElement('td');
          emptyCell.colSpan = 12;
          emptyCell.textContent = 'No se encontraron enlaces con esos filtros.';
          emptyCell.style.textAlign = 'center';
          emptyRow.appendChild(emptyCell);
          linksBody.appendChild(emptyRow);
        }
        summary.textContent = results.length
          ? 'Mostrando 1-' + results.length + ' de ' + results.length + ' registros de demostración'
          : 'Mostrando 0-0 de 0 registros de demostración';
      });
      return;
    }

    if (path.endsWith('enlacev2.html')) {
      var searchButton = root.document.querySelector('.btn-search');
      var linksBody = root.document.querySelector('.table-wrap tbody');
      if (!searchButton || !linksBody) return;

      searchButton.addEventListener('click', function () {
        var users = root.APP_DATABASE_DEMO.usuariosCIC;
        var filters = [
          'clave-enlace', 'nombre-enlace', 'paterno-enlace', 'materno-enlace',
          'red-enlace', 'email-enlace', 'nombre-resp', 'paterno-resp',
          'materno-resp', 'red-resp', 'email-resp', 'num-emp-enlace',
          'num-emp-resp', 'puesto-enlace', 'puesto-resp', 'status-enlace'
        ].map(function (id) {
          var field = root.document.getElementById(id);
          return [id, field ? field.value.trim().toLowerCase() : ''];
        });
        var results = root.APP_DATABASE_DEMO.enlaces.map(function (link, index) {
          var user = users[index % users.length];
          var responsible = users[(index + 1) % users.length];
          var number = demoNumber(index);
          return {
            values: {
              'clave-enlace': link.id,
              'nombre-enlace': user.firstName,
              'paterno-enlace': user.lastName,
              'materno-enlace': user.secondLastName,
              'red-enlace': 'DEMO\\usuario' + number,
              'email-enlace': user.email,
              'nombre-resp': responsible.firstName,
              'paterno-resp': responsible.lastName,
              'materno-resp': responsible.secondLastName,
              'red-resp': 'DEMO\\usuario' + demoNumber((index + 1) % users.length),
              'email-resp': responsible.email,
              'num-emp-enlace': user.employeeNumber,
              'num-emp-resp': responsible.employeeNumber,
              'puesto-enlace': user.role,
              'puesto-resp': responsible.role,
              'status-enlace': Number(link.status) === 1 ? 'activo' : 'inactivo'
            }
          };
        }).filter(function (row) {
          return filters.every(function (filter) {
            return !filter[1] || String(row.values[filter[0]] || '').toLowerCase().includes(filter[1]);
          });
        });

        linksBody.replaceChildren();
        results.forEach(function (result) {
          var row = root.document.createElement('tr');
          [
            'clave-enlace', 'nombre-enlace', 'paterno-enlace', 'materno-enlace',
            'red-enlace', 'email-enlace', 'nombre-resp', 'paterno-resp', 'materno-resp'
          ].forEach(function (key) {
            var cell = root.document.createElement('td');
            cell.textContent = result.values[key] || 'No especificado';
            row.appendChild(cell);
          });
          linksBody.appendChild(row);
        });
        if (!results.length) {
          var emptyRow = root.document.createElement('tr');
          var emptyCell = root.document.createElement('td');
          emptyCell.colSpan = 9;
          emptyCell.textContent = 'No se encontraron enlaces con esos filtros.';
          emptyCell.style.textAlign = 'center';
          emptyRow.appendChild(emptyCell);
          linksBody.appendChild(emptyRow);
        }
      });
    }
  }

  function enhanceStatusLabels() {
    var style = root.document.createElement('style');
    style.textContent = [
      '.demo-status-badge{display:inline-flex;align-items:center;justify-content:center;min-width:64px;padding:4px 11px;border:1px solid rgba(0,210,125,.55);border-radius:999px;background:rgba(0,190,110,.1);color:#39e99a;font-size:.72em;font-weight:800;letter-spacing:.04em;line-height:1.2}',
      '.demo-status-badge.inactive{border-color:rgba(255,75,105,.65);background:rgba(255,60,90,.1);color:#ff8297}'
    ].join('');
    root.document.head.appendChild(style);

    function updateTable(table) {
      var rows = Array.from(table.querySelectorAll('tr'));
      var headerRow = rows.find(function (row) {
        return !row.closest('tbody') && Array.from(row.cells).some(function (cell) {
          return cell.tagName === 'TH';
        });
      });
      if (!headerRow) return;

      var statusColumns = Array.from(headerRow.cells).reduce(function (columns, cell, index) {
        if (/status|estatus|estado/.test(normalize(cell.textContent))) columns.push(index);
        return columns;
      }, []);
      if (!statusColumns.length) return;

      rows.forEach(function (row) {
        if (row === headerRow || row.closest('thead') || row.closest('tfoot')) return;
        statusColumns.forEach(function (columnIndex) {
          var cell = row.cells[columnIndex];
          if (!cell || cell.querySelector('.demo-status-badge')) return;
          var value = cell.textContent.trim();
          if (value !== '0' && value !== '1') return;

          var badge = root.document.createElement('span');
          badge.className = 'demo-status-badge' + (value === '0' ? ' inactive' : '');
          badge.textContent = value === '1' ? 'ACTIVO' : 'INACTIVO';
          cell.replaceChildren(badge);
        });
      });
    }

    function updateAllTables() {
      root.document.querySelectorAll('table').forEach(updateTable);
    }

    updateAllTables();
    var updateQueued = false;
    var observer = new MutationObserver(function () {
      if (updateQueued) return;
      updateQueued = true;
      root.setTimeout(function () {
        updateQueued = false;
        updateAllTables();
      }, 0);
    });
    observer.observe(root.document.body, { childList: true, characterData: true, subtree: true });
  }

  function enhanceDemoInputs() {
    Array.from(root.document.querySelectorAll('select')).forEach(function (field) {
      var choices = getSelectChoices(field);
      choices.forEach(function (choice) {
        var exists = Array.from(field.options).some(function (option) {
          return option.value === choice.value || option.textContent === choice.label;
        });
        if (!exists) field.add(new Option(choice.label, choice.value));
      });
    });

    var fields = Array.from(root.document.querySelectorAll('input:not([type="hidden"]):not([type="file"]):not([type="radio"]):not([type="checkbox"]), textarea'))
      .filter(function (field) { return !field.hidden && !field.closest('[hidden]'); });
    var listIndex = 0;
    fields.forEach(function (field) {
      var suggestions = getSuggestions(field);
      if (field.tagName !== 'INPUT' || !suggestions.length || field.type === 'password') return;
      var listId = 'demo-sugerencias-' + listIndex;
      listIndex += 1;
      var list = root.document.createElement('datalist');
      list.id = listId;
      suggestions.forEach(function (value) {
        var option = root.document.createElement('option');
        option.value = value;
        list.appendChild(option);
      });
      field.setAttribute('list', listId);
      field.insertAdjacentElement('afterend', list);
      field.title = 'Opciones ficticias disponibles para la demostración';
    });

    var pagePath = root.location.pathname.toLowerCase();
    if (pagePath.endsWith('dashboard.html') || pagePath.endsWith('inicio-sesion.html')) return;

    var button = root.document.createElement('button');
    button.type = 'button';
    button.textContent = 'Cargar ejemplo en formulario';
    button.setAttribute('aria-label', 'Cargar datos ficticios en el formulario');
    button.style.cssText = 'position:fixed;z-index:99998;right:18px;bottom:18px;border:1px solid #fed7aa;border-radius:9px;padding:12px 16px;background:#9a3412;color:#fff7ed;font:600 14px/1.4 Segoe UI,Arial,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.4);cursor:pointer';
    button.addEventListener('click', function () {
      root.APP_DEMO_FILLING = true;
      try {
      var path = root.location.pathname.toLowerCase();
      var exampleIndexKey = 'fgj_demo_example_index:' + path;
      var savedExampleIndex = Number(root.sessionStorage.getItem(exampleIndexKey));
      activeExampleIndex = Number.isFinite(savedExampleIndex)
        ? savedExampleIndex % 50
        : 0;
      var active = root.document.activeElement;
      var scope = active && active.matches('input,textarea,select')
        ? active.closest('form, .page, .panel') || active.closest('main') || root.document
        : root.document.querySelector('main') || root.document;
      var index = 0;
      var nextEmployeeNumber = 'DEMO-EMP-004';
      if (root.location.pathname.toLowerCase().endsWith('altabajausuariocic.html')) {
        var highestEmployeeId = 3;
        Array.from(root.document.querySelectorAll('#usuariosCicTableBody tr td:first-child')).forEach(function (cell) {
          var match = /^DEMO-EMP-(\d+)$/.exec(cell.textContent.trim());
          if (match) highestEmployeeId = Math.max(highestEmployeeId, Number(match[1]));
        });
        nextEmployeeNumber = 'DEMO-EMP-' + String(highestEmployeeId + activeExampleIndex + 1).padStart(3, '0');
      }
      Array.from(scope.querySelectorAll('input:not([type="hidden"]):not([type="file"]):not([type="radio"]):not([type="checkbox"]), textarea'))
        .filter(function (field) { return !field.hidden && !field.closest('[hidden]'); })
        .forEach(function (field) {
        if (field.readOnly || field.disabled) return;
        field.value = field.id === 'numEmpleado' && root.location.pathname.toLowerCase().endsWith('altabajausuariocic.html')
          ? nextEmployeeNumber
          : getExampleValue(field, index);
        index += 1;
        field.dispatchEvent(new Event('input', { bubbles: true }));
        field.dispatchEvent(new Event('change', { bubbles: true }));
      });
      Array.from(scope.querySelectorAll('select')).forEach(function (field) {
        if (field.disabled) return;
        var options = Array.from(field.options);
        applyDemoSelection(field, options);
      });
      root.sessionStorage.setItem(exampleIndexKey, String((activeExampleIndex + 1) % 50));
      var searchButton = findDemoSearchButton(scope);
      if (path.endsWith('entradadebienesaexistencias.html')) searchButton = null;
      if (searchButton) searchButton.click();
      if (root.location.pathname.toLowerCase().endsWith('altabajausuariocic.html')) {
        var userSearchInput = root.document.getElementById('userSearchInput');
        if (userSearchInput && !userSearchInput.hidden) {
          userSearchInput.value = demoRecordAt(root.APP_DATABASE_DEMO.usuariosCIC, activeExampleIndex).employeeNumber;
          userSearchInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }
      button.textContent = path.endsWith('entradadebienesaexistencias.html')
        ? 'Ejemplo ' + demoNumber(activeExampleIndex) + '/050 cargado; formulario listo'
        : searchButton
          ? 'Ejemplo ' + demoNumber(activeExampleIndex) + '/050 cargado; consulta ejecutada'
          : (index ? 'Ejemplo cargado; usa Buscar para ver resultados' : 'No hay campos para rellenar aquí');
      root.setTimeout(function () { button.textContent = 'Cargar ejemplo en formulario'; }, 2200);
      } finally {
        root.APP_DEMO_FILLING = false;
      }
    });
    root.document.body.appendChild(button);
  }

  root.document.addEventListener('DOMContentLoaded', function () {
    initializeDashboardMenu();
    enhanceDemoInputs();
    enableDemoQueries();
    enhanceStatusLabels();
    enhanceSessionActivity();
    var banner = root.document.createElement('aside');
    banner.setAttribute('role', 'status');
    banner.setAttribute('aria-live', 'polite');
    banner.style.cssText = 'position:fixed;z-index:99999;top:0;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:12px;padding:10px 16px;background:#7c2d12;color:#fff7ed;font:600 14px/1.4 Segoe UI,Arial,sans-serif;box-shadow:0 2px 12px rgba(0,0,0,.4);text-align:center;flex-wrap:wrap';

    var label = root.document.createElement('span');
    label.textContent = 'Datos de ejemplo. Enfoca los campos para ver opciones o usa «Cargar ejemplo».';
    banner.appendChild(label);

    var exitButton = root.document.createElement('button');
    exitButton.type = 'button';
    exitButton.textContent = 'Volver';
    exitButton.setAttribute('aria-label', 'Volver');
    exitButton.style.cssText = 'border:1px solid rgba(255,255,255,.55);border-radius:6px;padding:6px 10px;background:transparent;color:inherit;font:inherit;cursor:pointer;white-space:nowrap';
    exitButton.addEventListener('click', function () {
      root.sessionStorage.setItem('fgj_data_mode', 'real');
      root.location.href = root.location.pathname;
    });
    banner.appendChild(exitButton);
    root.document.body.appendChild(banner);
    root.document.body.style.paddingTop = '46px';
  });
})(window);