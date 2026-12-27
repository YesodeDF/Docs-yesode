# Yesode Engineering Manifesto

**Versão:** 0.2.0 — alinhamento consolidado por Filipe  
**Data:** 18 de dezembro de 2026  
**Fundamento:** ADR-001 — Padrão Arquitetural e Manifesto de Engenharia da Yesode, de 16/12/2026, por Filipe Nogueira e Davi Ribeiro.  
**Escopo:** todos os softwares, bibliotecas, APIs, automações, infraestrutura como código e produtos desenvolvidos ou mantidos pela Yesode.  
**Status:** decisões alinhadas com Filipe Nogueira; ratificação conjunta com Davi Ribeiro pendente. Não substitui formalmente o ADR-001 nem ativa qualquer política de bloqueio.

> Construímos software que representa o negócio, protege as pessoas, entrega valor e permanece compreensível ao longo do tempo. Buscamos a menor complexidade capaz de sustentar a qualidade, a segurança e a evolução exigidas pelo problema.

## 1. Propósito

A engenharia da Yesode deve produzir resultados confiáveis para clientes e usuários, sem depender de conhecimento tácito, heroísmo operacional ou da preferência técnica de um único engenheiro. Nossas decisões devem ser ensináveis, verificáveis, justificáveis e evolutivas.

Qualidade é a capacidade de atender a uma necessidade real com segurança, correção, simplicidade, desempenho, manutenção e custo proporcionais. Arquitetura serve a esse resultado; não é um fim em si mesma.

## 2. Princípios

### 2.1. O negócio vem primeiro

A estrutura do software deve revelar sua finalidade. Organizamos o código por capacidades, contextos e casos de uso (Screaming Architecture). O vocabulário técnico deve refletir a linguagem do negócio, inclusive ao traduzir conceitos para o inglês.

### 2.2. O domínio protege suas invariantes

Modelamos regras relevantes com DDD e domínios ricos. Entidades têm identidade e comportamento; Value Objects representam conceitos e restrições; agregados delimitam consistência. Estados inválidos devem ser difíceis de construir e impossíveis de persistir por fluxos autorizados. Não introduzimos agregados, eventos e abstrações onde não há comportamento que os justifique.

### 2.3. Fronteiras explícitas, dependências conscientes

Preferimos módulos coesos, contratos explícitos e dependências direcionadas para políticas estáveis. No Core, domínio e aplicação não dependem diretamente dos mecanismos externos. Portas e adaptadores isolam integrações. A infraestrutura é substituível na medida em que o contrato e as diferenças semânticas permitem; não prometemos substituições gratuitas.

### 2.4. Simplicidade é disciplina

Aplicamos SOLID, Clean Code, YAGNI e separação de responsabilidades de modo pragmático. Nomes revelam intenção, funções têm propósito claro e duplicação só é abstraída quando a semântica é realmente compartilhada. Preferimos uma implementação direta e compreensível a uma hierarquia genérica sem necessidade concreta.

### 2.5. Correção demonstrável

Testes fazem parte da arquitetura. Comportamentos, invariantes, contratos, falhas esperadas, concorrência relevante e fronteiras de confiança devem ser verificáveis. A aprovação de uma suíte não elimina a necessidade de revisão ou validação operacional. Não alteramos testes para esconder defeitos.

### 2.6. Segurança e privacidade desde o início

Aplicamos menor privilégio, autenticação e autorização explícitas, isolamento de ambientes e dados, validação de entradas, proteção de credenciais e dependências, e tratamento seguro de falhas. A criticidade orienta a profundidade de verificações, não a existência da segurança. Consideramos ameaças tanto no desenho quanto durante a operação. Não fazemos alegações de certificação ou conformidade sem evidências.

### 2.7. Entregas pequenas e recuperáveis

Preferimos mudanças coesas, revisáveis, incrementais, com critérios de aceitação e estratégia de recuperação proporcionais ao risco. Um release deve ser rastreável ao código, às verificações e às aprovações pertinentes. Promoção, deploy e operação são etapas distintas.

### 2.8. Software é um serviço em operação

Projetamos para diagnosticar falhas, recuperar serviço, restaurar dados e evoluir contratos. Definimos objetivos observáveis de confiabilidade conforme o contexto. Coletamos somente telemetria útil e protegemos informações sensíveis. Evitamos exigir disponibilidade ou complexidade operacional que o produto não consegue sustentar.

### 2.9. Código comunica

Identificadores, nomes técnicos, contratos novos, endpoints, esquemas e commits são escritos em inglês. Documentação interna, ADRs, guias de negócio e comunicação com clientes brasileiros utilizam português (PT-BR), com versões em outros idiomas quando necessário. Textos da interface seguem o idioma do usuário. Nomes próprios, termos de negócio intraduzíveis e contratos legados externos são tratados explicitamente; não se altera um contrato existente apenas para padronizar idioma.

### 2.10. Qualidade é coletiva e sustentabilidade importa

Avaliam-se processos e resultados de equipes e produtos, não linhas de código ou rankings de pessoas. O ritmo de entrega deve ser sustentável. Feedback é específico e respeitoso. Desenvolvedores e agentes de IA obedecem aos mesmos critérios; a responsabilidade e a aprovação final são humanas.

## 3. Arquitetura de referência

A Yesode não impõe uma topologia única. Escolhemos por problema, fronteiras de negócio, consistência, isolamento de falhas, escala, autonomia de entrega, capacidade operacional e custo. Monólitos modulares, microsserviços, arquiteturas orientadas a eventos, serverless e soluções mais simples são legítimos. Na ausência de benefício demonstrável de distribuição, preferimos a menor topologia que satisfaça os requisitos. Microsserviços são uma opção respeitada, não uma obrigação nem sinônimo de Bounded Context. Um contexto pode permanecer como módulo ou constituir um serviço independente; a separação física exige ADR e responsabilidades operacionais explícitas. Core/Lean é uma decisão sobre modelagem e implementação, independente da topologia de deploy.

### Yesode Core — regras e risco relevantes

Organização por Bounded Contexts e módulos na raiz do código de negócio (por exemplo, src/Identity, src/Billing); dentro de cada módulo Core, domínio, aplicação, infraestrutura e fronteiras de apresentação conforme a linguagem. Diretórios técnicos de bootstrap, testes, deploy e componentes compartilhados podem existir, sem dominar a estrutura nem virar dependências indiscriminadas. O domínio é independente de frameworks de persistência e transporte. Regras e invariantes ficam no modelo; a aplicação coordena casos de uso, autorização e transações conforme responsabilidades. Repositórios de escrita são orientados a Aggregate Roots, não a tabelas. Consultas de leitura podem usar projeções e portas específicas sem reconstruir agregados desnecessariamente. Eventos, outbox, CQRS e outras técnicas são introduzidos quando há necessidade demonstrável.

### Yesode Lean — simplicidade com responsabilidade

Organização por capacidades e Vertical Slices autocontidas. Handlers coordenam operações e podem usar ORM ou Query Builder diretamente para casos simples. Não criamos repositórios genéricos para ocultar consultas triviais. Regras relevantes continuam explícitas; a lógica não deve ficar espalhada em controllers, UI ou banco sem justificativa. Integrações com efeitos externos e limites de confiança são tratadas com contratos apropriados. Segurança, consistência, tratamento de erros e testes permanecem obrigatórios.

### Evolução híbrida

Classificamos por contexto, não por tamanho de equipe ou linguagem. A arquitetura pode combinar Core e Lean, inclusive Vertical Slices dentro da Application de um Core. Em dúvida, começamos com o modelo mais simples que controle os riscos conhecidos. Módulos evoluem quando surgem invariantes complexas, concorrência, regras de estado, efeitos externos ou necessidade de isolamento.

| Critério | Favorece Core | Favorece Lean |
|---|---|---|
| Regras | Invariantes cruzadas, estados e cálculos | Cadastro, consulta, relatório |
| Consequência de falha | Danos financeiros, privacidade ou integridade | Impacto reduzido, reversível |
| Consistência | Disputa de estado, transações críticas | Operações simples |
| Integrações | Contratos complexos, efeitos críticos | Poucas dependências simples |
| Evolução | Regras em expansão e longa manutenção | Validação leve ou escopo delimitado |

**Critério de classificação:** dois critérios relevantes favorecem Core; um fator crítico pode exigir tratamento Core ou arquitetura equivalente, mediante análise explícita de risco. Um domínio sensível não pode ser flexibilizado apenas por ser MVP. Vida útil longa isoladamente não torna DDD tático obrigatório.

### Padrões de implementação

Aggregate Root, Value Object e Domain Events atendem à modelagem de negócio; Repository, Adapter e Unit of Work ajudam a preservar fronteiras e consistência; Factory, Strategy, State, Specification e Result atendem problemas específicos; Outbox, Idempotency e Circuit Breaker são opções para confiabilidade de integrações. Cada projeto nasce de uma Solution Base versionada por stack e perfil: estrutura inicial, configuração, CI, testes, convenções, lint, segurança e contratos aplicáveis. A base obrigatória é uma fundação mínima, não um pacote de abstrações. Templates Core e Lean demonstram implementação de referência executável e podem ser usados no mesmo produto. O catálogo diferencia padrões obrigatórios quando seu gatilho se aplica, recomendados e opcionais; não obriga patterns sem problema real. Cada adoção deve responder: qual problema resolve, qual custo introduz e como será validada?

## 4. Engenharia mensurável

**Direção alinhada com Filipe:** combinar DORA, SPACE, métricas de qualidade orientadas por risco e indicadores de equipe/produto; nunca um ranking individual. Limites numéricos são definidos por produto a partir de baseline, risco e objetivo, não por imposição universal.

### 4.1. Entrega — DORA

| Indicador | Medida operacional proposta |
|---|---|
| Frequência de deploy | Deploys de produção bem-sucedidos por serviço e período |
| Lead time de mudança | Tempo do commit até a primeira implantação bem-sucedida que o inclui; mediana e p90 |
| Recuperação de deploy com falha | Tempo entre falha detectada de deploy e recuperação verificada |
| Taxa de falha de mudanças | Deploys que exigiram rollback, correção urgente ou intervenção, sobre deploys observados |
| Taxa de retrabalho de deploy | Deploys não planejados para remediar defeitos/incidentes, sobre deploys observados |

Definir eventos, denominadores e tratamento de hotfixes e rollbacks antes de comparar períodos. Sem dados suficientes, reportar “amostra insuficiente”, não zero. DORA mede entrega, não produtividade individual nem qualidade integral do produto.

### 4.2. Experiência — SPACE

Consideramos satisfação e bem-estar, performance entendida como resultado, atividade como contexto, comunicação e colaboração, e eficiência e fluxo. Usamos sinais como tempo de espera por revisão, fricção de ferramentas e percepção voluntária da equipe. Não usamos vigilância individual, contagem de commits, horas conectadas ou volume de código como avaliação de desempenho.

### 4.3. Qualidade, arquitetura, segurança e operação

| Indicador | Uso |
|---|---|
| Cobertura de código alterado e regras críticas testadas | Rastrear 100% das regras identificadas a testes; cobertura de linhas/branches é evidência auxiliar |
| Violações arquiteturais novas e exceções vencidas | Acompanhar degradação e dívida técnica |
| Complexidade, duplicação e acoplamento em pontos alterados | Detectar hotspots; metas por linguagem e contexto, não por tamanho de arquivo |
| Falhas de CI, instabilidade da suíte e tempo de feedback | Melhorar a confiabilidade e velocidade da validação |
| Vulnerabilidades abertas por risco e tempo de exposição | Priorizar remediação e evitar acumular riscos |
| Incidentes e defeitos escapados | Avaliar qualidade percebida e aprender |
| Disponibilidade, latência p95, erros e consumo do error budget | Acompanhar objetivos por serviço; não impor um SLO universal |
| Restauração validada, RPO e RTO | Demonstrar recuperabilidade quando aplicável |
| Tempo de entrega de valor e sucesso de fluxos principais | Conectar engenharia ao produto e ao cliente |

Medir inicialmente o baseline por produto; revisar mensalmente tendências e causas e trimestralmente a estratégia; só então ratificar objetivos ajustados ao risco e à realidade. Consolidar futuramente as métricas no Console/Observatory, sem misturar indiscriminadamente serviços e plataformas. Manter definições, fontes, janelas e proprietários versionados. Não criar uma nota global arbitrária ou incentivos para manipular a métrica.

### 4.4. Correção e performance em cada incremento

A excelência compreende comportamento correto e desempenho percebido. A cada funcionalidade: (1) explicitar regras e critérios de aceitação; (2) implementar e testar; (3) definir orçamento de desempenho proporcional ao impacto; (4) medir representativamente; (5) otimizar os gargalos comprovados sem quebrar comportamento; (6) repetir testes, medidas e documentar regressões relevantes. Não se espera concluir todo o produto para iniciar esse ciclo. Não se exige microbenchmark de getters ou de cada função trivial; o desempenho é medido no nível adequado ao impacto do usuário ou da operação: função crítica, caso de uso, endpoint, tela ou fluxo. Fluxos críticos e mudanças sensíveis têm testes de desempenho obrigatórios. A otimização não autoriza enfraquecer segurança, consistência ou integridade.

### 4.5. 100% das regras de negócio, não 100% artificial de linhas

Toda regra identificada, incluindo exceções, limiares, transições, permissões e combinações relevantes, deve ser relacionada a testes automatizados. A regra de negócio é a referência: quando muda, atualizamos requisitos, exemplos, testes, domínio e contratos afetados. No Core, invariantes são exercitadas por testes de domínio independentes de infraestrutura; no Lean, pelo nível de teste que melhor comprove o comportamento. Testes de propriedades e mutação são aplicáveis em domínios críticos. Cobertura de 100% de linhas não comprova a correção de todas as regras nem garante que o inventário seja completo.

Indicador proposto: regras identificadas com cenários automatizados aplicáveis aprovados / regras identificadas no escopo. A meta é 100%; regras sem inventário ou requisitos ambíguos não podem ser apresentadas como cobertura integral. Revisão humana verifica suficiência dos cenários, rastreabilidade e mudanças de requisito.

## 5. Política de implementação e Pull Requests

Este manifesto estabelece os fundamentos; o Engineering Standard transforma-os em regras identificáveis com escopo, severidade, justificativa, método de verificação e exceção.

Classificação: **DEVE / NÃO DEVE** para requisitos; **DEVERIA** para recomendações com justificativa quando desviadas; **PODE** para opções legítimas.

Exemplos de regras candidatas:

| ID | Regra | Evidência |
|---|---|---|
| ARCH-001 | Fronteiras arquiteturais respeitadas | Testes de dependências e revisão |
| DOM-001 | Invariantes relevantes protegidas no Core | Testes de domínio e revisão |
| TEST-001 | Mudanças de comportamentos críticos verificadas | Testes e cenários associados |
| SEC-001 | Segredos não entram no código ou artefatos públicos | Scanner e revisão |
| SEC-002 | Controles de acesso aplicados no lado confiável | Testes positivos e negativos |
| API-001 | Contratos preservados ou migração explícita | Testes de contrato e análise de compatibilidade |
| DB-001 | Mudanças relevantes de schema versionadas e recuperáveis | Migração validada e estratégia de recuperação |
| LANG-001 | Novos identificadores técnicos em inglês | Revisão; exceções para contratos e nomes próprios |
| DOC-001 | Mudanças estruturais registradas | ADR e documentação atualizada |

A automação pode verificar estrutura, dependências, análise estática, build, testes, contratos e riscos detectáveis. Modelagem, legibilidade, intenção e suficiência dos testes requerem julgamento. Um resultado verde não é prova total de qualidade. Um check ausente ou inconclusivo não deve ser anunciado como aprovado. Segurança, arquitetura aplicável, proteção de regras e contratos, integridade e CI constituem bloqueios. Estilo automatizável segue o padrão por linguagem; preferências pessoais não bloqueiam. A main é protegida: alterações por PR e revisão independente, gates aprovados e rastreabilidade; mudanças críticas exigem aprovação adicional conforme risco. O bypass emergencial é restrito, auditado e sujeito à revisão posterior; não autoriza ignorar controles essenciais de segurança. A implementação dos controles depende das capacidades do plano GitHub e da configuração efetiva; não se presume proteção apenas por existir um workflow.

## 6. Formação e documentação

A trilha de onboarding parte do manifesto, passa por exemplos reais de Core e Lean, exercícios de modelagem, teste e revisão, e termina em um primeiro PR supervisionado. O Handbook ensina decisões, exemplos corretos e antipadrões; o Standard define regras; ADRs justificam escolhas; Quality Gates comprovam verificações.

**Direção pública alinhada com Filipe:** o futuro portal docs.yesode.com publica manifesto, metodologia, guias públicos e documentação de APIs da Yesode; políticas operacionais sensíveis permanecem privadas. Conteúdo público deve passar por revisão de exposição de dados. Não publicar segredos, topologia administrativa privada, credenciais, detalhes de acesso interno ou informações de clientes sem autorização.

A documentação das APIs deve ter uma fonte de contratos versionada (recomenda-se OpenAPI para HTTP), exemplos verificáveis, autenticação, erros, limites quando aplicáveis, compatibilidade, changelog e guias de integração. Documentar webhooks, validação de assinaturas e idempotência quando oferecidos pelo produto. Não anunciar endpoints, SDKs ou funcionalidades ainda não implementados.

## 7. Governança e evolução

O manifesto é a referência de princípios. O AGENTS.md mestre aponta para a versão autorizada do padrão e para a documentação pública em docs.yesode.com; instruções privadas e específicas de cada projeto complementam a base. Agentes devem consultar a fonte versionada, não depender de memória ou copiar políticas desatualizadas. O contexto local não reduz requisitos centrais sem exceção aprovada. O acesso a documentos e ferramentas segue menor privilégio.  O Engineering Standard, os ADRs, o catálogo de padrões, os padrões por linguagem e os validadores evoluem versionados. Cada repositório declara a versão aplicável e perfis por módulo, com adoção progressiva nos legados. A fonte da política e seus validadores deve ter controles independentes e proporcionais às capacidades da plataforma. Não se deve reescrever todos os produtos para adequar estética ou estrutura.

Alterações estruturais exigem aprovação de Filipe e Davi, por PR versionado e ADR quando aplicável. Revisar referências e controles de segurança mensalmente e tratar vulnerabilidades relevantes imediatamente, sem esperar a revisão mensal. Exceções indicam regra, escopo, justificativa, risco residual, responsável, controles compensatórios e validade. Para segurança, somente riscos residuais baixos são elegíveis, com comprovação, aprovação humana e acompanhamento; riscos críticos e altos aplicáveis não são aceitos como dívida a postergar. Expiração impede novas aprovações dentro do escopo até a correção ou reavaliação formal; renovação não é automática. Controles essenciais não podem ser silenciosamente ignorados.

## 8. Registro de decisões — 62 itens

O quadro abaixo registra o alinhamento com Filipe. As alternativas recomendadas foram aceitas em bloco, exceto as observações expressas, consolidadas nos itens identificados. Ainda não representa aprovação formal conjunta.

| ID | Decisão |
|---|---|
| 01 | Topologia escolhida conforme o problema; microsserviços, monólito modular e alternativas avaliados por ADR. |
| 02 | Core e Lean coexistem no mesmo produto. |
| 03 | Perfil por risco, regras, consistência e custo de mudança. |
| 04 | Domínios ricos para regras e invariantes relevantes. |
| 05 | Bounded Contexts/módulos na raiz de negócio; Clean/Hexagonal dentro de cada Core. |
| 06 | Solution Base versionada com templates por stack/perfil e catálogo contextual de patterns e antipadrões. |
| 07 | Abstrações nas fronteiras e onde existe necessidade concreta. |
| 08 | Código e commits em inglês; documentação interna em PT-BR; pública preparada para internacionalização. |
| 09 | Stacks preferenciais; alternativas justificadas. |
| 10 | Formatação automatizada por linguagem. |
| 11 | Complexidade, coesão, acoplamento e responsabilidade contextualizados. |
| 12 | Dependências avaliadas por necessidade, manutenção, licença, segurança e custo. |
| 13 | TDD preferencial, especialmente nos domínios críticos; testes de comportamento obrigatórios. |
| 14 | 100% das regras de negócio identificadas rastreadas a cenários automatizados; metas técnicas por perfil. |
| 15 | Testes de mutação aplicáveis aos domínios críticos. |
| 16 | Testes de arquitetura no Core; fronteiras aplicáveis verificadas no Lean. |
| 17 | Integração e E2E nos fluxos críticos. |
| 18 | Correção, medição e otimização incrementais; testes de performance nos fluxos críticos e mudanças relevantes. |
| 19 | OWASP ASVS e NIST SSDF como referências, com revisão mensal. |
| 20 | Threat Modeling para sistemas críticos, novas fronteiras e alterações sensíveis. |
| 21 | Bloquear riscos críticos e altos aplicáveis; demais riscos acompanhados com prazo. |
| 22 | Secure/Privacy by Design, menor privilégio, defesa em profundidade e abordagem Zero Trust por padrão, controles proporcionais. |
| 23 | Exceção de segurança só com risco residual baixo; controles essenciais não dispensados; expiração e acompanhamento. |
| 24 | HTTP/REST quando simples e suficiente; outros protocolos conforme necessidade; nenhum API layer artificial quando desnecessário. |
| 25 | OpenAPI para APIs HTTP aplicáveis, contratos e exemplos versionados. |
| 26 | Compatibilidade retroativa, contratos explícitos e depreciação planejada. |
| 27 | Repositórios por Aggregate Root no Core; consultas/projeções específicas; ORM direto no Lean. |
| 28 | Migrações, propriedade de dados, integridade, retenção, backup e isolamento conforme risco. |
| 29 | Trunk-based adaptado a PRs curtos, branches temporárias e main protegida. |
| 30 | Conventional Commits em inglês. |
| 31 | Segurança, arquitetura aplicável, testes críticos, contratos, integridade e CI bloqueiam aprovação. |
| 32 | Revisão humana independente; aprovação adicional em mudanças críticas. |
| 33 | IA revisa e auxilia; humanos analisam intenção, valor e risco de negócio e aprovam. |
| 34 | Bypass emergencial restrito, auditado e revisado; sem dispensa de controles essenciais. |
| 35 | Releases automatizados conforme risco, com gates, evidências e aprovação quando necessária. |
| 36 | DORA, SPACE, qualidade, confiabilidade e resultados de produto. |
| 37 | Métricas de processos, equipes e produtos; sem ranking individual. |
| 38 | Baseline e metas progressivas por risco. |
| 39 | Acoplamento, ciclos, complexidade, violações, hotspots e dívida. |
| 40 | GitHub e validadores como fontes; futura consolidação no Console/Observatory. |
| 41 | Revisão mensal de engenharia e trimestral de estratégia. |
| 42 | Logs estruturados, métricas, traces e correlação conforme necessidade. |
| 43 | SLIs, SLOs e error budgets por produto e criticidade. |
| 44 | RPO/RTO proporcionais e restauração periodicamente validada. |
| 45 | Incidentes classificados, comunicação, recuperação e post-mortem sem culpabilização. |
| 46 | Frontend por negócio e funcionalidades, componentes e design system. |
| 47 | Mobile-first para produtos com UI, com experiências específicas para telas e dispositivos; mobile prioriza ações e concisão sem perder informação essencial. |
| 48 | WCAG 2.2 AA como objetivo verificável. |
| 49 | Fundamentos e componentes compartilhados; identidade própria por produto. |
| 50 | IA obedece às mesmas políticas, limites de acesso e revisão humana. |
| 51 | AGENTS.md mestre versionado, consulta à documentação autorizada e complementos locais. |
| 52 | Agentes implementam, testam e preparam PRs no escopo; operações críticas exigem autorização. |
| 53 | Classificação de dados, controles de acesso, contexto mínimo e proteção de segredos/clientes. |
| 54 | Handbook, trilha prática, exemplos e primeiro PR supervisionado. |
| 55 | ADR para decisões estruturais, tecnologias relevantes e mudanças de arquitetura. |
| 56 | Filipe e Davi aprovam alterações estruturais; evolução por PR/ADR. |
| 57 | Dívida registrada por risco; bloquear novas violações relevantes. |
| 58 | Auditoria e baseline nos legados; adequação progressiva. |
| 59 | Manifesto, metodologia, guias e APIs públicos; políticas operacionais sensíveis privadas. |
| 60 | Portal PT-BR por padrão, com inglês para internacionalização. |
| 61 | Docs as Code, Markdown/MDX versionados e publicação automatizada. |
| 62 | Engineering Standard em repositório próprio; portal independente consome conteúdo versionado e autorizado. |

## 9. Próximas entregas

1. Ratificar esta revisão com Filipe e Davi e registrar o ADR que complementa ou substitui o original.
2. Consolidar Engineering Standard, Handbook, catálogo de padrões, matriz de revisão e templates das Solution Bases.
3. Estabelecer inventário de regras de negócio e evidências por produto, validadores reproduzíveis e processo de exceções.
4. Validar Quality Gates em um repositório piloto; garantir que o candidato avaliado não consiga desativar seu próprio gate.
5. Auditar repositórios existentes em modo somente leitura antes de impor gates. Adotar controles progressivamente, sem refatorações em massa.
6. Projetar docs.yesode.com com separação entre conteúdo público e privado e integrar métricas à medida que houver dados confiáveis.

Não foram alterados repositórios, DNS, workflows, infraestrutura ou regras do GitHub. Implementação, publicação e limites numéricos específicos ainda serão planejados. A edição do manifesto não equivale à aplicação da política.

## 10. Referências de apoio

As seguintes referências fundamentam a proposta sem substituir decisões próprias da Yesode. A adoção de práticas não implica certificação ou conformidade formal.

- DORA — evolução das métricas de entrega: https://dora.dev/insights/dora-metrics-history/
- Forsgren et al. — The SPACE of Developer Productivity: https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/
- NIST — Secure Software Development Framework, SP 800-218: https://csrc.nist.gov/pubs/sp/800/218/final
- OWASP — Application Security Verification Standard: https://asvs.owasp.org/
- Google SRE — Embracing Risk: https://sre.google/sre-book/embracing-risk/
- OpenAPI Initiative — OpenAPI Specification: https://spec.openapis.org/oas/latest.html

---

**A arquitetura existe para servir ao negócio. A qualidade existe para sustentar a confiança. A engenharia existe para entregar valor de maneira responsável.**
