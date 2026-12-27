import type { SupportedLocale } from './types.ts';

export interface UiMessages {
  skipToContent: string;
  openNav: string;
  navAriaLabel: string;
  brandTitle: string;
  searchButton: string;
  searchPlaceholder: string;
  searchDialogLabel: string;
  closeSearch: string;
  searching: string;
  searchEmpty: string;
  visibilityButton: string;
  visibilityTitle: string;
  toggleTheme: string;
  logout: string;
  adminShort: string;
  login: string;
  previewModeLabel: string;
  previewAnonymous: string;
  previewMember: string;
  previewAdmin: string;
  previewShortAdmin: string;
  previewShortMember: string;
  previewShortVisitor: string;
  notFoundTitle: string;
  notFoundDescription: string;
  backHome: string;
  loadingDoc: string;
  loadErrorTitle: string;
  loadErrorDescription: string;
  retry: string;
  heroTitle: string;
  heroDescription: string;
  readManifesto: string;
  signInWithIdentity: string;
  documentCount: (count: number) => string;
  loginDialogLabel: string;
  loginTitle: string;
  loginSubtitle: string;
  loginMemberTitle: string;
  loginMemberDesc: string;
  loginAdminTitle: string;
  loginAdminDesc: string;
  metaOwner: string;
  metaStatus: string;
  metaValidated: string;
  inlineVisibility: string;
  visPublic: string;
  visInternal: string;
  visInternalFull: string;
  visAdminOnly: string;
  visAdminShort: string;
  sensitiveOps: string;
  pdfSubtitle: string;
  pdfOpen: string;
  pdfDownload: string;
  onThisPage: string;
  copy: string;
  copied: string;
  adminTitle: string;
  adminSubtitle: string;
  adminTabMatrix: string;
  adminTabAudit: (count: number) => string;
  adminLoadError: string;
  adminUpdateError: string;
  adminConfirmError: string;
  adminBySection: string;
  adminByDocument: string;
  adminColSection: string;
  adminColDocs: string;
  adminColDefault: string;
  adminColEffective: string;
  adminColChange: string;
  adminColDocument: string;
  adminColEffectiveSource: string;
  adminColDateUtc: string;
  adminColTarget: string;
  adminColTransition: string;
  adminColOperator: string;
  adminColReason: string;
  adminAuditEmpty: string;
  adminSensitiveDialogLabel: string;
  adminSensitiveTitle: string;
  adminSensitiveBody: string;
  adminSensitiveReasonLabel: string;
  adminSensitiveAck: string;
  cancel: string;
  confirmPublish: string;
  languageSelectorLabel: string;
  home: string;
  closeNav: string;
  collapseSidebar: string;
  expandSidebar: string;
  readingProgressLabel: string;
  readTimeMinutes: (mins: number) => string;
  progressPercent: (pct: number) => string;
  previousDoc: string;
  nextDoc: string;
  heroPillLabel: string;
  heroPillCode: string;
  copyLink: string;
  linkCopied: string;
  breadcrumbHome: string;
  exploreSection: string;
}

export const UI_MESSAGES: Record<SupportedLocale, UiMessages> = {
  'pt-BR': {
    skipToContent: 'Pular para o conteúdo',
    openNav: 'Abrir navegação',
    navAriaLabel: 'Menu de documentação',
    brandTitle: 'Yesode Docs — Engenharia, Plataforma & Operações',
    searchButton: 'Buscar...',
    searchPlaceholder: 'Buscar em documentos autorizados...',
    searchDialogLabel: 'Buscar na documentação',
    closeSearch: 'Fechar busca',
    searching: 'Buscando...',
    searchEmpty: 'Nenhum resultado encontrado para o seu nível de acesso.',
    visibilityButton: 'Visibilidade',
    visibilityTitle: 'Governança de visibilidade',
    toggleTheme: 'Alternar tema',
    logout: 'Sair',
    adminShort: 'Admin',
    login: 'Entrar',
    previewModeLabel: 'Modo de visualização:',
    previewAnonymous: 'Visitante Público',
    previewMember: 'Novo Integrante (Interno)',
    previewAdmin: 'Administrador (Acesso Total)',
    previewShortAdmin: 'Admin',
    previewShortMember: 'Integrante',
    previewShortVisitor: 'Visitante',
    notFoundTitle: 'Página não encontrada',
    notFoundDescription: 'Este documento não existe ou requer autenticação pelo Yesode Identity.',
    backHome: 'Voltar ao início',
    loadingDoc: 'Carregando documento...',
    loadErrorTitle: 'Não foi possível carregar a documentação',
    loadErrorDescription: 'Ocorreu uma falha temporária ao consultar o servidor.',
    retry: 'Tentar novamente',
    heroTitle: 'Documentação Oficial Yesode',
    heroDescription:
      'Manifesto de Engenharia, arquitetura de referência (Core, Lean e Systems), trilha de onboarding, Plano Geral da Empresa e runbooks operacionais — com controle de acesso gerenciado pelo Yesode Identity.',
    readManifesto: 'Ler Manifesto (YES)',
    signInWithIdentity: 'Entrar com Yesode Identity',
    documentCount: (count) => `${count} documento(s)`,
    loginDialogLabel: 'Entrar no Yesode Docs',
    loginTitle: 'Entrar com Yesode Identity',
    loginSubtitle: 'Escolha o tipo de acesso conforme seu perfil:',
    loginMemberTitle: 'Integrante Yesode (MFA)',
    loginMemberDesc: 'Onboarding, Plano Geral e Master Plans',
    loginAdminTitle: 'Administrador (Passkey)',
    loginAdminDesc: 'Runbooks e controle de visibilidade',
    metaOwner: 'Responsável:',
    metaStatus: 'Status:',
    metaValidated: 'Validado:',
    inlineVisibility: 'Visibilidade:',
    visPublic: 'Público',
    visInternal: 'Interno',
    visInternalFull: 'Interno (Integrantes)',
    visAdminOnly: 'Somente Admin',
    visAdminShort: 'Admin',
    sensitiveOps: 'Ops Sensível',
    pdfSubtitle: 'Documento servido pelo servidor com verificação de permissão em tempo real.',
    pdfOpen: 'Abrir PDF',
    pdfDownload: 'Baixar PDF',
    onThisPage: 'Nesta página',
    copy: 'Copiar',
    copied: 'Copiado',
    adminTitle: 'Governança de Visibilidade',
    adminSubtitle: 'Controle em tempo real o que fica Público, Interno ou Somente Admin. Toda mudança é auditada.',
    adminTabMatrix: 'Matriz',
    adminTabAudit: (count) => `Auditoria (${count})`,
    adminLoadError: 'Falha ao carregar governança.',
    adminUpdateError: 'Erro ao alterar visibilidade.',
    adminConfirmError: 'Erro ao confirmar publicação.',
    adminBySection: 'Por Seção (Lote)',
    adminByDocument: 'Por Documento',
    adminColSection: 'Seção',
    adminColDocs: 'Documentos',
    adminColDefault: 'Padrão',
    adminColEffective: 'Efetiva',
    adminColChange: 'Alterar',
    adminColDocument: 'Documento',
    adminColEffectiveSource: 'Efetiva / Origem',
    adminColDateUtc: 'Data (UTC)',
    adminColTarget: 'Alvo',
    adminColTransition: 'Transição',
    adminColOperator: 'Operador',
    adminColReason: 'Justificativa',
    adminAuditEmpty: 'Nenhuma alteração registrada ainda.',
    adminSensitiveDialogLabel: 'Confirmar publicação sensível',
    adminSensitiveTitle: 'Publicação de conteúdo sensível',
    adminSensitiveBody:
      'Você está prestes a tornar público este item. Confirme que não há exposição de endereço privado, segredo ou procedimento operacional restrito:',
    adminSensitiveReasonLabel: 'Justificativa (mínimo 10 caracteres)',
    adminSensitiveAck: 'Confirmo que revisei os riscos e desejo publicar este item.',
    cancel: 'Cancelar',
    confirmPublish: 'Confirmar e publicar',
    languageSelectorLabel: 'Idioma da documentação',
    home: 'Início',
    closeNav: 'Fechar navegação',
    collapseSidebar: 'Recolher menu lateral',
    expandSidebar: 'Expandir menu lateral',
    readingProgressLabel: 'Progresso de leitura',
    readTimeMinutes: (mins) => `${mins} min de leitura`,
    progressPercent: (pct) => `${pct}% lido`,
    previousDoc: 'Anterior',
    nextDoc: 'Próximo',
    heroPillLabel: 'Manifesto de Engenharia:',
    heroPillCode: 'engineering/manifesto',
    copyLink: 'Copiar link do documento',
    linkCopied: 'Link copiado',
    breadcrumbHome: 'Docs',
    exploreSection: 'Explorar seção',
  },
  en: {
    skipToContent: 'Skip to content',
    openNav: 'Open navigation',
    navAriaLabel: 'Documentation menu',
    brandTitle: 'Yesode Docs — Engineering, Platform & Operations',
    searchButton: 'Search...',
    searchPlaceholder: 'Search authorized documents...',
    searchDialogLabel: 'Search documentation',
    closeSearch: 'Close search',
    searching: 'Searching...',
    searchEmpty: 'No results found for your access level.',
    visibilityButton: 'Visibility',
    visibilityTitle: 'Visibility governance',
    toggleTheme: 'Toggle theme',
    logout: 'Sign out',
    adminShort: 'Admin',
    login: 'Sign in',
    previewModeLabel: 'Preview mode:',
    previewAnonymous: 'Public Visitor',
    previewMember: 'Team Member (Internal)',
    previewAdmin: 'Administrator (Full Access)',
    previewShortAdmin: 'Admin',
    previewShortMember: 'Member',
    previewShortVisitor: 'Visitor',
    notFoundTitle: 'Page not found',
    notFoundDescription: 'This document does not exist or requires authentication via Yesode Identity.',
    backHome: 'Back to home',
    loadingDoc: 'Loading document...',
    loadErrorTitle: 'Unable to load documentation',
    loadErrorDescription: 'A temporary error occurred while contacting the server.',
    retry: 'Try again',
    heroTitle: 'Official Yesode Documentation',
    heroDescription:
      'Engineering Manifesto, reference architecture (Core, Lean, and Systems), onboarding track, Company Master Plan, and operational runbooks — with access control managed by Yesode Identity.',
    readManifesto: 'Read Manifesto (YES)',
    signInWithIdentity: 'Sign in with Yesode Identity',
    documentCount: (count) => `${count} document${count === 1 ? '' : 's'}`,
    loginDialogLabel: 'Sign in to Yesode Docs',
    loginTitle: 'Sign in with Yesode Identity',
    loginSubtitle: 'Choose the access type for your profile:',
    loginMemberTitle: 'Yesode Member (MFA)',
    loginMemberDesc: 'Onboarding, Master Plan, and Product Plans',
    loginAdminTitle: 'Administrator (Passkey)',
    loginAdminDesc: 'Runbooks and visibility controls',
    metaOwner: 'Owner:',
    metaStatus: 'Status:',
    metaValidated: 'Validated:',
    inlineVisibility: 'Visibility:',
    visPublic: 'Public',
    visInternal: 'Internal',
    visInternalFull: 'Internal (Members)',
    visAdminOnly: 'Admin Only',
    visAdminShort: 'Admin',
    sensitiveOps: 'Sensitive Ops',
    pdfSubtitle: 'Served by the server with real-time permission verification.',
    pdfOpen: 'Open PDF',
    pdfDownload: 'Download PDF',
    onThisPage: 'On this page',
    copy: 'Copy',
    copied: 'Copied',
    adminTitle: 'Visibility Governance',
    adminSubtitle: 'Control in real time what is Public, Internal, or Admin Only. Every change is audited.',
    adminTabMatrix: 'Matrix',
    adminTabAudit: (count) => `Audit (${count})`,
    adminLoadError: 'Failed to load governance data.',
    adminUpdateError: 'Error updating visibility.',
    adminConfirmError: 'Error confirming publication.',
    adminBySection: 'By Section (Batch)',
    adminByDocument: 'By Document',
    adminColSection: 'Section',
    adminColDocs: 'Documents',
    adminColDefault: 'Default',
    adminColEffective: 'Effective',
    adminColChange: 'Change',
    adminColDocument: 'Document',
    adminColEffectiveSource: 'Effective / Source',
    adminColDateUtc: 'Date (UTC)',
    adminColTarget: 'Target',
    adminColTransition: 'Transition',
    adminColOperator: 'Operator',
    adminColReason: 'Reason',
    adminAuditEmpty: 'No changes recorded yet.',
    adminSensitiveDialogLabel: 'Confirm sensitive publication',
    adminSensitiveTitle: 'Sensitive content publication',
    adminSensitiveBody:
      'You are about to make this item public. Confirm that no private addresses, secrets, or restricted operational procedures are exposed:',
    adminSensitiveReasonLabel: 'Reason (minimum 10 characters)',
    adminSensitiveAck: 'I confirm that I reviewed the risks and want to publish this item.',
    cancel: 'Cancel',
    confirmPublish: 'Confirm and publish',
    languageSelectorLabel: 'Documentation language',
    home: 'Home',
    closeNav: 'Close navigation',
    collapseSidebar: 'Collapse sidebar',
    expandSidebar: 'Expand sidebar',
    readingProgressLabel: 'Reading progress',
    readTimeMinutes: (mins) => `${mins} min read`,
    progressPercent: (pct) => `${pct}% read`,
    previousDoc: 'Previous',
    nextDoc: 'Next',
    heroPillLabel: 'Engineering Manifesto:',
    heroPillCode: 'engineering/manifesto',
    copyLink: 'Copy document link',
    linkCopied: 'Link copied',
    breadcrumbHome: 'Docs',
    exploreSection: 'Explore section',
  },
  es: {
    skipToContent: 'Saltar al contenido',
    openNav: 'Abrir navegación',
    navAriaLabel: 'Menú de documentación',
    brandTitle: 'Yesode Docs — Ingeniería, Plataforma & Operaciones',
    searchButton: 'Buscar...',
    searchPlaceholder: 'Buscar en documentos autorizados...',
    searchDialogLabel: 'Buscar en la documentación',
    closeSearch: 'Cerrar búsqueda',
    searching: 'Buscando...',
    searchEmpty: 'No se encontraron resultados para tu nivel de acceso.',
    visibilityButton: 'Visibilidad',
    visibilityTitle: 'Gobernanza de visibilidad',
    toggleTheme: 'Cambiar tema',
    logout: 'Salir',
    adminShort: 'Admin',
    login: 'Ingresar',
    previewModeLabel: 'Modo de vista:',
    previewAnonymous: 'Visitante Público',
    previewMember: 'Integrante (Interno)',
    previewAdmin: 'Administrador (Acceso Total)',
    previewShortAdmin: 'Admin',
    previewShortMember: 'Integrante',
    previewShortVisitor: 'Visitante',
    notFoundTitle: 'Página no encontrada',
    notFoundDescription: 'Este documento no existe o requiere autenticación mediante Yesode Identity.',
    backHome: 'Volver al inicio',
    loadingDoc: 'Cargando documento...',
    loadErrorTitle: 'No se pudo cargar la documentación',
    loadErrorDescription: 'Ocurrió un error temporal al consultar el servidor.',
    retry: 'Intentar de nuevo',
    heroTitle: 'Documentación Oficial Yesode',
    heroDescription:
      'Manifiesto de Ingeniería, arquitectura de referencia (Core, Lean y Systems), ruta de onboarding, Plan General de la Empresa y runbooks operativos — con control de acceso gestionado por Yesode Identity.',
    readManifesto: 'Leer Manifiesto (YES)',
    signInWithIdentity: 'Ingresar con Yesode Identity',
    documentCount: (count) => `${count} documento${count === 1 ? '' : 's'}`,
    loginDialogLabel: 'Ingresar a Yesode Docs',
    loginTitle: 'Ingresar con Yesode Identity',
    loginSubtitle: 'Elige el tipo de acceso según tu perfil:',
    loginMemberTitle: 'Integrante Yesode (MFA)',
    loginMemberDesc: 'Onboarding, Plan General y Master Plans',
    loginAdminTitle: 'Administrador (Passkey)',
    loginAdminDesc: 'Runbooks y control de visibilidad',
    metaOwner: 'Responsable:',
    metaStatus: 'Estado:',
    metaValidated: 'Validado:',
    inlineVisibility: 'Visibilidad:',
    visPublic: 'Público',
    visInternal: 'Interno',
    visInternalFull: 'Interno (Integrantes)',
    visAdminOnly: 'Solo Admin',
    visAdminShort: 'Admin',
    sensitiveOps: 'Ops Sensible',
    pdfSubtitle: 'Documento servido por el servidor con verificación de permisos en tiempo real.',
    pdfOpen: 'Abrir PDF',
    pdfDownload: 'Descargar PDF',
    onThisPage: 'En esta página',
    copy: 'Copiar',
    copied: 'Copiado',
    adminTitle: 'Gobernanza de Visibilidad',
    adminSubtitle: 'Controla en tiempo real lo que es Público, Interno o Solo Admin. Cada cambio queda auditado.',
    adminTabMatrix: 'Matriz',
    adminTabAudit: (count) => `Auditoría (${count})`,
    adminLoadError: 'Error al cargar la gobernanza.',
    adminUpdateError: 'Error al cambiar la visibilidad.',
    adminConfirmError: 'Error al confirmar la publicación.',
    adminBySection: 'Por Sección (Lote)',
    adminByDocument: 'Por Documento',
    adminColSection: 'Sección',
    adminColDocs: 'Documentos',
    adminColDefault: 'Predeterminada',
    adminColEffective: 'Efectiva',
    adminColChange: 'Cambiar',
    adminColDocument: 'Documento',
    adminColEffectiveSource: 'Efectiva / Origen',
    adminColDateUtc: 'Fecha (UTC)',
    adminColTarget: 'Objetivo',
    adminColTransition: 'Transición',
    adminColOperator: 'Operador',
    adminColReason: 'Justificación',
    adminAuditEmpty: 'Aún no hay cambios registrados.',
    adminSensitiveDialogLabel: 'Confirmar publicación sensible',
    adminSensitiveTitle: 'Publicación de contenido sensible',
    adminSensitiveBody:
      'Estás a punto de hacer público este elemento. Confirma que no se expone ninguna dirección privada, secreto ni procedimiento operativo restringido:',
    adminSensitiveReasonLabel: 'Justificación (mínimo 10 caracteres)',
    adminSensitiveAck: 'Confirmo que revisé los riesgos y deseo publicar este elemento.',
    cancel: 'Cancelar',
    confirmPublish: 'Confirmar y publicar',
    languageSelectorLabel: 'Idioma de la documentación',
    home: 'Inicio',
    closeNav: 'Cerrar navegación',
    collapseSidebar: 'Contraer menú lateral',
    expandSidebar: 'Expandir menú lateral',
    readingProgressLabel: 'Progreso de lectura',
    readTimeMinutes: (mins) => `${mins} min de lectura`,
    progressPercent: (pct) => `${pct}% leído`,
    previousDoc: 'Anterior',
    nextDoc: 'Siguiente',
    heroPillLabel: 'Manifiesto de Ingeniería:',
    heroPillCode: 'engineering/manifesto',
    copyLink: 'Copiar enlace del documento',
    linkCopied: 'Enlace copiado',
    breadcrumbHome: 'Docs',
    exploreSection: 'Explorar sección',
  },
};
