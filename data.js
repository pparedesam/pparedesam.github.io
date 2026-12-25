// Portfolio content. Each text field is { es, en }.
const GH = "https://github.com/pparedesam/";

window.PROJECTS = [
  {
    repo: "fund-ledger-service",
    featured: true,
    cat: ["fintech"],
    meta: { es: "Fintech · Microservicio", en: "Fintech · Microservice" },
    pitch: { es: "Suscripciones y rescates de fondos de inversión con un ledger de doble partida que siempre cuadra.", en: "Investment-fund subscriptions and redemptions on a double-entry ledger that always balances." },
    problem: { es: "Un fondo mutuo convierte dinero en cuotas según el valor cuota del día. Un reintento de red, una carrera entre dos rescates o un redondeo mal hecho se convierten en dinero que aparece o desaparece.", en: "A mutual fund converts money into units at the day's NAV. A network retry, a race between two redemptions or a bad rounding turns into money that appears or vanishes." },
    decisions: {
      es: ["Dinero en BigDecimal escala 2 y cuotas escala 6, siempre HALF_EVEN; nunca double.", "Cada movimiento genera asientos débito/crédito balanceados; un test verifica que el ledger neto es cero.", "Idempotency-Key en cada orden: un reintento devuelve la misma respuesta, no una segunda operación.", "Bloqueo optimista con @Version: rescates concurrentes no pueden sobregirar la cuenta.", "Regla de hora de corte: órdenes después de las 13:00 toman el valor cuota del siguiente día hábil."],
      en: ["Money as BigDecimal scale 2 and units scale 6, always HALF_EVEN; never double.", "Every movement posts balanced debit/credit entries; a test proves the ledger nets to zero.", "Idempotency-Key on every order: a retry returns the same response, not a second trade.", "Optimistic locking with @Version: concurrent redemptions cannot overdraw an account.", "Cut-off rule: orders after 13:00 get the next business day's NAV."]
    },
    result: { es: "Servicio listo para Kubernetes con Flyway, métricas Prometheus, OpenAPI y tests de concurrencia.", en: "Kubernetes-ready service with Flyway, Prometheus metrics, OpenAPI and concurrency tests." },
    tags: ["Java 17", "Spring Boot 3", "PostgreSQL", "Flyway", "Micrometer", "Docker"]
  },
  {
    repo: "sunat-einvoice-ubl",
    featured: true,
    cat: ["govtech"],
    meta: { es: "GovTech · Facturación electrónica", en: "GovTech · E-invoicing" },
    pitch: { es: "API que convierte un JSON en una factura electrónica UBL 2.1 firmada, lista para enviar a SUNAT.", en: "API that turns JSON into a signed UBL 2.1 e-invoice, ready for Peru's tax authority." },
    problem: { es: "Emitir facturas electrónicas en Perú exige XML UBL 2.1 exacto, cálculo de IGV por tipo de afectación, monto en letras, firma digital XMLDSig y un ZIP con nombre normado. Un error en cualquiera significa rechazo.", en: "Peruvian e-invoicing requires exact UBL 2.1 XML, VAT (IGV) by tax category, amount in words, an XMLDSig signature and a ZIP with a mandated name. Any mistake means rejection." },
    decisions: {
      es: ["Cálculos con BigDecimal: gravado, exonerado e inafecto según catálogo 07.", "Builder de XML legible en lugar de un árbol JAXB gigante generado.", "Firma XMLDSig enveloped con keystore de prueba generado en runtime: nunca se versionan certificados.", "Validación de RUC por módulo 11 y errores RFC 7807 con código de campo.", "Tests con XPath sobre los nodos obligatorios y verificación criptográfica de la firma."],
      en: ["BigDecimal math: taxable, exempt and unaffected lines per catalog 07.", "Readable XML builder instead of a giant generated JAXB tree.", "Enveloped XMLDSig with a test keystore created at runtime: certificates are never committed.", "RUC check-digit validation and RFC 7807 errors with field codes.", "XPath tests on mandatory nodes plus cryptographic signature verification."]
    },
    result: { es: "De JSON a XML firmado + hash + ZIP en un solo request. Basado en años implementando facturación electrónica.", en: "JSON to signed XML + hash + ZIP in a single request. Built on years implementing e-invoicing." },
    tags: ["Java 17", "Spring Boot 3", "UBL 2.1", "XMLDSig", "OpenAPI"]
  },
  {
    repo: "cancha-go",
    featured: true,
    cat: ["fullstack"],
    meta: { es: "Producto real · Full stack", en: "Real product · Full stack" },
    pitch: { es: "ERP de reservas y punto de venta para complejos deportivos: disponibilidad en tiempo real, reserva online, bodega y caja.", en: "Booking + POS ERP for sports-court venues: real-time availability, online booking, mini-market inventory and cash register." },
    problem: { es: "Un complejo de canchas operaba con Odoo genérico: reservas por WhatsApp, cruces de horarios entre canchas que se combinan y una bodega sin control de stock real. Necesitaba un sistema a su medida, con reserva online para clientes.", en: "A sports-court venue ran on generic Odoo: bookings over WhatsApp, schedule clashes between courts that combine into one, and a mini-market with no real stock control. It needed a tailored system with online booking for customers." },
    decisions: {
      es: ["Una API y una base PostgreSQL para tres entornos: API, intranet ERP y extranet de reservas, sincronizados en tiempo real.", "Canchas compuestas: reservar la cancha completa bloquea sus sub-canchas y viceversa.", "Tarifas por franja (día/noche) y por tipo de cancha, configurables por empresa.", "Multiempresa y roles ADMIN / ENCARGADO / CAJERO con JWT.", "Puerto de facturación electrónica SUNAT preparado; migraciones versionadas con Flyway."],
      en: ["One API and one PostgreSQL database for three surfaces: API, ERP intranet and booking extranet, synced in real time.", "Composite courts: booking the full court blocks its sub-courts and vice versa.", "Time-slot pricing (day/night) per court type, configurable per company.", "Multi-company with ADMIN / MANAGER / CASHIER roles over JWT.", "SUNAT e-invoicing port ready; versioned migrations with Flyway."]
    },
    result: { es: "En uso real: reemplazó a Odoo con migración de productos, canchas y tarifas, y una PWA de reservas para clientes.", en: "In real use: replaced Odoo, migrating products, courts and pricing, plus a booking PWA for customers." },
    tags: ["Java 21", "Spring Boot", "Angular", "PostgreSQL", "JWT", "PWA", "Docker"]
  },
  {
    repo: "maintenance-work-orders",
    cat: ["fullstack"],
    pitch: { es: "Sistema de órdenes de trabajo de mantenimiento (CMMS) para equipos hospitalarios e industriales: máquina de estados, planes preventivos, repuestos y costos de horas-hombre.", en: "Maintenance work-order system (CMMS) for hospital and industrial equipment: state machine, preventive plans, spare parts and labor costs." },
    result: { es: "Moderniza un sistema legado de stored procedures con KPIs de MTBF, MTTR y disponibilidad.", en: "Modernizes a legacy stored-procedure system, with MTBF, MTTR and availability KPIs." },
    tags: ["Spring Boot 3", "State machine", "Flyway", "Security"]
  },
  {
    repo: "coopac-regulatory-reports",
    cat: ["fintech", "data"],
    pitch: { es: "ETL de reportes regulatorios para cooperativas de ahorro y crédito: clasificación de deudores, alineamiento, provisiones, morosidad y archivos para el supervisor.", en: "Regulatory-reporting ETL for credit unions: debtor risk classification, alignment, provisions, NPL ratio and supervisor files." },
    result: { es: "Reemplaza el reporte mensual en Excel por corridas idempotentes con validación de calidad de datos.", en: "Replaces the monthly Excel report with idempotent runs and data-quality validation." },
    tags: ["Java 17", "Spring Boot", "Apache POI", "ETL"]
  },
  {
    repo: "secure-auth-service",
    cat: ["fintech", "platform"],
    pitch: { es: "Servicio de identidad para portales web: JWT RS256, refresh tokens rotativos con detección de reuso, 2FA TOTP y bloqueo por fuerza bruta.", en: "Identity service for web portals: RS256 JWT, rotating refresh tokens with reuse detection, TOTP 2FA and brute-force lockout." },
    result: { es: "Reusar un refresh token robado revoca toda la familia de sesiones.", en: "Reusing a stolen refresh token revokes the whole session family." },
    tags: ["Spring Security 6", "JWT", "TOTP", "JWKS"]
  },
  {
    repo: "tax-registry-cqrs",
    cat: ["govtech"],
    pitch: { es: "Registros electrónicos de compras y ventas con CQRS y event sourcing: concilia la propuesta de la administración tributaria con los registros del contribuyente.", en: "Electronic purchase/sales registers with CQRS and event sourcing: reconciles the tax authority's proposal with the taxpayer's records." },
    result: { es: "Las proyecciones se reconstruyen desde el event store y coinciden con las vivas.", en: "Projections rebuild from the event store and match the live ones." },
    tags: ["CQRS", "Event Sourcing", "Kafka", "Spring Boot"]
  },
  {
    repo: "detracciones-batch",
    cat: ["govtech", "fintech"],
    pitch: { es: "Job Spring Batch que procesa órdenes de pago SPOT (detracciones) y genera el archivo de ancho fijo para el banco.", en: "Spring Batch job that processes SPOT withholding payments and produces the bank's fixed-width file." },
    result: { es: "Chunks de 500, tolerante a fallos, reiniciable y con reporte de rechazados.", en: "500-item chunks, fault tolerant, restartable, with a rejected-records report." },
    tags: ["Spring Batch 5", "Fixed-width", "Fault tolerance"]
  },
  {
    repo: "loan-amortization-engine",
    cat: ["fintech"],
    pitch: { es: "Motor de cronogramas de crédito: método francés y alemán, TEA→TEM, seguro de desgravamen, periodos de gracia, prepagos y TCEA por TIR.", en: "Loan schedule engine: French and German methods, annual→monthly rates, credit life insurance, grace periods, prepayments and APR via IRR." },
    result: { es: "El saldo termina exactamente en 0.00 en miles de casos aleatorios. Incluye simulador web.", en: "Balance ends at exactly 0.00 across thousands of random cases. Ships with a web simulator." },
    tags: ["Java 17", "BigDecimal", "Newton-Raphson", "Spring Boot"]
  },
  {
    repo: "spring-observability-starter",
    cat: ["platform"],
    pitch: { es: "Starter de Spring Boot: correlation-id, logs JSON estructurados, enmascaramiento de DNI/tarjetas/tokens y métricas estándar con una sola dependencia.", en: "Spring Boot starter: correlation id, structured JSON logs, masking of national IDs/cards/tokens and standard metrics with one dependency." },
    result: { es: "Cualquier microservicio queda trazable y sin datos sensibles en logs.", en: "Any microservice becomes traceable with no sensitive data in logs." },
    tags: ["Auto-configuration", "Logback", "Micrometer", "MDC"]
  },
  {
    repo: "k8s-gitops-platform",
    cat: ["platform"],
    pitch: { es: "Helm chart reutilizable para servicios Spring Boot con probes, HPA, PDB, NetworkPolicy, CronJobs, dashboards Grafana y alertas Prometheus.", en: "Reusable Helm chart for Spring Boot services with probes, HPA, PDB, NetworkPolicy, CronJobs, Grafana dashboards and Prometheus alerts." },
    result: { es: "CI valida cada manifiesto con helm lint + kubeconform estricto.", en: "CI validates every manifest with helm lint + strict kubeconform." },
    tags: ["Kubernetes", "Helm", "Prometheus", "Grafana"]
  },
  {
    repo: "contact-center-etl",
    cat: ["data"],
    pitch: { es: "Pipeline ETL en Python para interacciones de contact center: normaliza, valida calidad de datos, carga incremental idempotente y calcula AHT, nivel de servicio y abandono.", en: "Python ETL for contact-center interactions: normalizes, checks data quality, loads incrementally and idempotently, and computes AHT, service level and abandonment." },
    result: { es: "Re-ejecutar el pipeline no duplica datos gracias a upserts y watermark.", en: "Re-running the pipeline never duplicates data thanks to upserts and a watermark." },
    tags: ["Python 3.12", "SQLAlchemy 2", "Typer", "pytest"]
  },
  {
    repo: "peru-docs-validator",
    cat: ["govtech"],
    pitch: { es: "Librería Java sin dependencias para validar RUC, DNI, carné de extranjería y series de comprobantes electrónicos.", en: "Zero-dependency Java library to validate Peruvian RUC, DNI, foreign-resident IDs and e-invoice series." },
    result: { es: "API fluida con códigos de error, lista para usar vía JitPack.", en: "Fluent API with reason codes, ready to use via JitPack." },
    tags: ["Java 17", "Zero deps", "JitPack", "JUnit 5"]
  },
  {
    repo: "monto-en-letras",
    cat: ["govtech"],
    pitch: { es: "Librería Java para convertir montos a letras en español para facturas, cheques y contratos: soles, dólares y euros.", en: "Java library that turns amounts into Spanish words for invoices, checks and contracts: PEN, USD and EUR." },
    result: { es: "\"MIL CIENTO DIECIOCHO CON 50/100 SOLES\", con todas las reglas del español cubiertas por tests.", en: "\"MIL CIENTO DIECIOCHO CON 50/100 SOLES\", with every Spanish grammar rule covered by tests." },
    tags: ["Java 17", "Zero deps", "JitPack"]
  },
  {
    repo: "excel-report-kit",
    cat: ["data", "platform"],
    pitch: { es: "Exportación e importación de Excel por anotaciones sobre Apache POI: streaming para millones de filas e importación con errores por fila.", en: "Annotation-driven Excel export/import on Apache POI: streaming for millions of rows and imports with per-row errors." },
    result: { es: "Exporta 1M+ filas con memoria constante.", en: "Exports 1M+ rows in constant memory." },
    tags: ["Java 17", "Apache POI", "SXSSF", "JitPack"]
  }
];

window.EXPERIENCE = [
  {
    role: { es: "Software Engineer · Backend Java", en: "Software Engineer · Backend Java" },
    company: "Devsu", date: { es: "mar 2025 — hoy · remoto", en: "Mar 2025 — now · remote" },
    bullets: {
      es: ["Main developer de los portales web de un cliente fintech: autenticación, gestión de usuarios, contratación digital y seguros.", "Microservicios para gestión de fondos de inversión y sus flujos transaccionales con PostgreSQL y JPA.", "Despliegues en Kubernetes sobre GCP con Helm y Cloud Build; monitoreo con Prometheus y Grafana."],
      en: ["Main developer of a fintech client's web portals: authentication, user management, digital contracting and insurance.", "Microservices for investment-fund management and transactional flows with PostgreSQL and JPA.", "Kubernetes on GCP with Helm and Cloud Build; monitoring with Prometheus and Grafana."]
    }
  },
  {
    role: { es: "Desarrollador Backend", en: "Backend Developer" },
    company: "Lilab", date: { es: "dic 2024 — mar 2025", en: "Dec 2024 — Mar 2025" },
    bullets: {
      es: ["Servicios backend para clientes financieros: APIs REST, reglas de negocio y procesos transaccionales."],
      en: ["Backend services for financial clients: REST APIs, business rules and transactional processes."]
    }
  },
  {
    role: { es: "Desarrollador Full Stack", en: "Full Stack Developer" },
    company: "Inetum", date: { es: "dic 2023 — dic 2024", en: "Dec 2023 — Dec 2024" },
    bullets: {
      es: ["Lideré las órdenes de servicio de control previo, simultáneo y posterior en un sistema nacional de control gubernamental (Java 17, microservicios, Oracle).", "CronJobs en Kubernetes para alertas; calidad asegurada con SonarQube y pruebas automatizadas."],
      en: ["Led service-order modules for a national government audit system (Java 17, microservices, Oracle).", "Kubernetes CronJobs for alerting; quality enforced with SonarQube and automated tests."]
    }
  },
  {
    role: { es: "Analista Desarrollador", en: "Software Analyst Developer" },
    company: "Canvia", date: { es: "ago 2022 — nov 2023", en: "Aug 2022 — Nov 2023" },
    bullets: {
      es: ["APIs para la administración tributaria del Perú: pago de detracciones (SPOT) con batch y Apache Kafka para alto volumen.", "Registros electrónicos de compras y ventas (SIRE) con arquitectura CQRS.", "Batch FTP con banco estatal en Kubernetes; pruebas de estrés con JMeter."],
      en: ["APIs for Peru's tax authority: withholding payments (SPOT) with batch jobs and Apache Kafka at high volume.", "Electronic purchase/sales registers (SIRE) on a CQRS architecture.", "FTP batch integration with a state bank on Kubernetes; load testing with JMeter."]
    }
  },
  {
    role: { es: "Ingeniero de Datos", en: "Data Engineer" },
    company: "Konecta", date: { es: "oct 2021 — jun 2022", en: "Oct 2021 — Jun 2022" },
    bullets: {
      es: ["ETL con Python y SSIS desde DB2, Oracle, MySQL, SQL Server, APIs y telefonía para clientes de telecom, banca y retail.", "Dashboards en Power BI, robots con Power Automate y tuning de consultas SQL."],
      en: ["ETL with Python and SSIS from DB2, Oracle, MySQL, SQL Server, APIs and telephony for telecom, banking and retail clients.", "Power BI dashboards, Power Automate bots and SQL query tuning."]
    }
  },
  {
    role: { es: "Líder de Proyectos y Desarrollo · Analista Senior", en: "Software Project Lead · Senior Analyst" },
    company: "Cooperativa San Lorenzo", date: { es: "oct 2014 — oct 2021 · 7 años", en: "Oct 2014 — Oct 2021 · 7 years" },
    bullets: {
      es: ["Lideré la migración del sistema corporativo y apps móviles Android de la cooperativa.", "Reportes regulatorios mensuales a la SBS; optimización de procedimientos transaccionales e infraestructura TI."],
      en: ["Led the migration of the cooperative's core system and Android mobile apps.", "Monthly regulatory reporting to the banking regulator (SBS); transactional DB tuning and IT infrastructure."]
    }
  }
];

window.CLIENTS = [
  {
    who: { es: "Fintech · Ecuador", en: "Fintech · Ecuador" },
    name: "Mi Fondo",
    role: { es: "Senior Backend Developer · Devsu · 2025 — hoy", en: "Senior Backend Developer · Devsu · 2025 — now" },
    flow: ["App / Portal", "BFF hexagonal", "identity · auth", "investment-core", "assets"],
    pts: {
      es: ["BFF en Java y Spring Boot con arquitectura hexagonal que integra identidad, autenticación, inversiones y activos.", "Simulador a 24 meses, metas de ahorro y aportes recurrentes; OTP, biometría y cambio de correo/teléfono.", "OpenAPI, caché, CI/CD con Cloud Build y Helm, despliegue en GKE y seguimiento productivo con Prometheus y Grafana."],
      en: ["Java/Spring Boot BFF on a hexagonal architecture integrating identity, auth, investments and assets.", "24-month simulator, savings goals and recurring contributions; OTP, biometrics and email/phone change.", "OpenAPI, caching, CI/CD with Cloud Build and Helm, GKE deployments and production follow-up with Prometheus and Grafana."]
    },
    tags: ["Java 17/21", "Spring Boot 3", "GKE", "Helm", "OpenAPI"]
  },
  {
    who: { es: "Contraloría General · Perú", en: "Comptroller General · Peru" },
    name: "Control360+ · eCONTROL",
    role: { es: "Analista Programador · 2026 — hoy", en: "Software Analyst Developer · 2026 — now" },
    flow: ["eCONTROL (Oracle)", "API paginada · JWT", "Control360+"],
    pts: {
      es: ["Servicio de consulta paginada de órdenes de control por año y órgano de control: datos generales, entidades, personal y costos, informes y metas.", "Mapeo de datos entre eCONTROL e Infobras; endpoint de Modificación de Planes por año y unidad orgánica.", "Expediente Digital del Servicio de Control: flujos de revisión, roles, permisos y trazabilidad (plan de control, orden de servicio, informe de control)."],
      en: ["Paginated query service for audit orders by year and audit office: general data, entities, staff and costs, reports and goals.", "Data mapping between eCONTROL and Infobras; Plan Modification endpoint by year and organizational unit.", "Digital audit case file: review workflows, roles, permissions and traceability (audit plan, service order, audit report)."]
    },
    tags: ["Java 17", "Spring Boot 3.1", "Oracle 12c", "JWT", "OpenAPI"]
  },
  {
    who: { es: "Cooperativa San Lorenzo · Trujillo", en: "San Lorenzo Credit Union · Trujillo" },
    name: { es: "Core financiero y créditos", en: "Core banking & lending" },
    role: { es: "Líder de Proyectos · 2014 — 2021", en: "Project Lead · 2014 — 2021" },
    flow: ["Asesor", "Jefe de Créditos", "Gerente de Negocios", "Gerente General", "Desembolso"],
    pts: {
      es: ["Lideré la migración de sistemas Visual Basic 6.0 a Java EE: contabilidad, operaciones, créditos y afiliaciones.", "App Android de aprobación de créditos con APIs REST en Spring Boot integradas al core existente: expedientes, pendientes por rol, historial y notificaciones.", "Reportes regulatorios mensuales a la SBS y optimización de procedimientos transaccionales."],
      en: ["Led the migration from Visual Basic 6.0 to Java EE: accounting, operations, lending and memberships.", "Android credit-approval app with Spring Boot REST APIs integrated into the legacy core: case files, per-role queues, history and notifications.", "Monthly regulatory reports to the banking supervisor (SBS) and transactional procedure tuning."]
    },
    tags: ["Java EE", "Android", "Spring Boot", "SQL Server", "VB6 → Java"]
  }
];
