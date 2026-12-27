# Yesode Engineering Manifesto

**Versión:** 0.2.0 — alineación consolidada por Filipe  
**Fecha:** 18 de diciembre de 2026  
**Fundamento:** ADR-001 — Estándar Arquitectónico y Manifiesto de Ingeniería de Yesode, del 16/12/2026, por Filipe Nogueira y Davi Ribeiro.  
**Alcance:** todos los softwares, bibliotecas, APIs, automatizaciones, infraestructura como código y productos desarrollados o mantenidos por Yesode.  
**Estado:** decisiones alineadas con Filipe Nogueira; ratificación conjunta con Davi Ribeiro pendiente. No reemplaza formalmente el ADR-001 ni activa ninguna política de bloqueo.

> Construimos software que representa el negocio, protege a las personas, entrega valor y permanece comprensible a lo largo del tiempo. Buscamos la menor complejidad capaz de sostener la calidad, la seguridad y la evolución exigidas por el problema.

## 1. Propósito

La ingeniería de Yesode debe producir resultados confiables para clientes y usuarios, sin depender de conocimiento tácito, heroísmo operativo ni de la preferencia técnica de un único ingeniero. Nuestras decisiones deben ser enseñables, verificables, justificables y evolutivas.

La calidad es la capacidad de atender una necesidad real con seguridad, corrección, simplicidad, rendimiento, mantenimiento y costo proporcionales. La arquitectura sirve a ese resultado; no es un fin en sí misma.

## 2. Principios

### 2.1. El negocio va primero

La estructura del software debe revelar su finalidad. Organizamos el código por capacidades, contextos y casos de uso (Screaming Architecture). El vocabulario técnico debe reflejar el lenguaje del negocio, incluso al traducir conceptos al inglés.

### 2.2. El dominio protege sus invariantes

Modelamos reglas relevantes con DDD y dominios ricos. Las entidades tienen identidad y comportamiento; los Value Objects representan conceptos y restricciones; los agregados delimitan la consistencia. Los estados inválidos deben ser difíciles de construir e imposibles de persistir por flujos autorizados. No introducimos agregados, eventos y abstracciones donde no hay comportamiento que los justifique.

### 2.3. Fronteras explícitas, dependencias conscientes

Preferimos módulos cohesivos, contratos explícitos y dependencias dirigidas hacia políticas estables. En el Core, el dominio y la aplicación no dependen directamente de los mecanismos externos. Puertos y adaptadores aíslan integraciones. La infraestructura es sustituible en la medida en que el contrato y las diferencias semánticas lo permiten; no prometemos sustituciones gratuitas.

### 2.4. La simplicidad es disciplina

Aplicamos SOLID, Clean Code, YAGNI y separación de responsabilidades de modo pragmático. Los nombres revelan intención, las funciones tienen propósito claro y la duplicación solo se abstrae cuando la semántica es realmente compartida. Preferimos una implementación directa y comprensible a una jerarquía genérica sin necesidad concreta.

### 2.5. Corrección demostrable

Las pruebas forman parte de la arquitectura. Los comportamientos, invariantes, contratos, fallos esperados, concurrencia relevante y fronteras de confianza deben ser verificables. La aprobación de una suite no elimina la necesidad de revisión ni validación operacional. No alteramos pruebas para ocultar defectos.

### 2.6. Seguridad y privacidad desde el inicio

Aplicamos menor privilegio, autenticación y autorización explícitas, aislamiento de ambientes y datos, validación de entradas, protección de credenciales y dependencias, y tratamiento seguro de fallos. La criticidad orienta la profundidad de las verificaciones, no la existencia de la seguridad. Consideramos amenazas tanto en el diseño como durante la operación. No hacemos afirmaciones de certificación o cumplimiento sin evidencias.

### 2.7. Entregas pequeñas y recuperables

Preferimos cambios cohesivos, revisables e incrementales, con criterios de aceptación y estrategia de recuperación proporcionales al riesgo. Un release debe ser trazable al código, a las verificaciones y a las aprobaciones pertinentes. Promoción, deploy y operación son etapas distintas.

### 2.8. El software es un servicio en operación

Diseñamos para diagnosticar fallos, recuperar el servicio, restaurar datos y evolucionar contratos. Definimos objetivos observables de confiabilidad según el contexto. Recopilamos solamente telemetría útil y protegemos la información sensible. Evitamos exigir disponibilidad o complejidad operacional que el producto no puede sostener.

### 2.9. El código comunica

Identificadores, nombres técnicos, contratos nuevos, endpoints, esquemas y commits se escriben en inglés. La documentación interna, ADRs, guías de negocio y comunicación con clientes brasileños utilizan portugués (PT-BR), con versiones en otros idiomas cuando es necesario. Los textos de la interfaz siguen el idioma del usuario. Los nombres propios, términos de negocio intraducibles y contratos legados externos se tratan explícitamente; no se altera un contrato existente solo para estandarizar el idioma.

### 2.10. La calidad es colectiva y la sostenibilidad importa

Se evalúan procesos y resultados de equipos y productos, no líneas de código ni rankings de personas. El ritmo de entrega debe ser sostenible. El feedback es específico y respetuoso. Los desarrolladores y los agentes de IA obedecen los mismos criterios; la responsabilidad y la aprobación final son humanas.

## 3. Arquitectura de referencia

Yesode no impone una topología única. Elegimos por problema, fronteras de negocio, consistencia, aislamiento de fallos, escala, autonomía de entrega, capacidad operacional y costo. Los monolitos modulares, microservicios, arquitecturas orientadas a eventos, serverless y soluciones más simples son legítimos. En ausencia de un beneficio demostrable de distribución, preferimos la menor topología que satisfaga los requisitos. Los microservicios son una opción respetada, no una obligación ni sinónimo de Bounded Context. Un contexto puede permanecer como módulo o constituir un servicio independiente; la separación física exige ADR y responsabilidades operacionales explícitas. Core/Lean es una decisión sobre modelado e implementación, independiente de la topología de deploy.

### Yesode Core — reglas y riesgo relevantes

Organización por Bounded Contexts y módulos en la raíz del código de negocio (por ejemplo, src/Identity, src/Billing); dentro de cada módulo Core, dominio, aplicación, infraestructura y fronteras de presentación según el lenguaje. Pueden existir directorios técnicos de bootstrap, pruebas, deploy y componentes compartidos, sin dominar la estructura ni convertirse en dependencias indiscriminadas. El dominio es independiente de frameworks de persistencia y transporte. Las reglas e invariantes quedan en el modelo; la aplicación coordena casos de uso, autorización y transacciones según responsabilidades. Los repositorios de escritura están orientados a Aggregate Roots, no a tablas. Las consultas de lectura pueden usar proyecciones y puertos específicos sin reconstruir agregados innecesariamente. Eventos, outbox, CQRS y otras técnicas se introducen cuando existe una necesidad demostrable.

### Yesode Lean — simplicidad con responsabilidad

Organización por capacidades y Vertical Slices autocontenidos. Los handlers coordinan operaciones y pueden usar ORM o Query Builder directamente para casos simples. No creamos repositorios genéricos para ocultar consultas triviales. Las reglas relevantes continúan siendo explícitas; la lógica no debe quedar dispersa en controllers, UI o base de datos sin justificación. Las integraciones con efectos externos y límites de confianza se tratan con contratos apropiados. Seguridad, consistencia, tratamiento de errores y pruebas siguen siendo obligatorios.

### Evolución híbrida

Clasificamos por contexto, no por tamaño de equipo ni lenguaje. La arquitectura puede combinar Core y Lean, incluso Vertical Slices dentro de la Application de un Core. En caso de duda, comenzamos con el modelo más simple que controle los riesgos conocidos. Los módulos evolucionan cuando surgen invariantes complejas, concurrencia, reglas de estado, efectos externos o necesidad de aislamiento.

| Criterio | Favorece Core | Favorece Lean |
|---|---|---|
| Reglas | Invariantes cruzadas, estados y cálculos | Registro, consulta, reporte |
| Consecuencia de fallo | Daños financieros, privacidad o integridad | Impacto reducido, reversible |
| Consistencia | Disputa de estado, transacciones críticas | Operaciones simples |
| Integraciones | Contratos complejos, efectos críticos | Pocas dependencias simples |
| Evolución | Reglas en expansión y mantenimiento largo | Validación ligera o alcance delimitado |

**Criterio de clasificación:** dos criterios relevantes favorecen Core; un factor crítico puede exigir tratamiento Core o arquitectura equivalente, mediante análisis explícito de riesgo. Un dominio sensible no puede flexibilizarse solo por ser MVP. La vida útil larga por sí sola no vuelve obligatorio DDD táctico.

### Patrones de implementación

Aggregate Root, Value Object y Domain Events atienden al modelado de negocio; Repository, Adapter y Unit of Work ayudan a preservar fronteras y consistencia; Factory, Strategy, State, Specification y Result atienden problemas específicos; Outbox, Idempotency y Circuit Breaker son opciones para la confiabilidad de integraciones. Cada proyecto nace de una Solution Base versionada por stack y perfil: estructura inicial, configuración, CI, pruebas, convenciones, lint, seguridad y contratos aplicables. La base obligatoria es una fundación mínima, no un paquete de abstracciones. Las plantillas Core y Lean demuestran una implementación de referencia ejecutable y pueden usarse en el mismo producto. El catálogo diferencia patrones obligatorios cuando aplica su disparador, recomendados y opcionales; no obliga a usar patterns sin problema real. Cada adopción debe responder: ¿qué problema resuelve, qué costo introduce y cómo se validará?

## 4. Ingeniería medible

**Dirección alineada con Filipe:** combinar DORA, SPACE, métricas de calidad orientadas por riesgo e indicadores de equipo/producto; nunca un ranking individual. Los límites numéricos se definen por producto a partir de baseline, riesgo y objetivo, no por imposición universal.

### 4.1. Entrega — DORA

| Indicador | Medida operacional propuesta |
|---|---|
| Frecuencia de deploy | Deploys de producción exitosos por servicio y período |
| Lead time de cambio | Tiempo desde el commit hasta la primera implementación exitosa que lo incluye; mediana y p90 |
| Recuperación de deploy fallido | Tiempo entre fallo detectado de deploy y recuperación verificada |
| Tasa de fallo de cambios | Deploys que exigieron rollback, corrección urgente o intervención, sobre deploys observados |
| Tasa de retrabajo de deploy | Deploys no planificados para remediar defectos/incidentes, sobre deploys observados |

Definir eventos, denominadores y tratamiento de hotfixes y rollbacks antes de comparar períodos. Sin datos suficientes, reportar “muestra insuficiente”, no cero. DORA mide entrega, no productividad individual ni calidad integral del producto.

### 4.2. Experiencia — SPACE

Consideramos satisfacción y bienestar, rendimiento entendido como resultado, actividad como contexto, comunicación y colaboración, y eficiencia y flujo. Usamos señales como tiempo de espera por revisión, fricción de herramientas y percepción voluntaria del equipo. No usamos vigilancia individual, conteo de commits, horas conectadas ni volumen de código como evaluación de desempeño.

### 4.3. Calidad, arquitectura, seguridad y operación

| Indicador | Uso |
|---|---|
| Cobertura de código alterado y reglas críticas testadas | Rastrear 100% de las reglas identificadas a pruebas; la cobertura de líneas/branches es evidencia auxiliar |
| Violaciones arquitectónicas nuevas y excepciones vencidas | Acompañar degradación y deuda técnica |
| Complejidad, duplicación y acoplamiento en puntos alterados | Detectar hotspots; metas por lenguaje y contexto, no por tamaño de archivo |
| Fallos de CI, inestabilidad de la suite y tiempo de feedback | Mejorar la confiabilidad y velocidad de la validación |
| Vulnerabilidades abiertas por riesgo y tiempo de exposición | Priorizar remediación y evitar acumular riesgos |
| Incidentes y defectos escapados | Evaluar calidad percibida y aprender |
| Disponibilidad, latencia p95, errores y consumo del error budget | Acompañar objetivos por servicio; no imponer un SLO universal |
| Restauración validada, RPO y RTO | Demostrar recuperabilidad cuando corresponda |
| Tiempo de entrega de valor y éxito de flujos principales | Conectar ingeniería al producto y al cliente |

Medir inicialmente el baseline por producto; revisar mensualmente tendencias y causas y trimestralmente la estrategia; solo entonces ratificar objetivos ajustados al riesgo y a la realidad. Consolidar futuramente las métricas en Console/Observatory, sin mezclar indiscriminadamente servicios y plataformas. Mantener definiciones, fuentes, ventanas y propietarios versionados. No crear una nota global arbitraria ni incentivos para manipular la métrica.

### 4.4. Corrección y rendimiento en cada incremento

La excelencia comprende comportamiento correcto y rendimiento percibido. En cada funcionalidad: (1) explicitar reglas y criterios de aceptación; (2) implementar y probar; (3) definir presupuesto de rendimiento proporcional al impacto; (4) medir representativamente; (5) optimizar los cuellos de botella comprobados sin romper comportamiento; (6) repetir pruebas, medidas y documentar regresiones relevantes. No se espera concluir todo el producto para iniciar este ciclo. No se exige microbenchmark de getters ni de cada función trivial; el rendimiento se mide al nivel adecuado al impacto del usuario o de la operación: función crítica, caso de uso, endpoint, pantalla o flujo. Los flujos críticos y cambios sensibles tienen pruebas de rendimiento obligatorias. La optimización no autoriza debilitar seguridad, consistencia ni integridad.

### 4.5. 100% de las reglas de negocio, no 100% artificial de líneas

Toda regla identificada, incluyendo excepciones, umbrales, transiciones, permisos y combinaciones relevantes, debe relacionarse con pruebas automatizadas. La regla de negocio es la referencia: cuando cambia, actualizamos requisitos, ejemplos, pruebas, dominio y contratos afectados. En el Core, las invariantes se ejercitan mediante pruebas de dominio independientes de infraestructura; en Lean, por el nivel de prueba que mejor compruebe el comportamiento. Las pruebas de propiedades y mutación son aplicables en dominios críticos. Una cobertura de 100% de líneas no comprueba la corrección de todas las reglas ni garantiza que el inventario esté completo.

Indicador propuesto: reglas identificadas con escenarios automatizados aplicables aprobados / reglas identificadas en el alcance. La meta es 100%; las reglas sin inventario o requisitos ambiguos no pueden presentarse como cobertura integral. La revisión humana verifica suficiencia de los escenarios, trazabilidad y cambios de requisito.

## 5. Política de implementación y Pull Requests

Este manifiesto establece los fundamentos; el Engineering Standard los transforma en reglas identificables con alcance, severidad, justificación, método de verificación y excepción.

Clasificación: **DEBE / NO DEBE** para requisitos; **DEBERÍA** para recomendaciones con justificación cuando se desvían; **PUEDE** para opciones legítimas.

Ejemplos de reglas candidatas:

| ID | Regla | Evidencia |
|---|---|---|
| ARCH-001 | Fronteras arquitectónicas respetadas | Pruebas de dependencias y revisión |
| DOM-001 | Invariantes relevantes protegidas en el Core | Pruebas de dominio y revisión |
| TEST-001 | Cambios de comportamientos críticos verificados | Pruebas y escenarios asociados |
| SEC-001 | Secretos no entran en el código ni en artefactos públicos | Escáner y revisión |
| SEC-002 | Controles de acceso aplicados del lado confiable | Pruebas positivas y negativas |
| API-001 | Contratos preservados o migración explícita | Pruebas de contrato y análisis de compatibilidad |
| DB-001 | Cambios relevantes de esquema versionados y recuperables | Migración validada y estrategia de recuperación |
| LANG-001 | Nuevos identificadores técnicos en inglés | Revisión; excepciones para contratos y nombres propios |
| DOC-001 | Cambios estructurales registrados | ADR y documentación actualizada |

La automatización puede verificar estructura, dependencias, análisis estático, build, pruebas, contratos y riesgos detectables. El modelado, la legibilidad, la intención y la suficiencia de las pruebas requieren criterio humano. Un resultado verde no es prueba total de calidad. Un check ausente o inconcluso no debe anunciarse como aprobado. Seguridad, arquitectura aplicable, protección de reglas y contratos, integridad y CI constituyen bloqueos. El estilo automatizable sigue el estándar por lenguaje; las preferencias personales no bloquean. La rama `main` está protegida: cambios por PR y revisión independiente, gates aprobados y trazabilidad; los cambios críticos exigen aprobación adicional según el riesgo. El bypass de emergencia es restringido, auditado y sujeto a revisión posterior; no autoriza ignorar controles esenciales de seguridad. La implementación de los controles depende de las capacidades del plan de GitHub y de la configuración efectiva; no se presume protección solo por existir un workflow.

## 6. Formación y documentación

La ruta de onboarding parte del manifiesto, pasa por ejemplos reales de Core y Lean, ejercicios de modelado, prueba y revisión, y termina en un primer PR supervisado. El Handbook enseña decisiones, ejemplos correctos y antipatrones; el Standard define reglas; los ADRs justifican elecciones; los Quality Gates comprueban verificaciones.

**Dirección pública alineada con Filipe:** el futuro portal docs.yesode.com publica manifiesto, metodología, guías públicas y documentación de APIs de Yesode; las políticas operacionales sensibles permanecen privadas. El contenido público debe pasar por revisión de exposición de datos. No publicar secretos, topología administrativa privada, credenciales, detalles de acceso interno ni información de clientes sin autorización.

La documentación de las APIs debe tener una fuente de contratos versionada (se recomienda OpenAPI para HTTP), ejemplos verificables, autenticación, errores, límites cuando corresponda, compatibilidad, changelog y guías de integración. Documentar webhooks, validación de firmas e idempotencia cuando el producto los ofrezca. No anunciar endpoints, SDKs ni funcionalidades aún no implementados.

## 7. Gobernanza y evolución

El manifiesto es la referencia de principios. El AGENTS.md maestro apunta a la versión autorizada del estándar y a la documentación pública en docs.yesode.com; las instrucciones privadas y específicas de cada proyecto complementan la base. Los agentes deben consultar la fuente versionada, no depender de la memoria ni copiar políticas desactualizadas. El contexto local no reduce requisitos centrales sin excepción aprobada. El acceso a documentos y herramientas sigue el menor privilegio. El Engineering Standard, los ADRs, el catálogo de patrones, los estándares por lenguaje y los validadores evolucionan versionados. Cada repositorio declara la versión aplicable y los perfiles por módulo, con adopción progresiva en los legados. La fuente de la política y sus validadores deben tener controles independientes y proporcionales a las capacidades de la plataforma. No se debe reescribir todos los productos para adecuar estética o estructura.

Los cambios estructurales exigen aprobación de Filipe y Davi, por PR versionado y ADR cuando corresponda. Revisar referencias y controles de seguridad mensualmente y tratar vulnerabilidades relevantes de inmediato, sin esperar a la revisión mensual. Las excepciones indican regla, alcance, justificación, riesgo residual, responsable, controles compensatorios y vigencia. Para seguridad, solo riesgos residuales bajos son elegibles, con comprobación, aprobación humana y seguimiento; los riesgos críticos y altos aplicables no se aceptan como deuda para postergar. La expiración impide nuevas aprobaciones dentro del alcance hasta la corrección o reevaluación formal; la renovación no es automática. Los controles esenciales no pueden ignorarse silenciosamente.

## 8. Registro de decisiones — 62 ítems

El cuadro siguiente registra la alineación con Filipe. Las alternativas recomendadas fueron aceptadas en bloque, excepto las observaciones expresas, consolidadas en los ítems identificados. Aún no representa aprobación formal conjunta.

| ID | Decisión |
|---|---|
| 01 | Topología elegida según el problema; microservicios, monolito modular y alternativas evaluados por ADR. |
| 02 | Core y Lean coexisten en el mismo producto. |
| 03 | Perfil por riesgo, reglas, consistencia y costo de cambio. |
| 04 | Dominios ricos para reglas e invariantes relevantes. |
| 05 | Bounded Contexts/módulos en la raíz de negocio; Clean/Hexagonal dentro de cada Core. |
| 06 | Solution Base versionada con plantillas por stack/perfil y catálogo contextual de patterns y antipatrones. |
| 07 | Abstracciones en las fronteras y donde existe necesidad concreta. |
| 08 | Código y commits en inglés; documentación interna en PT-BR; pública preparada para internacionalización. |
| 09 | Stacks preferentes; alternativas justificadas. |
| 10 | Formateo automatizado por lenguaje. |
| 11 | Complejidad, cohesión, acoplamiento y responsabilidad contextualizados. |
| 12 | Dependencias evaluadas por necesidad, mantenimiento, licencia, seguridad y costo. |
| 13 | TDD preferente, especialmente en dominios críticos; pruebas de comportamiento obligatorias. |
| 14 | 100% de las reglas de negocio identificadas rastreadas a escenarios automatizados; metas técnicas por perfil. |
| 15 | Pruebas de mutación aplicables a dominios críticos. |
| 16 | Pruebas de arquitectura en el Core; fronteras aplicables verificadas en Lean. |
| 17 | Integración y E2E en flujos críticos. |
| 18 | Corrección, medición y optimización incrementales; pruebas de rendimiento en flujos críticos y cambios relevantes. |
| 19 | OWASP ASVS y NIST SSDF como referencias, con revisión mensual. |
| 20 | Threat Modeling para sistemas críticos, nuevas fronteras y cambios sensibles. |
| 21 | Bloquear riesgos críticos y altos aplicables; demás riesgos acompañados con plazo. |
| 22 | Secure/Privacy by Design, menor privilegio, defensa en profundidad y enfoque Zero Trust por defecto, controles proporcionales. |
| 23 | Excepción de seguridad solo con riesgo residual bajo; controles esenciales no dispensados; expiración y seguimiento. |
| 24 | HTTP/REST cuando es simple y suficiente; otros protocolos según necesidad; ninguna API layer artificial cuando es innecesaria. |
| 25 | OpenAPI para APIs HTTP aplicables, contratos y ejemplos versionados. |
| 26 | Compatibilidad retroactiva, contratos explícitos y deprecación planificada. |
| 27 | Repositorios por Aggregate Root en el Core; consultas/proyecciones específicas; ORM directo en Lean. |
| 28 | Migraciones, propiedad de datos, integridad, retención, respaldo y aislamiento según riesgo. |
| 29 | Trunk-based adaptado a PRs cortos, ramas temporales y main protegida. |
| 30 | Conventional Commits en inglés. |
| 31 | Seguridad, arquitectura aplicable, pruebas críticas, contratos, integridad y CI bloquean aprobación. |
| 32 | Revisión humana independiente; aprobación adicional en cambios críticos. |
| 33 | La IA revisa y asiste; los humanos analizan intención, valor y riesgo de negocio y aprueban. |
| 34 | Bypass de emergencia restringido, auditado y revisado; sin dispensa de controles esenciales. |
| 35 | Releases automatizados según riesgo, con gates, evidencias y aprobación cuando sea necesaria. |
| 36 | DORA, SPACE, calidad, confiabilidad y resultados de producto. |
| 37 | Métricas de procesos, equipos y productos; sin ranking individual. |
| 38 | Baseline y metas progresivas por riesgo. |
| 39 | Acoplamiento, ciclos, complejidad, violaciones, hotspots y deuda. |
| 40 | GitHub y validadores como fuentes; futura consolidación en Console/Observatory. |
| 41 | Revisión mensual de ingeniería y trimestral de estrategia. |
| 42 | Logs estructurados, métricas, trazas y correlación según necesidad. |
| 43 | SLIs, SLOs y error budgets por producto y criticidad. |
| 44 | RPO/RTO proporcionales y restauración periódicamente validada. |
| 45 | Incidentes clasificados, comunicación, recuperación y post-mortem sin culpabilización. |
| 46 | Frontend por negocio y funcionalidades, componentes y design system. |
| 47 | Mobile-first para productos con UI, con experiencias específicas para pantallas y dispositivos; mobile prioriza acciones y concisión sin perder información esencial. |
| 48 | WCAG 2.2 AA como objetivo verificable. |
| 49 | Fundamentos y componentes compartidos; identidad propia por producto. |
| 50 | La IA obedece las mismas políticas, límites de acceso y revisión humana. |
| 51 | AGENTS.md maestro versionado, consulta a documentación autorizada y complementos locales. |
| 52 | Los agentes implementan, prueban y preparan PRs dentro del alcance; operaciones críticas exigen autorización. |
| 53 | Clasificación de datos, controles de acceso, contexto mínimo y protección de secretos/clientes. |
| 54 | Handbook, ruta práctica, ejemplos y primer PR supervisado. |
| 55 | ADR para decisiones estructurales, tecnologías relevantes y cambios de arquitectura. |
| 56 | Filipe y Davi aprueban cambios estructurales; evolución por PR/ADR. |
| 57 | Deuda registrada por riesgo; bloquear nuevas violaciones relevantes. |
| 58 | Auditoría y baseline en legados; adecuación progresiva. |
| 59 | Manifiesto, metodología, guías y APIs públicos; políticas operacionales sensibles privadas. |
| 60 | Portal PT-BR por defecto, con inglés para internacionalización. |
| 61 | Docs as Code, Markdown/MDX versionados y publicación automatizada. |
| 62 | Engineering Standard en repositorio propio; portal independiente consume contenido versionado y autorizado. |

## 9. Próximas entregas

1. Ratificar esta revisión con Filipe y Davi y registrar el ADR que complementa o reemplaza el original.
2. Consolidar Engineering Standard, Handbook, catálogo de patrones, matriz de revisión y plantillas de las Solution Bases.
3. Establecer inventario de reglas de negocio y evidencias por producto, validadores reproducibles y proceso de excepciones.
4. Validar Quality Gates en un repositorio piloto; garantizar que el candidato evaluado no pueda desactivar su propio gate.
5. Auditar repositorios existentes en modo solo lectura antes de imponer gates. Adoptar controles progresivamente, sin refactorizaciones masivas.
6. Diseñar docs.yesode.com con separación entre contenido público y privado e integrar métricas a medida que haya datos confiables.

No se alteraron repositorios, DNS, workflows, infraestructura ni reglas de GitHub. La implementación, publicación y límites numéricos específicos aún se planificarán. La edición del manifiesto no equivale a la aplicación de la política.

## 10. Referencias de apoyo

Las siguientes referencias fundamentan la propuesta sin reemplazar decisiones propias de Yesode. La adopción de prácticas no implica certificación ni cumplimiento formal.

- DORA — evolución de las métricas de entrega: https://dora.dev/insights/dora-metrics-history/
- Forsgren et al. — The SPACE of Developer Productivity: https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/
- NIST — Secure Software Development Framework, SP 800-218: https://csrc.nist.gov/pubs/sp/800/218/final
- OWASP — Application Security Verification Standard: https://asvs.owasp.org/
- Google SRE — Embracing Risk: https://sre.google/sre-book/embracing-risk/
- OpenAPI Initiative — OpenAPI Specification: https://spec.openapis.org/oas/latest.html

---

**La arquitectura existe para servir al negocio. La calidad existe para sustentar la confianza. La ingeniería existe para entregar valor de manera responsable.**
