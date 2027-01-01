/* Escalas da Mídia — v4.5.2 | Fix supabase-config.js, Sync Null-Safe, OAuth PKCE & Missões */
(() => {
  'use strict';

  const APP_VERSION = '4.5.5';
  const STORAGE_KEY = 'escalas_midia_v1';
  const SESSION_KEY = 'me_midia';
  const THEME_KEY = 'escalas_midia_theme';
  const NOTIF_KEY = 'escalas_midia_notif';
  const SIDEBAR_KEY = 'escalas_midia_sidebar_collapsed';
  const AUTH_SALT = 'escalas-midia-v2::';
  const MAX_LOCAL_FILE_BYTES = 400 * 1024;
  const MAX_IMAGE_SOURCE_BYTES = 10 * 1024 * 1024;
  const ALLOWED_YEARS = [2026, 2027];
  const AUDIO_EXT_RE = /\.(mp3|wav|ogg|oga|m4a|aac|flac|opus|wma|amr|aiff|weba)$/i;
  const SAFE_FILE_EXT_RE = /\.(pdf|doc|docx|xls|xlsx|ppt|pptx|txt|csv|zip|json|md|png|jpg|jpeg|webp)$/i;
  const SAFE_FILE_MIMES = new Set([
    'application/pdf',
    'text/plain',
    'text/csv',
    'application/json',
    'text/markdown',
    'application/zip',
    'application/x-zip-compressed',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/webp'
  ]);

  const BASE_PEOPLE = [
    { id: 'luan', nome: 'Luan', cor: '#f26522', lider: true, sub: 'Líder da mídia · sede regional' },
    { id: 'julia', nome: 'Julia', cor: '#e11d74' },
    { id: 'miqueias', nome: 'Miquéias', cor: '#0d9488' },
    { id: 'esther', nome: 'Esther', cor: '#d97706' },
    { id: 'giovanna', nome: 'Giovanna', cor: '#2563eb' }
  ];
  const DEFAULT_ROLES = ['Telão', 'Câmera', 'Fotografia', 'Stories', 'Transmissão'];
  const DEFAULT_DEPT = 'Mídias Sociais';
  const DEFAULT_ORG = {
    deptName: DEFAULT_DEPT,
    defaultCulto: 'Culto da Família',
    defaultTime: '18:30',
    allowSwaps: true,
    allowSongs: true
  };
  const MEMBER_COLORS = [
    '#f26522', '#e11d74', '#0d9488', '#d97706', '#2563eb',
    '#7c3aed', '#16a34a', '#dc2626', '#0891b2', '#db2777',
    '#4f46e5', '#65a30d'
  ];
  const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const MESES = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];
  const MESES_CURTOS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const VALID_STATUS = new Set(['ok', 'no', 'pending']);
  const VALID_SWAP = new Set(['pending', 'approved', 'rejected', 'cancelled']);
  const VALID_MISSION_TYPE = new Set(['mission', 'challenge']);
  const VALID_MISSION_MODE = new Set(['individual', 'collective']);
  const VALID_MISSION_TARGET = new Set(['department', 'group', 'members']);
  const VALID_MISSION_STATUS = new Set(['pending', 'accepted', 'submitted', 'approved', 'rejected']);
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  const TIME_RE = /^\d{2}:\d{2}$/;
  const HASH_RE = /^[0-9a-f]{64}$/i;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const DISPONIBILIDADES = [
    'Não informada',
    'Domingos',
    'Fins de semana',
    'Semana e domingo',
    'Sob consulta'
  ];

  const EMOJI_CATS = [
    {
      label: 'Rostos',
      items: ['😀','😁','😂','🤣','😊','😍','🥰','😎','🤩','😇','🙏','🤗','😌','😉','😋','😜','🤔','😮','😢','😭','😅','😴','🤯','🥳','🥺','😤','👏','🙌']
    },
    {
      label: 'Gestos',
      items: ['👍','👎','👌','✌️','🤞','🤟','🤙','🤝','💪','🫶','👋','✋','🖐️','☝️','👉','👈','🫵','🫡','✍️','🫂']
    },
    {
      label: 'Fé & Mídia',
      items: ['✝️','⛪','🕊️','📖','🎵','🎶','🎤','🎧','🎸','🎹','🥁','📷','📸','🎥','🎬','📱','💻','🖥️','📡','📺','🎙️','💡','✨','🔥','🌟','⭐']
    },
    {
      label: 'Corações',
      items: ['❤️','🧡','💙','🩵','💛','💚','💜','🤍','🖤','💖','💗','💓','💞','💕','💯','✅','❌','⚠️','⏰','📅']
    },
    {
      label: 'Celebração',
      items: ['🎉','🎊','🎁','🏆','🥇','🥈','🥉','🎯','🚀','⚡','🌈','☀️','🌤️','🌙','☕','🍕','🥤','💐','🌻','🌹']
    }
  ];

  const ICONS = {
    home: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/></svg>',
    agenda: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>',
    chat: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3 1.2-4.6A8 8 0 1 1 21 12Z"/></svg>',
    perfil: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>',
    menu: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="16" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>',
    panelLeftClose: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/></svg>',
    panelLeftOpen: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/></svg>',
    logout: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    lock: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    copy: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    x: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    edit: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
    send: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    back: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    next: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    eye: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.9 4.2A9.8 9.8 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.2 3.2M6.6 6.6A18.3 18.3 0 0 0 2 12s3.5 8 10 8a9.8 9.8 0 0 0 5.4-1.6M14.1 14.1a3 3 0 0 1-4.2-4.2M3 3l18 18"/></svg>',
    sun: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
    auto: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    info: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>',
    download: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/></svg>',
    upload: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/></svg>',
    chevDown: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    music: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    swap: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>',
    shuffle: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 4 3 3-3 3"/><path d="m18 14 3 3-3 3"/><path d="M3 7h4l10 10h4"/><path d="M3 17h4l3-3"/><path d="M14 10l3-3h4"/></svg>',
    reset: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    smile: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/></svg>',
    image: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',
    paperclip: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>',
    file: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/></svg>',
    bell: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
    bellOff: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5"/><path d="M17 17H3s3-2 3-9a4.67 4.67 0 0 1 .3-1.7"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
    alertTriangle: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    grid: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    externalLink: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    cloud: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    camera: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/></svg>',
    user: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    phone: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.6a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.48-1.19a2 2 0 0 1 2.11-.45c.83.29 1.7.5 2.6.62A2 2 0 0 1 22 16.92Z"/></svg>',
    cake: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3M12 8v3M17 8v3"/><path d="M7 4h.01M12 4h.01M17 4h.01"/></svg>',
    shield: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
    sliders: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/></svg>',
    clock: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    award: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    database: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/></svg>',
    checkCircle: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>',
    alertCircle: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/></svg>',
    crown: '<svg class="ico ico-crown" viewBox="0 0 24 24" fill="currentColor" stroke="rgba(11,34,64,0.35)" stroke-width="1" stroke-linejoin="round" aria-hidden="true"><path d="M3 18h18l-1.4-9.8-5.1 4.1L12 5.5 9.5 12.3 4.4 8.2 3 18Z"/><rect x="3.5" y="18.5" width="17" height="2.4" rx="1.2"/></svg>',
    arrowRight: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    share: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
    userPlus: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>',
    users: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    plus: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    tag: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
    settings: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    key: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>',
    search: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    refresh: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>',
    unlock: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.7"/></svg>',
    target: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
    trophy: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    trendingUp: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
    link: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    zap: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    googleG: '<svg class="ico-google" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>'
  };

  function storageGet(storage, key) {
    try { return storage.getItem(key); } catch (_) { return null; }
  }
  function storageSet(storage, key, value) {
    try { storage.setItem(key, value); return true; } catch (e) { console.warn('[Storage] Falha ao salvar:', key, e); return false; }
  }
  function storageRemove(storage, key) {
    try { storage.removeItem(key); return true; } catch (_) { return false; }
  }

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  function sanitizeFileName(name) {
    const cleaned = String(name || 'arquivo')
      .replace(/[\\/:*?"<>|\x00-\x1f\x7f]/g, '_')
      .replace(/^\.+/, '')
      .trim()
      .slice(0, 120);
    return cleaned || 'arquivo';
  }

  function safeDataUrl(url, kind) {
    if (typeof url !== 'string') return '';
    if (kind === 'image') {
      return /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(url) ? url : '';
    }
    if (kind === 'file') {
      const match = /^data:([a-z0-9.+-]+\/[a-z0-9.+-]+);base64,[A-Za-z0-9+/=]+$/i.exec(url);
      if (!match) return '';
      const mime = match[1].toLowerCase();
      if (mime.startsWith('audio/')) return '';
      return SAFE_FILE_MIMES.has(mime) ? url : '';
    }
    return '';
  }

  function safeExternalUrl(raw) {
    if (typeof raw !== 'string') return '';
    const trimmed = raw.trim();
    if (!trimmed) return '';
    try {
      const parsed = new URL(trimmed);
      return (parsed.protocol === 'https:' || parsed.protocol === 'http:') ? parsed.href : '';
    } catch (_) {
      return '';
    }
  }

  function fmtBytes(n) {
    const v = Number(n) || 0;
    if (v < 1024) return `${v} B`;
    if (v < 1024 * 1024) return `${(v / 1024).toFixed(1)} KB`;
    return `${(v / (1024 * 1024)).toFixed(2)} MB`;
  }

  const SHA256_K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function toUtf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') return Array.from(new TextEncoder().encode(str));
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
        const c2 = str.charCodeAt(++i);
        const cp = 0x10000 + (((c & 0x3ff) << 10) | (c2 & 0x3ff));
        bytes.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
      } else {
        bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return bytes;
  }

  function sha256Fallback(text) {
    const rrot = (n, x) => (x >>> n) | (x << (32 - n));
    const data = toUtf8Bytes(text);
    const bitLen = data.length * 8;
    data.push(0x80);
    while ((data.length % 64) !== 56) data.push(0);
    const high = Math.floor(bitLen / 0x100000000) >>> 0;
    const low = bitLen >>> 0;
    data.push((high >>> 24) & 0xff, (high >>> 16) & 0xff, (high >>> 8) & 0xff, high & 0xff);
    data.push((low >>> 24) & 0xff, (low >>> 16) & 0xff, (low >>> 8) & 0xff, low & 0xff);

    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const w = new Array(64);
    for (let off = 0; off < data.length; off += 64) {
      for (let i = 0; i < 16; i++) {
        const j = off + i * 4;
        w[i] = ((data[j] << 24) | (data[j + 1] << 16) | (data[j + 2] << 8) | data[j + 3]) >>> 0;
      }
      for (let i = 16; i < 64; i++) {
        const s0 = rrot(7, w[i - 15]) ^ rrot(18, w[i - 15]) ^ (w[i - 15] >>> 3);
        const s1 = rrot(17, w[i - 2]) ^ rrot(19, w[i - 2]) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) {
        const S1 = rrot(6, e) ^ rrot(11, e) ^ rrot(25, e);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
        const S0 = rrot(2, a) ^ rrot(13, a) ^ rrot(22, a);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0;
      h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0;
      h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }
    return [h0, h1, h2, h3, h4, h5, h6, h7]
      .map((x) => (x >>> 0).toString(16).padStart(8, '0'))
      .join('');
  }

  async function hashPassword(pw) {
    const salted = AUTH_SALT + String(pw);
    try {
      if (window.crypto && window.crypto.subtle && typeof TextEncoder !== 'undefined') {
        const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(salted));
        return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
      }
    } catch (_) {}
    return sha256Fallback(salted);
  }

  function getUserPwHash(id) {
    const prof = S.profiles && S.profiles[id];
    return prof && prof.pwHash && HASH_RE.test(prof.pwHash) ? prof.pwHash.toLowerCase() : null;
  }

  function isoLocal(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function hoje() {
    return isoLocal(new Date());
  }

  function off(days) {
    const now = new Date();
    return isoLocal(new Date(now.getFullYear(), now.getMonth(), now.getDate() + days));
  }

  function parseISODate(s) {
    if (typeof s !== 'string' || !DATE_RE.test(s)) return null;
    const parts = s.split('-').map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    if (Number.isNaN(d.getTime())) return null;
    if (d.getFullYear() !== parts[0] || d.getMonth() !== parts[1] - 1 || d.getDate() !== parts[2]) return null;
    return d;
  }

  function fdata(s) {
    const d = parseISODate(s);
    if (!d) return { d: '--', m: '--', y: '----', dia: '---' };
    return {
      d: String(d.getDate()).padStart(2, '0'),
      m: String(d.getMonth() + 1).padStart(2, '0'),
      y: String(d.getFullYear()),
      dia: DIAS_SEMANA[d.getDay()]
    };
  }

  function fmtShortDate(s) {
    const f = fdata(s);
    return `${f.d}/${f.m}`;
  }

  function fmtFullDate(s) {
    const f = fdata(s);
    return `${f.d}/${f.m}/${f.y}`;
  }

  function fmtHeaderDate() {
    const now = new Date();
    return `${DIAS_SEMANA[now.getDay()]}, ${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
  }

  function fmtChatTime(ts) {
    const d = new Date(Number(ts));
    if (Number.isNaN(d.getTime())) return '';
    return `${d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })} ${d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
  }

  function formatPhoneBR(raw) {
    const digits = String(raw || '').replace(/\D/g, '').slice(0, 11);
    if (!digits) return '';
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }

  function fmtBirthday(iso) {
    const f = fdata(iso);
    if (f.d === '--') return '';
    return `${f.d}/${f.m}`;
  }

  function fmtUpdatedAt(ts) {
    const d = new Date(Number(ts));
    if (!ts || Number.isNaN(d.getTime())) return 'Sem registro ainda';
    return `${d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })} às ${d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
  }

  function computeProfileCompleteness(prof) {
    const checks = [
      { label: 'foto', done: Boolean(prof.photo) },
      { label: 'bio', done: Boolean(prof.bio) },
      { label: 'aniversário', done: Boolean(prof.aniversario) },
      { label: 'disponibilidade', done: Boolean(prof.availConfirmed) }
    ];
    const done = checks.filter((c) => c.done).length;
    return {
      pct: Math.round((done / checks.length) * 100),
      done,
      total: checks.length,
      missing: checks.filter((c) => !c.done).map((c) => c.label)
    };
  }

  function holidaysOn(iso) { return window.HOLIDAYS_DATA ? window.HOLIDAYS_DATA.getByDate(iso) : []; }
  function holidaysInMonth(year, monthOneBased) { return window.HOLIDAYS_DATA ? window.HOLIDAYS_DATA.getByMonth(year, monthOneBased) : []; }
  function holidaysInYear(year) { return window.HOLIDAYS_DATA ? window.HOLIDAYS_DATA.getByYear(year) : []; }
  function scopeLabel(scope) { return (window.HOLIDAYS_DATA && window.HOLIDAYS_DATA.scopeLabels[scope]) || scope; }

  function readImageAsDataUrl(file, maxDim, quality, squareCrop) {
    return new Promise((resolve, reject) => {
      if (!file || !String(file.type || '').startsWith('image/')) {
        reject(new Error('Selecione uma imagem válida.'));
        return;
      }
      if (file.size > MAX_IMAGE_SOURCE_BYTES) {
        reject(new Error('Imagem muito grande (máximo 10 MB). Escolha uma foto menor.'));
        return;
      }
      const objUrl = URL.createObjectURL(file);
      const cleanup = () => { try { URL.revokeObjectURL(objUrl); } catch (_) {} };
      const img = new Image();
      img.onerror = () => { cleanup(); reject(new Error('Formato de imagem não suportado.')); };
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          if (!ctx) { cleanup(); reject(new Error('Navegador sem suporte a recorte de imagem.')); return; }
          if (squareCrop) {
            const side = Math.min(img.width, img.height);
            const sx = Math.floor((img.width - side) / 2);
            const sy = Math.floor((img.height - side) / 2);
            canvas.width = maxDim;
            canvas.height = maxDim;
            ctx.drawImage(img, sx, sy, side, side, 0, 0, maxDim, maxDim);
          } else {
            let w = img.width;
            let h = img.height;
            if (w > maxDim || h > maxDim) {
              const ratio = Math.min(maxDim / w, maxDim / h);
              w = Math.max(1, Math.round(w * ratio));
              h = Math.max(1, Math.round(h * ratio));
            }
            canvas.width = w;
            canvas.height = h;
            ctx.drawImage(img, 0, 0, w, h);
          }
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          cleanup();
          resolve(dataUrl);
        } catch (err) {
          cleanup();
          reject(err);
        }
      };
      img.src = objUrl;
    });
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Erro ao ler arquivo.'));
      reader.onload = () => resolve(String(reader.result));
      reader.readAsDataURL(file);
    });
  }

  function slugifyMemberId(name, existingIds) {
    const base = String(name || 'membro')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 20) || 'membro';
    const taken = new Set(existingIds || []);
    if (!taken.has(base)) return base;
    let n = 2;
    while (taken.has(`${base}_${n}`)) n += 1;
    return `${base}_${n}`;
  }

  function sanitizeHexColor(raw, fallback) {
    const s = String(raw || '').trim();
    return /^#[0-9a-f]{6}$/i.test(s) ? s.toLowerCase() : (fallback || MEMBER_COLORS[0]);
  }

  function normalizeMembersList(rawMembers) {
    const list = Array.isArray(rawMembers) && rawMembers.length ? rawMembers : BASE_PEOPLE;
    const seen = new Set();
    const out = [];
    for (const item of list) {
      if (!item || typeof item !== 'object') continue;
      const nome = String(item.nome || '').trim().slice(0, 40);
      if (!nome) continue;
      let id = String(item.id || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
      if (!id || seen.has(id)) id = slugifyMemberId(nome, seen);
      seen.add(id);
      const isLuan = id === 'luan';
      out.push({
        id,
        nome,
        cor: sanitizeHexColor(item.cor, MEMBER_COLORS[out.length % MEMBER_COLORS.length]),
        lider: isLuan ? true : false,
        sub: typeof item.sub === 'string' ? item.sub.trim().slice(0, 60) : (isLuan ? 'Líder da mídia · sede regional' : '')
      });
    }
    if (!out.some((m) => m.id === 'luan')) {
      out.unshift({ ...BASE_PEOPLE[0] });
    }
    return out;
  }

  function normalizeRolesList(rawRoles) {
    const srcArr = Array.isArray(rawRoles) ? rawRoles : DEFAULT_ROLES;
    const out = [];
    const seen = new Set();
    for (const r of srcArr) {
      const label = String(r || '').trim().slice(0, 32);
      const key = label.toLowerCase();
      if (!label || seen.has(key)) continue;
      seen.add(key);
      out.push(label);
    }
    return out.length ? out : DEFAULT_ROLES.slice();
  }

  function normalizeOrgConfig(rawOrg) {
    const o = (rawOrg && typeof rawOrg === 'object') ? rawOrg : {};
    const deptName = String(o.deptName || DEFAULT_ORG.deptName).trim().slice(0, 48) || DEFAULT_ORG.deptName;
    const defaultCulto = String(o.defaultCulto || DEFAULT_ORG.defaultCulto).trim().slice(0, 80) || DEFAULT_ORG.defaultCulto;
    const defaultTime = (typeof o.defaultTime === 'string' && TIME_RE.test(o.defaultTime)) ? o.defaultTime : DEFAULT_ORG.defaultTime;
    return {
      deptName,
      defaultCulto,
      defaultTime,
      allowSwaps: o.allowSwaps !== false,
      allowSongs: o.allowSongs !== false
    };
  }

  function getPeople() {
    return (typeof S === 'object' && S && Array.isArray(S.members) && S.members.length) ? S.members : BASE_PEOPLE;
  }
  function getRoles() {
    return (typeof S === 'object' && S && Array.isArray(S.roles) && S.roles.length) ? S.roles : DEFAULT_ROLES;
  }
  function getOrg() {
    return (typeof S === 'object' && S && S.org && typeof S.org === 'object') ? S.org : DEFAULT_ORG;
  }
  function getDeptName() {
    return getOrg().deptName || DEFAULT_DEPT;
  }
  function isLeaderUser(id) {
    if (!id || id !== 'luan') return false;
    const m = getPeople().find((p) => p.id === id);
    return Boolean(m && m.lider);
  }
  function isLeaderActive() {
    return isLeaderUser(me);
  }
  function syncCreatorDefaults() {
    if (typeof creatorState !== 'object' || !creatorState) return;
    const roles = getRoles();
    const peopleIds = getPeople().map((p) => p.id);
    creatorState.autoRoles = (creatorState.autoRoles || []).filter((r) => roles.includes(r));
    if (!creatorState.autoRoles.length) creatorState.autoRoles = roles.slice(0, Math.min(2, roles.length));
    creatorState.autoPool = (creatorState.autoPool || []).filter((id) => peopleIds.includes(id));
    if (!creatorState.autoPool.length) creatorState.autoPool = peopleIds.slice();
    creatorState.draftDept = getDeptName();
  }

  const INSTA_WARNING_TEXT = 'Atenção a todo membro: essas senhas estão sendo confiadas a vocês. Não compartilhe essas senhas para ninguém, de forma alguma, de maneira alguma. O departamento de mídia se resume a nós.';

  const DEFAULT_INSTA_ACCOUNTS = [
    { id: 'ad-bras', name: 'AD Brás', isDefault: true },
    { id: 'umadep', name: 'UMADEP', isDefault: true },
    { id: 'cadep', name: 'CADEP', isDefault: true },
    { id: 'missoes', name: 'Missões', isDefault: true },
    { id: 'varoes', name: 'Varões', isDefault: true },
    { id: 'cibep', name: 'CIBEP', isDefault: true },
    { id: 'admp-cidadania', name: 'ADMP Cidadania', isDefault: true }
  ];

  function makeDefaultInstaAccounts() {
    return DEFAULT_INSTA_ACCOUNTS.map((a) => ({
      id: a.id,
      name: a.name,
      handle: '',
      password: '',
      updatedAt: 0,
      updatedBy: '',
      isDefault: true
    }));
  }

  function normalizeInstaAccounts(rawList) {
    const out = makeDefaultInstaAccounts();
    const byId = new Map(out.map((a) => [a.id, a]));
    if (Array.isArray(rawList)) {
      for (const item of rawList) {
        if (!item || typeof item !== 'object') continue;
        const id = String(item.id || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
        if (!id) continue;
        const name = String(item.name || '').trim().slice(0, 60);
        const handle = String(item.handle || '').trim().slice(0, 60);
        const password = String(item.password || '').slice(0, 120);
        const updatedAt = Number.isFinite(Number(item.updatedAt)) ? Number(item.updatedAt) : 0;
        const updatedBy = String(item.updatedBy || '').trim().slice(0, 60);
        if (byId.has(id)) {
          const base = byId.get(id);
          base.name = name || base.name;
          base.handle = handle;
          base.password = password;
          base.updatedAt = updatedAt;
          base.updatedBy = updatedBy;
          base.isDefault = true;
        } else if (name) {
          const custom = { id, name, handle, password, updatedAt, updatedBy, isDefault: false };
          out.push(custom);
          byId.set(id, custom);
        }
      }
    }
    return out;
  }

  const instaRevealSet = new Set();

  function seed() {
    let id = 0;
    const make = (days, culto, list, songs) => ({
      id: ++id,
      date: off(days),
      time: '18:30',
      culto,
      dept: DEFAULT_DEPT,
      songs: songs || [],
      assign: list.map(([who, role, status]) => ({ who, role, status }))
    });
    return {
      escalas: [
        make(-28, 'Culto da Família', [['julia', 'Telão', 'ok'], ['esther', 'Câmera', 'ok']], []),
        make(-21, 'Culto da Família', [['julia', 'Câmera', 'ok'], ['luan', 'Telão', 'ok']], []),
        make(-14, 'Culto da Família', [['julia', 'Stories', 'ok'], ['esther', 'Telão', 'ok'], ['giovanna', 'Fotografia', 'ok']], []),
        make(-7, 'Culto da Família', [['luan', 'Telão', 'ok'], ['esther', 'Câmera', 'ok'], ['miqueias', 'Stories', 'ok']], []),
        make(4, 'Culto da Família', [['luan', 'Telão', 'pending'], ['julia', 'Câmera', 'pending']], [{ id: 1, title: 'Bondade de Deus', artist: 'Isaías Saad', by: 'luan' }]),
        make(11, 'Culto da Família', [['esther', 'Telão', 'pending'], ['miqueias', 'Câmera', 'pending']], [])
      ],
      chat: [],
      swaps: [],
      missions: [],
      notices: [],
      members: BASE_PEOPLE.map((m) => ({ ...m })),
      roles: DEFAULT_ROLES.slice(),
      org: { ...DEFAULT_ORG },
      profiles: {},
      rankingExcludedKeys: [],
      instaAccounts: makeDefaultInstaAccounts(),
      nid: 30
    };
  }

  function normalizeSong(s, fallbackIdx, validPeople) {
    const peopleArr = Array.isArray(validPeople) ? validPeople : getPeople();
    if (typeof s === 'string') {
      const title = s.trim();
      return title ? { id: fallbackIdx, title: title.slice(0, 120), artist: '', by: '' } : null;
    }
    if (s && typeof s === 'object' && typeof s.title === 'string' && s.title.trim()) {
      return {
        id: Number(s.id) || fallbackIdx,
        title: s.title.trim().slice(0, 120),
        artist: typeof s.artist === 'string' ? s.artist.trim().slice(0, 100) : '',
        by: peopleArr.some((p) => p.id === s.by) ? s.by : ''
      };
    }
    return null;
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.escalas)) return null;
    const members = normalizeMembersList(raw.members);
    const roles = normalizeRolesList(raw.roles);
    const org = normalizeOrgConfig(raw.org);
    const seenIds = new Set();
    let maxId = 0;
    const escalas = [];

    for (const item of raw.escalas) {
      if (!item || typeof item !== 'object') continue;
      if (!parseISODate(item.date)) continue;
      let id = Number(item.id);
      if (!Number.isInteger(id) || id <= 0 || seenIds.has(id)) id = maxId + 1;
      seenIds.add(id);
      if (id > maxId) maxId = id;

      const assign = Array.isArray(item.assign)
        ? item.assign
          .filter((a) => a && typeof a === 'object' && members.some((p) => p.id === a.who))
          .map((a) => ({
            who: a.who,
            role: roles.includes(a.role) ? a.role : roles[0],
            status: VALID_STATUS.has(a.status) ? a.status : 'pending'
          }))
        : [];

      const songs = Array.isArray(item.songs)
        ? item.songs.map((s, idx) => normalizeSong(s, idx + 1, members)).filter(Boolean)
        : [];

      escalas.push({
        id,
        date: item.date,
        time: typeof item.time === 'string' && TIME_RE.test(item.time) ? item.time : org.defaultTime,
        culto: String(item.culto || org.defaultCulto).trim().slice(0, 100) || org.defaultCulto,
        dept: org.deptName,
        songs,
        assign
      });
    }

    const chat = Array.isArray(raw.chat)
      ? raw.chat
        .filter((m) => m && typeof m === 'object' && (
          (typeof m.text === 'string' && m.text.trim()) ||
          safeDataUrl(m.image, 'image') ||
          (m.file && typeof m.file === 'object' && safeDataUrl(m.file.data, 'file'))
        ))
        .map((m, idx) => {
          const out = {
            id: Number(m.id) || (idx + 1),
            who: members.some((p) => p.id === m.who) ? m.who : 'luan',
            text: typeof m.text === 'string' ? m.text.trim().slice(0, 1200) : '',
            t: Number.isFinite(Number(m.t)) ? Number(m.t) : Date.now()
          };
          const img = safeDataUrl(m.image, 'image');
          if (img) out.image = img;
          if (m.file && typeof m.file === 'object') {
            const fd = safeDataUrl(m.file.data, 'file');
            const fn = sanitizeFileName(m.file.name);
            if (fd && !AUDIO_EXT_RE.test(fn) && SAFE_FILE_EXT_RE.test(fn)) {
              out.file = {
                name: fn,
                size: Number(m.file.size) || 0,
                type: String(m.file.type || 'application/octet-stream').slice(0, 80),
                data: fd
              };
            }
          }
          if (out.id > maxId) maxId = out.id;
          return out;
        })
      : [];

    const swaps = Array.isArray(raw.swaps)
      ? raw.swaps
        .filter((sw) => sw && typeof sw === 'object' &&
          members.some((p) => p.id === sw.fromWho) &&
          members.some((p) => p.id === sw.toWho) &&
          Number.isInteger(Number(sw.scaleId)))
        .map((sw, idx) => {
          const id = Number(sw.id) || (maxId + idx + 1);
          if (id > maxId) maxId = id;
          return {
            id,
            scaleId: Number(sw.scaleId),
            fromWho: sw.fromWho,
            toWho: sw.toWho,
            role: roles.includes(sw.role) ? sw.role : roles[0],
            reason: typeof sw.reason === 'string' ? sw.reason.trim().slice(0, 200) : '',
            peerAccepted: Boolean(sw.peerAccepted),
            status: VALID_SWAP.has(sw.status) ? sw.status : 'pending',
            t: Number.isFinite(Number(sw.t)) ? Number(sw.t) : Date.now()
          };
        })
      : [];

    const profiles = {};
    if (raw.profiles && typeof raw.profiles === 'object') {
      for (const p of members) {
        const entry = raw.profiles[p.id];
        if (!entry || typeof entry !== 'object') continue;
        const funcoesFav = Array.isArray(entry.funcoesFav)
          ? Array.from(new Set(entry.funcoesFav.filter((f) => roles.includes(f))))
          : [];
        const aniversario = typeof entry.aniversario === 'string' && parseISODate(entry.aniversario) ? entry.aniversario : '';
        const disponibilidade = DISPONIBILIDADES.includes(entry.disponibilidade) ? entry.disponibilidade : DISPONIBILIDADES[0];
        const rawEmail = typeof entry.email === 'string' ? entry.email.trim().slice(0, 100) : '';
        const validEmail = rawEmail && EMAIL_RE.test(rawEmail) ? rawEmail : '';
        const rawGoogleEmail = typeof entry.googleEmail === 'string' ? entry.googleEmail.trim().toLowerCase().slice(0, 100) : '';
        const googleEmail = rawGoogleEmail && EMAIL_RE.test(rawGoogleEmail) ? rawGoogleEmail : '';
        const googleName = typeof entry.googleName === 'string' ? entry.googleName.trim().slice(0, 60) : '';
        const googleUid = typeof entry.googleUid === 'string' ? entry.googleUid.trim().slice(0, 80) : '';
        const googleLinkedAt = Number.isFinite(Number(entry.googleLinkedAt)) && Number(entry.googleLinkedAt) > 0 ? Number(entry.googleLinkedAt) : 0;
        const unavailDates = Array.isArray(entry.unavailDates)
          ? Array.from(new Set(entry.unavailDates.filter((dt) => parseISODate(dt)))).sort()
          : [];
        const unavailWeekdays = Array.isArray(entry.unavailWeekdays)
          ? Array.from(new Set(entry.unavailWeekdays.map(Number).filter((w) => Number.isInteger(w) && w >= 0 && w <= 6))).sort()
          : [];
        profiles[p.id] = {
          nome: typeof entry.nome === 'string' && entry.nome.trim() ? entry.nome.trim().slice(0, 40) : '',
          emoji: typeof entry.emoji === 'string' ? entry.emoji.trim().slice(0, 8) : '',
          apelido: typeof entry.apelido === 'string' ? entry.apelido.trim().slice(0, 30) : '',
          bio: typeof entry.bio === 'string' ? entry.bio.trim().slice(0, 140) : '',
          telefone: typeof entry.telefone === 'string' ? formatPhoneBR(entry.telefone).slice(0, 20) : '',
          email: validEmail,
          googleEmail,
          googleName,
          googleUid,
          googleLinkedAt,
          aniversario,
          funcoesFav,
          disponibilidade,
          unavailDates,
          unavailWeekdays,
          availConfirmed: Boolean(entry.availConfirmed || unavailDates.length || unavailWeekdays.length),
          updatedAt: Number.isFinite(Number(entry.updatedAt)) && Number(entry.updatedAt) > 0 ? Number(entry.updatedAt) : 0,
          photo: safeDataUrl(entry.photo, 'image'),
          pwHash: (typeof entry.pwHash === 'string' && HASH_RE.test(entry.pwHash)) ? entry.pwHash.toLowerCase() : null,
          badge: (entry.badge && typeof entry.badge === 'object') ? {
            roleLabel: typeof entry.badge.roleLabel === 'string' ? entry.badge.roleLabel.trim().slice(0, 28) : '',
            code: (typeof entry.badge.code === 'string' && /^\d{4}$/.test(entry.badge.code.trim())) ? entry.badge.code.trim() : '',
            theme: ['gold', 'orange', 'navy', 'teal', 'emerald', 'ruby', 'rose', 'sapphire', 'graphite', 'bronze'].includes(entry.badge.theme) ? entry.badge.theme : 'gold',
            font: ['sora', 'playfair', 'montserrat', 'grotesk', 'caveat', 'mono', 'bebas', 'oswald', 'cinzel', 'pacifico', 'righteous', 'orbitron'].includes(entry.badge.font) ? entry.badge.font : 'sora',
            photo: safeDataUrl(entry.badge.photo, 'image'),
            stickersCustomized: Boolean(entry.badge.stickersCustomized),
            stickers: Array.isArray(entry.badge.stickers)
              ? entry.badge.stickers
                .filter((sk) => sk && typeof sk === 'object' && ['monitor', 'laptop', 'live', 'gamepad', 'youtube', 'globe', 'camera', 'clapper', 'mic', 'headphones', 'spark', 'palette'].includes(sk.key))
                .slice(0, 16)
                .map((sk, idx) => ({
                  uid: typeof sk.uid === 'string' && sk.uid.trim() ? sk.uid.trim().slice(0, 24) : `st_${idx}_${sk.key}`,
                  key: sk.key,
                  x: Math.min(93, Math.max(7, Number.isFinite(Number(sk.x)) ? Number(sk.x) : 50)),
                  y: Math.min(94, Math.max(8, Number.isFinite(Number(sk.y)) ? Number(sk.y) : 50)),
                  size: Math.min(62, Math.max(28, Number.isFinite(Number(sk.size)) ? Number(sk.size) : 40)),
                  rot: Math.min(35, Math.max(-35, Number.isFinite(Number(sk.rot)) ? Number(sk.rot) : 0))
                }))
              : [],
            showRank: entry.badge.showRank !== false,
            showXp: entry.badge.showXp !== false
          } : null
        };
      }
    }

    const missions = Array.isArray(raw.missions)
      ? raw.missions
        .filter((m) => m && typeof m === 'object' && typeof m.title === 'string' && m.title.trim())
        .map((m, idx) => {
          let id = Number(m.id);
          if (!Number.isInteger(id) || id <= 0) id = maxId + idx + 1;
          if (id > maxId) maxId = id;
          const type = VALID_MISSION_TYPE.has(m.type) ? m.type : 'mission';
          const mode = VALID_MISSION_MODE.has(m.mode) ? m.mode : 'individual';
          const targetType = VALID_MISSION_TARGET.has(m.targetType) ? m.targetType : 'department';
          const targetGroup = targetType === 'group' && roles.includes(m.targetGroup) ? m.targetGroup : '';
          const targetMembers = Array.isArray(m.targetMembers)
            ? Array.from(new Set(m.targetMembers.filter((uid) => members.some((p) => p.id === uid))))
            : [];
          const dueDate = parseISODate(m.dueDate) ? m.dueDate : off(7);
          const dueTime = (typeof m.dueTime === 'string' && TIME_RE.test(m.dueTime)) ? m.dueTime : '23:59';
          const xpReward = Math.min(2000, Math.max(10, Math.round(Number(m.xpReward) || 50)));
          const seenP = new Set();
          const participants = Array.isArray(m.participants)
            ? m.participants
              .filter((pt) => pt && typeof pt === 'object' && members.some((p) => p.id === pt.userId) && !seenP.has(pt.userId))
              .map((pt) => {
                seenP.add(pt.userId);
                const status = VALID_MISSION_STATUS.has(pt.status) ? pt.status : 'pending';
                return {
                  userId: pt.userId,
                  status,
                  acceptedAt: Number.isFinite(Number(pt.acceptedAt)) ? Number(pt.acceptedAt) : 0,
                  submittedAt: Number.isFinite(Number(pt.submittedAt)) ? Number(pt.submittedAt) : 0,
                  proofText: typeof pt.proofText === 'string' ? pt.proofText.trim().slice(0, 500) : '',
                  proofLink: safeExternalUrl(pt.proofLink),
                  proofImage: safeDataUrl(pt.proofImage, 'image'),
                  reviewedAt: Number.isFinite(Number(pt.reviewedAt)) ? Number(pt.reviewedAt) : 0,
                  reviewedBy: members.some((p) => p.id === pt.reviewedBy) ? pt.reviewedBy : '',
                  feedback: typeof pt.feedback === 'string' ? pt.feedback.trim().slice(0, 240) : '',
                  xpAwarded: status === 'approved' ? Math.max(0, Math.round(Number(pt.xpAwarded) || xpReward)) : 0
                };
              })
            : [];
          return {
            id,
            type,
            mode,
            title: m.title.trim().slice(0, 80),
            description: typeof m.description === 'string' ? m.description.trim().slice(0, 4000) : '',
            targetType,
            targetGroup,
            targetMembers,
            dueDate,
            dueTime,
            xpReward,
            createdBy: members.some((p) => p.id === m.createdBy) ? m.createdBy : 'luan',
            createdAt: Number.isFinite(Number(m.createdAt)) && Number(m.createdAt) > 0 ? Number(m.createdAt) : Date.now(),
            updatedAt: Number.isFinite(Number(m.updatedAt)) && Number(m.updatedAt) > 0 ? Number(m.updatedAt) : Date.now(),
            participants
          };
        })
      : [];

    const notices = Array.isArray(raw.notices)
      ? raw.notices
        .filter((nt) => nt && typeof nt === 'object' && typeof nt.title === 'string' && nt.title.trim())
        .map((nt, idx) => {
          let id = Number(nt.id);
          if (!Number.isInteger(id) || id <= 0) id = maxId + idx + 1;
          if (id > maxId) maxId = id;
          const targetType = nt.targetType === 'members' ? 'members' : 'all';
          const targetMembers = Array.isArray(nt.targetMembers)
            ? Array.from(new Set(nt.targetMembers.filter((uid) => members.some((p) => p.id === uid))))
            : [];
          const seenR = new Set();
          const reads = Array.isArray(nt.reads)
            ? nt.reads
              .filter((r) => r && typeof r === 'object' && members.some((p) => p.id === r.userId) && !seenR.has(r.userId))
              .map((r) => {
                seenR.add(r.userId);
                return {
                  userId: r.userId,
                  seenAt: Number.isFinite(Number(r.seenAt)) && Number(r.seenAt) > 0 ? Number(r.seenAt) : 0,
                  confirmedAt: Number.isFinite(Number(r.confirmedAt)) && Number(r.confirmedAt) > 0 ? Number(r.confirmedAt) : 0
                };
              })
            : [];
          return {
            id,
            title: nt.title.trim().slice(0, 90),
            body: typeof nt.body === 'string' ? nt.body.trim().slice(0, 2000) : '',
            targetType,
            targetMembers,
            createdBy: members.some((p) => p.id === nt.createdBy) ? nt.createdBy : 'luan',
            createdAt: Number.isFinite(Number(nt.createdAt)) && Number(nt.createdAt) > 0 ? Number(nt.createdAt) : Date.now(),
            updatedAt: Number.isFinite(Number(nt.updatedAt)) && Number(nt.updatedAt) > 0 ? Number(nt.updatedAt) : Date.now(),
            reads
          };
        })
      : [];

    const rankingExcludedKeys = Array.isArray(raw.rankingExcludedKeys)
      ? Array.from(new Set(raw.rankingExcludedKeys.map((k) => String(k)).filter((k) => /^\d+:[a-z0-9_-]+$/.test(k))))
      : [];

    const rawNid = Number(raw.nid);
    const nid = Number.isInteger(rawNid) && rawNid > maxId ? rawNid : maxId + 1;
    const instaAccounts = normalizeInstaAccounts(raw.instaAccounts);
    return { escalas, chat, swaps, missions, notices, members, roles, org, profiles, rankingExcludedKeys, instaAccounts, nid };
  }

  function loadState() {
    const raw = storageGet(localStorage, STORAGE_KEY);
    if (raw) {
      try {
        const rawObj = JSON.parse(raw);
        const parsed = normalizeState(rawObj);
        if (parsed) return parsed;
      } catch (_) {}
    }
    const fresh = seed();
    storageSet(localStorage, STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  }

  function loadNotifPrefs() {
    try {
      const parsed = JSON.parse(storageGet(localStorage, NOTIF_KEY) || '{}');
      return {
        enabled: Boolean(parsed.enabled),
        leadHours: [24, 48, 168].includes(Number(parsed.leadHours)) ? Number(parsed.leadHours) : 48,
        missionFreq: ['daily1', 'daily2'].includes(parsed.missionFreq) ? parsed.missionFreq : 'daily1',
        sentIds: Array.isArray(parsed.sentIds) ? parsed.sentIds.slice(-60) : [],
        missionSentKeys: Array.isArray(parsed.missionSentKeys) ? parsed.missionSentKeys.slice(-80) : []
      };
    } catch (_) {
      return { enabled: false, leadHours: 48, missionFreq: 'daily1', sentIds: [], missionSentKeys: [] };
    }
  }

  function isNotifActive() {
    return Boolean(notifPrefs.enabled && typeof Notification !== 'undefined' && Notification.permission === 'granted');
  }

  const freshInstall = !storageGet(localStorage, STORAGE_KEY);
  let S = loadState();
  let notifPrefs = loadNotifPrefs();
  let me = (() => {
    const saved = storageGet(localStorage, SESSION_KEY) || storageGet(sessionStorage, SESSION_KEY);
    return saved && getPeople().some((p) => p.id === saved) ? saved : null;
  })();
  let pendingLoginId = null;
  let googleUser = null;
  let googleAuthChecking = false;
  let googleAuthError = '';
  let googleAuthBusy = false;
  let pendingClaimId = null;
  let showLegacyPicker = false;
  let editingId = null;
  let tab = 'home';
  let err = '';
  let lastFocusEl = null;
  let modalOpen = false;
  let activeRankingPngUrl = null;

  function revokeRankingPngUrl() {
    if (!activeRankingPngUrl) return;
    const oldUrl = activeRankingPngUrl;
    activeRankingPngUrl = null;
    window.setTimeout(() => URL.revokeObjectURL(oldUrl), 1000);
  }
  let pwVisible = false;
  let syncTimer = null;
  let lastSyncStatus = '';
  let drawerOpen = false;
  let sidebarCollapsed = storageGet(localStorage, SIDEBAR_KEY) === '1';

  const initialNow = new Date();
  const clampedYear = ALLOWED_YEARS.includes(initialNow.getFullYear()) ? initialNow.getFullYear() : 2026;
  const calState = { view: 'month', year: clampedYear, month: initialNow.getMonth() + 1, selectedDate: null };

  const creatorState = {
    mode: 'manual',
    recurrence: 'single',
    weekdays: [0],
    autoRoles: getRoles().slice(0, Math.min(2, getRoles().length)),
    autoPool: getPeople().map((p) => p.id),
    draftCulto: getOrg().defaultCulto,
    draftDept: getDeptName(),
    draftTime: getOrg().defaultTime,
    draftDate: off(3),
    draftStart: off(1),
    draftEnd: off(30),
    preview: null,
    textDraft: '',
    textParsed: null,
    prefillAssign: null
  };

  const chatUI = { emojiOpen: false, emojiCat: 0, draft: '' };
  const profileUI = { tab: 'dados', emojiOpen: false, draft: null, availYear: clampedYear, availMonth: initialNow.getMonth() + 1, availDraftDates: null, availDraftWeekdays: null };
  const agendaFilter = { person: '' };
  const leaderUI = { tab: 'escalas', filterPerson: '', filterRole: '', filterQuery: '', newMemberColor: MEMBER_COLORS[4] };
  const homeUI = { rangeDays: 30 };
  const missionUI = { section: 'all', statusFilter: 'all' };
  let notifTimer = null;

  let themeMode = (() => {
    const t = storageGet(localStorage, THEME_KEY);
    return t === 'dark' || t === 'light' || t === 'auto' ? t : 'auto';
  })();

  function applyTheme(mode) {
    themeMode = mode === 'dark' || mode === 'light' ? mode : 'auto';
    const resolved = themeMode === 'auto'
      ? (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
      : themeMode;
    document.documentElement.setAttribute('data-theme', resolved);
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
      if (themeMode === 'auto') {
        const media = m.getAttribute('media') || '';
        m.setAttribute('content', media.includes('light') ? '#ecf2fa' : '#05101f');
      } else {
        m.setAttribute('content', resolved === 'light' ? '#ecf2fa' : '#05101f');
      }
    });
    storageSet(localStorage, THEME_KEY, themeMode);
  }

  function applySidebarClasses() {
    document.body.classList.toggle('sidebar-collapsed', Boolean(sidebarCollapsed));
    document.body.classList.toggle('drawer-open', Boolean(drawerOpen));
  }

  function setDrawerOpen(next) {
    drawerOpen = Boolean(next);
    applySidebarClasses();
    const drawer = document.getElementById('app-sidebar');
    const scrim = document.getElementById('drawer-backdrop');
    if (drawer) drawer.setAttribute('aria-hidden', window.innerWidth < 1024 ? String(!drawerOpen) : 'false');
    if (scrim) scrim.classList.toggle('open', drawerOpen);
    const toggleBtn = document.getElementById('btn-open-drawer');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(drawerOpen));
    if (drawerOpen) {
      document.addEventListener('keydown', onDrawerKey);
    } else {
      document.removeEventListener('keydown', onDrawerKey);
    }
  }

  function onDrawerKey(ev) {
    if (ev.key === 'Escape' && drawerOpen && !modalOpen) {
      ev.preventDefault();
      setDrawerOpen(false);
    }
  }

  function toggleSidebarCollapse() {
    sidebarCollapsed = !sidebarCollapsed;
    storageSet(localStorage, SIDEBAR_KEY, sidebarCollapsed ? '1' : '0');
    applySidebarClasses();
    const btn = document.getElementById('btn-collapse-sidebar');
    if (btn) {
      btn.innerHTML = sidebarCollapsed ? ICONS.panelLeftOpen : ICONS.panelLeftClose;
      btn.setAttribute('aria-label', sidebarCollapsed ? 'Expandir menu lateral' : 'Recolher menu lateral');
      btn.setAttribute('title', sidebarCollapsed ? 'Expandir menu' : 'Recolher menu');
    }
  }

  function P(id) {
    const base = getPeople().find((p) => p.id === id) || { id: String(id || 'unknown'), nome: 'Membro', cor: '#64748b', lider: false };
    const prof = (S.profiles && S.profiles[base.id]) || {};
    const nome = prof.nome || base.nome;
    const emoji = prof.emoji || '';
    const apelido = prof.apelido || '';
    const bio = prof.bio || '';
    const telefone = prof.telefone || '';
    const email = prof.email || '';
    const googleEmail = prof.googleEmail || '';
    const googleName = prof.googleName || '';
    const googleUid = prof.googleUid || '';
    const googleLinkedAt = Number(prof.googleLinkedAt) || 0;
    const aniversario = prof.aniversario || '';
    const funcoesFav = Array.isArray(prof.funcoesFav) ? prof.funcoesFav.filter((f) => getRoles().includes(f)) : [];
    const disponibilidade = DISPONIBILIDADES.includes(prof.disponibilidade) ? prof.disponibilidade : DISPONIBILIDADES[0];
    const unavailDates = Array.isArray(prof.unavailDates) ? prof.unavailDates.filter((dt) => parseISODate(dt)) : [];
    const unavailWeekdays = Array.isArray(prof.unavailWeekdays) ? prof.unavailWeekdays.filter((w) => Number.isInteger(w) && w >= 0 && w <= 6) : [];
    const availConfirmed = Boolean(prof.availConfirmed);
    const updatedAt = Number(prof.updatedAt) || 0;
    const photo = prof.photo || '';
    const displayName = emoji ? `${nome} ${emoji}` : nome;
    const completeness = computeProfileCompleteness({ photo, bio, aniversario, availConfirmed });
    return {
      id: base.id,
      baseNome: base.nome,
      nome,
      displayName,
      emoji,
      apelido,
      bio,
      telefone,
      email,
      googleEmail,
      googleName,
      googleUid,
      googleLinkedAt,
      aniversario,
      funcoesFav,
      disponibilidade,
      unavailDates,
      unavailWeekdays,
      availConfirmed,
      updatedAt,
      photo,
      cor: base.cor,
      lider: Boolean(base.lider),
      sub: base.sub || (apelido ? `"${apelido}"` : ''),
      hasPassword: Boolean(getUserPwHash(base.id)),
      badge: (prof.badge && typeof prof.badge === 'object') ? prof.badge : null,
      completeness
    };
  }

  function av(p, sz) {
    const size = sz || 44;
    const style = `background:${esc(p.cor)};width:${size}px;height:${size}px;font-size:${Math.round(size * 0.4)}px`;
    if (p.photo) return `<span class="av" style="${style}"><img src="${esc(p.photo)}" alt="${esc(p.nome)}" /></span>`;
    return `<span class="av" style="${style}" aria-hidden="true">${esc((p.nome || '?')[0].toUpperCase())}</span>`;
  }

  const SYNC_BASE_KEY = 'escalas_midia_sync_base';
  const SYNC_POLL_MS = 8000;
  let syncBase = null;
  let syncVersion;
  let syncRunning = null;
  let syncPending = false;
  let syncPendingForce = false;
  let syncPendingPromise = null;
  let syncPendingResolve = null;
  let syncRenderPending = false;

  /* sync-merge:start */
  function lightCopy(value) {
    return JSON.parse(JSON.stringify(value, (k, v) => (
      typeof v === 'string' && v.length > 256 && v.startsWith('data:')
        ? `fp:${v.length}:${v.slice(0, 32)}:${v.slice(Math.floor(v.length / 2) - 16, Math.floor(v.length / 2) + 16)}:${v.slice(-32)}`
        : v
    )));
  }

  function canon(v) {
    if (Array.isArray(v)) return `[${v.map(canon).join(',')}]`;
    if (v && typeof v === 'object') {
      return `{${Object.keys(v).filter((k) => v[k] !== undefined).sort().map((k) => `${JSON.stringify(k)}:${canon(v[k])}`).join(',')}}`;
    }
    return JSON.stringify(v === undefined ? null : v);
  }

  const isEmptyVal = (v) => v === undefined || v === null || v === '';
  const same = (a, b) => canon(a === undefined ? null : lightCopy(a)) === canon(b === undefined ? null : lightCopy(b));
  const pick = (base, local, remote) => {
    if (same(local, base)) return remote;
    if (isEmptyVal(base) && isEmptyVal(local) && !isEmptyVal(remote)) return remote;
    return local;
  };

  function mergeFields(base, local, remote) {
    const out = {};
    const keys = new Set([...Object.keys(local || {}), ...Object.keys(remote || {})]);
    keys.forEach((k) => {
      const val = pick((base || {})[k], (local || {})[k], (remote || {})[k]);
      if (val !== undefined) out[k] = val;
    });
    return out;
  }

  function mergeKeyed(base, local, remote, keyOf, mergeItem) {
    const toMap = (list) => new Map((list || []).map((x) => [keyOf(x), x]));
    const b = toMap(base);
    const l = toMap(local);
    const r = toMap(remote);
    const out = [];
    new Set([...r.keys(), ...l.keys()]).forEach((key) => {
      const bv = b.get(key);
      const lv = l.get(key);
      const rv = r.get(key);
      if (lv !== undefined && rv !== undefined) out.push(mergeItem(bv, lv, rv));
      else if (lv !== undefined) { if (bv === undefined || !same(lv, bv)) out.push(lv); }
      else if (bv === undefined || !same(rv, bv)) out.push(rv);
    });
    return out;
  }

  function mergeState(base, local, remote) {
    const mine = JSON.parse(JSON.stringify(local));
    let nid = Math.max(Number(mine.nid) || 1, Number(remote.nid) || 1);

    const safeBase = base || {};
    const remapNew = (listName) => {
      const inBase = new Set((safeBase[listName] || []).map((x) => x.id));
      const theirs = new Map((remote[listName] || []).map((x) => [x.id, x]));
      const map = new Map();
      (mine[listName] || []).forEach((item) => {
        if (inBase.has(item.id) || !theirs.has(item.id) || same(item, theirs.get(item.id))) return;
        map.set(item.id, nid);
        item.id = nid;
        nid += 1;
      });
      return map;
    };

    const scaleMap = remapNew('escalas');
    remapNew('chat');
    remapNew('swaps');
    remapNew('missions');
    remapNew('notices');
    if (scaleMap.size) {
      (mine.swaps || []).forEach((sw) => { if (scaleMap.has(sw.scaleId)) sw.scaleId = scaleMap.get(sw.scaleId); });
      mine.rankingExcludedKeys = (mine.rankingExcludedKeys || []).map((k) => {
        const [id, who] = k.split(':');
        return scaleMap.has(Number(id)) ? `${scaleMap.get(Number(id))}:${who}` : k;
      });
    }

    const byId = (x) => x.id;
    const escalas = mergeKeyed(safeBase.escalas, mine.escalas, remote.escalas, byId, (b, l, r) => {
      const out = mergeFields(b, l, r);
      out.assign = mergeKeyed(b && b.assign, l.assign, r.assign, (a) => `${a.who}|${a.role}`, pick);
      let songId = 0;
      out.songs = mergeKeyed(b && b.songs, l.songs, r.songs, (s) => `${s.title}|${s.artist}`.toLowerCase(), pick)
        .map((s) => { songId = Math.max(songId + 1, Number(s.id) || 0); return { ...s, id: songId }; });
      return out;
    });

    const profiles = {};
    const bp = safeBase.profiles || {};
    const lp = mine.profiles || {};
    const rp = remote.profiles || {};
    new Set([...Object.keys(lp), ...Object.keys(rp)]).forEach((id) => {
      profiles[id] = mergeFields(bp[id], lp[id], rp[id]);
    });

    const label = (x) => x;
    return {
      escalas,
      chat: mergeKeyed(safeBase.chat, mine.chat, remote.chat, byId, pick).sort((a, b) => a.t - b.t),
      swaps: mergeKeyed(safeBase.swaps, mine.swaps, remote.swaps, byId, mergeFields),
      missions: mergeKeyed(safeBase.missions, mine.missions, remote.missions, byId, (b, l, r) => {
        const out = mergeFields(b, l, r);
        out.participants = mergeKeyed(b && b.participants, l.participants, r.participants, (pt) => pt.userId, mergeFields);
        return out;
      }),
      notices: mergeKeyed(safeBase.notices, mine.notices, remote.notices, byId, (b, l, r) => {
        const out = mergeFields(b, l, r);
        out.reads = mergeKeyed(b && b.reads, l.reads, r.reads, (rd) => rd.userId, mergeFields);
        return out;
      }),
      members: mergeKeyed(safeBase.members, mine.members, remote.members, byId, mergeFields),
      roles: mergeKeyed(safeBase.roles, mine.roles, remote.roles, label, pick),
      org: mergeFields(safeBase.org, mine.org, remote.org),
      profiles,
      rankingExcludedKeys: mergeKeyed(safeBase.rankingExcludedKeys, mine.rankingExcludedKeys, remote.rankingExcludedKeys, label, pick),
      instaAccounts: normalizeInstaAccounts(mergeKeyed(safeBase.instaAccounts, mine.instaAccounts, remote.instaAccounts, byId, mergeFields)),
      nid
    };
  }
  /* sync-merge:end */

  function cloudReady() {
    return Boolean(window.SUPABASE_SYNC && window.SUPABASE_SYNC.isConfigured());
  }

  function setSyncBase(state) {
    syncBase = lightCopy(state);
    storageSet(localStorage, SYNC_BASE_KEY, JSON.stringify(syncBase));
  }

  function flushSyncRender() {
    if (!syncRenderPending) return;
    const active = document.activeElement;
    if (modalOpen || (active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName))) return;
    syncRenderPending = false;
    if (me && !getPeople().some((p) => p.id === me)) { logout(); return; }
    syncCreatorDefaults();
    render({ keepScroll: window.scrollY });
  }

  function applyRemoteState(next) {
    if (!next) return;
    const changed = !same(next, S);
    S = next;
    if (!changed) return;
    if (!storageSet(localStorage, STORAGE_KEY, JSON.stringify(S))) { showToast('Armazenamento local cheio: alguns dados podem não persistir offline.', { type: 'err' }); }
    syncRenderPending = true;
    flushSyncRender();
  }

  async function runSync(force) {
    const api = window.SUPABASE_SYNC;
    for (let attempt = 0; attempt < 4; attempt++) {
      const remote = await api.pullState();
      if (!remote.ok) return remote;
      let remoteState = null;
      if (!remote.empty) {
        remoteState = normalizeState(remote.payload);
        if (!remoteState) return { ok: false, error: 'Dados remotos em formato inesperado' };
        const merged = normalizeState(mergeState(syncBase || {}, S, remoteState)) || remoteState;
        applyRemoteState(merged);
      }
      if (remoteState && same(S, remoteState)) {
        setSyncBase(remoteState);
        syncVersion = remote.updatedAt;
        return { ok: true };
      }
      if (!remoteState && !force && freshInstall && same(S, syncBase)) {
        syncVersion = remote.updatedAt;
        return { ok: true };
      }
      const sent = JSON.parse(JSON.stringify(S));
      const res = await api.pushState(sent, remote.exists ? remote.updatedAt : undefined);
      if (res.ok) {
        setSyncBase(sent);
        syncVersion = res.updatedAt;
        return { ok: true };
      }
      if (!res.conflict) return res;
    }
    return { ok: false, error: 'Muitas alterações simultâneas. Tente novamente.' };
  }

  function syncNow(force) {
    if (!cloudReady()) return Promise.resolve({ ok: false, reason: 'not_configured' });
    if (syncRunning) {
      syncPending = true;
      if (force) syncPendingForce = true;
      if (!syncPendingPromise) {
        syncPendingPromise = new Promise((resolve) => { syncPendingResolve = resolve; });
      }
      return syncPendingPromise;
    }
    syncRunning = runSync(force)
      .catch((e) => ({ ok: false, error: (e && e.message) || 'Falha ao sincronizar' }))
      .then((res) => {
        lastSyncStatus = res.ok
          ? `Sincronizado às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`
          : `Erro sync: ${res.error || res.reason}`;
        syncRunning = null;
        if (syncPending) {
          const nextForce = syncPendingForce;
          const resolveQueued = syncPendingResolve;
          syncPending = false;
          syncPendingForce = false;
          syncPendingPromise = null;
          syncPendingResolve = null;
          setTimeout(() => syncNow(nextForce).then(resolveQueued), 50);
        }
        return res;
      });
    return syncRunning;
  }

  async function checkRemote() {
    flushSyncRender();
    if (!cloudReady() || document.hidden || syncRunning) return;
    const res = await window.SUPABASE_SYNC.pullVersion();
    if (!res.ok) return;
    if (res.updatedAt !== syncVersion || !same(S, syncBase)) await syncNow();
  }

  function startSync() {
    if (!cloudReady()) return;
    try { syncBase = JSON.parse(storageGet(localStorage, SYNC_BASE_KEY)); } catch (_) { syncBase = null; }
    if (!syncBase) setSyncBase(S);
    syncNow();
    window.setInterval(checkRemote, SYNC_POLL_MS);
    window.addEventListener('online', () => syncNow());
    document.addEventListener('visibilitychange', () => { if (!document.hidden) checkRemote(); });
    document.addEventListener('focusout', () => window.setTimeout(flushSyncRender, 200));
  }

  function scheduleCloudPush() {
    if (!cloudReady()) return;
    window.clearTimeout(syncTimer);
    syncTimer = window.setTimeout(() => syncNow(), 1200);
  }

  function save(opts) {
    const ok = storageSet(localStorage, STORAGE_KEY, JSON.stringify(S));
    if (!ok) showToast('Espaço local cheio! Remova anexos antigos do chat ou exporte um backup.', { type: 'err', duration: 5000 });
    if (!opts || !opts.skipCloud) scheduleCloudPush();
    return ok;
  }

  function saveNotifPrefs() {
    notifPrefs.sentIds = Array.isArray(notifPrefs.sentIds) ? notifPrefs.sentIds.slice(-60) : [];
    notifPrefs.missionSentKeys = Array.isArray(notifPrefs.missionSentKeys) ? notifPrefs.missionSentKeys.slice(-80) : [];
    storageSet(localStorage, NOTIF_KEY, JSON.stringify(notifPrefs));
  }

  function ensureProfile(id) {
    if (!S.profiles || typeof S.profiles !== 'object') S.profiles = {};
    if (!S.profiles[id] || typeof S.profiles[id] !== 'object') {
      S.profiles[id] = {
        nome: '', emoji: '', apelido: '', bio: '',
        telefone: '', email: '', googleEmail: '', googleName: '', googleUid: '', googleLinkedAt: 0, aniversario: '',
        funcoesFav: [], disponibilidade: DISPONIBILIDADES[0],
        unavailDates: [], unavailWeekdays: [], availConfirmed: false,
        updatedAt: 0, photo: '', pwHash: null
      };
    }
    return S.profiles[id];
  }

  function updateNavBadgesDOM() {
    const badges = getNavBadges();
    document.querySelectorAll('.nav-item[data-tab]').forEach((btn) => {
      const key = btn.dataset.tab;
      if (!(key in badges)) return;
      const val = badges[key];
      let badgeEl = btn.querySelector('.nav-badge');
      if (val > 0) {
        if (!badgeEl) {
          badgeEl = document.createElement('span');
          badgeEl.className = `nav-badge ${key === 'home' ? 'ac' : 'soft'}`;
          btn.appendChild(badgeEl);
        }
        badgeEl.textContent = val > 99 ? '99+' : String(val);
      } else if (badgeEl) {
        badgeEl.remove();
      }
    });
  }

  function buildWhatsAppUrl(phone, text) {
    const digits = String(phone || '').replace(/\D/g, '');
    const msg = encodeURIComponent(text || '');
    if (digits.length >= 10) {
      const full = digits.startsWith('55') ? digits : `55${digits}`;
      return `https://wa.me/${full}?text=${msg}`;
    }
    return `https://wa.me/?text=${msg}`;
  }

  function getUpcomingReminders() {
    if (!me) return [];
    const nowMs = Date.now();
    const limitMs = nowMs + notifPrefs.leadHours * 3600 * 1000;
    const reminders = [];
    for (const e of futuras()) {
      const dt = parseISODate(e.date);
      if (!dt) continue;
      const [hh, mm] = (e.time || '18:30').split(':').map(Number);
      dt.setHours(hh || 18, mm || 30, 0, 0);
      const tMs = dt.getTime();
      if (tMs >= nowMs && tMs <= limitMs) {
        const mine = e.assign.find((a) => a.who === me && a.status !== 'no');
        if (mine) reminders.push({ scale: e, assign: mine, dt });
      }
    }
    return reminders;
  }

  function checkAndFireBrowserNotifications() {
    if (!me || !notifPrefs.enabled) return;
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    const upcoming = getUpcomingReminders();
    let changed = false;
    for (const r of upcoming) {
      const key = `${r.scale.id}:${r.scale.date}:${r.scale.time}:${r.assign.role}`;
      if (notifPrefs.sentIds.includes(key)) continue;
      const nTitle = `Lembrete: ${r.scale.culto}`;
      const nOpts = {
        body: `${fmtShortDate(r.scale.date)} às ${r.scale.time} · Função: ${r.assign.role}`,
        icon: './icon-192.png',
        badge: './icon-192.png',
        tag: key,
        data: { url: './#agenda' }
      };
      try {
        if (navigator.serviceWorker && navigator.serviceWorker.ready) {
          navigator.serviceWorker.ready.then((reg) => {
            if (reg && typeof reg.showNotification === 'function') reg.showNotification(nTitle, nOpts);
            else new Notification(nTitle, nOpts);
          }).catch(() => { try { new Notification(nTitle, nOpts); } catch (_) {} });
        } else {
          new Notification(nTitle, nOpts);
        }
        notifPrefs.sentIds.push(key);
        changed = true;
      } catch (_) {}
    }
    // Lembretes diários de missões e desafios aceitos (1x ou 2x ao dia)
    const activeMissions = (S.missions || []).filter((m) =>
      (m.participants || []).some((pt) => pt.userId === me && (pt.status === 'accepted' || pt.status === 'rejected'))
    );
    if (activeMissions.length > 0) {
      const now = new Date();
      const todayKey = hoje();
      const hour = now.getHours();
      const slots = notifPrefs.missionFreq === 'daily2'
        ? (hour >= 18 ? ['am', 'pm'] : (hour >= 9 ? ['am'] : []))
        : (hour >= 9 ? ['am'] : []);
      if (!Array.isArray(notifPrefs.missionSentKeys)) notifPrefs.missionSentKeys = [];
      for (const slot of slots) {
        const mKey = `mission:${todayKey}:${slot}:${me}`;
        if (notifPrefs.missionSentKeys.includes(mKey)) continue;
        const first = activeMissions[0];
        const mTitle = activeMissions.length === 1
          ? `Missão ativa: ${first.title}`
          : `Você tem ${activeMissions.length} missões/desafios ativos`;
        const mOpts = {
          body: activeMissions.length === 1
            ? `Não esqueça de cumprir até ${fmtShortDate(first.dueDate)}.`
            : `Lembrete diário: toque para acompanhar e enviar sua comprovação.`,
          icon: './icon-192.png',
          badge: './icon-192.png',
          tag: mKey,
          data: { url: './#missoes' }
        };
        try {
          if (navigator.serviceWorker && navigator.serviceWorker.ready) {
            navigator.serviceWorker.ready.then((reg) => {
              if (reg && typeof reg.showNotification === 'function') reg.showNotification(mTitle, mOpts);
              else new Notification(mTitle, mOpts);
            }).catch(() => { try { new Notification(mTitle, mOpts); } catch (_) {} });
          } else {
            new Notification(mTitle, mOpts);
          }
          notifPrefs.missionSentKeys.push(mKey);
          changed = true;
        } catch (_) {}
      }
    }

    if (changed) saveNotifPrefs();
  }

  function sorted() {
    return [...S.escalas].sort((a, b) => (a.date + 'T' + a.time).localeCompare(b.date + 'T' + b.time));
  }
  function futuras() { const t = hoje(); return sorted().filter((e) => e.date >= t); }
  function passadas() { const t = hoje(); return sorted().filter((e) => e.date < t).reverse(); }

  function getNavBadges() {
    const leaderActive = isLeaderActive();
    const pendingMine = me
      ? futuras().reduce((acc, e) => acc + e.assign.filter((a) => a.who === me && a.status === 'pending').length, 0)
      : 0;
    const myPendingSwaps = me
      ? (S.swaps || []).filter((sw) => sw.status === 'pending' && (sw.fromWho === me || sw.toWho === me)).length
      : 0;
    const leaderPendingSwaps = leaderActive
      ? (S.swaps || []).filter((sw) => sw.status === 'pending').length
      : 0;
    const leaderPendingMissions = leaderActive
      ? (S.missions || []).reduce((acc, m) => acc + (m.participants || []).filter((pt) => pt.status === 'submitted').length, 0)
      : 0;
    const myPendingMissions = me
      ? (S.missions || []).reduce((acc, m) => acc + (m.participants || []).filter((pt) => pt.userId === me && (pt.status === 'pending' || pt.status === 'rejected')).length, 0)
      : 0;
    return {
      home: pendingMine + myPendingSwaps,
      agenda: futuras().length,
      missoes: leaderActive ? (leaderPendingMissions + myPendingMissions) : myPendingMissions,
      chat: S.chat.length,
      lider: leaderPendingSwaps + leaderPendingMissions,
      leaderSwaps: leaderPendingSwaps,
      leaderMissions: leaderPendingMissions
    };
  }


  function isUserUnavailableOnDate(userId, isoDate) {
    const prof = P(userId);
    if (prof.unavailDates.includes(isoDate)) return { unavailable: true, reason: 'dia específico' };
    const dt = parseISODate(isoDate);
    if (dt && prof.unavailWeekdays.includes(dt.getDay())) {
      return { unavailable: true, reason: `toda ${DIAS_SEMANA[dt.getDay()]}` };
    }
    return { unavailable: false, reason: '' };
  }

  function formatScaleText(e) {
    const f = fdata(e.date);
    const statusLabel = (st) => st === 'ok' ? 'Confirmado' : st === 'no' ? 'Recusado' : 'Aguardando';
    const lines = [
      `*${e.culto}*`,
      `Departamento: ${getDeptName()}`,
      `Data: ${f.dia}, ${fmtFullDate(e.date)} às ${e.time}`
    ];
    if (e.assign && e.assign.length) {
      lines.push('', '*Equipe escalada:*');
      for (const a of e.assign) {
        lines.push(`• ${P(a.who).nome} — ${a.role} (${statusLabel(a.status)})`);
      }
    }
    if (e.songs && e.songs.length) {
      lines.push('', '*Músicas indicadas:*');
      for (const s of e.songs) {
        lines.push(`• ${s.title}${s.artist ? ` - ${s.artist}` : ''}`);
      }
    }
    return lines.join('\n');
  }

  function formatRankingText(rankList) {
    const lines = [
      '*Ranking da Equipe — Mídias Sociais*',
      `Atualizado em ${fmtHeaderDate()}`,
      ''
    ];
    rankList.forEach((x, idx) => {
      lines.push(`${idx + 1}º ${x.p.nome}: ${x.n} ${x.n === 1 ? 'escala' : 'escalas'}`);
    });
    return lines.join('\n');
  }

  function formatMissionText(m) {
    if (!m) return '';
    const typeLabel = m.type === 'challenge'
      ? (m.mode === 'collective' ? 'Desafio Coletivo' : 'Desafio Individual')
      : 'Missão';
    const hasValidDue = Boolean(parseISODate(m.dueDate));
    const f = hasValidDue ? fdata(m.dueDate) : null;
    const dueLabel = hasValidDue
      ? `${f.dia}, ${fmtFullDate(m.dueDate)} às ${m.dueTime || '23:59'}`
      : 'Sem prazo';
    const xp = Math.max(0, Number(m.xpReward) || 0);
    const sum = getMissionSummaryCounts(m);

    const lines = [
      `*${m.title}*`,
      `Tipo: ${typeLabel}`,
      `Departamento: ${getDeptName()}`,
      `Prazo: ${dueLabel}`,
      `Recompensa: +${xp} XP`,
      `Destinatários: ${getMissionTargetLabel(m)}`
    ];

    const rawDesc = typeof m.description === 'string' ? m.description.trim() : '';
    if (rawDesc) {
      const MAX_DESC = 2000;
      const chars = Array.from(rawDesc);
      const desc = chars.length > MAX_DESC
        ? `${chars.slice(0, MAX_DESC).join('').trimEnd()}...\n(texto completo no app)`
        : rawDesc;
      lines.push('', '*Objetivo e instruções:*', desc);
    }

    if (sum.total > 0) {
      lines.push('', `Progresso: ${sum.approved}/${sum.total} concluídas (${sum.pct}%)`);
      if (sum.accepted > 0 || sum.submitted > 0) {
        lines.push(`Em andamento: ${sum.accepted} aceitaram · ${sum.submitted} em análise`);
      }
    }

    return lines.join('\n');
  }

  async function copyTextSafe(text) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (_) {
      return false;
    }
  }

  /* =========================================================
     v4.5.3 — Exportar Agenda do Mês (.txt, .ics, WhatsApp)
     ========================================================= */
  function getScalesInMonth(year, monthOneBased) {
    const prefix = `${year}-${String(monthOneBased).padStart(2, '0')}-`;
    return sorted().filter((e) => typeof e.date === 'string' && e.date.startsWith(prefix));
  }

  function formatMonthAgendaText(year, monthOneBased) {
    const monthName = MESES[monthOneBased - 1] || '';
    const items = getScalesInMonth(year, monthOneBased);
    const hols = (typeof holidaysInMonth === 'function' ? holidaysInMonth(year, monthOneBased) : []) || [];
    const statusLabel = (st) => st === 'ok' ? 'Confirmado' : st === 'no' ? 'Recusado' : 'Aguardando';
    const lines = [
      `*Agenda ${monthName} ${year} — ${getDeptName()}*`,
      `${items.length} ${items.length === 1 ? 'escala' : 'escalas'}${hols.length ? ` · ${hols.length} ${hols.length === 1 ? 'feriado' : 'feriados'}` : ''}`,
      ''
    ];
    if (!items.length) {
      lines.push('Nenhuma escala cadastrada neste mês.');
    } else {
      for (const e of items) {
        const f = fdata(e.date);
        lines.push(`*${f.dia}, ${fmtFullDate(e.date)} às ${e.time} — ${e.culto}*`);
        if (e.assign && e.assign.length) {
          for (const a of e.assign) {
            lines.push(`• ${P(a.who).nome} — ${a.role} (${statusLabel(a.status)})`);
          }
        } else {
          lines.push('• Equipe ainda não definida');
        }
        if (e.songs && e.songs.length) {
          lines.push(`Músicas: ${e.songs.map((s) => s.artist ? `${s.title} (${s.artist})` : s.title).join(', ')}`);
        }
        lines.push('');
      }
    }
    if (hols.length) {
      lines.push('*Feriados do mês (Caruaru / PE / Nacional):*');
      for (const h of hols) {
        lines.push(`• ${fmtShortDate(h.date)} — ${h.name} (${scopeLabel(h.scope)})`);
      }
    }
    return lines.join('\n').trim();
  }

  function escapeIcsText(str) {
    return String(str || '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\r?\n/g, '\\n');
  }

  function generateMonthAgendaIcs(year, monthOneBased) {
    const items = getScalesInMonth(year, monthOneBased);
    const pad2 = (n) => String(n).padStart(2, '0');
    const now = new Date();
    const dtstamp = `${now.getUTCFullYear()}${pad2(now.getUTCMonth() + 1)}${pad2(now.getUTCDate())}T${pad2(now.getUTCHours())}${pad2(now.getUTCMinutes())}${pad2(now.getUTCSeconds())}Z`;
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Escalas da Midia//Agenda Mensal//PT',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      `X-WR-CALNAME:${escapeIcsText(`Escalas ${getDeptName()} - ${MESES[monthOneBased - 1]} ${year}`)}`,
      'X-WR-TIMEZONE:America/Recife'
    ];
    for (const e of items) {
      const mDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.date || '');
      const mTime = /^(\d{2}):(\d{2})$/.exec(e.time || '18:30');
      if (!mDate || !mTime) continue;
      const y = Number(mDate[1]);
      const mo = Number(mDate[2]);
      const d = Number(mDate[3]);
      const hh = Number(mTime[1]);
      const mm = Number(mTime[2]);
      const endDate = new Date(y, mo - 1, d, hh + 2, mm, 0);
      const dtStart = `${y}${pad2(mo)}${pad2(d)}T${pad2(hh)}${pad2(mm)}00`;
      const dtEnd = `${endDate.getFullYear()}${pad2(endDate.getMonth() + 1)}${pad2(endDate.getDate())}T${pad2(endDate.getHours())}${pad2(endDate.getMinutes())}00`;
      const teamDesc = (e.assign || []).map((a) => `- ${P(a.who).nome}: ${a.role}`).join('\n');
      const songDesc = (e.songs && e.songs.length)
        ? `\n\nMusicas:\n${e.songs.map((s) => `- ${s.title}${s.artist ? ` - ${s.artist}` : ''}`).join('\n')}`
        : '';
      const desc = `Departamento: ${getDeptName()}\n\nEquipe:\n${teamDesc || 'A definir'}${songDesc}`;
      lines.push(
        'BEGIN:VEVENT',
        `UID:escala-${e.id}-${dtStart}@escalasdamidia`,
        `DTSTAMP:${dtstamp}`,
        `DTSTART:${dtStart}`,
        `DTEND:${dtEnd}`,
        `SUMMARY:${escapeIcsText(`${e.culto} (${getDeptName()})`)}`,
        `DESCRIPTION:${escapeIcsText(desc)}`,
        'END:VEVENT'
      );
    }
    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }

  function downloadBlobFile(filename, content, mimeType) {
    try {
      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      return true;
    } catch (_) {
      return false;
    }
  }

  function openExportAgendaModal(defaultYear, defaultMonth) {
    let selYear = ALLOWED_YEARS.includes(defaultYear) ? defaultYear : calState.year;
    let selMonth = (defaultMonth >= 1 && defaultMonth <= 12) ? defaultMonth : calState.month;
    const monthOptionsHTML = [];
    for (const y of ALLOWED_YEARS) {
      for (let m = 1; m <= 12; m++) {
        const val = `${y}-${String(m).padStart(2, '0')}`;
        const cnt = getScalesInMonth(y, m).length;
        monthOptionsHTML.push(`<option value="${val}" ${y === selYear && m === selMonth ? 'selected' : ''}>${MESES[m - 1]} ${y}${cnt ? ` (${cnt})` : ''}</option>`);
      }
    }

    openModal({
      title: 'Exportar agenda do mês',
      bodyHTML: `
        <div class="export-month-controls">
          <label for="exp-month-select" style="margin-top:0">Escolha o mês</label>
          <select id="exp-month-select">${monthOptionsHTML.join('')}</select>
          <div class="export-month-meta" id="exp-month-meta"></div>
          <pre class="export-preview-box" id="exp-month-preview"></pre>
        </div>
        <div class="export-actions-grid">
          <button type="button" class="btn btn-navy" id="exp-btn-copy">${ICONS.copy}<span>Copiar texto</span></button>
          <button type="button" class="btn btn-ok" id="exp-btn-wa">${ICONS.share}<span>WhatsApp</span></button>
          <button type="button" class="btn btn-sec" id="exp-btn-txt">${ICONS.download}<span>Baixar .txt</span></button>
          <button type="button" class="btn btn-sec" id="exp-btn-ics">${ICONS.agenda}<span>Calendário (.ics)</span></button>
        </div>
      `,
      footerHTML: `<button type="button" class="btn btn-sec" id="exp-btn-close">Fechar</button>`,
      onMount: () => {
        const selEl = document.getElementById('exp-month-select');
        const metaEl = document.getElementById('exp-month-meta');
        const prevEl = document.getElementById('exp-month-preview');
        const refresh = () => {
          const [yStr, mStr] = (selEl.value || `${selYear}-${String(selMonth).padStart(2, '0')}`).split('-');
          selYear = Number(yStr);
          selMonth = Number(mStr);
          const items = getScalesInMonth(selYear, selMonth);
          const hols = (typeof holidaysInMonth === 'function' ? holidaysInMonth(selYear, selMonth) : []) || [];
          metaEl.textContent = `${items.length} ${items.length === 1 ? 'escala' : 'escalas'} · ${hols.length} ${hols.length === 1 ? 'feriado' : 'feriados'}`;
          prevEl.textContent = formatMonthAgendaText(selYear, selMonth);
          const icsBtn = document.getElementById('exp-btn-ics');
          if (icsBtn) icsBtn.disabled = items.length === 0;
        };
        if (selEl) selEl.onchange = refresh;
        refresh();

        const copyBtn = document.getElementById('exp-btn-copy');
        if (copyBtn) copyBtn.onclick = async () => {
          const txt = formatMonthAgendaText(selYear, selMonth);
          const ok = await copyTextSafe(txt);
          showToast(ok ? `Agenda de ${MESES[selMonth - 1]} copiada!` : 'Não foi possível copiar o texto.', { type: ok ? 'ok' : 'warn' });
        };

        const waBtn = document.getElementById('exp-btn-wa');
        if (waBtn) waBtn.onclick = () => {
          const txt = formatMonthAgendaText(selYear, selMonth);
          const url = buildWhatsAppUrl('', txt);
          if (url) window.open(url, '_blank', 'noopener');
        };

        const txtBtn = document.getElementById('exp-btn-txt');
        if (txtBtn) txtBtn.onclick = () => {
          const txt = formatMonthAgendaText(selYear, selMonth);
          const fn = `agenda-midia-${selYear}-${String(selMonth).padStart(2, '0')}.txt`;
          const ok = downloadBlobFile(fn, txt, 'text/plain;charset=utf-8');
          showToast(ok ? `Arquivo ${fn} baixado!` : 'Falha ao gerar arquivo .txt.', { type: ok ? 'ok' : 'warn' });
        };

        const icsBtn = document.getElementById('exp-btn-ics');
        if (icsBtn) icsBtn.onclick = () => {
          const items = getScalesInMonth(selYear, selMonth);
          if (!items.length) {
            showToast('Nenhuma escala neste mês para exportar.', { type: 'warn' });
            return;
          }
          const ics = generateMonthAgendaIcs(selYear, selMonth);
          const fn = `agenda-midia-${selYear}-${String(selMonth).padStart(2, '0')}.ics`;
          const ok = downloadBlobFile(fn, ics, 'text/calendar;charset=utf-8');
          showToast(ok ? `Calendário ${fn} baixado!` : 'Falha ao gerar arquivo .ics.', { type: ok ? 'ok' : 'warn' });
        };

        const closeBtn = document.getElementById('exp-btn-close');
        if (closeBtn) closeBtn.onclick = closeModal;
      }
    });
  }

  /* =========================================================
     v4.5.3 — Criar Escala por Texto (Parser local em PT-BR)
     ========================================================= */
  function normParseText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  function buildRoleMatchers() {
    const roles = getRoles();
    const aliasGroups = {
      telao: ['telao', 'projecao', 'datashow', 'letras', 'slides', 'slide'],
      camera: ['camera', 'cameras', 'cam', 'filmagem', 'filmagens', 'video', 'gravacao'],
      fotografia: ['fotografia', 'foto', 'fotos', 'fotografo', 'fotografa'],
      stories: ['stories', 'story', 'storie', 'reels', 'reel', 'instagram', 'insta'],
      transmissao: ['transmissao', 'live', 'youtube', 'stream', 'streaming', 'online']
    };
    const matchers = [];
    for (const r of roles) {
      const rn = normParseText(r);
      const keys = new Set([rn]);
      for (const [groupKey, aliases] of Object.entries(aliasGroups)) {
        if (rn.includes(groupKey) || aliases.includes(rn)) {
          aliases.forEach((a) => keys.add(a));
        }
      }
      for (const k of keys) {
        if (k) matchers.push({ key: k, role: r });
      }
    }
    matchers.sort((a, b) => b.key.length - a.key.length);
    return matchers;
  }

  function buildPeopleMatchers() {
    const people = getPeople();
    const matchers = [];
    for (const bp of people) {
      const p = P(bp.id);
      const candidates = [p.nome, bp.nome, p.apelido].filter(Boolean);
      const keys = new Set();
      for (const c of candidates) {
        const cn = normParseText(c);
        if (cn) keys.add(cn);
        const first = cn.split(' ')[0];
        if (first && first.length >= 2) keys.add(first);
      }
      for (const k of keys) {
        matchers.push({ key: k, id: p.id, name: p.nome });
      }
    }
    matchers.sort((a, b) => b.key.length - a.key.length);
    return matchers;
  }

  function findMatchesWithPos(normStr, matchers) {
    const hits = [];
    const used = [];
    for (const m of matchers) {
      const escaped = m.key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`(?:^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`, 'g');
      let match;
      while ((match = re.exec(normStr)) !== null) {
        const startOffset = match[0].length - m.key.length;
        const start = match.index + startOffset;
        const end = start + m.key.length;
        if (used.some(([s, e]) => !(end <= s || start >= e))) continue;
        used.push([start, end]);
        hits.push({ start, end, matcher: m });
      }
    }
    hits.sort((a, b) => a.start - b.start);
    return hits;
  }

  function extractDateFromText(rawBlock, fallbackISO) {
    const norm = normParseText(rawBlock);
    const baseDate = parseISODate(hoje()) || new Date();
    const monthNames = {
      janeiro: 1, jan: 1,
      fevereiro: 2, fev: 2,
      marco: 3, mar: 3,
      abril: 4, abr: 4,
      maio: 5, mai: 5,
      junho: 6, jun: 6,
      julho: 7, jul: 7,
      agosto: 8, ago: 8,
      setembro: 9, set: 9,
      outubro: 10, out: 10,
      novembro: 11, nov: 11,
      dezembro: 12, dez: 12
    };
    const clampYear = (y) => {
      if (ALLOWED_YEARS.includes(y)) return y;
      return y < ALLOWED_YEARS[0] ? ALLOWED_YEARS[0] : ALLOWED_YEARS[ALLOWED_YEARS.length - 1];
    };

    // 1. dd/mm/yyyy or dd/mm/yy or dd/mm
    const mSlash = /\b(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?\b/.exec(norm);
    if (mSlash) {
      const dd = Number(mSlash[1]);
      const mm = Number(mSlash[2]);
      let yyyy = mSlash[3] ? Number(mSlash[3]) : (calState.year || baseDate.getFullYear());
      if (yyyy < 100) yyyy += 2000;
      if (mm >= 1 && mm <= 12 && dd >= 1 && dd <= 31) {
        if (!mSlash[3]) {
          const curMonth = baseDate.getMonth() + 1;
          const curYear = baseDate.getFullYear();
          if (ALLOWED_YEARS.includes(curYear) && mm < curMonth - 1 && ALLOWED_YEARS.includes(curYear + 1)) {
            yyyy = curYear + 1;
          } else {
            yyyy = clampYear(yyyy);
          }
        } else {
          yyyy = clampYear(yyyy);
        }
        const cand = new Date(yyyy, mm - 1, dd);
        if (cand.getMonth() === mm - 1 && cand.getDate() === dd) {
          return { date: isoLocal(cand), inferred: false, token: mSlash[0] };
        }
      }
    }

    // 2. "dia 12 de fevereiro" / "12 de fev" / "dia 12"
    const mExt = /\b(?:dia\s+)?(\d{1,2})\s+de\s+(janeiro|jan|fevereiro|fev|marco|mar|abril|abr|maio|mai|junho|jun|julho|jul|agosto|ago|setembro|set|outubro|out|novembro|nov|dezembro|dez)(?:\s+de\s+(\d{4}))?\b/.exec(norm);
    if (mExt) {
      const dd = Number(mExt[1]);
      const mm = monthNames[mExt[2]];
      const yyyy = clampYear(mExt[3] ? Number(mExt[3]) : (calState.year || baseDate.getFullYear()));
      const cand = new Date(yyyy, mm - 1, dd);
      if (cand.getMonth() === mm - 1 && cand.getDate() === dd) {
        return { date: isoLocal(cand), inferred: false, token: mExt[0] };
      }
    }
    const mDia = /\bdia\s+(\d{1,2})\b/.exec(norm);
    if (mDia) {
      const dd = Number(mDia[1]);
      let yyyy = calState.year || baseDate.getFullYear();
      let mm = calState.month || (baseDate.getMonth() + 1);
      if (dd >= 1 && dd <= 31) {
        const cand = new Date(clampYear(yyyy), mm - 1, dd);
        if (cand.getMonth() === mm - 1 && cand.getDate() === dd) {
          return { date: isoLocal(cand), inferred: false, token: mDia[0] };
        }
      }
    }

    // 3. Relative words
    if (/\bdepois de amanha\b/.test(norm)) {
      const d = new Date(baseDate); d.setDate(d.getDate() + 2);
      return { date: isoLocal(d), inferred: false, token: 'depois de amanha' };
    }
    if (/\bamanha\b/.test(norm)) {
      const d = new Date(baseDate); d.setDate(d.getDate() + 1);
      return { date: isoLocal(d), inferred: false, token: 'amanha' };
    }
    if (/\bhoje\b/.test(norm)) {
      return { date: isoLocal(baseDate), inferred: false, token: 'hoje' };
    }

    // 4. Weekday names
    const weekdayMap = [
      { idx: 0, re: /\b(?:proximo\s+)?domingo\b/ },
      { idx: 1, re: /\b(?:proxima\s+)?segunda(?:-feira)?\b/ },
      { idx: 2, re: /\b(?:proxima\s+)?terca(?:-feira)?\b/ },
      { idx: 3, re: /\b(?:proxima\s+)?quarta(?:-feira)?\b/ },
      { idx: 4, re: /\b(?:proxima\s+)?quinta(?:-feira)?\b/ },
      { idx: 5, re: /\b(?:proxima\s+)?sexta(?:-feira)?\b/ },
      { idx: 6, re: /\b(?:proximo\s+)?sabado\b/ }
    ];
    for (const w of weekdayMap) {
      const mw = w.re.exec(norm);
      if (mw) {
        const cur = baseDate.getDay();
        let diff = (w.idx - cur + 7) % 7;
        if (diff === 0 && mw[0].startsWith('proxim')) diff = 7;
        const d = new Date(baseDate);
        d.setDate(d.getDate() + diff);
        return { date: isoLocal(d), inferred: false, token: mw[0] };
      }
    }

    return { date: fallbackISO || creatorState.draftDate || off(3), inferred: true, token: '' };
  }

  function extractTimeFromText(rawBlock, fallbackTime) {
    const norm = normParseText(rawBlock);
    const pad2 = (n) => String(n).padStart(2, '0');
    const patterns = [
      /\b(?:as\s+)?(\d{1,2})\s*[:hH]\s*(\d{2})\b/,
      /\b(?:as\s+)?(\d{1,2})\s*h\b/,
      /\bas\s+(\d{1,2})(?:\s*horas?)?\b/,
      /\b(\d{1,2})\s*horas?\b/
    ];
    for (const re of patterns) {
      const m = re.exec(norm);
      if (m) {
        const hh = Number(m[1]);
        const mm = m[2] ? Number(m[2]) : 0;
        if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) {
          return { time: `${pad2(hh)}:${pad2(mm)}`, inferred: false, token: m[0] };
        }
      }
    }
    return { time: fallbackTime || getOrg().defaultTime || '18:30', inferred: true, token: '' };
  }

  function extractCultoFromText(rawBlock, roleMatchers, peopleMatchers) {
    const lines = String(rawBlock || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const cleanTitle = (s) => {
      let t = String(s || '')
        .replace(/^\s*(?:culto|evento|nome(?:\s+do\s+(?:culto|evento))?)\s*[:\-–—]\s*/i, (m) => (/^culto/i.test(m.trim()) ? 'Culto ' : ''))
        .replace(/\b(?:dia\s+)?\d{1,2}[\/\-]\d{1,2}(?:[\/\-]\d{2,4})?\b/gi, '')
        .replace(/\b(?:dia\s+)?\d{1,2}\s+de\s+(?:janeiro|jan|fevereiro|fev|mar[cç]o|mar|abril|abr|maio|mai|junho|jun|julho|jul|agosto|ago|setembro|set|outubro|out|novembro|nov|dezembro|dez)(?:\s+de\s+\d{4})?\b/gi, '')
        .replace(/\b(?:às|as)\s+\d{1,2}(?:[:h]\d{2}|h|\s*horas?)?\b/gi, '')
        .replace(/\b\d{1,2}[:h]\d{2}\b/gi, '')
        .replace(/\b\d{1,2}h\b/gi, '')
        .replace(/\b(?:pr[oó]xim[oa]\s+)?(?:domingo|segunda(?:-feira)?|ter[cç]a(?:-feira)?|quarta(?:-feira)?|quinta(?:-feira)?|sexta(?:-feira)?|s[aá]bado|hoje|amanh[aã])\b/gi, '')
        .replace(/\b(?:depois\s+de\s+amanh[aã]|dia\s+\d{1,2})\b/gi, '')
        .replace(/[|•*]+/g, ' ')
        .replace(/\s*[-–—,.:;]+\s*$/g, '')
        .replace(/^\s*[-–—,.:;]+\s*/g, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
      return t;
    };

    const cultoKw = /\b(culto|ebd|escola biblica|santa ceia|vigilia|ensaio|reuniao|conferencia|congresso|aniversario|especial|louvor|oracao|estudo)\b/;

    for (const line of lines) {
      const nl = normParseText(line);
      if (cultoKw.test(nl)) {
        // Cut off before first role/person assignment if on the same line
        let cut = line;
        const pHits = findMatchesWithPos(nl, peopleMatchers);
        const rHits = findMatchesWithPos(nl, roleMatchers);
        const firstAssignIdx = Math.min(
          pHits.length ? pHits[0].start : Infinity,
          rHits.length ? rHits[0].start : Infinity
        );
        if (firstAssignIdx !== Infinity && firstAssignIdx > 4) {
          // Only cut if line is long and looks like inline assignments
          const candidatePrefix = line.slice(0, firstAssignIdx);
          if (cultoKw.test(normParseText(candidatePrefix))) {
            cut = candidatePrefix;
          }
        }
        const cleaned = cleanTitle(cut);
        if (cleaned.length >= 3) {
          return { culto: cleaned.slice(0, 100), inferred: false };
        }
      }
    }

    // Fallback: first line that has no role/person match
    for (const line of lines) {
      const nl = normParseText(line);
      if (findMatchesWithPos(nl, roleMatchers).length) continue;
      if (findMatchesWithPos(nl, peopleMatchers).length) continue;
      const cleaned = cleanTitle(line);
      if (cleaned.length >= 3) {
        return { culto: cleaned.slice(0, 100), inferred: false };
      }
    }

    return { culto: getOrg().defaultCulto || 'Culto da Família', inferred: true };
  }

  function extractAssignmentsFromText(rawBlock, roleMatchers, peopleMatchers) {
    const assigns = [];
    const seen = new Set();
    const pushAssign = (who, role) => {
      const key = `${who}::${role}`;
      if (seen.has(key)) return;
      seen.add(key);
      assigns.push({ who, role, status: 'pending' });
    };

    const rawSegments = String(rawBlock || '')
      .split(/\r?\n|[;|]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const processClause = (clause) => {
      const nc = normParseText(clause);
      if (!nc) return;
      const rHits = findMatchesWithPos(nc, roleMatchers);
      const pHits = findMatchesWithPos(nc, peopleMatchers);
      if (!pHits.length) return;

      // Case 1: explicit ":" or " - " / " — " / " – " separating two sides
      const sepMatch = /^([^:–—\-]+?)\s*[:–—\-]\s*(.+)$/.exec(clause);
      if (sepMatch) {
        const leftN = normParseText(sepMatch[1]);
        const rightN = normParseText(sepMatch[2]);
        const leftR = findMatchesWithPos(leftN, roleMatchers);
        const leftP = findMatchesWithPos(leftN, peopleMatchers);
        const rightR = findMatchesWithPos(rightN, roleMatchers);
        const rightP = findMatchesWithPos(rightN, peopleMatchers);

        // Role: Person1, Person2
        if (leftR.length && rightP.length && !leftP.length) {
          for (const ph of rightP) pushAssign(ph.matcher.id, leftR[0].matcher.role);
          return;
        }
        // Person: Role1, Role2
        if (leftP.length && rightR.length && !leftR.length) {
          for (const rh of rightR) pushAssign(leftP[0].matcher.id, rh.matcher.role);
          return;
        }
      }

      // Case 2: 1 role and 1+ people in clause (e.g. "Telão com Luan e Esther")
      if (rHits.length === 1) {
        for (const ph of pHits) pushAssign(ph.matcher.id, rHits[0].matcher.role);
        return;
      }

      // Case 3: multiple roles & multiple people -> split by comma and pair nearest
      if (rHits.length > 1) {
        const subClauses = clause.split(/,|\be\b/i).map((s) => s.trim()).filter(Boolean);
        let pairedAny = false;
        for (const sub of subClauses) {
          const ns = normParseText(sub);
          const sr = findMatchesWithPos(ns, roleMatchers);
          const sp = findMatchesWithPos(ns, peopleMatchers);
          if (sr.length && sp.length) {
            for (const ph of sp) pushAssign(ph.matcher.id, sr[0].matcher.role);
            pairedAny = true;
          }
        }
        if (pairedAny) return;
        // Proximity fallback
        for (const ph of pHits) {
          let best = rHits[0];
          let bestDist = Infinity;
          for (const rh of rHits) {
            const dist = Math.min(Math.abs(ph.start - rh.end), Math.abs(rh.start - ph.end));
            if (dist < bestDist) { bestDist = dist; best = rh; }
          }
          pushAssign(ph.matcher.id, best.matcher.role);
        }
      }
    };

    for (const seg of rawSegments) {
      const nc = normParseText(seg);
      const rHits = findMatchesWithPos(nc, roleMatchers);
      const pHits = findMatchesWithPos(nc, peopleMatchers);
      // If a single line has both multiple roles and multiple people without colon header, split by comma
      if (rHits.length > 1 && pHits.length > 1 && seg.includes(',')) {
        const parts = seg.split(',').map((s) => s.trim()).filter(Boolean);
        for (const part of parts) processClause(part);
      } else {
        processClause(seg);
      }
    }

    return assigns;
  }

  function parseScaleTextInput(rawText) {
    const cleaned = String(rawText || '').trim();
    if (!cleaned) return [];
    const roleMatchers = buildRoleMatchers();
    const peopleMatchers = buildPeopleMatchers();

    // Split by blank lines into multiple scales when each block seems to have its own date or culto
    const rawBlocks = cleaned.split(/\n\s*\n+/).map((b) => b.trim()).filter(Boolean);
    let blocks = rawBlocks;
    if (rawBlocks.length > 1) {
      const hasIndependentMeta = rawBlocks.filter((b) => {
        const d = extractDateFromText(b, '');
        const c = extractCultoFromText(b, roleMatchers, peopleMatchers);
        return !d.inferred || !c.inferred;
      }).length;
      if (hasIndependentMeta < 2) {
        blocks = [cleaned];
      }
    }

    const results = [];
    for (const block of blocks) {
      const dInfo = extractDateFromText(block, creatorState.draftDate || off(3));
      const tInfo = extractTimeFromText(block, creatorState.draftTime || getOrg().defaultTime || '18:30');
      const cInfo = extractCultoFromText(block, roleMatchers, peopleMatchers);
      const assign = extractAssignmentsFromText(block, roleMatchers, peopleMatchers);
      const warnings = [];
      if (dInfo.inferred) warnings.push('Data não identificada (usada data padrão).');
      if (tInfo.inferred) warnings.push('Horário não identificado (usado horário padrão).');
      if (cInfo.inferred) warnings.push('Nome do culto não identificado (usado padrão).');
      if (!assign.length) warnings.push('Nenhuma pessoa/função reconhecida neste texto.');
      results.push({
        date: dInfo.date,
        time: tInfo.time,
        culto: cInfo.culto,
        dept: getDeptName(),
        assign,
        warnings,
        raw: block
      });
    }
    return results;
  }


  function loadImgForCanvas(src) {
    return new Promise((resolve) => {
      if (!src) { resolve(null); return; }
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  async function generateRankingPngBlob(rankList) {
    const W = 1080;
    const H = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Fundo azul-marinho em gradiente
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#071628');
    bgGrad.addColorStop(0.55, '#0e2847');
    bgGrad.addColorStop(1, '#08182c');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Brilhos sutis (laranja topo direito e dourado centro)
    const g1 = ctx.createRadialGradient(W * 0.85, H * 0.08, 20, W * 0.85, H * 0.08, 420);
    g1.addColorStop(0, 'rgba(242, 101, 34, 0.28)');
    g1.addColorStop(1, 'rgba(242, 101, 34, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(W * 0.5, 420, 30, W * 0.5, 420, 360);
    g2.addColorStop(0, 'rgba(245, 197, 66, 0.22)');
    g2.addColorStop(1, 'rgba(245, 197, 66, 0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Moldura sutil
    roundRectPath(ctx, 44, 44, W - 88, H - 88, 36);
    ctx.strokeStyle = 'rgba(148, 197, 255, 0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Cabeçalho
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f26522';
    ctx.font = '700 24px Sora, system-ui, sans-serif';
    ctx.fillText('MINISTÉRIO DE MÍDIAS SOCIAIS', W / 2, 128);

    ctx.fillStyle = '#f4f7fc';
    ctx.font = '700 62px Sora, system-ui, sans-serif';
    ctx.fillText('Ranking da Equipe', W / 2, 198);

    ctx.fillStyle = '#9db4d0';
    ctx.font = '600 26px Sora, system-ui, sans-serif';
    ctx.fillText(fmtHeaderDate(), W / 2, 244);

    // Carrega avatares em paralelo
    const images = await Promise.all(rankList.map((x) => loadImgForCanvas(x.p.photo)));

    // Desenha pódio: 2º (esquerda), 1º (centro mais alto com aura), 3º (direita)
    const drawPod = (idx, cx, baseY, barW, barH, barColor1, barColor2, posLabel, isFirst) => {
      const entry = rankList[idx];
      if (!entry) return;
      const img = images[idx];
      const avR = isFirst ? 74 : 58;
      const avCy = baseY - barH - avR - 92;

      // Aura dourada atrás do círculo do 1º lugar
      if (isFirst) {
        const aura = ctx.createRadialGradient(cx, avCy, avR * 0.7, cx, avCy, avR * 2.15);
        aura.addColorStop(0, 'rgba(245, 197, 66, 0.85)');
        aura.addColorStop(0.45, 'rgba(245, 197, 66, 0.36)');
        aura.addColorStop(1, 'rgba(245, 197, 66, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, avCy, avR * 2.15, 0, Math.PI * 2);
        ctx.fill();
      }

      // Círculo da foto / inicial
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, avCy, avR, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = entry.p.cor;
      ctx.fillRect(cx - avR, avCy - avR, avR * 2, avR * 2);
      if (img) {
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        ctx.drawImage(img, sx, sy, side, side, cx - avR, avCy - avR, avR * 2, avR * 2);
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.font = `700 ${isFirst ? 56 : 44}px Sora, system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText((entry.p.nome || '?')[0].toUpperCase(), cx, avCy + 2);
      }
      ctx.restore();

      // Borda do círculo
      ctx.beginPath();
      ctx.arc(cx, avCy, avR, 0, Math.PI * 2);
      ctx.strokeStyle = isFirst ? '#f5c542' : 'rgba(255,255,255,0.4)';
      ctx.lineWidth = isFirst ? 6 : 4;
      ctx.stroke();

      // Nome e contagem
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'center';
      ctx.fillStyle = isFirst ? '#f5c542' : '#f4f7fc';
      ctx.font = `700 ${isFirst ? 34 : 28}px Sora, system-ui, sans-serif`;
      ctx.fillText(entry.p.nome.slice(0, 14), cx, baseY - barH - 50);

      ctx.fillStyle = '#9db4d0';
      ctx.font = '600 22px Sora, system-ui, sans-serif';
      ctx.fillText(`${entry.n} ${entry.n === 1 ? 'escala' : 'escalas'}`, cx, baseY - barH - 18);

      // Barra do pódio
      const barGrad = ctx.createLinearGradient(0, baseY - barH, 0, baseY);
      barGrad.addColorStop(0, barColor1);
      barGrad.addColorStop(1, barColor2);
      roundRectPath(ctx, cx - barW / 2, baseY - barH, barW, barH, 22);
      ctx.fillStyle = barGrad;
      ctx.fill();

      ctx.fillStyle = '#08182c';
      ctx.font = `700 ${isFirst ? 44 : 36}px Sora, system-ui, sans-serif`;
      ctx.fillText(posLabel, cx, baseY - barH + (isFirst ? 58 : 48));
    };

    const baseY = 820;
    drawPod(1, 240, baseY, 210, 170, '#cbd5e1', 'rgba(182, 196, 214, 0.28)', '2º', false);
    drawPod(0, W / 2, baseY, 246, 305, '#f5c542', 'rgba(245, 197, 66, 0.24)', '1º', true);
    drawPod(2, W - 240, baseY, 210, 130, '#e58d4e', 'rgba(229, 141, 78, 0.28)', '3º', false);

    // Lista dos demais integrantes (4º em diante)
    const rest = rankList.slice(3);
    let ly = 890;
    for (let i = 0; i < rest.length && i < 6; i++) {
      const entry = rest[i];
      roundRectPath(ctx, 110, ly, W - 220, 86, 20);
      ctx.fillStyle = 'rgba(20, 53, 92, 0.85)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 197, 255, 0.18)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#9db4d0';
      ctx.font = '700 28px Sora, system-ui, sans-serif';
      ctx.fillText(`${i + 4}º`, 144, ly + 53);

      ctx.fillStyle = '#f4f7fc';
      ctx.font = '700 30px Sora, system-ui, sans-serif';
      ctx.fillText(entry.p.nome.slice(0, 22), 210, ly + 53);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#f26522';
      ctx.font = '700 28px Sora, system-ui, sans-serif';
      ctx.fillText(`${entry.n} ${entry.n === 1 ? 'escala' : 'escalas'}`, W - 144, ly + 53);
      ly += 104;
    }

    // Rodapé
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(157, 180, 208, 0.8)';
    ctx.font = '600 22px Sora, system-ui, sans-serif';
    ctx.fillText('Escalas da Mídia · v' + APP_VERSION, W / 2, H - 86);

    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/png');
    });
  }

  async function openRankingPngModal() {
    const rankList = ranking();
    showToast('Gerando imagem do ranking...');
    const blob = await generateRankingPngBlob(rankList);
    if (!blob) {
      showToast('Não foi possível gerar a imagem PNG.', { type: 'err' });
      return;
    }
    const filename = `ranking-midia-${hoje()}.png`;
    revokeRankingPngUrl();
    const url = URL.createObjectURL(blob);
    activeRankingPngUrl = url;
    const waText = formatRankingText(rankList);

    // Faz download automático assim que gera
    try {
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (_) {}

    const canNativeShare = (() => {
      try {
        const f = new File([blob], filename, { type: 'image/png' });
        return typeof navigator.canShare === 'function' && navigator.canShare({ files: [f] });
      } catch (_) {
        return false;
      }
    })();

    openModal({
      title: 'Ranking em PNG pronto!',
      bodyHTML: `
        <img src="${esc(url)}" alt="Prévia do ranking da equipe" class="rank-png-preview" />
        <p class="mut xs" style="text-align:center;margin:10px 0 0">A imagem já foi baixada (${esc(filename)}). Envie direto para o WhatsApp abaixo.</p>
      `,
      footerHTML: `
        ${canNativeShare ? `<button type="button" class="btn btn-ok" id="rk-share-native">${ICONS.phone}<span>Enviar imagem no WhatsApp</span></button>` : ''}
        <a class="btn ${canNativeShare ? 'btn2' : 'btn-ok'}" href="${esc(buildWhatsAppUrl('', waText))}" target="_blank" rel="noopener noreferrer" id="rk-share-wa">${ICONS.phone}<span>Abrir WhatsApp com texto</span></a>
        <a class="btn2" href="${esc(url)}" download="${esc(filename)}">${ICONS.download}<span>Baixar PNG novamente</span></a>
        <button type="button" class="btn2" id="rk-png-close">Fechar</button>
      `,
      onMount: () => {
        const nativeBtn = document.getElementById('rk-share-native');
        if (nativeBtn) {
          nativeBtn.onclick = async () => {
            try {
              const file = new File([blob], filename, { type: 'image/png' });
              await navigator.share({ files: [file], title: 'Ranking da Equipe', text: waText });
            } catch (_) {}
          };
        }
        document.getElementById('rk-png-close').onclick = closeModal;
      }
    });
  }


  /* =========================================================
     TITANIUM ACCESS PASS — v4.0.0 (Reconstrução Total)
     Visual Apple Event / Smart Pass em Vidro & Titânio
     ========================================================= */
  const BADGE_DEFAULT_CODES = {
    luan: '3982',
    julia: '4127',
    miqueias: '5294',
    esther: '6408',
    giovanna: '7851'
  };

  const BADGE_THEMES = {
    gold: {
      label: 'Dourado',
      accent: '#e8c16d',
      accentSoft: 'rgba(232, 193, 109, 0.16)',
      accentBorder: 'rgba(232, 193, 109, 0.44)',
      deep: '#9a7428',
      light: '#f7e1a0',
      bgA: '#130f05',
      bgB: '#2b210b',
      bgC: '#0c0903',
      glow: 'rgba(232, 193, 109, 0.36)',
      ring: '#e8c16d',
      txOnAccent: '#171104'
    },
    orange: {
      label: 'Âmbar',
      accent: '#ff8a2b',
      accentSoft: 'rgba(255, 138, 43, 0.18)',
      accentBorder: 'rgba(255, 138, 43, 0.46)',
      deep: '#b54509',
      light: '#ffc085',
      bgA: '#170b04',
      bgB: '#33190a',
      bgC: '#0f0702',
      glow: 'rgba(255, 138, 43, 0.38)',
      ring: '#ff8a2b',
      txOnAccent: '#1a0c04'
    },
    navy: {
      label: 'Cobalto',
      accent: '#3b82f6',
      accentSoft: 'rgba(59, 130, 246, 0.18)',
      accentBorder: 'rgba(59, 130, 246, 0.46)',
      deep: '#1d4ed8',
      light: '#93c5fd',
      bgA: '#060d1f',
      bgB: '#0f2554',
      bgC: '#040914',
      glow: 'rgba(59, 130, 246, 0.36)',
      ring: '#3b82f6',
      txOnAccent: '#ffffff'
    },
    teal: {
      label: 'Obsidiana',
      accent: '#a855f7',
      accentSoft: 'rgba(168, 85, 247, 0.18)',
      accentBorder: 'rgba(168, 85, 247, 0.48)',
      deep: '#6d28d9',
      light: '#d8b4fe',
      bgA: '#120722',
      bgB: '#28104a',
      bgC: '#0c0417',
      glow: 'rgba(168, 85, 247, 0.42)',
      ring: '#a855f7',
      txOnAccent: '#ffffff'
    },
    emerald: {
      label: 'Esmeralda',
      accent: '#10b981',
      accentSoft: 'rgba(16, 185, 129, 0.18)',
      accentBorder: 'rgba(16, 185, 129, 0.46)',
      deep: '#047857',
      light: '#6ee7b7',
      bgA: '#04140f',
      bgB: '#0a3326',
      bgC: '#020c09',
      glow: 'rgba(16, 185, 129, 0.36)',
      ring: '#10b981',
      txOnAccent: '#031c14'
    },
    ruby: {
      label: 'Rubi',
      accent: '#ef4444',
      accentSoft: 'rgba(239, 68, 68, 0.18)',
      accentBorder: 'rgba(239, 68, 68, 0.46)',
      deep: '#b91c1c',
      light: '#fca5a5',
      bgA: '#190607',
      bgB: '#380f12',
      bgC: '#0f0304',
      glow: 'rgba(239, 68, 68, 0.38)',
      ring: '#ef4444',
      txOnAccent: '#ffffff'
    },
    rose: {
      label: 'Rosa',
      accent: '#ec4899',
      accentSoft: 'rgba(236, 72, 153, 0.18)',
      accentBorder: 'rgba(236, 72, 153, 0.46)',
      deep: '#be185d',
      light: '#f9a8d4',
      bgA: '#1a0612',
      bgB: '#3b0e29',
      bgC: '#10030b',
      glow: 'rgba(236, 72, 153, 0.38)',
      ring: '#ec4899',
      txOnAccent: '#ffffff'
    },
    sapphire: {
      label: 'Safira',
      accent: '#0ea5e9',
      accentSoft: 'rgba(14, 165, 233, 0.18)',
      accentBorder: 'rgba(14, 165, 233, 0.46)',
      deep: '#0369a1',
      light: '#7dd3fc',
      bgA: '#04121f',
      bgB: '#0c2f4d',
      bgC: '#020b14',
      glow: 'rgba(14, 165, 233, 0.38)',
      ring: '#0ea5e9',
      txOnAccent: '#031524'
    },
    graphite: {
      label: 'Grafite',
      accent: '#cbd5e1',
      accentSoft: 'rgba(203, 213, 225, 0.15)',
      accentBorder: 'rgba(203, 213, 225, 0.40)',
      deep: '#475569',
      light: '#f1f5f9',
      bgA: '#0d1117',
      bgB: '#1f2937',
      bgC: '#080b10',
      glow: 'rgba(148, 163, 184, 0.30)',
      ring: '#cbd5e1',
      txOnAccent: '#0b1018'
    },
    bronze: {
      label: 'Bronze',
      accent: '#d97742',
      accentSoft: 'rgba(217, 119, 66, 0.18)',
      accentBorder: 'rgba(217, 119, 66, 0.44)',
      deep: '#8a4421',
      light: '#f2b896',
      bgA: '#140b07',
      bgB: '#2d1910',
      bgC: '#0c0604',
      glow: 'rgba(217, 119, 66, 0.34)',
      ring: '#d97742',
      txOnAccent: '#1a0c05'
    }
  };

  const BADGE_FONTS = {
    sora:       { label: 'Sora',       family: "'Sora', system-ui, sans-serif",             canvasFamily: 'Sora, system-ui, sans-serif',          weight: '700', scale: 1.0,  sample: 'Aa' },
    playfair:   { label: 'Playfair',   family: "'Playfair Display', Georgia, serif",        canvasFamily: "'Playfair Display', Georgia, serif",     weight: '800', scale: 1.02, sample: 'Aa' },
    montserrat: { label: 'Montserrat', family: "'Montserrat', system-ui, sans-serif",       canvasFamily: 'Montserrat, system-ui, sans-serif',    weight: '800', scale: 0.93, sample: 'Aa' },
    grotesk:    { label: 'Space',      family: "'Space Grotesk', system-ui, sans-serif",    canvasFamily: "'Space Grotesk', system-ui, sans-serif", weight: '700', scale: 1.02, sample: 'Aa' },
    caveat:     { label: 'Caveat',     family: "'Caveat', cursive",                         canvasFamily: "'Caveat', cursive",                      weight: '700', scale: 1.24, sample: 'Aa' },
    mono:       { label: 'Mono',       family: "'JetBrains Mono', ui-monospace, monospace", canvasFamily: "'JetBrains Mono', monospace",            weight: '700', scale: 0.86, sample: 'Aa' },
    bebas:      { label: 'Bebas Neue', family: "'Bebas Neue', system-ui, sans-serif",       canvasFamily: "'Bebas Neue', sans-serif",               weight: '400', scale: 1.24, sample: 'AA' },
    oswald:     { label: 'Oswald',     family: "'Oswald', system-ui, sans-serif",           canvasFamily: 'Oswald, sans-serif',                     weight: '700', scale: 1.06, sample: 'Aa' },
    cinzel:     { label: 'Cinzel',     family: "'Cinzel', Georgia, serif",                  canvasFamily: 'Cinzel, Georgia, serif',                 weight: '700', scale: 0.92, sample: 'AA' },
    pacifico:   { label: 'Pacifico',   family: "'Pacifico', cursive",                       canvasFamily: 'Pacifico, cursive',                      weight: '400', scale: 0.92, sample: 'Aa' },
    righteous:  { label: 'Righteous',  family: "'Righteous', system-ui, sans-serif",        canvasFamily: 'Righteous, sans-serif',                  weight: '400', scale: 0.98, sample: 'Aa' },
    orbitron:   { label: 'Orbitron',   family: "'Orbitron', system-ui, sans-serif",         canvasFamily: 'Orbitron, sans-serif',                   weight: '700', scale: 0.82, sample: 'AA' }
  };

  /* Ícones vetoriais arquitetônicos (glass pill monogram — sem cartoon) */
  const BADGE_SVGS = {
    mark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="4"/><path d="M8 9h8M8 13h5"/></svg>`,
    verified: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`,
    guilloche: `<svg class="pass-guilloche" viewBox="0 0 360 520" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <circle cx="180" cy="148" r="96" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.24"/>
      <circle cx="180" cy="148" r="134" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.18"/>
      <circle cx="180" cy="148" r="174" stroke="currentColor" stroke-width="0.45" stroke-opacity="0.12"/>
      <circle cx="180" cy="148" r="218" stroke="currentColor" stroke-width="0.4" stroke-opacity="0.08"/>
      <path d="M24 0v520M336 0v520M0 288h360M0 426h360" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.09"/>
      <path d="M18 148h28M314 148h28M180 44v18" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.22"/>
    </svg>`,
    monitor: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="8" width="32" height="22" rx="4"/><path d="M16 36h12M22 30v6"/></svg>`,
    laptop: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="9" width="28" height="19" rx="3"/><path d="M4 33h36l-3-5H7l-3 5Z"/></svg>`,
    live: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="22" cy="22" r="3.5" fill="currentColor"/><path d="M15.5 15.5a9.2 9.2 0 0 0 0 13M28.5 15.5a9.2 9.2 0 0 1 0 13M10.5 10.5a16 16 0 0 0 0 23M33.5 10.5a16 16 0 0 1 0 23"/></svg>`,
    gamepad: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="13" width="34" height="18" rx="9"/><path d="M13 19v6M10 22h6"/><circle cx="29" cy="20" r="1.2" fill="currentColor"/><circle cx="32" cy="24" r="1.2" fill="currentColor"/></svg>`,
    youtube: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="11" width="32" height="22" rx="6"/><path d="m19 17 9 5-9 5V17Z" fill="currentColor" stroke="none"/></svg>`,
    globe: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="22" cy="22" r="14"/><ellipse cx="22" cy="22" rx="6" ry="14"/><path d="M8 22h28"/></svg>`,
    camera: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 11h14l2.5 4H36a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V18a3 3 0 0 1 3-3h4.5L15 11Z"/><circle cx="22" cy="24" r="5.5"/></svg>`,
    clapper: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="16" width="30" height="19" rx="3"/><path d="M7 16 34 8l2.5 7L9 23M15 13.5l2.5 6M24 11l2.5 6"/></svg>`,
    mic: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="6" width="12" height="18" rx="6"/><path d="M11 20a11 11 0 0 0 22 0M22 31v7M16 38h12"/></svg>`,
    headphones: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 24v-2a13 13 0 0 1 26 0v2"/><rect x="7" y="23" width="6" height="11" rx="3"/><rect x="31" y="23" width="6" height="11" rx="3"/></svg>`,
    spark: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 6 3.8 12.2L38 22l-12.2 3.8L22 38l-3.8-12.2L6 22l12.2-3.8L22 6Z"/></svg>`,
    palette: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="22" cy="22" r="14"/><circle cx="17" cy="18" r="1.5" fill="currentColor"/><circle cx="24" cy="15" r="1.5" fill="currentColor"/><circle cx="29" cy="20" r="1.5" fill="currentColor"/><circle cx="24" cy="28" r="2.2"/></svg>`
  };

  /* Catálogo enumerado 01–12 de emblemas minimalistas */
  const BADGE_STICKER_CATALOG = [
    { key: 'camera',     label: 'Câmera',    size: 38, rot: 0 },
    { key: 'live',       label: 'Ao Vivo',   size: 38, rot: 0 },
    { key: 'monitor',    label: 'Telão',     size: 38, rot: 0 },
    { key: 'clapper',    label: 'Cinema',    size: 38, rot: -4 },
    { key: 'mic',        label: 'Áudio',     size: 38, rot: 0 },
    { key: 'youtube',    label: 'Stream',    size: 38, rot: 0 },
    { key: 'laptop',     label: 'Edição',    size: 38, rot: 0 },
    { key: 'headphones', label: 'Monitor',   size: 38, rot: 0 },
    { key: 'globe',      label: 'Digital',   size: 36, rot: 0 },
    { key: 'gamepad',    label: 'Interativo',size: 38, rot: -4 },
    { key: 'palette',    label: 'Design',    size: 36, rot: 0 },
    { key: 'spark',      label: 'Destaque',  size: 36, rot: 0 }
  ];

  /* Padrão equilibrado: zero poluição, apenas 2 selos sutis nos flancos */
  function getDefaultBadgeStickers() {
    return [
      { uid: 'def_cam',  key: 'camera', x: 14, y: 20, size: 36, rot: -8 },
      { uid: 'def_live', key: 'live',   x: 86, y: 20, size: 36, rot: 8 }
    ];
  }

  function cloneStickers(list) {
    return Array.isArray(list) ? list.map((sk) => ({ ...sk })) : [];
  }

  function getBadgeCode(userId, customCode) {
    if (typeof customCode === 'string' && /^\d{4}$/.test(customCode.trim())) return customCode.trim();
    if (Object.prototype.hasOwnProperty.call(BADGE_DEFAULT_CODES, userId)) return BADGE_DEFAULT_CODES[userId];
    let h = 2166136261;
    const s = String(userId || 'midia');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return String(1000 + (Math.abs(h) % 9000));
  }

  function getBarcodeBars(codeStr) {
    const seed = String(codeStr || '3982');
    const bars = [];
    let x = 0;
    for (let i = 0; i < 36; i++) {
      const ch = seed.charCodeAt(i % seed.length);
      const val = ((ch * 31 + i * 17 + (i % 5) * 13) % 7);
      const w = val < 2 ? 1 : val < 5 ? 2 : 3;
      const gap = (i % 3 === 0) ? 2 : 1;
      bars.push({ x, w });
      x += w + gap;
    }
    return { bars, totalW: x };
  }

  function computeBadgeStats(userId, overrideCfg) {
    const p = P(userId);
    const today = hoje();
    let confirmedPast = 0;
    let upcoming = 0;
    let totalAssigned = 0;
    let songsSuggested = 0;
    let swapsApproved = 0;

    for (const e of S.escalas) {
      for (const a of e.assign) {
        if (a.who !== userId) continue;
        if (a.status !== 'no') totalAssigned += 1;
        if (e.date < today) {
          if (a.status === 'ok') confirmedPast += 1;
        } else if (a.status !== 'no') {
          upcoming += 1;
        }
      }
      for (const s of (e.songs || [])) {
        if (s.by === userId) songsSuggested += 1;
      }
    }
    for (const sw of (S.swaps || [])) {
      if (sw.status === 'approved' && (sw.fromWho === userId || sw.toWho === userId)) swapsApproved += 1;
    }

    const rList = ranking();
    const rankIdx = rList.findIndex((item) => item.p.id === userId);
    const rankPos = rankIdx >= 0 ? rankIdx + 1 : rList.length;

    const missionXp = typeof getMissionXpEarned === 'function' ? getMissionXpEarned(userId) : 0;
    const noticeXp = typeof getConfirmedNoticesCount === 'function' ? getConfirmedNoticesCount(userId) * 10 : 0;
    const xp = confirmedPast * 120 + upcoming * 30 + songsSuggested * 25 + swapsApproved * 20 + (p.completeness.done * 25) + missionXp + noticeXp;
    const level = Math.max(1, Math.floor(xp / 100) + 1);
    const xpInLevel = xp % 100;

    const storedCfg = (p.badge && typeof p.badge === 'object') ? p.badge : {};
    const badgeCfg = overrideCfg ? { ...storedCfg, ...overrideCfg } : storedCfg;
    const theme = BADGE_THEMES[badgeCfg.theme] ? badgeCfg.theme : 'gold';
    const font = BADGE_FONTS[badgeCfg.font] ? badgeCfg.font : 'sora';
    const roleLabel = (badgeCfg.roleLabel && badgeCfg.roleLabel.trim())
      ? badgeCfg.roleLabel.trim().slice(0, 28)
      : (p.lider ? 'LÍDER DA MÍDIA' : 'MEMBRO DA MÍDIA');
    const code = getBadgeCode(userId, badgeCfg.code);
    const showRank = badgeCfg.showRank !== false;
    const showXp = badgeCfg.showXp !== false;
    const customPhoto = safeDataUrl(badgeCfg.photo, 'image');
    const photo = customPhoto || p.photo || '';
    const stickersCustomized = Boolean(badgeCfg.stickersCustomized);
    const stickers = stickersCustomized
      ? (Array.isArray(badgeCfg.stickers) ? badgeCfg.stickers.filter((sk) => sk && BADGE_SVGS[sk.key]) : [])
      : getDefaultBadgeStickers();

    return {
      p,
      confirmedPast,
      upcoming,
      totalAssigned,
      songsSuggested,
      swapsApproved,
      missionXp,
      rankPos,
      rankTotal: rList.length,
      xp,
      level,
      xpInLevel,
      theme,
      font,
      roleLabel,
      code,
      photo,
      customPhoto,
      stickers,
      stickersCustomized,
      showRank,
      showXp
    };
  }

  function renderStickersLayerHTML(stickers, interactive, selectedUid) {
    return (stickers || []).map((sk) => {
      const svg = BADGE_SVGS[sk.key];
      if (!svg) return '';
      const isSel = interactive && selectedUid === sk.uid;
      const cls = ['pass-sticker', interactive ? 'is-draggable' : '', isSel ? 'is-selected' : ''].filter(Boolean).join(' ');
      const style = `left:${sk.x}%;top:${sk.y}%;width:${sk.size}px;height:${sk.size}px;transform:translate(-50%,-50%) rotate(${sk.rot || 0}deg);`;
      if (interactive) {
        return `<div class="${cls}" data-sticker-uid="${esc(sk.uid)}" style="${style}" role="button" tabindex="0" aria-label="Selo ${esc(sk.key)}. Arraste para mover ou toque para remover.">${svg}<button type="button" class="badge-sticker-del" data-del-sticker="${esc(sk.uid)}" aria-label="Remover selo">${ICONS.x}</button></div>`;
      }
      return `<span class="${cls}" style="${style}" aria-hidden="true">${svg}</span>`;
    }).join('');
  }

  function badgeCardHTML(userId, opts) {
    const o = opts || {};
    const st = computeBadgeStats(userId, o.override);
    const p = st.p;
    const isInteractive = Boolean(o.interactive);
    const canEdit = !isInteractive && Boolean(o.editable) && Boolean(me) && (me === userId || (tab === 'lider' && isLeaderActive()));
    const fontMeta = BADGE_FONTS[st.font] || BADGE_FONTS.sora;
    const avatarInner = st.photo
      ? `<img src="${esc(st.photo)}" alt="${esc(p.nome)}" />`
      : `<span>${esc((p.nome || '?')[0].toUpperCase())}</span>`;
    const avatarBg = st.photo ? '#0f1c2e' : esc(p.cor);

    const { bars } = getBarcodeBars(st.code);
    const barcodeHTML = bars.map((b) => `<span style="width:${b.w}px"></span>`).join('');

    const telemetryHTML = (st.showRank || st.showXp)
      ? `<div class="pass-xp-block">
          <div class="pass-xp-row">
            <span>${st.showRank ? `RANK #${st.rankPos}` : 'ATIVO'}</span>
            <span>${st.showXp ? `${st.xp} XP` : ''}</span>
          </div>
          ${st.showXp ? `<div class="pass-xp-track"><div class="pass-xp-fill" style="width:${Math.max(8, st.xpInLevel)}%"></div></div>` : ''}
        </div>`
      : '';

    return `
      <div class="pass-wrap ${isInteractive ? 'is-studio-mode' : ''}" data-badge-theme="${esc(st.theme)}">
        <div class="pass-clasp" aria-hidden="true"><span></span></div>
        <article class="pass-card" role="region" aria-label="Credencial digital de ${esc(p.nome)}">
          ${BADGE_SVGS.guilloche}
          <div class="pass-sheen" aria-hidden="true"></div>
          <div class="pass-glow-orb" aria-hidden="true"></div>

          <header class="pass-header">
            <div class="pass-brand">
              <span class="pass-brand-ico">${BADGE_SVGS.mark}</span>
              <span class="pass-brand-txt">ESCALAS DA MÍDIA</span>
            </div>
            <div class="pass-head-right">
              <span class="pass-year-chip">${BADGE_SVGS.verified}<span>${new Date().getFullYear()}</span></span>
              ${canEdit ? `<button type="button" class="pass-edit-btn" data-edit-badge="${esc(p.id)}" aria-label="Editar credencial no Crachá Studio" title="Crachá Studio">${ICONS.edit}</button>` : ''}
            </div>
          </header>

          <div class="pass-slot-line" aria-hidden="true"></div>

          <div class="pass-body ${isInteractive ? 'is-drop-zone' : ''}" ${isInteractive ? 'id="bdg-studio-zone"' : ''}>
            <div class="badge-stickers-layer ${isInteractive ? 'is-editable' : ''}" ${isInteractive ? 'id="bdg-studio-stickers"' : ''}>
              ${renderStickersLayerHTML(st.stickers, isInteractive, o.selectedUid || null)}
            </div>

            <div class="pass-portrait-zone ${isInteractive ? 'is-ghost-events' : ''}">
              <div class="pass-aperture-ring">
                <div class="pass-aperture-inner" style="background:${avatarBg}">${avatarInner}</div>
              </div>
              <span class="pass-status-pill"><span class="pass-live-dot" aria-hidden="true"></span><span>${esc(st.roleLabel)}</span></span>
            </div>

            <div class="pass-identity ${isInteractive ? 'is-ghost-events' : ''}">
              <h3 class="pass-name" style="font-family:${fontMeta.family};font-weight:${fontMeta.weight};font-size:calc(clamp(28px, 7.6vw, 36px) * ${fontMeta.scale})">${esc(p.nome)}</h3>
              <p class="pass-dept">${esc(getDeptName().toUpperCase())} · CREDENCIAL OFICIAL</p>
            </div>

            <div class="pass-metrics ${isInteractive ? 'is-ghost-events' : ''}">
              <div class="pass-metric">
                <span class="pass-metric-val">NV ${st.level}</span>
                <span class="pass-metric-lbl">Nível</span>
              </div>
              <div class="pass-metric-div" aria-hidden="true"></div>
              <div class="pass-metric">
                <span class="pass-metric-val">${st.totalAssigned}</span>
                <span class="pass-metric-lbl">${st.totalAssigned === 1 ? 'Escala' : 'Escalas'}</span>
              </div>
              <div class="pass-metric-div" aria-hidden="true"></div>
              <div class="pass-metric">
                <span class="pass-metric-val">#${st.rankPos}</span>
                <span class="pass-metric-lbl">Ranking</span>
              </div>
            </div>

            <div class="${isInteractive ? 'is-ghost-events' : ''}" style="width:100%">
              ${telemetryHTML}
            </div>
          </div>

          <footer class="pass-footer">
            <div class="pass-barcode" aria-hidden="true">${barcodeHTML}</div>
            <div class="pass-code-meta">
              <span class="pass-code-lbl">CRED. ID</span>
              <span class="pass-code-val">EM-${esc(st.code)}</span>
            </div>
          </footer>
        </article>
      </div>
    `;
  }

  function formatBadgeShareText(st) {
    return [
      `*Credencial Oficial — Escalas da Mídia*`,
      `Nome: ${st.p.nome}`,
      `Função: ${st.roleLabel}`,
      `Nível: ${st.level} (${st.xp} XP)`,
      `Escalas: ${st.totalAssigned} (${st.confirmedPast} concluídas)`,
      `Ranking: #${st.rankPos} de ${st.rankTotal}`,
      `ID: EM-${st.code}`
    ].join('\n');
  }

  /* Desenho vetorial minimalista de selos para o Canvas PNG */
  function canvasDrawPassSticker(ctx, key, cx, cy, sizePx, rotDeg, strokeColor) {
    ctx.save();
    ctx.translate(cx, cy);
    if (rotDeg) ctx.rotate((rotDeg * Math.PI) / 180);

    // Cápsula de vidro atrás do selo
    const r = sizePx * 0.62;
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.strokeStyle = 'rgba(255,255,255,0.20)';
    ctx.lineWidth = 2;
    roundRectPath(ctx, -r, -r, r * 2, r * 2, r * 0.56);
    ctx.fill();
    ctx.stroke();

    ctx.scale(sizePx / 44, sizePx / 44);
    ctx.translate(-22, -22);
    ctx.strokeStyle = strokeColor;
    ctx.fillStyle = strokeColor;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (key === 'monitor') {
      roundRectPath(ctx, 6, 8, 32, 22, 4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(16, 36); ctx.lineTo(28, 36); ctx.moveTo(22, 30); ctx.lineTo(22, 36); ctx.stroke();
    } else if (key === 'laptop') {
      roundRectPath(ctx, 8, 9, 28, 19, 3); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(4, 33); ctx.lineTo(40, 33); ctx.lineTo(37, 28); ctx.lineTo(7, 28); ctx.closePath(); ctx.stroke();
    } else if (key === 'live') {
      ctx.beginPath(); ctx.arc(22, 22, 3.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(22, 22, 9.5, Math.PI * 0.72, Math.PI * 1.28); ctx.stroke();
      ctx.beginPath(); ctx.arc(22, 22, 9.5, -Math.PI * 0.28, Math.PI * 0.28); ctx.stroke();
      ctx.beginPath(); ctx.arc(22, 22, 15.5, Math.PI * 0.74, Math.PI * 1.26); ctx.stroke();
      ctx.beginPath(); ctx.arc(22, 22, 15.5, -Math.PI * 0.26, Math.PI * 0.26); ctx.stroke();
    } else if (key === 'gamepad') {
      roundRectPath(ctx, 5, 13, 34, 18, 9); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(13, 19); ctx.lineTo(13, 25); ctx.moveTo(10, 22); ctx.lineTo(16, 22); ctx.stroke();
      ctx.beginPath(); ctx.arc(29, 20, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(32, 24, 1.5, 0, Math.PI * 2); ctx.fill();
    } else if (key === 'youtube') {
      roundRectPath(ctx, 6, 11, 32, 22, 6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(19, 17); ctx.lineTo(28, 22); ctx.lineTo(19, 27); ctx.closePath(); ctx.fill();
    } else if (key === 'globe') {
      ctx.beginPath(); ctx.arc(22, 22, 14, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(22, 22, 6, 14, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8, 22); ctx.lineTo(36, 22); ctx.stroke();
    } else if (key === 'camera') {
      roundRectPath(ctx, 5, 15, 34, 20, 4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14, 15); ctx.lineTo(16.5, 11); ctx.lineTo(27.5, 11); ctx.lineTo(30, 15); ctx.stroke();
      ctx.beginPath(); ctx.arc(22, 25, 5.5, 0, Math.PI * 2); ctx.stroke();
    } else if (key === 'clapper') {
      roundRectPath(ctx, 7, 16, 30, 19, 3); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(7, 16); ctx.lineTo(34, 8); ctx.lineTo(36.5, 15); ctx.lineTo(9, 23); ctx.stroke();
    } else if (key === 'mic') {
      roundRectPath(ctx, 16, 6, 12, 18, 6); ctx.stroke();
      ctx.beginPath(); ctx.arc(22, 20, 11, 0, Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(22, 31); ctx.lineTo(22, 38); ctx.moveTo(16, 38); ctx.lineTo(28, 38); ctx.stroke();
    } else if (key === 'headphones') {
      ctx.beginPath(); ctx.arc(22, 22, 13, Math.PI, 0); ctx.stroke();
      roundRectPath(ctx, 7, 23, 6, 11, 3); ctx.stroke();
      roundRectPath(ctx, 31, 23, 6, 11, 3); ctx.stroke();
    } else if (key === 'spark') {
      ctx.beginPath();
      ctx.moveTo(22, 6); ctx.lineTo(25.8, 18.2); ctx.lineTo(38, 22); ctx.lineTo(25.8, 25.8);
      ctx.lineTo(22, 38); ctx.lineTo(18.2, 25.8); ctx.lineTo(6, 22); ctx.lineTo(18.2, 18.2);
      ctx.closePath(); ctx.stroke();
    } else if (key === 'palette') {
      ctx.beginPath(); ctx.arc(22, 22, 14, 0, Math.PI * 2); ctx.stroke();
      [[17, 18], [24, 15], [29, 20]].forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill(); });
      ctx.beginPath(); ctx.arc(24, 28, 2.5, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }

  /* Exportação PNG 1080×1560 fiel ao Titanium Access Pass v4.0.0 */
  async function generateBadgePngBlob(userId) {
    const st = computeBadgeStats(userId);
    const th = BADGE_THEMES[st.theme] || BADGE_THEMES.gold;
    const fMeta = BADGE_FONTS[st.font] || BADGE_FONTS.sora;

    try {
      if (document.fonts && typeof document.fonts.load === 'function') {
        await Promise.race([
          document.fonts.load(`${fMeta.weight} 88px ${fMeta.canvasFamily}`),
          new Promise((res) => window.setTimeout(res, 900))
        ]);
      }
    } catch (_) {}

    const W = 1080;
    const H = 1560;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Fundo ambiente obsidiana
    const ambBg = ctx.createLinearGradient(0, 0, W, H);
    ambBg.addColorStop(0, '#040810');
    ambBg.addColorStop(0.5, '#09111f');
    ambBg.addColorStop(1, '#04070d');
    ctx.fillStyle = ambBg;
    ctx.fillRect(0, 0, W, H);

    const ambGlow = ctx.createRadialGradient(W * 0.5, H * 0.24, 40, W * 0.5, H * 0.24, 620);
    ambGlow.addColorStop(0, th.glow);
    ambGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = ambGlow;
    ctx.fillRect(0, 0, W, H);

    const cardX = 114;
    const cardY = 148;
    const cardW = W - 228;
    const cardH = 1280;
    const cardR = 68;

    // Sombra profunda
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.68)';
    ctx.shadowBlur = 90;
    ctx.shadowOffsetY = 40;
    roundRectPath(ctx, cardX, cardY, cardW, cardH, cardR);
    ctx.fillStyle = th.bgA;
    ctx.fill();
    ctx.restore();

    ctx.save();
    roundRectPath(ctx, cardX, cardY, cardW, cardH, cardR);
    ctx.clip();

    // Superfície escura em camadas
    const passGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
    passGrad.addColorStop(0, th.bgB);
    passGrad.addColorStop(0.42, th.bgA);
    passGrad.addColorStop(1, th.bgC);
    ctx.fillStyle = passGrad;
    ctx.fillRect(cardX, cardY, cardW, cardH);

    // Aura orbital atrás do retrato
    const avCx = W / 2;
    const avCy = cardY + 372;
    const orb = ctx.createRadialGradient(avCx, avCy, 40, avCx, avCy, 410);
    orb.addColorStop(0, th.glow);
    orb.addColorStop(0.55, 'rgba(0,0,0,0)');
    ctx.fillStyle = orb;
    ctx.fillRect(cardX, cardY, cardW, cardH);

    // Linhas guilloché de segurança
    ctx.strokeStyle = th.accent;
    ctx.globalAlpha = 0.14;
    ctx.lineWidth = 1.6;
    [220, 304, 392, 488].forEach((rad) => { ctx.beginPath(); ctx.arc(avCx, avCy, rad, 0, Math.PI * 2); ctx.stroke(); });
    ctx.beginPath(); ctx.moveTo(cardX + 56, cardY); ctx.lineTo(cardX + 56, cardY + cardH); ctx.moveTo(cardX + cardW - 56, cardY); ctx.lineTo(cardX + cardW - 56, cardY + cardH); ctx.stroke();
    ctx.globalAlpha = 1;

    // Cabeçalho arquitetônico
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(245, 249, 255, 0.88)';
    ctx.font = '700 24px Sora, system-ui, sans-serif';
    ctx.fillText('ESCALAS DA MÍDIA', cardX + 74, cardY + 86);

    roundRectPath(ctx, cardX + cardW - 188, cardY + 62, 118, 48, 24);
    ctx.fillStyle = th.accentSoft; ctx.fill();
    ctx.strokeStyle = th.accentBorder; ctx.lineWidth = 2; ctx.stroke();
    ctx.textAlign = 'center'; ctx.fillStyle = th.light;
    ctx.font = '700 20px Sora, system-ui, sans-serif';
    ctx.fillText(String(new Date().getFullYear()), cardX + cardW - 129, cardY + 87);

    // Linha divisória hairline
    ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cardX + 64, cardY + 138); ctx.lineTo(cardX + cardW - 64, cardY + 138); ctx.stroke();

    // Selos personalizados na área do corpo do pass
    const bodyY = cardY + 150;
    const bodyH = 920;
    (st.stickers || []).forEach((sk) => {
      const sx = cardX + (sk.x / 100) * cardW;
      const sy = bodyY + (sk.y / 100) * bodyH;
      const sz = (sk.size / 350) * cardW * 0.96;
      canvasDrawPassSticker(ctx, sk.key, sx, sy, sz, sk.rot || 0, th.accent);
    });

    // Anel metálico + retrato
    const avR = 166;
    const ringGrad = ctx.createLinearGradient(avCx - avR, avCy - avR, avCx + avR, avCy + avR);
    ringGrad.addColorStop(0, th.light);
    ringGrad.addColorStop(0.5, th.accent);
    ringGrad.addColorStop(1, th.deep);
    ctx.beginPath(); ctx.arc(avCx, avCy, avR + 10, 0, Math.PI * 2); ctx.fillStyle = ringGrad; ctx.fill();
    ctx.beginPath(); ctx.arc(avCx, avCy, avR, 0, Math.PI * 2); ctx.fillStyle = th.bgA; ctx.fill();

    const img = await loadImgForCanvas(st.photo);
    ctx.save();
    ctx.beginPath(); ctx.arc(avCx, avCy, avR - 10, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = st.p.cor || '#14355c';
    ctx.fillRect(avCx - avR, avCy - avR, avR * 2, avR * 2);
    if (img) {
      const side = Math.min(img.width, img.height);
      const sx = (img.width - side) / 2;
      const sy = Math.max(0, (img.height - side) * 0.2);
      ctx.drawImage(img, sx, sy, side, side, avCx - avR + 10, avCy - avR + 10, (avR - 10) * 2, (avR - 10) * 2);
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 120px Sora, system-ui, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText((st.p.nome || '?')[0].toUpperCase(), avCx, avCy + 6);
    }
    ctx.restore();

    // Pílula de cargo abaixo do retrato
    ctx.font = '700 22px Sora, system-ui, sans-serif';
    const roleW = Math.min(cardW - 180, Math.max(250, ctx.measureText(st.roleLabel).width + 78));
    const roleY = avCy + avR - 14;
    roundRectPath(ctx, avCx - roleW / 2, roleY, roleW, 54, 27);
    ctx.fillStyle = '#0a1626'; ctx.fill();
    ctx.strokeStyle = th.accentBorder; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = th.light; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(st.roleLabel, avCx, roleY + 28);

    // Nome com a fonte selecionada
    const namePx = Math.round(92 * fMeta.scale);
    ctx.fillStyle = '#f8fbff';
    ctx.font = `${fMeta.weight} ${namePx}px ${fMeta.canvasFamily}`;
    ctx.fillText(st.p.nome.slice(0, 16), avCx, cardY + 690);

    ctx.fillStyle = 'rgba(176, 198, 224, 0.72)';
    ctx.font = '600 19px Sora, system-ui, sans-serif';
    ctx.fillText(`${getDeptName().toUpperCase()}  ·  CREDENCIAL OFICIAL`, avCx, cardY + 756);

    // Bloco de métricas em vidro
    const mX = cardX + 74;
    const mY = cardY + 806;
    const mW = cardW - 148;
    const mH = 128;
    roundRectPath(ctx, mX, mY, mW, mH, 28);
    ctx.fillStyle = 'rgba(255,255,255,0.045)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 2; ctx.stroke();

    const cols = [
      [`NV ${st.level}`, 'NÍVEL'],
      [String(st.totalAssigned), st.totalAssigned === 1 ? 'ESCALA' : 'ESCALAS'],
      [`#${st.rankPos}`, 'RANKING']
    ];
    cols.forEach(([val, lbl], i) => {
      const cx = mX + (mW / 3) * (i + 0.5);
      ctx.fillStyle = '#f8fbff'; ctx.font = '700 36px Sora, system-ui, sans-serif'; ctx.fillText(val, cx, mY + 52);
      ctx.fillStyle = 'rgba(176, 198, 224, 0.68)'; ctx.font = '600 17px Sora, system-ui, sans-serif'; ctx.fillText(lbl, cx, mY + 94);
      if (i > 0) {
        const dx = mX + (mW / 3) * i;
        ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(dx, mY + 26); ctx.lineTo(dx, mY + mH - 26); ctx.stroke();
      }
    });

    // Barra de XP ultra-fina
    if (st.showRank || st.showXp) {
      const xY = cardY + 986;
      ctx.font = '700 19px Sora, system-ui, sans-serif';
      ctx.fillStyle = 'rgba(200, 218, 240, 0.8)';
      if (st.showRank) { ctx.textAlign = 'left'; ctx.fillText(`RANK #${st.rankPos}`, mX, xY); }
      if (st.showXp) {
        ctx.textAlign = 'right'; ctx.fillText(`${st.xp} XP`, mX + mW, xY);
        roundRectPath(ctx, mX, xY + 20, mW, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fill();
        roundRectPath(ctx, mX, xY + 20, Math.max(24, (mW * Math.max(8, st.xpInLevel)) / 100), 10, 5);
        ctx.fillStyle = th.accent; ctx.fill();
      }
    }

    // Rodapé dock: código de barras + ID
    const fY = cardY + cardH - 188;
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.fillRect(cardX, fY, cardW, 188);
    ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cardX, fY); ctx.lineTo(cardX + cardW, fY); ctx.stroke();

    const { bars, totalW } = getBarcodeBars(st.code);
    const bScale = 360 / Math.max(1, totalW);
    const bX = cardX + 74;
    const bY = fY + 62;
    ctx.fillStyle = 'rgba(245, 249, 255, 0.86)';
    bars.forEach((b) => { ctx.fillRect(bX + b.x * bScale, bY, Math.max(2, b.w * bScale), 64); });

    ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(176, 198, 224, 0.65)';
    ctx.font = '600 17px Sora, system-ui, sans-serif';
    ctx.fillText('CRED. ID', cardX + cardW - 74, fY + 76);
    ctx.fillStyle = th.light;
    ctx.font = '700 34px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(`EM-${st.code}`, cardX + cardW - 74, fY + 114);

    // Reflexo diagonal suave
    const sheen = ctx.createLinearGradient(cardX, cardY, cardX + cardW * 0.7, cardY + cardH * 0.55);
    sheen.addColorStop(0, 'rgba(255,255,255,0.10)');
    sheen.addColorStop(0.5, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(cardX, cardY, cardW, cardH);

    ctx.restore();

    // Borda externa especular metálica
    roundRectPath(ctx, cardX, cardY, cardW, cardH, cardR);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Presilha metálica CNC no topo
    const claspGrad = ctx.createLinearGradient(W / 2 - 70, 86, W / 2 + 70, 86);
    claspGrad.addColorStop(0, th.deep);
    claspGrad.addColorStop(0.5, th.light);
    claspGrad.addColorStop(1, th.deep);
    roundRectPath(ctx, W / 2 - 64, 72, 128, 106, 22);
    ctx.fillStyle = claspGrad;
    ctx.fill();
    roundRectPath(ctx, W / 2 - 38, 134, 76, 16, 8);
    ctx.fillStyle = '#040810';
    ctx.fill();

    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/png');
    });
  }

  async function openBadgePngModal(userId) {
    const st = computeBadgeStats(userId);
    showToast('Gerando credencial em alta resolução...');
    const blob = await generateBadgePngBlob(userId);
    if (!blob) { showToast('Não foi possível gerar a imagem PNG.', { type: 'err' }); return; }
    const filename = `credencial-midia-${st.p.id}-${hoje()}.png`;
    revokeRankingPngUrl();
    const url = URL.createObjectURL(blob);
    activeRankingPngUrl = url;
    const waText = formatBadgeShareText(st);

    try {
      const a = document.createElement('a'); a.href = url; a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
    } catch (_) {}

    const canNativeShare = (() => {
      try {
        const f = new File([blob], filename, { type: 'image/png' });
        return typeof navigator.canShare === 'function' && navigator.canShare({ files: [f] });
      } catch (_) { return false; }
    })();

    openModal({
      title: `Credencial de ${st.p.nome}`,
      bodyHTML: `<img src="${esc(url)}" alt="Prévia da credencial de ${esc(st.p.nome)}" class="rank-png-preview" /><p class="mut xs" style="text-align:center;margin:10px 0 0">PNG em alta resolução (${esc(filename)}) salvo no dispositivo.</p>`,
      footerHTML: `
        ${canNativeShare ? `<button type="button" class="btn btn-ok" id="bdg-share-native">${ICONS.phone}<span>Enviar imagem no WhatsApp</span></button>` : ''}
        <a class="btn ${canNativeShare ? 'btn2' : 'btn-ok'}" href="${esc(buildWhatsAppUrl('', waText))}" target="_blank" rel="noopener noreferrer">${ICONS.phone}<span>Abrir WhatsApp com texto</span></a>
        <a class="btn2" href="${esc(url)}" download="${esc(filename)}">${ICONS.download}<span>Baixar PNG novamente</span></a>
        <button type="button" class="btn2" id="bdg-png-close">Fechar</button>
      `,
      onMount: () => {
        const nativeBtn = document.getElementById('bdg-share-native');
        if (nativeBtn) {
          nativeBtn.onclick = async () => {
            try {
              const file = new File([blob], filename, { type: 'image/png' });
              await navigator.share({ files: [file], title: `Credencial — ${st.p.nome}`, text: waText });
            } catch (_) {}
          };
        }
        document.getElementById('bdg-png-close').onclick = closeModal;
      }
    });
  }

  /* Editor interativo: Crachá Studio */
  function openBadgeEditModal(userId) {
    if (!me || (me !== userId && !isLeaderActive())) return;
    const initSt = computeBadgeStats(userId);
    const prof = ensureProfile(userId);

    const draft = {
      roleLabel: (prof.badge && typeof prof.badge.roleLabel === 'string') ? prof.badge.roleLabel : '',
      code: (prof.badge && typeof prof.badge.code === 'string') ? prof.badge.code : '',
      theme: initSt.theme,
      font: initSt.font,
      photo: initSt.customPhoto || '',
      stickersCustomized: true,
      stickers: cloneStickers(initSt.stickers),
      showRank: initSt.showRank,
      showXp: initSt.showXp
    };
    let selectedUid = null;
    let uidCounter = Date.now();

    const buildCatalogHTML = () => BADGE_STICKER_CATALOG.map((item, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const countOnCard = draft.stickers.filter((sk) => sk.key === item.key).length;
      return `
        <button type="button" class="bdg-cat-item ${countOnCard > 0 ? 'is-used' : ''}" data-add-sticker="${esc(item.key)}" title="Adicionar ${esc(item.label)}">
          <span class="bdg-cat-num">${num}</span>
          <span class="bdg-cat-svg">${BADGE_SVGS[item.key]}</span>
          <span class="bdg-cat-label">${esc(item.label)}</span>
          ${countOnCard > 0 ? `<span class="bdg-cat-count">${countOnCard}</span>` : ''}
        </button>
      `;
    }).join('');

    const buildFontGridHTML = () => Object.entries(BADGE_FONTS).map(([k, f]) => `
      <button type="button" class="bdg-font-opt ${draft.font === k ? 'on' : ''}" data-bdg-font="${k}">
        <span class="bdg-font-sample" style="font-family:${f.family};font-weight:${f.weight}">${f.sample}</span>
        <span class="bdg-font-name">${esc(f.label)}</span>
      </button>
    `).join('');

    openModal({
      title: 'Crachá Studio',
      bodyHTML: `
        <div class="bdg-studio-preview-wrap">
          <div id="bdg-studio-card-host">${badgeCardHTML(userId, { interactive: true, override: draft, selectedUid })}</div>
          <p class="bdg-studio-hint">Toque num selo para exibir o <strong>X</strong> e remover. Deslize para posicionar onde preferir.</p>
        </div>

        <div class="bdg-studio-section">
          <div class="bdg-studio-sec-head">
            <span class="bdg-studio-sec-title">Selos da credencial (${draft.stickers.length})</span>
            <div class="row" style="gap:6px">
              <button type="button" class="btn2 btn-sm" id="bdg-stickers-reset">${ICONS.reset}<span>Padrão</span></button>
              <button type="button" class="btn btn-danger btn-sm btn-auto" id="bdg-stickers-clear">${ICONS.trash}<span>Limpar</span></button>
            </div>
          </div>
          <div class="bdg-catalog-grid" id="bdg-catalog-grid">${buildCatalogHTML()}</div>
        </div>

        <div class="bdg-studio-section">
          <span class="bdg-studio-sec-title">Tipografia do nome</span>
          <div class="bdg-font-grid" id="bdg-font-grid">${buildFontGridHTML()}</div>
        </div>

        <div class="bdg-studio-section">
          <span class="bdg-studio-sec-title">Foto exclusiva (opcional)</span>
          <div class="bdg-photo-row">
            <div class="bdg-photo-thumb" id="bdg-photo-thumb" style="background:${(draft.photo || initSt.p.photo) ? '#0f1c2e' : esc(initSt.p.cor)}">
              ${(draft.photo || initSt.p.photo) ? `<img src="${esc(draft.photo || initSt.p.photo)}" alt="Prévia" />` : esc((initSt.p.nome || '?')[0].toUpperCase())}
            </div>
            <div class="bdg-photo-meta">
              <div class="xs" id="bdg-photo-status" style="font-weight:600">${draft.photo ? 'Usando foto exclusiva da credencial' : 'Usando a mesma foto do perfil'}</div>
              <div class="row wrap" style="gap:6px;margin-top:6px">
                <button type="button" class="btn2 btn-sm" id="bdg-photo-upload">${ICONS.camera}<span>Escolher foto</span></button>
                <button type="button" class="btn btn-danger btn-sm btn-auto ${draft.photo ? '' : 'is-hidden'}" id="bdg-photo-remove">Usar a do perfil</button>
              </div>
              <input type="file" id="bdg-photo-input" accept="image/*" class="file-input-hidden" />
            </div>
          </div>
        </div>

        <div class="bdg-studio-section">
          <span class="bdg-studio-sec-title">Acabamento</span>
          <div class="badge-theme-grid" id="bdg-theme-grid">
            ${Object.entries(BADGE_THEMES).map(([k, t]) => `
              <button type="button" class="badge-theme-opt ${draft.theme === k ? 'on' : ''}" data-bdg-theme="${k}">
                <span class="badge-theme-dot" style="background:${t.accent}"></span>
                <span>${t.label}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="bdg-studio-section">
          <label for="bdg-role-input" style="margin-top:0">Cargo / função exibida</label>
          <input id="bdg-role-input" maxlength="28" value="${esc(draft.roleLabel)}" placeholder="${esc(initSt.p.lider ? 'LÍDER DA MÍDIA' : 'MEMBRO DA MÍDIA')}" />
          <label for="bdg-code-input">Código ID (4 dígitos, opcional)</label>
          <input id="bdg-code-input" maxlength="4" inputmode="numeric" value="${esc(draft.code)}" placeholder="${esc(getBadgeCode(userId, ''))}" />
          <div class="badge-check-row">
            <span>Mostrar posição no ranking</span>
            <input type="checkbox" id="bdg-show-rank" ${draft.showRank ? 'checked' : ''} />
          </div>
          <div class="badge-check-row">
            <span>Mostrar barra de XP</span>
            <input type="checkbox" id="bdg-show-xp" ${draft.showXp ? 'checked' : ''} />
          </div>
        </div>
        <div class="err" id="bdg-err"></div>
      `,
      footerHTML: `
        <button type="button" class="btn" id="bdg-save">${ICONS.check}<span>Salvar credencial</span></button>
        <button type="button" class="btn2" id="bdg-cancel">Cancelar</button>
      `,
      onMount: () => {
        const refreshPreview = () => {
          const host = document.getElementById('bdg-studio-card-host');
          if (host) host.innerHTML = badgeCardHTML(userId, { interactive: true, override: draft, selectedUid });
          const catGrid = document.getElementById('bdg-catalog-grid');
          if (catGrid) catGrid.innerHTML = buildCatalogHTML();
          const secTitle = catGrid && catGrid.previousElementSibling && catGrid.previousElementSibling.querySelector('.bdg-studio-sec-title');
          if (secTitle) secTitle.textContent = `Selos da credencial (${draft.stickers.length})`;
          bindStickerDragAndDelete();
          bindCatalogAdd();
        };

        const refreshPhotoThumb = () => {
          const thumb = document.getElementById('bdg-photo-thumb');
          const status = document.getElementById('bdg-photo-status');
          const rmBtn = document.getElementById('bdg-photo-remove');
          const effective = draft.photo || initSt.p.photo;
          if (thumb) {
            thumb.style.background = effective ? '#0f1c2e' : initSt.p.cor;
            thumb.innerHTML = effective ? `<img src="${esc(effective)}" alt="Prévia" />` : esc((initSt.p.nome || '?')[0].toUpperCase());
          }
          if (status) status.textContent = draft.photo ? 'Usando foto exclusiva da credencial' : 'Usando a mesma foto do perfil';
          if (rmBtn) rmBtn.classList.toggle('is-hidden', !draft.photo);
        };

        const bindCatalogAdd = () => {
          document.querySelectorAll('#modal-root [data-add-sticker]').forEach((btn) => {
            btn.onclick = () => {
              if (draft.stickers.length >= 16) {
                showToast('Limite de 16 selos atingido.', { type: 'err' });
                return;
              }
              const key = btn.dataset.addSticker;
              const meta = BADGE_STICKER_CATALOG.find((c) => c.key === key) || { size: 36, rot: 0 };
              const uid = `st_${++uidCounter}`;
              const jitterX = 14 + ((draft.stickers.length * 23) % 72);
              const jitterY = 18 + ((draft.stickers.length * 19) % 44);
              draft.stickers.push({ uid, key, x: jitterX, y: jitterY, size: meta.size, rot: meta.rot });
              selectedUid = uid;
              refreshPreview();
            };
          });
        };

        const bindStickerDragAndDelete = () => {
          const zone = document.getElementById('bdg-studio-zone');
          if (!zone) return;

          zone.addEventListener('pointerdown', (ev) => {
            if (ev.target.closest('.pass-sticker') || ev.target.closest('.badge-sticker-del')) return;
            if (selectedUid) {
              selectedUid = null;
              zone.querySelectorAll('.pass-sticker.is-selected').forEach((el) => el.classList.remove('is-selected'));
            }
          });

          zone.querySelectorAll('[data-del-sticker]').forEach((delBtn) => {
            delBtn.addEventListener('pointerdown', (ev) => { ev.stopPropagation(); });
            delBtn.onclick = (ev) => {
              ev.stopPropagation();
              const uid = delBtn.dataset.delSticker;
              draft.stickers = draft.stickers.filter((sk) => sk.uid !== uid);
              if (selectedUid === uid) selectedUid = null;
              refreshPreview();
            };
          });

          zone.querySelectorAll('.pass-sticker.is-draggable').forEach((el) => {
            el.addEventListener('pointerdown', (ev) => {
              if (ev.target.closest('[data-del-sticker]')) return;
              ev.preventDefault();
              ev.stopPropagation();
              const uid = el.dataset.stickerUid;
              const item = draft.stickers.find((sk) => sk.uid === uid);
              if (!item) return;

              const startX = ev.clientX;
              const startY = ev.clientY;
              const rect = zone.getBoundingClientRect();
              let moved = false;

              selectedUid = uid;
              zone.querySelectorAll('.pass-sticker').forEach((node) => {
                node.classList.toggle('is-selected', node === el);
              });
              el.classList.add('is-dragging');
              try { el.setPointerCapture(ev.pointerId); } catch (_) {}

              const onMove = (moveEv) => {
                if (Math.hypot(moveEv.clientX - startX, moveEv.clientY - startY) > 4) moved = true;
                if (!moved) return;
                const px = ((moveEv.clientX - rect.left) / Math.max(1, rect.width)) * 100;
                const py = ((moveEv.clientY - rect.top) / Math.max(1, rect.height)) * 100;
                item.x = Math.round(Math.min(92, Math.max(8, px)) * 10) / 10;
                item.y = Math.round(Math.min(92, Math.max(8, py)) * 10) / 10;
                el.style.left = `${item.x}%`;
                el.style.top = `${item.y}%`;
              };

              const onUp = (upEv) => {
                el.classList.remove('is-dragging');
                try { el.releasePointerCapture(upEv.pointerId); } catch (_) {}
                el.removeEventListener('pointermove', onMove);
                el.removeEventListener('pointerup', onUp);
                el.removeEventListener('pointercancel', onUp);
              };

              el.addEventListener('pointermove', onMove);
              el.addEventListener('pointerup', onUp);
              el.addEventListener('pointercancel', onUp);
            });
          });
        };

        document.getElementById('bdg-stickers-reset').onclick = () => {
          draft.stickers = getDefaultBadgeStickers();
          selectedUid = null;
          refreshPreview();
        };
        document.getElementById('bdg-stickers-clear').onclick = () => {
          draft.stickers = [];
          selectedUid = null;
          refreshPreview();
        };
        document.querySelectorAll('#modal-root [data-bdg-font]').forEach((b) => {
          b.onclick = () => {
            draft.font = b.dataset.bdgFont;
            document.querySelectorAll('#modal-root [data-bdg-font]').forEach((x) => x.classList.toggle('on', x === b));
            refreshPreview();
          };
        });
        document.querySelectorAll('#modal-root [data-bdg-theme]').forEach((b) => {
          b.onclick = () => {
            draft.theme = b.dataset.bdgTheme;
            document.querySelectorAll('#modal-root [data-bdg-theme]').forEach((x) => x.classList.toggle('on', x === b));
            refreshPreview();
          };
        });
        document.getElementById('bdg-role-input').oninput = (ev) => {
          draft.roleLabel = ev.target.value.slice(0, 28);
          const pill = document.querySelector('#bdg-studio-card-host .pass-status-pill span:last-child');
          if (pill) pill.textContent = draft.roleLabel.trim() || (initSt.p.lider ? 'LÍDER DA MÍDIA' : 'MEMBRO DA MÍDIA');
        };
        document.getElementById('bdg-code-input').oninput = (ev) => {
          const val = ev.target.value.replace(/\D/g, '').slice(0, 4);
          ev.target.value = val;
          draft.code = val;
          const idEl = document.querySelector('#bdg-studio-card-host .pass-code-val');
          if (idEl) idEl.textContent = `EM-${getBadgeCode(userId, val)}`;
        };
        document.getElementById('bdg-show-rank').onchange = (ev) => { draft.showRank = ev.target.checked; refreshPreview(); };
        document.getElementById('bdg-show-xp').onchange = (ev) => { draft.showXp = ev.target.checked; refreshPreview(); };

        const photoInput = document.getElementById('bdg-photo-input');
        document.getElementById('bdg-photo-upload').onclick = () => { photoInput.value = ''; photoInput.click(); };
        photoInput.onchange = async () => {
          const file = photoInput.files && photoInput.files[0];
          if (!file) return;
          try {
            const dataUrl = await readImageAsDataUrl(file, 420, 0.86, true);
            draft.photo = dataUrl;
            refreshPhotoThumb();
            refreshPreview();
            showToast('Foto exclusiva aplicada!', { type: 'ok' });
          } catch (e) { showToast(e.message || 'Não foi possível carregar a foto.', { type: 'err' }); }
        };
        document.getElementById('bdg-photo-remove').onclick = () => {
          draft.photo = '';
          refreshPhotoThumb();
          refreshPreview();
        };

        bindStickerDragAndDelete();
        bindCatalogAdd();

        document.getElementById('bdg-cancel').onclick = closeModal;
        document.getElementById('bdg-save').onclick = () => {
          const roleLabel = draft.roleLabel.trim().slice(0, 28);
          const rawCode = draft.code.trim();
          const errEl = document.getElementById('bdg-err');
          if (rawCode && !/^\d{4}$/.test(rawCode)) {
            errEl.textContent = 'O código ID deve ter exatamente 4 números (ou deixe em branco).';
            return;
          }
          prof.badge = {
            roleLabel,
            code: rawCode,
            theme: BADGE_THEMES[draft.theme] ? draft.theme : 'gold',
            font: BADGE_FONTS[draft.font] ? draft.font : 'sora',
            photo: safeDataUrl(draft.photo, 'image'),
            stickersCustomized: true,
            stickers: cloneStickers(draft.stickers),
            showRank: Boolean(draft.showRank),
            showXp: Boolean(draft.showXp)
          };
          prof.updatedAt = Date.now();
          const y = window.scrollY;
          save();
          closeModal();
          render({ keepScroll: y });
          showToast('Credencial salva com sucesso!', { type: 'ok' });
        };
      }
    });
  }

  function openBadgeModal(userId) {
    const st = computeBadgeStats(userId);
    const canEdit = Boolean(me) && (me === userId || (tab === 'lider' && isLeaderActive()));
    const waText = formatBadgeShareText(st);
    openModal({
      title: `Credencial de ${st.p.nome}`,
      bodyHTML: `<div class="badge-modal-preview">${badgeCardHTML(userId, { editable: canEdit })}</div>`,
      footerHTML: `
        <button type="button" class="btn" id="bdg-modal-png">${ICONS.download}<span>Baixar PNG em alta resolução</span></button>
        <a class="btn btn-ok" href="${esc(buildWhatsAppUrl('', waText))}" target="_blank" rel="noopener noreferrer">${ICONS.phone}<span>Compartilhar no WhatsApp</span></a>
        ${canEdit ? `<button type="button" class="btn2" id="bdg-modal-edit">${ICONS.edit}<span>Crachá Studio</span></button>` : ''}
        <button type="button" class="btn2" id="bdg-modal-close">Fechar</button>
      `,
      onMount: () => {
        document.getElementById('bdg-modal-png').onclick = () => { closeModal(); openBadgePngModal(userId); };
        const ed = document.getElementById('bdg-modal-edit');
        if (ed) ed.onclick = () => { closeModal(); openBadgeEditModal(userId); };
        document.querySelectorAll('#modal-root [data-edit-badge]').forEach((btn) => {
          btn.onclick = () => { closeModal(); openBadgeEditModal(btn.dataset.editBadge); };
        });
        document.getElementById('bdg-modal-close').onclick = closeModal;
      }
    });
  }

  function badgeTabSectionHTML(userId) {
    const st = computeBadgeStats(userId);
    const waText = formatBadgeShareText(st);
    return `
      <section class="card badge-stage">
        <div class="badge-stage-bg">
          ${badgeCardHTML(userId, { editable: true })}
        </div>
        <div class="badge-actions-row">
          <button type="button" class="btn btn-sm" data-export-badge="${esc(userId)}">${ICONS.download}<span>Baixar PNG</span></button>
          <a class="btn btn-ok btn-sm" href="${esc(buildWhatsAppUrl('', waText))}" target="_blank" rel="noopener noreferrer">${ICONS.phone}<span>WhatsApp</span></a>
          <button type="button" class="btn2 btn-sm" data-edit-badge="${esc(userId)}">${ICONS.edit}<span>Studio</span></button>
        </div>
        <p class="mut xs" style="margin:0;text-align:center">Dados integrados em tempo real: <strong>${st.xp} XP</strong> · <strong>#${st.rankPos}º</strong> no ranking · <strong>${st.confirmedPast}</strong> cultos concluídos.</p>
      </section>
    `;
  }

  function ranking() {
    const excluded = new Set(S.rankingExcludedKeys || []);
    const people = getPeople();
    const counts = Object.create(null);
    people.forEach((p) => { counts[p.id] = 0; });
    const today = hoje();
    for (const e of S.escalas) {
      if (e.date >= today) continue;
      for (const a of e.assign) {
        if (a.status === 'ok' && Object.prototype.hasOwnProperty.call(counts, a.who) && !excluded.has(`${e.id}:${a.who}`)) {
          counts[a.who] += 1;
        }
      }
    }
    return people
      .map((bp) => ({ p: P(bp.id), n: counts[bp.id] }))
      .sort((a, b) => b.n - a.n || a.p.nome.localeCompare(b.p.nome, 'pt-BR'));
  }

  function generateDatesInPeriod(startIso, endIso, weekdays) {
    const start = parseISODate(startIso);
    const end = parseISODate(endIso);
    if (!start || !end || end < start || !weekdays.length) return [];
    const allowed = new Set(weekdays);
    const out = [];
    const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    while (cursor <= end && out.length < 180) {
      if (allowed.has(cursor.getDay())) out.push(isoLocal(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
    return out;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function generateBalancedDraw(dates, roles, poolIds, culto, dept, time) {
    const loadCount = Object.create(null);
    getPeople().forEach((p) => { loadCount[p.id] = 0; });
    for (const e of S.escalas) {
      for (const a of e.assign) {
        if (a.status !== 'no' && Object.prototype.hasOwnProperty.call(loadCount, a.who)) loadCount[a.who] += 1;
      }
    }
    const priorScales = sorted().filter((e) => e.date < dates[0]);
    let prevWorkers = priorScales.length
      ? new Set(priorScales[priorScales.length - 1].assign.filter((a) => a.status !== 'no').map((a) => a.who))
      : new Set();

    const preview = [];
    for (const date of dates) {
      const availPool = poolIds.filter((id) => !isUserUnavailableOnDate(id, date).unavailable);
      const effectivePool = availPool.length ? availPool : poolIds.slice();
      const skippedCount = poolIds.length - availPool.length;
      const usedToday = new Set();
      const assign = [];
      for (const role of roles) {
        let candidates = effectivePool.filter((id) => !usedToday.has(id));
        if (!candidates.length) candidates = effectivePool.slice();
        const rested = candidates.filter((id) => !prevWorkers.has(id));
        const tier = rested.length ? rested : candidates;
        const minLoad = Math.min(...tier.map((id) => loadCount[id] || 0));
        const tied = tier.filter((id) => (loadCount[id] || 0) === minLoad);
        const picked = shuffle(tied)[0];
        assign.push({ who: picked, role, status: 'pending' });
        usedToday.add(picked);
        loadCount[picked] = (loadCount[picked] || 0) + 1;
      }
      prevWorkers = new Set(assign.map((a) => a.who));
      preview.push({ date, time, culto, dept: getDeptName(), assign, songs: [], skippedCount, allUnavailable: availPool.length === 0 });
    }
    return preview;
  }

  function showToast(msg, opts) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const o = opts || {};
    const el = document.createElement('div');
    el.className = `toast ${o.type === 'ok' ? 'ok' : o.type === 'err' ? 'err-t' : ''}`;
    const span = document.createElement('span');
    span.textContent = msg;
    el.appendChild(span);
    if (o.actionLabel && typeof o.onAction === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast-action';
      btn.textContent = o.actionLabel;
      btn.onclick = () => { o.onAction(); el.remove(); };
      el.appendChild(btn);
    }
    root.appendChild(el);
    const duration = typeof o.duration === 'number' ? o.duration : 3500;
    if (duration > 0) window.setTimeout(() => { if (el.isConnected) el.remove(); }, duration);
  }

  function closeModal() {
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
    const appEl = document.getElementById('app');
    if (appEl) appEl.removeAttribute('inert');
    modalOpen = false;
    revokeRankingPngUrl();
    document.removeEventListener('keydown', onModalKey);
    if (lastFocusEl && typeof lastFocusEl.focus === 'function' && lastFocusEl.isConnected) lastFocusEl.focus();
    lastFocusEl = null;
  }
  function onModalKey(ev) {
    if (!modalOpen) return;
    if (ev.key === 'Escape') { ev.preventDefault(); closeModal(); return; }
    if (ev.key === 'Tab') {
      const sheet = document.querySelector('#modal-root .modal-sheet');
      if (!sheet) return;
      const focusables = sheet.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    }
  }

  function openModal({ title, bodyHTML, footerHTML, onMount }) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    lastFocusEl = document.activeElement;
    modalOpen = true;
    const appEl = document.getElementById('app');
    if (appEl) appEl.setAttribute('inert', '');
    root.innerHTML = `
      <div class="modal-backdrop" id="modal-backdrop">
        <div class="modal-sheet" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div class="modal-head">
            <h2 id="modal-title">${esc(title)}</h2>
            <button type="button" class="btn-icon" id="modal-close" aria-label="Fechar">${ICONS.x}</button>
          </div>
          <div class="modal-body">${bodyHTML}</div>
          ${footerHTML ? `<div class="modal-foot">${footerHTML}</div>` : ''}
        </div>
      </div>
    `;
    const backdrop = document.getElementById('modal-backdrop');
    backdrop.addEventListener('click', (ev) => { if (ev.target === backdrop) closeModal(); });
    document.getElementById('modal-close').addEventListener('click', closeModal);
    root.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });
    document.addEventListener('keydown', onModalKey);
    if (typeof onMount === 'function') onMount(root);
    const first = root.querySelector('input, select, .modal-foot button');
    if (first) first.focus();
  }

  function openLightbox(src) {
    const safe = safeDataUrl(src, 'image');
    if (!safe) return;
    openModal({
      title: 'Imagem do chat',
      bodyHTML: `<img src="${esc(safe)}" alt="Imagem enviada no chat" class="lightbox-img" />`,
      footerHTML: `<button type="button" class="btn2" id="lb-close">Fechar</button>`,
      onMount: () => { document.getElementById('lb-close').onclick = closeModal; }
    });
  }

  function openResponseModal(scaleId, assignIdx) {
    const scale = S.escalas.find((x) => x.id === Number(scaleId));
    if (!scale || !scale.assign[assignIdx]) return;
    const item = scale.assign[assignIdx];
    const currentLabel = item.status === 'ok' ? 'Confirmado' : item.status === 'no' ? 'Recusado' : 'Aguardando resposta';
    openModal({
      title: 'Responder escala',
      bodyHTML: `
        <p style="margin:0 0 8px"><strong>${esc(scale.culto)}</strong></p>
        <p class="mut" style="margin:0 0 6px">${fmtFullDate(scale.date)} às ${esc(scale.time)} · Função: <strong>${esc(item.role)}</strong></p>
        <p class="mut" style="margin:0">Situação atual: <strong>${currentLabel}</strong></p>
      `,
      footerHTML: `
        <button type="button" class="btn btn-ok" id="resp-ok">${ICONS.check}<span>Confirmar presença</span></button>
        <button type="button" class="btn btn-danger" id="resp-no">${ICONS.x}<span>Não vou poder ir</span></button>
        <button type="button" class="btn2" id="resp-swap">${ICONS.swap}<span>Solicitar troca com colega</span></button>
        <button type="button" class="btn2" id="resp-cancel">Voltar sem alterar</button>
      `,
      onMount: () => {
        document.getElementById('resp-ok').onclick = () => { const y = window.scrollY; item.status = 'ok'; save(); closeModal(); render({ keepScroll: y }); showToast('Presença confirmada!', { type: 'ok' }); };
        document.getElementById('resp-no').onclick = () => { const y = window.scrollY; item.status = 'no'; save(); closeModal(); render({ keepScroll: y }); showToast('Resposta atualizada para recusada.'); };
        document.getElementById('resp-swap').onclick = () => { closeModal(); openSwapModal(scale.id, assignIdx); };
        document.getElementById('resp-cancel').onclick = closeModal;
      }
    });
  }

  function openSongModal(scaleId) {
    const scale = S.escalas.find((x) => x.id === Number(scaleId));
    if (!scale) return;
    openModal({
      title: 'Indicar música',
      bodyHTML: `
        <p class="mut" style="margin:0 0 10px"><strong>${esc(scale.culto)}</strong> · ${fmtShortDate(scale.date)}</p>
        <label for="song-title">Nome da música *</label>
        <input id="song-title" maxlength="120" placeholder="Ex.: Bondade de Deus" />
        <label for="song-artist">Artista / Banda (opcional)</label>
        <input id="song-artist" maxlength="100" placeholder="Ex.: Isaías Saad" />
        <div class="err" id="song-err"></div>
      `,
      footerHTML: `
        <button type="button" class="btn" id="song-save">${ICONS.music}<span>Adicionar música</span></button>
        <button type="button" class="btn2" id="song-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('song-cancel').onclick = closeModal;
        const submit = () => {
          const title = document.getElementById('song-title').value.trim();
          const artist = document.getElementById('song-artist').value.trim();
          if (!title) { document.getElementById('song-err').textContent = 'Digite o nome da música.'; return; }
          const y = window.scrollY;
          if (!Array.isArray(scale.songs)) scale.songs = [];
          scale.songs.push({ id: ++S.nid, title, artist, by: me });
          save(); closeModal(); render({ keepScroll: y });
          showToast('Música indicada na escala!', { type: 'ok' });
        };
        document.getElementById('song-save').onclick = submit;
        document.getElementById('song-title').onkeydown = (ev) => { if (ev.key === 'Enter') submit(); };
      }
    });
  }

  function openSwapModal(scaleId, assignIdx) {
    const scale = S.escalas.find((x) => x.id === Number(scaleId));
    if (!scale || !scale.assign[assignIdx]) return;
    const item = scale.assign[assignIdx];
    const options = getPeople().filter((p) => p.id !== item.who).map((p) => `<option value="${esc(p.id)}">${esc(P(p.id).displayName)}</option>`).join('');
    openModal({
      title: 'Solicitar troca de escala',
      bodyHTML: `
        <p class="mut" style="margin:0 0 10px"><strong>${esc(scale.culto)}</strong> · ${fmtShortDate(scale.date)} às ${esc(scale.time)} · <strong>${esc(item.role)}</strong></p>
        <label for="swap-to">Trocar com quem?</label>
        <select id="swap-to">${options}</select>
        <label for="swap-reason">Motivo (opcional)</label>
        <input id="swap-reason" maxlength="200" placeholder="Ex.: Compromisso familiar / trabalho" />
        <div id="swap-conflict-warn"></div>
        <p class="mut xs" style="margin:10px 0 0">O colega poderá confirmar primeiro, e depois o líder aprova a troca.</p>
      `,
      footerHTML: `
        <button type="button" class="btn" id="swap-send">${ICONS.swap}<span>Enviar pedido de troca</span></button>
        <button type="button" class="btn2" id="swap-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('swap-cancel').onclick = closeModal;
        const swapToEl = document.getElementById('swap-to');
        const warnEl = document.getElementById('swap-conflict-warn');
        const checkConflict = () => {
          const chosen = swapToEl.value;
          const busy = scale.assign.some((a) => a.who === chosen);
          warnEl.innerHTML = busy
            ? `<div class="warning-banner">${ICONS.alertCircle}<span>Atenção: <strong>${esc(P(chosen).nome)}</strong> já está escalado neste culto.</span></div>`
            : '';
        };
        swapToEl.onchange = checkConflict;
        checkConflict();
        document.getElementById('swap-send').onclick = () => {
          const toWho = swapToEl.value;
          const reason = document.getElementById('swap-reason').value.trim();
          const already = (S.swaps || []).some((sw) => sw.status === 'pending' && sw.scaleId === scale.id && sw.fromWho === item.who && sw.role === item.role);
          if (already) { showToast('Já existe um pedido pendente para essa escala.', { type: 'err' }); closeModal(); return; }
          const y = window.scrollY;
          if (!Array.isArray(S.swaps)) S.swaps = [];
          S.swaps.push({ id: ++S.nid, scaleId: scale.id, fromWho: item.who, toWho, role: item.role, reason, peerAccepted: false, status: 'pending', t: Date.now() });
          save(); closeModal(); render({ keepScroll: y });
          showToast('Pedido de troca enviado!', { type: 'ok' });
        };
      }
    });
  }

  function openResetRankingModal() {
    openModal({
      title: 'Zerar ranking da equipe?',
      bodyHTML: `
        <p style="margin:0 0 8px">Todos os integrantes ficarão com <strong>0 escalas</strong> no ranking imediatamente.</p>
        <p class="mut" style="margin:0">O histórico de cultos e escalas anteriores continua salvo na agenda. Novas escalas confirmadas voltarão a somar pontos normalmente.</p>
      `,
      footerHTML: `
        <button type="button" class="btn btn-danger" id="rk-confirm">${ICONS.reset}<span>Sim, zerar ranking</span></button>
        <button type="button" class="btn2" id="rk-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('rk-cancel').onclick = closeModal;
        document.getElementById('rk-confirm').onclick = () => {
          const today = hoje();
          const excluded = new Set(S.rankingExcludedKeys || []);
          for (const e of S.escalas) {
            if (e.date >= today) continue;
            for (const a of e.assign) { if (a.status === 'ok') excluded.add(`${e.id}:${a.who}`); }
          }
          S.rankingExcludedKeys = Array.from(excluded);
          const y = window.scrollY;
          save(); closeModal(); render({ keepScroll: y });
          showToast('Ranking zerado! Todo mundo voltou para 0.', { type: 'ok' });
        };
      }
    });
  }

  function openDeleteModal(scaleId) {
    const scale = S.escalas.find((x) => x.id === Number(scaleId));
    if (!scale) return;
    openModal({
      title: 'Excluir escala?',
      bodyHTML: `
        <p style="margin:0 0 6px"><strong>${esc(scale.culto)}</strong> — ${fmtFullDate(scale.date)} às ${esc(scale.time)}</p>
        <p class="mut" style="margin:0">Essa ação remove a escala, músicas e pedidos de troca vinculados a ela.</p>
      `,
      footerHTML: `
        <button type="button" class="btn btn-danger" id="del-confirm">${ICONS.trash}<span>Excluir escala</span></button>
        <button type="button" class="btn2" id="del-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('del-confirm').onclick = () => {
          const y = window.scrollY;
          S.escalas = S.escalas.filter((x) => x.id !== scale.id);
          S.swaps = (S.swaps || []).filter((sw) => sw.scaleId !== scale.id);
          if (editingId === scale.id) editingId = null;
          save(); closeModal(); render({ keepScroll: y });
          showToast('Escala excluída.');
        };
        document.getElementById('del-cancel').onclick = closeModal;
      }
    });
  }

  function openPasswordModal(targetId) {
    const user = P(targetId);
    const hasPw = user.hasPassword;
    openModal({
      title: hasPw ? 'Gerenciar minha senha' : 'Definir senha de acesso',
      bodyHTML: `
        <p class="mut" style="margin:0 0 10px">A senha é salva com hash SHA-256 para proteger a entrada no seu perfil.</p>
        ${hasPw ? `<label for="pw-cur">Senha atual</label><input type="password" id="pw-cur" autocomplete="current-password" />` : ''}
        <label for="pw-new">${hasPw ? 'Nova senha' : 'Criar senha'} (mín. 6 caracteres)</label>
        <input type="password" id="pw-new" autocomplete="new-password" />
        <label for="pw-rep">Confirmar senha</label>
        <input type="password" id="pw-rep" autocomplete="new-password" />
        <div class="err" id="pw-err"></div>
      `,
      footerHTML: `
        <button type="button" class="btn" id="pw-save">Salvar senha</button>
        ${hasPw ? `<button type="button" class="btn btn-danger" id="pw-remove">Remover senha (entrar sem senha)</button>` : ''}
        <button type="button" class="btn2" id="pw-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('pw-cancel').onclick = closeModal;
        const removeBtn = document.getElementById('pw-remove');
        if (removeBtn) {
          removeBtn.onclick = async () => {
            const cur = document.getElementById('pw-cur').value;
            const errEl = document.getElementById('pw-err');
            if ((await hashPassword(cur)) !== getUserPwHash(targetId)) { errEl.textContent = 'A senha atual está incorreta.'; return; }
            ensureProfile(targetId).pwHash = null;
            ensureProfile(targetId).updatedAt = Date.now();
            save(); closeModal(); render();
            showToast('Senha removida do perfil.');
          };
        }
        document.getElementById('pw-save').onclick = async () => {
          const errEl = document.getElementById('pw-err');
          const curEl = document.getElementById('pw-cur');
          const nw = document.getElementById('pw-new').value;
          const rep = document.getElementById('pw-rep').value;
          if (hasPw && (await hashPassword(curEl ? curEl.value : '')) !== getUserPwHash(targetId)) {
            errEl.textContent = 'A senha atual está incorreta.'; return;
          }
          if (nw.length < 6) { errEl.textContent = 'Use pelo menos 6 caracteres.'; return; }
          if (nw !== rep) { errEl.textContent = 'As senhas não coincidem.'; return; }
          const newHash = await hashPassword(nw);
          const prof = ensureProfile(targetId);
          prof.pwHash = newHash;
          prof.updatedAt = Date.now();
          save();
          closeModal(); render();
          showToast('Senha atualizada com sucesso!', { type: 'ok' });
        };
      }
    });
  }

  function statusPillHTML(status, canRespond, scaleId, assignIdx) {
    if (canRespond) {
      if (status === 'ok') return `<button type="button" class="pill pill-btn ok" data-resp="${scaleId}:${assignIdx}">${ICONS.check}<span>Confirmado</span></button>`;
      if (status === 'no') return `<button type="button" class="pill pill-btn no" data-resp="${scaleId}:${assignIdx}">${ICONS.x}<span>Recusado</span></button>`;
      return `<button type="button" class="pill pill-btn warn" data-resp="${scaleId}:${assignIdx}">Responder</button>`;
    }
    if (status === 'ok') return `<span class="pill ok">${ICONS.check}<span>Confirmado</span></span>`;
    if (status === 'no') return `<span class="pill no">${ICONS.x}<span>Recusado</span></span>`;
    return '<span class="pill">Aguardando</span>';
  }

  function swapRequestsCardHTML(opts) {
    const inLeader = Boolean(opts && opts.inLeader) && isLeaderActive();
    const pending = (S.swaps || []).filter((sw) => sw.status === 'pending' && (inLeader || sw.fromWho === me || sw.toWho === me));
    if (!pending.length) return '';
    const rows = pending.map((sw) => {
      const scale = S.escalas.find((x) => x.id === sw.scaleId);
      if (!scale) return '';
      const fromP = P(sw.fromWho);
      const toP = P(sw.toWho);
      const waText = `Olá ${toP.nome}! Pedi uma troca no app Escalas da Mídia para o ${scale.culto} (${fmtShortDate(scale.date)} às ${scale.time}, função ${sw.role}). Você consegue cobrir?`;
      const waLink = `<a class="pill badge-wa" href="${esc(buildWhatsAppUrl(toP.telefone, waText))}" target="_blank" rel="noopener noreferrer">${ICONS.phone}<span>WhatsApp</span></a>`;
      const peerBadge = sw.peerAccepted
        ? `<span class="pill ok">${ICONS.check}<span>Colega aceitou</span></span>`
        : `<span class="pill warn">Aguardando colega</span>`;
      let actions = '';
      if (inLeader) {
        actions = `<div class="swap-actions">
          <button type="button" class="btn btn-ok btn-sm btn-auto" data-swap-approve="${sw.id}">${ICONS.check}<span>Aprovar troca</span></button>
          <button type="button" class="btn btn-danger btn-sm btn-auto" data-swap-reject="${sw.id}">${ICONS.x}<span>Recusar</span></button>
          ${waLink}
        </div>`;
      } else if (sw.toWho === me && !sw.peerAccepted) {
        actions = `<div class="swap-actions">
          <button type="button" class="btn btn-ok btn-sm btn-auto" data-swap-peer-accept="${sw.id}">${ICONS.check}<span>Posso cobrir</span></button>
          <button type="button" class="btn btn-danger btn-sm btn-auto" data-swap-reject="${sw.id}">${ICONS.x}<span>Não posso</span></button>
        </div>`;
      } else if (sw.fromWho === me) {
        actions = `<div class="swap-actions">
          <button type="button" class="btn2 btn-sm" data-swap-cancel="${sw.id}">Cancelar pedido</button>
          ${waLink}
        </div>`;
      } else {
        actions = `<div class="swap-actions"><span class="pill warn">Aguardando aprovação do líder</span></div>`;
      }
      return `
        <div class="swap-item">
          <div class="row sp wrap" style="gap:6px">
            <strong>${esc(scale.culto)}</strong>
            <div class="row wrap" style="gap:6px">${peerBadge}<span class="pill ac">${fmtShortDate(scale.date)} · ${esc(sw.role)}</span></div>
          </div>
          <div class="mut" style="margin-top:4px">
            <strong>${esc(fromP.displayName)}</strong> pediu troca com <strong>${esc(toP.displayName)}</strong>
            ${sw.reason ? `<br>Motivo: ${esc(sw.reason)}` : ''}
          </div>
          ${actions}
        </div>
      `;
    }).filter(Boolean).join('');
    if (!rows) return '';
    return `<section class="card card-accent"><div class="card-head"><h2>Trocas de escala</h2><span class="pill warn">${pending.length} pendente${pending.length > 1 ? 's' : ''}</span></div>${rows}</section>`;
  }

  function escalaHTML(e, options) {
    const opts = options || {};
    const f = fdata(e.date);
    const isPast = Boolean(opts.isPast);
    const inLeader = Boolean(opts.inLeader) && isLeaderActive();
    const org = getOrg();
    const hols = holidaysOn(e.date);
    const assignRows = e.assign.map((a, idx) => {
      const p = P(a.who);
      const canRespond = !isPast && a.who === me;
      return `<div class="assign-row"><span class="assign-person">${av(p, 30)}<span class="assign-name">${esc(p.displayName)} <span class="mut">· ${esc(a.role)}</span></span></span>${statusPillHTML(a.status, canRespond, e.id, idx)}</div>`;
    }).join('');
    const myAssignIdx = !isPast ? e.assign.findIndex((a) => a.who === me) : -1;
    const songsHTML = (e.songs && e.songs.length)
      ? `<div class="songs-box"><div class="mut">Músicas indicadas (${e.songs.length})</div><ul class="song-list">${e.songs.map((s) => {
          const byP = s.by ? P(s.by) : null;
          const canDel = inLeader || (s.by && s.by === me);
          return `<li class="song-item"><span class="song-info"><span class="song-title">${esc(s.title)}</span><span class="song-meta">${s.artist ? esc(s.artist) : 'Artista não informado'}${byP ? ` · por ${esc(byP.nome)}` : ''}</span></span>${canDel ? `<button type="button" class="btn-icon btn-icon-xs danger" data-del-song="${e.id}:${s.id}" aria-label="Remover música">${ICONS.trash}</button>` : ''}</li>`;
        }).join('')}</ul></div>`
      : '';
    const actions = inLeader
      ? `<div class="scale-actions">${isPast ? '' : `<button type="button" class="btn-icon" data-edit="${e.id}" aria-label="Editar escala">${ICONS.edit}</button>`}<button type="button" class="btn-icon danger" data-del="${e.id}" aria-label="Excluir escala">${ICONS.trash}</button></div>`
      : '';
    const holidayBadge = hols.length
      ? `<div class="row wrap" style="gap:5px;margin-top:5px">${hols.map((h) => `<span class="pill hol">${esc(h.name)}</span>`).join('')}</div>`
      : '';
    const scaleWaHref = buildWhatsAppUrl('', formatScaleText(e));
    const canAddSong = !isPast && (inLeader || org.allowSongs !== false);
    const canSwap = !isPast && myAssignIdx >= 0 && (inLeader || org.allowSwaps !== false);
    const footerActions = `<div class="scale-footer-actions">
      ${canAddSong ? `<button type="button" class="btn2 btn-sm" data-add-song="${e.id}">${ICONS.music}<span>Indicar música</span></button>` : ''}
      ${canSwap ? `<button type="button" class="btn2 btn-sm" data-req-swap="${e.id}:${myAssignIdx}">${ICONS.swap}<span>Trocar escala</span></button>` : ''}
      <button type="button" class="btn2 btn-sm" data-copy-scale="${e.id}">${ICONS.copy}<span>Copiar texto</span></button>
      <a class="btn2 btn-sm btn-wa-share" href="${esc(scaleWaHref)}" target="_blank" rel="noopener noreferrer">${ICONS.phone}<span>WhatsApp</span></a>
    </div>`;
    return `
      <div class="item item-top">
        <div class="date"><span class="mut">${f.dia}</span><b>${f.d}</b><span class="mut xs">${MESES_CURTOS[Number(f.m) - 1]}</span></div>
        <div class="item-body">
          <div class="row sp" style="gap:8px;align-items:flex-start">
            <div style="min-width:0"><div class="item-title">${esc(e.culto)}</div><div class="mut">${fmtFullDate(e.date)} às ${esc(e.time)} · ${esc(getDeptName())}</div>${holidayBadge}</div>
            ${actions}
          </div>
          ${assignRows}
          ${songsHTML}
          ${footerActions}
        </div>
      </div>
    `;
  }

  function homeView() {
    const meUser = P(me);
    const isLeader = meUser.lider;
    const reminders = getUpcomingReminders();
    const todayIso = hoje();
    const maxIso = homeUI.rangeDays === 0 ? todayIso : off(homeUI.rangeDays);

    const proximas = futuras().filter((e) => {
      if (e.date < todayIso || e.date > maxIso) return false;
      return e.assign.some((a) => a.who === me);
    });

    const reminderCard = reminders.length
      ? `<div class="notice notice-holiday home-stagger" style="--stagger:2;margin-bottom:14px">${ICONS.bell}<span>Você tem <strong>${reminders.length}</strong> ${reminders.length === 1 ? 'escala próxima' : 'escalas próximas'} nas próximas ${notifPrefs.leadHours === 168 ? '7 dias' : `${notifPrefs.leadHours}h`}: <strong>${esc(reminders[0].scale.culto)}</strong> (${fmtShortDate(reminders[0].scale.date)} às ${esc(reminders[0].scale.time)}).</span></div>`
      : '';

    const rangePills = [
      { days: 0, label: 'Hoje' },
      { days: 7, label: '7 dias' },
      { days: 15, label: '15 dias' },
      { days: 30, label: '30 dias' }
    ].map((opt) => `<button type="button" class="home-range-pill ${homeUI.rangeDays === opt.days ? 'on' : ''}" data-home-range="${opt.days}" aria-pressed="${homeUI.rangeDays === opt.days}">${opt.label}</button>`).join('');

    const statusMeta = (st) => {
      if (st === 'ok') return { cls: 'is-ok', label: 'Confirmado' };
      if (st === 'no') return { cls: 'is-no', label: 'Recusado' };
      return { cls: 'is-pending', label: 'Pendente' };
    };

    const lista = proximas.length
      ? proximas.map((e) => {
        const idx = e.assign.findIndex((x) => x.who === me);
        const a = e.assign[idx];
        const f = fdata(e.date);
        const mesLabel = MESES_CURTOS[Number(f.m) - 1] || '';
        const sm = statusMeta(a.status);
        return `
          <article class="home-scale-item ${sm.cls}">
            <div class="home-scale-top">
              <div class="date home-date-tile" aria-hidden="true">
                <span class="date-wk">${f.dia}</span>
                <b>${f.d}</b>
                <span class="date-mo">${mesLabel}</span>
              </div>
              <div class="home-scale-main">
                <div class="home-scale-title-row">
                  <div class="item-title">${esc(e.culto)}</div>
                </div>
                <div class="home-scale-meta">
                  <span class="meta-chip">${ICONS.clock}<span>${esc(e.time)}</span></span>
                  <span class="meta-chip meta-chip-role">${esc(a.role)}</span>
                </div>
                <div class="home-scale-primary">
                  ${statusPillHTML(a.status, true, e.id, idx)}
                </div>
              </div>
            </div>
            <div class="home-scale-actions" role="group" aria-label="Ações da escala">
              ${getOrg().allowSongs !== false ? `<button type="button" class="scale-act-btn" data-add-song="${e.id}">${ICONS.music}<span>Música</span></button>` : ''}
              ${getOrg().allowSwaps !== false ? `<button type="button" class="scale-act-btn" data-req-swap="${e.id}:${idx}">${ICONS.swap}<span>Trocar</span></button>` : ''}
            </div>
          </article>
        `;
      }).join('')
      : `<div class="home-empty-box">${ICONS.agenda}<p>Nenhuma escala sua ${homeUI.rangeDays === 0 ? 'para hoje' : `nos próximos ${homeUI.rangeDays} dias`}.</p></div>`;

    const r = ranking();
    const topThree = r.slice(0, 3);
    const barHeight = (n, isFirst, isSecond) => {
      const base = isFirst ? 104 : isSecond ? 68 : 48;
      return Math.min(180, base + n * 10);
    };
    const pod = (x, cls, pos, isFirst, isSecond) => {
      if (!x) return '';
      const rankClass = isFirst ? 'pod-first' : isSecond ? 'pod-second' : 'pod-third';
      const crownHTML = isFirst ? `<span class="pod-crown" aria-hidden="true">${ICONS.crown}</span>` : '';
      return `
        <div class="pod ${rankClass}">
          ${isFirst ? '<div class="pod-spotlight" aria-hidden="true"></div>' : ''}
          <div class="pod-avatar-wrap">
            ${crownHTML}
            <button type="button" class="pod-badge-btn" data-open-badge="${esc(x.p.id)}" aria-label="Ver crachá de ${esc(x.p.nome)}" title="Ver crachá de ${esc(x.p.nome)}">${av(x.p, isFirst ? 64 : 52)}</button>
          </div>
          <div class="pod-name">${esc(x.p.displayName)}</div>
          <div class="pod-count">${x.n} ${x.n === 1 ? 'escala' : 'escalas'}</div>
          <div class="bar ${cls}" style="height:${barHeight(x.n, isFirst, isSecond)}px">
            <span class="bar-pos">${pos}</span>
          </div>
        </div>
      `;
    };
    const podiumHTML = `${pod(topThree[1], 'bar-sil', '2º', false, true)}${pod(topThree[0], 'bar-gold', '1º', true, false)}${pod(topThree[2], 'bar-bro', '3º', false, false)}`;
    const badgeStats = computeBadgeStats(meUser.id);
    const badgeWaText = formatBadgeShareText(badgeStats);
    const firstName = (meUser.nome || meUser.displayName || '').trim();
    const pendingCount = proximas.filter((e) => e.assign.some((a) => a.who === me && a.status === 'pending')).length;

    return `
      <div class="view home-view-modern">
        <header class="home-greet-head home-stagger" style="--stagger:0">
          <div class="home-greet-copy">
            <span class="home-eyebrow">${esc(getDeptName())}</span>
            <div class="home-greet-title-row">
              <h1>Olá, <span class="home-greet-name">${esc(firstName)}</span></h1>
              ${renderNoticesBellBtn()}
            </div>
          </div>
          <span class="date-chip home-date-chip">${ICONS.agenda}<span>${fmtHeaderDate()}</span></span>
        </header>

        <section class="home-badge-hero home-stagger" style="--stagger:1" aria-label="Seu crachá digital">
          <div class="home-badge-stage">
            ${badgeCardHTML(meUser.id, { editable: true })}
          </div>
          <div class="home-badge-actions">
            <button type="button" class="badge-hero-btn is-primary" data-export-badge="${esc(meUser.id)}">${ICONS.download}<span>Baixar PNG</span></button>
            <a class="badge-hero-btn is-share" href="${esc(buildWhatsAppUrl('', badgeWaText))}" target="_blank" rel="noopener noreferrer">${ICONS.share}<span>Compartilhar</span></a>
          </div>
        </section>

        ${reminderCard}
        ${isLeaderActive() && getNavBadges().lider > 0
          ? `<div class="notice home-stagger leader-hint-notice" style="--stagger:2;margin-bottom:14px">${ICONS.shield}<span style="flex:1">Você tem <strong>${getNavBadges().lider}</strong> ${getNavBadges().lider === 1 ? 'pedido de troca aguardando' : 'pedidos de troca aguardando'} decisão na <strong>Área do Líder</strong> (menu lateral).</span><button type="button" class="btn2 btn-sm" data-open-leader-tab="ranking">Abrir</button></div>`
          : ''}
        ${swapRequestsCardHTML({ inLeader: false })}

        <div class="desk-2col home-grid">
          <section class="card home-agenda-card home-stagger" style="--stagger:3">
            <div class="card-head home-card-head">
              <div class="home-head-title">
                <span class="home-head-ico">${ICONS.agenda}</span>
                <div>
                  <h2>Próximas escalas</h2>
                  <p class="mut xs">${pendingCount > 0 ? `${pendingCount} ${pendingCount === 1 ? 'pendente de resposta' : 'pendentes de resposta'}` : 'Tudo em dia no período'}</p>
                </div>
              </div>
              <span class="pill ac">${proximas.length}</span>
            </div>
            <div class="home-range-bar" role="group" aria-label="Filtrar período">${rangePills}</div>
            <div class="home-scale-list">${lista}</div>
            <button type="button" class="btn2 home-full-agenda-btn" data-tab="agenda">
              <span>Ver agenda completa (2026–2027)</span>
              ${ICONS.arrowRight}
            </button>
          </section>

          <section class="card home-ranking-card home-stagger" style="--stagger:4">
            <div class="card-head home-card-head">
              <div class="home-head-title">
                <span class="home-head-ico is-gold">${ICONS.award}</span>
                <div>
                  <h2>Ranking da equipe</h2>
                  <p class="mut xs">Cultos confirmados desde o último zeramento</p>
                </div>
              </div>
              <div class="row" style="gap:6px">
                <button type="button" class="btn2 btn-sm" id="btn-ranking-png">${ICONS.download}<span>PNG</span></button>
              </div>
            </div>
            <div class="podium-arena">
              <div class="podium">${podiumHTML}</div>
            </div>
            ${r.slice(3).length ? `<div class="rank-list">${r.slice(3).map((x, i) => `
              <div class="rank-row">
                <span class="rank-pos-pill">${i + 4}º</span>
                <button type="button" class="rank-item-btn" data-open-badge="${esc(x.p.id)}" aria-label="Ver crachá de ${esc(x.p.nome)}" title="Ver crachá">${av(x.p, 36)}</button>
                <span class="rank-row-name truncate">${esc(x.p.displayName)}</span>
                <span class="rank-row-count">${x.n} ${x.n === 1 ? 'escala' : 'escalas'}</span>
              </div>`).join('')}</div>` : ''}
          </section>
        </div>
      </div>
    `;
  }

  function renderMonthCalendarHTML() {
    const { year, month, selectedDate } = calState;
    const startWeekday = new Date(year, month - 1, 1).getDay();
    const daysInMonth = new Date(year, month, 0).getDate();
    const today = hoje();
    const scaleDateSet = new Set(S.escalas.map((e) => e.date));
    const holsMonth = holidaysInMonth(year, month);
    const holDateSet = new Set(holsMonth.map((h) => h.date));
    const cells = [];
    for (let i = 0; i < startWeekday; i++) cells.push('<div class="cal-cell is-empty"></div>');
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const cls = ['cal-cell'];
      if (iso === today) cls.push('is-today');
      if (scaleDateSet.has(iso)) cls.push('has-scale');
      if (holDateSet.has(iso)) cls.push('has-holiday');
      if (selectedDate === iso) cls.push('is-selected');
      const tips = [];
      if (scaleDateSet.has(iso)) tips.push('Escala');
      if (holDateSet.has(iso)) tips.push(...holidaysOn(iso).map((h) => h.name));
      cells.push(`<button type="button" class="${cls.join(' ')}" data-cal-day="${iso}" aria-label="${d} de ${MESES[month - 1]} ${year}${tips.length ? ': ' + esc(tips.join(', ')) : ''}"><span class="cal-num">${d}</span></button>`);
    }
    const canPrev = !(year === 2026 && month === 1);
    const canNext = !(year === 2027 && month === 12);
    const holsHTML = holsMonth.length
      ? `<div class="holiday-list">${holsMonth.map((h) => `<div class="holiday-row"><span class="holiday-diamond ${esc(h.scope)}"></span><div style="min-width:0;flex:1"><div style="font-weight:600;font-size:13px">${fmtShortDate(h.date)} — ${esc(h.name)}</div><div class="mut xs">${esc(scopeLabel(h.scope))} · ${esc(h.note)}</div></div></div>`).join('')}</div>`
      : `<p class="mut xs" style="margin:10px 0 0">Nenhum feriado listado neste mês.</p>`;
    return `
      <div class="cal-controls">
        <button type="button" class="btn-icon" id="cal-prev" ${canPrev ? '' : 'disabled'} aria-label="Mês anterior">${ICONS.back}</button>
        <div class="cal-title">${MESES[month - 1]} de ${year}</div>
        <button type="button" class="btn-icon" id="cal-next" ${canNext ? '' : 'disabled'} aria-label="Próximo mês">${ICONS.next}</button>
      </div>
      <div class="cal-weekdays">${DIAS_SEMANA.map((w) => `<div>${w}</div>`).join('')}</div>
      <div class="cal-grid">${cells.join('')}</div>
      <div class="cal-legend">
        <span class="legend-item"><span class="leg-scale"></span> Escala marcada (círculo laranja)</span>
        <span class="legend-item"><span class="leg-holiday"></span> Feriado / ponto facultativo (quadrado azul)</span>
      </div>
      ${holsHTML}
    `;
  }

  function renderYearCalendarHTML() {
    const year = calState.year;
    const scaleDateSet = new Set(S.escalas.map((e) => e.date));
    const holsYear = holidaysInYear(year);
    const holDateSet = new Set(holsYear.map((h) => h.date));
    const miniMonths = MESES.map((nome, idx) => {
      const m = idx + 1;
      const firstDay = new Date(year, idx, 1).getDay();
      const dim = new Date(year, m, 0).getDate();
      const cells = [];
      for (let i = 0; i < firstDay; i++) cells.push('<span class="mini-d"></span>');
      let scaleCount = 0;
      for (let d = 1; d <= dim; d++) {
        const iso = `${year}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const hasS = scaleDateSet.has(iso);
        const hasH = holDateSet.has(iso);
        if (hasS) scaleCount++;
        const cls = hasS && hasH ? 'both' : hasS ? 'sc' : hasH ? 'hl' : '';
        cells.push(`<span class="mini-d ${cls}">${d}</span>`);
      }
      return `<button type="button" class="mini-month" data-jump-month="${m}"><div class="mini-month-head"><span>${MESES_CURTOS[idx]}</span>${scaleCount ? `<span class="pill ac" style="padding:1px 6px;font-size:10px">${scaleCount}</span>` : ''}</div><div class="mini-days">${cells.join('')}</div></button>`;
    }).join('');
    const holsList = holsYear.map((h) => `<div class="holiday-row"><span class="holiday-diamond ${esc(h.scope)}"></span><div style="min-width:0;flex:1"><div style="font-weight:600;font-size:13px">${fmtShortDate(h.date)} — ${esc(h.name)}</div><div class="mut xs">${esc(scopeLabel(h.scope))} · ${esc(h.note)}</div></div></div>`).join('');
    return `
      <div class="seg-2" style="margin-bottom:12px">
        <button type="button" data-cal-year="2026" class="${year === 2026 ? 'on' : ''}">2026</button>
        <button type="button" data-cal-year="2027" class="${year === 2027 ? 'on' : ''}">2027</button>
      </div>
      <div class="year-grid">${miniMonths}</div>
      <div class="cal-legend">
        <span class="legend-item"><span class="leg-scale"></span> Escala</span>
        <span class="legend-item"><span class="leg-holiday"></span> Feriado</span>
      </div>
      <h3 style="margin-top:14px">Feriados de ${year} — Nacional, Pernambuco e Caruaru</h3>
      <div class="holiday-list">${holsList}</div>
    `;
  }

  function creatorFormHTML() {
    if (!isLeaderActive()) return '';
    syncCreatorDefaults();
    const people = getPeople();
    const roles = getRoles();
    const editing = editingId ? S.escalas.find((x) => x.id === editingId) : null;
    if (editingId && !editing) editingId = null;

    if (editing) {
      const assignedMap = new Map();
      for (const a of editing.assign) assignedMap.set(a.who, a.role);
      const songLines = (editing.songs || []).map((s) => s.artist ? `${s.title} - ${s.artist}` : s.title).join('\n');
      return `
        <section class="card card-accent" id="scale-form-card">
          <div class="card-head"><h2>Editar escala</h2><button type="button" class="pill" id="cancel-edit">Cancelar</button></div>
          <div class="edit-banner"><span>Editando: <strong>${esc(editing.culto)}</strong> (${fmtFullDate(editing.date)})</span></div>
          <div class="grid-2">
            <div><label for="f-date">Dia</label><input type="date" id="f-date" min="2026-01-01" max="2027-12-31" value="${esc(editing.date)}" /></div>
            <div><label for="f-time">Horário</label><input type="time" id="f-time" value="${esc(editing.time)}" /></div>
          </div>
          <label for="f-culto">Nome do evento / culto</label>
          <input id="f-culto" maxlength="100" value="${esc(editing.culto)}" />
          <div class="mut xs" style="margin-top:8px">Departamento: <strong>${esc(getDeptName())}</strong></div>
          <label for="f-songs">Músicas (uma por linha, opcional: Título - Artista)</label>
          <textarea id="f-songs" placeholder="Bondade de Deus - Isaías Saad">${esc(songLines)}</textarea>
          <label>Quem vai servir</label>
          ${people.map((bp) => {
            const p = P(bp.id);
            const checked = assignedMap.has(p.id);
            const role = checked ? assignedMap.get(p.id) : roles[0];
            const unavail = isUserUnavailableOnDate(p.id, editing.date);
            return `<div class="member-pick ${checked ? 'on' : ''} ${unavail.unavailable ? 'is-unavail' : ''}" data-pick-row="${esc(p.id)}"><label><input type="checkbox" data-who="${esc(p.id)}" ${checked ? 'checked' : ''} /><span>${esc(p.displayName)}${unavail.unavailable ? ` <span class="pill warn" style="padding:2px 7px;font-size:10px">Indisponível (${esc(unavail.reason)})</span>` : ''}</span></label><select data-role="${esc(p.id)}">${roles.map((f) => `<option value="${esc(f)}" ${role === f ? 'selected' : ''}>${esc(f)}</option>`).join('')}</select></div>`;
          }).join('')}
          <div class="err" id="err">${esc(err)}</div>
          <button type="button" class="btn" id="criar">Salvar alterações</button>
        </section>
      `;
    }

    const isAuto = creatorState.mode === 'auto';
    const isText = creatorState.mode === 'text';
    const isRec = creatorState.recurrence === 'recurring';
    const prefillMap = new Map();
    if (Array.isArray(creatorState.prefillAssign)) {
      for (const a of creatorState.prefillAssign) prefillMap.set(a.who, a.role);
    }
    const dateInputsHTML = isRec
      ? `<div class="grid-2">
          <div><label for="f-start">Data inicial</label><input type="date" id="f-start" min="2026-01-01" max="2027-12-31" value="${esc(creatorState.draftStart)}" /></div>
          <div><label for="f-end">Data final</label><input type="date" id="f-end" min="2026-01-01" max="2027-12-31" value="${esc(creatorState.draftEnd)}" /></div>
        </div>
        <label>Repetir em quais dias da semana?</label>
        <div class="weekday-pills">${DIAS_SEMANA.map((label, idx) => `<button type="button" class="weekday-pill ${creatorState.weekdays.includes(idx) ? 'on' : ''}" data-wday="${idx}">${label}</button>`).join('')}</div>`
      : `<div class="grid-2">
          <div><label for="f-date">Dia</label><input type="date" id="f-date" min="2026-01-01" max="2027-12-31" value="${esc(creatorState.draftDate)}" /></div>
          <div><label for="f-time">Horário</label><input type="time" id="f-time" value="${esc(creatorState.draftTime)}" /></div>
        </div>`;

    const textPreviewHTML = (creatorState.textParsed && creatorState.textParsed.length)
      ? `<div class="draw-preview">
          <div class="row sp">
            <strong>Prévia (${creatorState.textParsed.length} ${creatorState.textParsed.length === 1 ? 'escala' : 'escalas'})</strong>
            <button type="button" class="pill" id="btn-clear-text-preview">Limpar</button>
          </div>
          ${creatorState.textParsed.map((sc) => {
            const f = fdata(sc.date);
            return `<div class="draw-preview-item">
              <strong>${esc(sc.culto)}</strong>
              <div class="mut xs">${f.dia}, ${fmtFullDate(sc.date)} às ${esc(sc.time)}</div>
              ${sc.assign.length ? `<div class="text-parse-preview-chips">${sc.assign.map((a) => {
                const un = isUserUnavailableOnDate(a.who, sc.date);
                return `<span class="text-parse-chip ${un.unavailable ? 'is-unavail' : ''}">${esc(P(a.who).nome)} · <strong>${esc(a.role)}</strong>${un.unavailable ? ' ⚠' : ''}</span>`;
              }).join('')}</div>` : ''}
              ${sc.warnings && sc.warnings.length ? `<div class="text-parse-warn">${sc.warnings.map((w) => esc(w)).join(' ')}</div>` : ''}
            </div>`;
          }).join('')}
          <div class="text-parse-actions">
            ${creatorState.textParsed.length === 1 ? `<button type="button" class="btn btn-sec" id="btn-load-text-manual">${ICONS.edit}<span>Carregar no Manual para editar</span></button>` : ''}
            <button type="button" class="btn" id="btn-confirm-text-scales">${ICONS.check}<span>Confirmar e criar ${creatorState.textParsed.length} ${creatorState.textParsed.length === 1 ? 'escala' : 'escalas'}</span></button>
          </div>
        </div>`
      : '';

    const modeBody = isText
      ? `<div class="text-scale-head">
          <label for="f-scale-text">Cole ou escreva a escala em texto</label>
          <button type="button" class="pill" id="btn-fill-text-example">Exemplo</button>
        </div>
        <textarea id="f-scale-text" class="text-scale-area" placeholder="Ex.: Culto da Família&#10;Domingo 10/01 às 18h30&#10;Telão: Luan&#10;Câmera: Julia&#10;Fotografia: Miquéias&#10;Stories: Esther">${esc(creatorState.textDraft || '')}</textarea>
        <p class="mut xs" style="margin:6px 0 0">O site reconhece data, horário, nome do culto, integrantes e funções automaticamente. Separe vários cultos com uma linha em branco.</p>
        <div class="err" id="err">${esc(err)}</div>
        <button type="button" class="btn btn-navy" id="btn-parse-scale-text">${ICONS.zap}<span>Ler texto e preencher</span></button>
        ${textPreviewHTML}`
      : isAuto
      ? `<label>Funções necessárias</label>
        <div class="chip-grid">${roles.map((f) => `<button type="button" class="chip-toggle ${creatorState.autoRoles.includes(f) ? 'on' : ''}" data-auto-role="${esc(f)}">${esc(f)}</button>`).join('')}</div>
        <label>Voluntários participantes do sorteio</label>
        <div class="chip-grid">${people.map((bp) => { const p = P(bp.id); return `<button type="button" class="chip-toggle ${creatorState.autoPool.includes(p.id) ? 'on' : ''}" data-auto-pool="${esc(p.id)}">${esc(p.displayName)}</button>`; }).join('')}</div>
        <p class="mut xs" style="margin:10px 0 0">Sorteio aleatório equilibrado: quem serviu na escala anterior fica de fora na próxima rodada sempre que houver colegas disponíveis.</p>
        <div class="err" id="err">${esc(err)}</div>
        <button type="button" class="btn btn-navy" id="btn-draw-preview">${ICONS.shuffle}<span>${creatorState.preview ? 'Sortear novamente' : 'Gerar sorteio automático'}</span></button>
        ${creatorState.autoRoles.length > creatorState.autoPool.length ? `<div class="warning-banner">${ICONS.alertCircle}<span>Há mais funções (${creatorState.autoRoles.length}) do que pessoas selecionadas (${creatorState.autoPool.length}). Algumas pessoas serão escaladas em mais de uma função.</span></div>` : ''}${creatorState.preview ? `<div class="draw-preview"><div class="row sp"><strong>Prévia (${creatorState.preview.length} ${creatorState.preview.length === 1 ? 'escala' : 'escalas'})</strong><button type="button" class="pill" id="btn-clear-preview">Limpar</button></div>${creatorState.preview.map((sc) => `<div class="draw-preview-item"><strong>${fmtFullDate(sc.date)} · ${esc(sc.culto)} (${esc(sc.time)})</strong><div class="mut">${sc.assign.map((a) => `${esc(P(a.who).nome)}: ${esc(a.role)}`).join(' · ')}</div>${sc.allUnavailable ? `<div class="xs" style="color:var(--warn);margin-top:3px">Todos do grupo marcaram indisponibilidade neste dia (sorteio feito mesmo assim).</div>` : (sc.skippedCount > 0 ? `<div class="xs mut" style="margin-top:3px">${sc.skippedCount} ${sc.skippedCount === 1 ? 'indisponível poupado' : 'indisponíveis poupados'} automaticamente.</div>` : '')}</div>`).join('')}<button type="button" class="btn" id="btn-confirm-draw">${ICONS.check}<span>Confirmar e criar ${creatorState.preview.length} ${creatorState.preview.length === 1 ? 'escala' : 'escalas'}</span></button></div>` : ''}`
      : `<label>Quem vai servir</label>
        ${people.map((bp) => {
          const p = P(bp.id);
          const preChecked = prefillMap.has(p.id);
          const preRole = preChecked ? prefillMap.get(p.id) : roles[0];
          const unavail = !isRec ? isUserUnavailableOnDate(p.id, creatorState.draftDate) : { unavailable: creatorState.weekdays.some((w) => p.unavailWeekdays.includes(w)), reason: 'dia da semana' };
          return `<div class="member-pick ${preChecked ? 'on' : ''} ${unavail.unavailable ? 'is-unavail' : ''}" data-pick-row="${esc(p.id)}"><label><input type="checkbox" data-who="${esc(p.id)}" ${preChecked ? 'checked' : ''} /><span>${esc(p.displayName)}${unavail.unavailable ? ` <span class="pill warn" style="padding:2px 7px;font-size:10px">Indisponível (${esc(unavail.reason)})</span>` : ''}</span></label><select data-role="${esc(p.id)}">${roles.map((f) => `<option value="${esc(f)}" ${preRole === f ? 'selected' : ''}>${esc(f)}</option>`).join('')}</select></div>`;
        }).join('')}
        <div class="err" id="err">${esc(err)}</div>
        <button type="button" class="btn" id="criar">Criar ${isRec ? 'escalas recorrentes' : 'escala'}</button>`;

    return `
      <section class="card" id="scale-form-card">
        <div class="card-head"><h2>Criar escalas</h2><span class="pill ac">Área do líder</span></div>
        <div class="seg-3" style="margin-bottom:10px">
          <button type="button" data-creator-mode="manual" class="${!isAuto && !isText ? 'on' : ''}">Manual</button>
          <button type="button" data-creator-mode="auto" class="${isAuto ? 'on' : ''}">${ICONS.shuffle}<span>Auto</span></button>
          <button type="button" data-creator-mode="text" class="${isText ? 'on' : ''}">${ICONS.zap}<span>Por texto</span></button>
        </div>
        ${isText ? '' : `
          <div class="seg-2" style="margin-bottom:8px">
            <button type="button" data-creator-rec="single" class="${!isRec ? 'on' : ''}">Data única</button>
            <button type="button" data-creator-rec="recurring" class="${isRec ? 'on' : ''}">Dias repetitivos</button>
          </div>
          ${dateInputsHTML}
          ${isRec ? `<label for="f-time">Horário</label><input type="time" id="f-time" value="${esc(creatorState.draftTime)}" />` : ''}
          <label for="f-culto">Nome do culto / evento (${esc(getDeptName())})</label>
          <input id="f-culto" maxlength="100" value="${esc(creatorState.draftCulto)}" placeholder="Culto da Família" />
        `}
        ${modeBody}
      </section>
    `;
  }

  function agendaView() {
    const selectedDate = calState.selectedDate;
    const allFuture = futuras();
    const baseList = selectedDate ? sorted().filter((e) => e.date === selectedDate) : allFuture;
    const listScales = baseList.filter((e) => {
      if (agendaFilter.person && !e.assign.some((a) => a.who === agendaFilter.person)) return false;
      return true;
    });
    const hasFilter = Boolean(agendaFilter.person);
    const selectedHols = selectedDate ? holidaysOn(selectedDate) : [];
    const listHTML = listScales.length
      ? listScales.map((e) => escalaHTML(e, { isPast: e.date < hoje() })).join('')
      : `<p class="empty-state">${selectedDate ? 'Nenhuma escala cadastrada neste dia.' : 'Nenhuma escala futura marcada.'}</p>`;
    const pastItems = passadas();
    const pastHTML = (!selectedDate && pastItems.length)
      ? `<section class="card"><details class="past-wrap"><summary><span>Cultos anteriores (${pastItems.length})</span>${ICONS.chevDown}</summary>${pastItems.map((e) => escalaHTML(e, { isPast: true })).join('')}</details></section>`
      : '';
    return `
      <div class="view">
        <div class="page-head"><h1>Agenda 2026–2027</h1><div class="agenda-export-row"><button type="button" class="agenda-export-btn" id="btn-export-month-agenda">${ICONS.download}<span>Exportar mês</span></button><span class="date-chip">${allFuture.length} ${allFuture.length === 1 ? 'futura' : 'futuras'}</span></div></div>
        <section class="card">
          <div class="seg-2" style="margin-bottom:12px">
            <button type="button" data-cal-view="month" class="${calState.view === 'month' ? 'on' : ''}">Visão Mensal</button>
            <button type="button" data-cal-view="year" class="${calState.view === 'year' ? 'on' : ''}">Visão Anual</button>
          </div>
          ${calState.view === 'month' ? renderMonthCalendarHTML() : renderYearCalendarHTML()}
        </section>
        <section class="card">
          <div class="card-head"><h2>${selectedDate ? `Dia ${fmtFullDate(selectedDate)}` : 'Próximos cultos'}</h2>${(selectedDate || hasFilter) ? `<button type="button" class="pill" id="cal-clear-day">${hasFilter ? 'Limpar filtros' : 'Mostrar todas'}</button>` : ''}</div>
          <div class="agenda-filters" aria-label="Filtrar escalas">
            <select id="filter-person" aria-label="Filtrar por integrante">
              <option value="">Todos os integrantes</option>
              ${getPeople().map((bp) => `<option value="${esc(bp.id)}" ${agendaFilter.person === bp.id ? 'selected' : ''}>${esc(P(bp.id).nome)}</option>`).join('')}
            </select>

          </div>
          ${selectedHols.length ? `<div class="holiday-list" style="margin-bottom:10px">${selectedHols.map((h) => `<div class="holiday-row"><span class="holiday-diamond ${esc(h.scope)}"></span><div><strong>${esc(h.name)}</strong><div class="mut xs">${esc(scopeLabel(h.scope))} · ${esc(h.note)}</div></div></div>`).join('')}</div>` : ''}
          ${listHTML}
        </section>
        ${pastHTML}
      </div>
    `;
  }

  function buildChatMessagesHTML() {
    if (!S.chat.length) return '<p class="empty-state">Nenhuma mensagem ainda. Comece a conversa com a equipe!</p>';
    const isLeader = isLeaderActive();
    return S.chat.map((x) => {
      const p = P(x.who);
      const isMe = x.who === me;
      const canDel = isMe || isLeader;
      const imgHTML = x.image ? `<img src="${esc(x.image)}" alt="Foto enviada" class="msg-img" data-lightbox="${esc(x.image)}" />` : '';
      const fileHTML = x.file
        ? `<a class="msg-file" href="${esc(x.file.data)}" download="${esc(sanitizeFileName(x.file.name))}">${ICONS.file}<span class="msg-file-info"><span class="msg-file-name">${esc(x.file.name)}</span><span class="xs" style="opacity:.78">${fmtBytes(x.file.size)} · Toque para baixar</span></span></a>`
        : '';
      const delBtn = canDel
        ? `<button type="button" class="msg-del-btn" data-del-msg="${x.id}" aria-label="Apagar mensagem" title="Apagar mensagem">${ICONS.trash}</button>`
        : '';
      return `<div class="msg-row ${isMe ? 'me' : ''}">${isMe ? '' : av(p, 32)}<div class="msg ${isMe ? 'me' : ''}"><div class="msg-meta"><span class="msg-meta-left"><span>${esc(p.displayName)}</span><span>· ${fmtChatTime(x.t)}</span></span>${delBtn}</div>${x.text ? `<div class="msg-text">${esc(x.text)}</div>` : ''}${imgHTML}${fileHTML}</div>${isMe ? av(p, 32) : ''}</div>`;
    }).join('');
  }

  function chatView() {
    const activeCat = EMOJI_CATS[chatUI.emojiCat] || EMOJI_CATS[0];
    const emojiDrawer = chatUI.emojiOpen
      ? `<div class="emoji-drawer"><div class="emoji-tabs">${EMOJI_CATS.map((c, idx) => `<button type="button" class="emoji-tab ${idx === chatUI.emojiCat ? 'on' : ''}" data-emoji-cat="${idx}">${esc(c.label)}</button>`).join('')}</div><div class="emoji-grid">${activeCat.items.map((em) => `<button type="button" class="emoji-btn" data-insert-emoji="${esc(em)}" aria-label="${esc(em)}">${esc(em)}</button>`).join('')}</div></div>`
      : '';
    return `
      <div class="view">
        <div class="page-head"><h1>Chat da equipe</h1><span class="date-chip" id="chat-count-chip">${S.chat.length} ${S.chat.length === 1 ? 'msg' : 'msgs'}</span></div>
        <div class="notice" style="margin-bottom:12px">${ICONS.info}<span>Envie mensagens, emojis, fotos e documentos (até 400 KB no modo local). Envio de áudio está desativado.</span></div>
        <div class="chat-wrap" id="chat-list">${buildChatMessagesHTML()}</div>
        <div class="chat-composer">
          ${emojiDrawer}
          <div class="send">
            <button type="button" class="send-tool ${chatUI.emojiOpen ? 'on' : ''}" id="btn-emoji-toggle" aria-label="Emojis">${ICONS.smile}</button>
            <button type="button" class="send-tool" id="btn-chat-photo" aria-label="Enviar foto">${ICONS.image}</button>
            <button type="button" class="send-tool" id="btn-chat-file" aria-label="Enviar arquivo">${ICONS.paperclip}</button>
            <input id="msg" placeholder="Escreva uma mensagem..." maxlength="1200" aria-label="Mensagem" value="${esc(chatUI.draft)}" />
            <button type="button" class="btn send-btn" id="enviar" aria-label="Enviar mensagem">${ICONS.send}</button>
          </div>
          <input type="file" id="chat-photo-input" accept="image/*" class="file-input-hidden" />
          <input type="file" id="chat-file-input" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip,.json,.md,.png,.jpg,.jpeg,.webp" class="file-input-hidden" />
        </div>
      </div>
    `;
  }

  function perfilView() {
    const p = P(me);
    const d = getProfileDraft(p);
    const isDirty = isProfileDraftDirty(p);
    const today = hoje();
    let served = 0; let pastTotal = 0; let upcoming = 0; let songsSuggested = 0;
    for (const e of S.escalas) {
      for (const a of e.assign) {
        if (a.who !== me) continue;
        if (e.date < today) {
          pastTotal += 1;
          if (a.status === 'ok') served += 1;
        } else {
          upcoming += 1;
        }
      }
      for (const s of (e.songs || [])) { if (s.by === me) songsSuggested += 1; }
    }
    const confirmRate = pastTotal > 0 ? Math.round((served / pastTotal) * 100) : 100;
    const sbConfigured = Boolean(window.SUPABASE_SYNC && window.SUPABASE_SYNC.isConfigured());
    const notifSupported = typeof Notification !== 'undefined';
    const notifPerm = notifSupported ? Notification.permission : 'unsupported';
    const notifPermMeta = notifPerm === 'granted'
      ? { label: 'Permitidas', cls: 'ok' }
      : notifPerm === 'denied'
        ? { label: 'Bloqueadas', cls: 'no' }
        : notifPerm === 'default'
          ? { label: 'Pendente', cls: 'warn' }
          : { label: 'Indisponível', cls: '' };

    const metaChips = [];
    if (p.aniversario) metaChips.push(`<span class="profile-chip">${ICONS.cake}<span>${esc(fmtBirthday(p.aniversario))}</span></span>`);
    if (p.unavailWeekdays.length) metaChips.push(`<span class="profile-chip">${ICONS.clock}<span>Não pode: ${esc(p.unavailWeekdays.map((w) => DIAS_SEMANA[w]).join(', '))}</span></span>`);
    if (p.unavailDates.length) metaChips.push(`<span class="profile-chip">${ICONS.agenda}<span>${p.unavailDates.length} ${p.unavailDates.length === 1 ? 'dia bloqueado' : 'dias bloqueados'}</span></span>`);

    if (!profileUI.availDraftDates || profileUI.availDraftOwner !== p.id) {
      profileUI.availDraftOwner = p.id;
      profileUI.availDraftDates = p.unavailDates.slice();
      profileUI.availDraftWeekdays = p.unavailWeekdays.slice();
    }
    const availDraftDates = profileUI.availDraftDates;
    const availDraftWdays = profileUI.availDraftWeekdays;
    const availYear = ALLOWED_YEARS.includes(profileUI.availYear) ? profileUI.availYear : 2026;
    const availMonth = Math.min(12, Math.max(1, Number(profileUI.availMonth) || 1));
    const availCanPrev = !(availYear === 2026 && availMonth === 1);
    const availCanNext = !(availYear === 2027 && availMonth === 12);
    const availFirstDay = new Date(availYear, availMonth - 1, 1).getDay();
    const availDim = new Date(availYear, availMonth, 0).getDate();
    const availCells = [];
    for (let i = 0; i < availFirstDay; i++) availCells.push('<div class="avail-day is-empty"></div>');
    for (let dayNum = 1; dayNum <= availDim; dayNum++) {
      const iso = `${availYear}-${String(availMonth).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
      const wday = new Date(availYear, availMonth - 1, dayNum).getDay();
      const isSpec = availDraftDates.includes(iso);
      const isWeek = !isSpec && availDraftWdays.includes(wday);
      const cls = isSpec ? 'avail-day is-unavail' : isWeek ? 'avail-day is-unavail-week' : 'avail-day';
      availCells.push(`<button type="button" class="${cls}" data-avail-day="${iso}" aria-pressed="${isSpec}" aria-label="${dayNum} de ${MESES[availMonth - 1]} ${availYear}${isSpec ? ' (indisponível)' : isWeek ? ' (indisponível semanalmente)' : ''}">${dayNum}</button>`);
    }
    const availCellsHTML = availCells.join('');
    const activeTab = ['dados', 'cracha', 'prefs', 'conta'].includes(profileUI.tab) ? profileUI.tab : 'dados';
    const previewDisplay = (d.emoji || '').trim() ? `${(d.nome || p.nome).trim()} ${(d.emoji || '').trim()}` : (d.nome || p.nome).trim();
    const previewSub = (d.apelido || '').trim()
      ? `"${(d.apelido || '').trim()}" · ${p.lider ? 'Líder' : 'Voluntário'}`
      : (p.lider ? 'Líder / Desenvolvedor' : 'Ministério de Mídias Sociais');

    const tabDadosHTML = `
      <section class="profile-preview-strip" aria-label="Pré-visualização do perfil">
        <div class="profile-preview-label">Pré-visualização nas escalas</div>
        <div class="profile-preview-card">
          ${av({ ...p, nome: (d.nome || p.nome).trim() || '?' }, 40)}
          <div class="profile-preview-meta">
            <strong id="prof-prev-name">${esc(previewDisplay)}</strong>
            <span class="mut xs" id="prof-prev-sub">${esc(previewSub)}</span>
          </div>
          <span class="pill ac">Online</span>
        </div>
      </section>

      <section class="card profile-form-card">
        <div class="form-section">
          <div class="form-section-head">
            <span class="form-section-ico">${ICONS.user}</span>
            <div>
              <h2>Identidade pessoal</h2>
              <p class="mut xs">Como seu nome e apresentação aparecem para a equipe</p>
            </div>
          </div>

          <div class="grid-2">
            <div class="field">
              <div class="field-label-row">
                <label for="prof-name">Nome de exibição *</label>
                <span class="field-counter" id="cnt-prof-name">${(d.nome || '').length}/40</span>
              </div>
              <div class="input-icon-wrap">
                ${ICONS.user}
                <input id="prof-name" maxlength="40" value="${esc(d.nome)}" placeholder="Seu nome" autocomplete="name" />
              </div>
            </div>

            <div class="field">
              <div class="field-label-row">
                <label for="prof-nick">Apelido (opcional)</label>
                <span class="field-counter" id="cnt-prof-nick">${(d.apelido || '').length}/30</span>
              </div>
              <input id="prof-nick" maxlength="30" value="${esc(d.apelido)}" placeholder="Como te chamam na igreja" />
            </div>
          </div>

          <div class="field">
            <div class="field-label-row">
              <label for="prof-emoji">Símbolo no nome (opcional)</label>
              <button type="button" class="link-btn" id="btn-toggle-prof-emoji">${profileUI.emojiOpen ? 'Ocultar opções' : 'Escolher símbolo'}</button>
            </div>
            <div class="emoji-input-row">
              <input id="prof-emoji" maxlength="8" value="${esc(d.emoji)}" placeholder="Ex.: vazio para nome limpo" />
              ${d.emoji ? `<button type="button" class="btn2 btn-sm" id="btn-clear-prof-emoji">Limpar</button>` : ''}
            </div>
            ${profileUI.emojiOpen ? `
              <div class="prof-emoji-picker">
                ${['🔥','✨','🎥','📸','🎵','✝️','⚡','🚀','🧡','💙','🕊️','🎧'].map((em) => `<button type="button" class="emoji-btn ${d.emoji === em ? 'on' : ''}" data-pick-prof-emoji="${em}" aria-label="Escolher ${em}">${em}</button>`).join('')}
              </div>
            ` : ''}
          </div>

          <div class="field">
            <div class="field-label-row">
              <label for="prof-bio">Bio / frase curta (opcional)</label>
              <span class="field-counter" id="cnt-prof-bio">${(d.bio || '').length}/140</span>
            </div>
            <textarea id="prof-bio" maxlength="140" rows="2" placeholder="Ex.: Apaixonado por transmissão, fotografia e servir no altar.">${esc(d.bio)}</textarea>
          </div>
        </div>

        <div class="form-divider"></div>

        <div class="form-section">
          <div class="form-section-head">
            <span class="form-section-ico">${ICONS.cake}</span>
            <div>
              <h2>Data de aniversário</h2>
              <p class="mut xs">Informe sua data para a equipe celebrar com você</p>
            </div>
          </div>

          <div class="field" style="max-width:260px">
            <label for="prof-bday">Aniversário</label>
            <div class="input-icon-wrap">
              ${ICONS.cake}
              <input id="prof-bday" type="date" max="${hoje()}" value="${esc(d.aniversario)}" />
            </div>
          </div>
        </div>

        <div class="form-divider"></div>

        <div class="form-section">
          <div class="form-section-head">
            <span class="form-section-ico">${ICONS.agenda}</span>
            <div>
              <h2>Disponibilidade</h2>
              <p class="mut xs">Marque os dias repetitivos da semana ou datas específicas em que você <strong>não</strong> poderá servir. A criação de escalas sempre respeitará isso.</p>
            </div>
          </div>

          <div class="field">
            <label>Dias repetitivos da semana em que não posso</label>
            <div class="weekday-pills">
              ${DIAS_SEMANA.map((label, idx) => `<button type="button" class="weekday-pill ${availDraftWdays.includes(idx) ? 'on' : ''}" data-avail-wday="${idx}" aria-pressed="${availDraftWdays.includes(idx)}">${label}</button>`).join('')}
            </div>
          </div>

          <div class="avail-cal-box">
            <div class="cal-controls" style="margin-bottom:8px">
              <button type="button" class="btn-icon" id="avail-prev" ${availCanPrev ? '' : 'disabled'} aria-label="Mês anterior">${ICONS.back}</button>
              <div class="cal-title">${MESES[availMonth - 1]} de ${availYear}</div>
              <button type="button" class="btn-icon" id="avail-next" ${availCanNext ? '' : 'disabled'} aria-label="Próximo mês">${ICONS.next}</button>
            </div>
            <div class="cal-weekdays">${DIAS_SEMANA.map((w) => `<div>${w}</div>`).join('')}</div>
            <div class="avail-cal-grid">${availCellsHTML}</div>
            <div class="avail-legend">
              <span class="legend-item"><span class="leg-unavail"></span> Dia específico bloqueado</span>
              <span class="legend-item"><span class="leg-unavail-week"></span> Dia da semana repetitivo</span>
            </div>
          </div>

          <div class="row sp wrap" style="margin-top:12px;gap:8px">
            <span class="mut xs">${availDraftDates.length} ${availDraftDates.length === 1 ? 'dia específico' : 'dias específicos'} · ${availDraftWdays.length} ${availDraftWdays.length === 1 ? 'dia da semana' : 'dias da semana'} marcados</span>
            <button type="button" class="btn btn-ok btn-sm btn-auto" id="btn-confirm-avail">${ICONS.check}<span>Confirmar disponibilidade</span></button>
          </div>
        </div>

        <div class="err" id="prof-err"></div>

        <div class="save-bar ${isDirty ? 'is-dirty' : ''}" id="prof-save-bar">
          <span class="save-bar-status" id="prof-dirty-msg">
            ${isDirty ? `${ICONS.alertCircle}<span>Você tem alterações não salvas</span>` : `${ICONS.checkCircle}<span>Dados atualizados${p.updatedAt ? ` · ${fmtUpdatedAt(p.updatedAt)}` : ''}</span>`}
          </span>
          <div class="save-bar-actions">
            ${isDirty ? `<button type="button" class="btn2 btn-sm" id="btn-discard-profile">Descartar</button>` : ''}
            <button type="button" class="btn btn-sm" style="width:auto;min-width:168px" id="btn-save-profile">${ICONS.check}<span>Salvar alterações</span></button>
          </div>
        </div>
      </section>
    `;

    const themePreviewCard = (mode, title, desc, icon) => `
      <button type="button" class="theme-card ${themeMode === mode ? 'on' : ''}" data-theme-set="${mode}" aria-pressed="${themeMode === mode}">
        <div class="theme-swatch theme-swatch-${mode}" aria-hidden="true">
          <span class="swatch-bar"></span>
          <span class="swatch-dot"></span>
          <span class="swatch-line"></span>
        </div>
        <div class="theme-card-info">
          <span class="theme-card-title">${icon}<span>${title}</span></span>
          <span class="mut xs">${desc}</span>
        </div>
        <span class="theme-check" aria-hidden="true">${themeMode === mode ? ICONS.check : ''}</span>
      </button>
    `;

    const tabPrefsHTML = `
      <div class="desk-2col">
        <section class="card">
          <div class="form-section-head" style="margin-bottom:14px">
            <span class="form-section-ico">${ICONS.sliders}</span>
            <div>
              <h2>Aparência do aplicativo</h2>
              <p class="mut xs">Escolha o tema visual mais confortável para você</p>
            </div>
          </div>
          <div class="theme-cards" role="group" aria-label="Tema do aplicativo">
            ${themePreviewCard('auto', 'Automático', 'Segue o sistema', ICONS.auto)}
            ${themePreviewCard('dark', 'Escuro', 'Azul-marinho', ICONS.moon)}
            ${themePreviewCard('light', 'Claro', 'Branco suave', ICONS.sun)}
          </div>
        </section>

        <section class="card" id="notif-prefs-card">
          <div class="card-head">
            <div class="form-section-head">
              <span class="form-section-ico">${ICONS.bell}</span>
              <div>
                <h2>Notificações inteligentes</h2>
                <p class="mut xs">Lembretes automáticos antes de servir</p>
              </div>
            </div>
            <span class="pill ${notifPermMeta.cls}">${notifPermMeta.label}</span>
          </div>

          <div class="account-info-list" style="margin-bottom:12px">
            <div class="account-info-row">
              <div>
                <div class="account-info-title">Lembretes antes da escala</div>
                <div class="mut xs">Avisos no navegador quando houver culto próximo</div>
              </div>
              <button type="button" class="switch ${notifPrefs.enabled ? 'on' : ''}" id="toggle-notif" role="switch" aria-checked="${notifPrefs.enabled}" aria-label="Ativar lembretes"></button>
            </div>
          </div>

          <label for="notif-lead">Escalas — avisar com antecedência</label>
          <select id="notif-lead">
            <option value="24" ${notifPrefs.leadHours === 24 ? 'selected' : ''}>24 horas antes</option>
            <option value="48" ${notifPrefs.leadHours === 48 ? 'selected' : ''}>48 horas antes</option>
            <option value="168" ${notifPrefs.leadHours === 168 ? 'selected' : ''}>7 dias antes</option>
          </select>
          <label for="notif-mission-freq" style="margin-top:12px">Missões &amp; Desafios — frequência diária</label>
          <select id="notif-mission-freq">
            <option value="daily1" ${notifPrefs.missionFreq !== 'daily2' ? 'selected' : ''}>1 vez ao dia (todos os dias)</option>
            <option value="daily2" ${notifPrefs.missionFreq === 'daily2' ? 'selected' : ''}>2 vezes ao dia (todos os dias)</option>
          </select>
          ${notifSupported
            ? `<button type="button" class="btn2 btn-sm" style="margin-top:12px;width:100%" id="btn-test-notif">${ICONS.bell}<span>Enviar notificação de teste</span></button>`
            : `<p class="mut xs" style="margin:10px 0 0">Dica: no iPhone, adicione o app à Tela de Início para receber notificações no Safari/PWA.</p>`}
        </section>
      </div>
    `;

    const tabContaHTML = `
      <div class="desk-2col">
        <section class="card">
          <div class="form-section-head" style="margin-bottom:12px">
            <span class="form-section-ico">${ICONS.shield}</span>
            <div>
              <h2>Resumo da conta</h2>
              <p class="mut xs">Informações técnicas e status de proteção</p>
            </div>
          </div>
          <div class="account-info-list">
            <div class="account-info-row">
              <span class="mut">Identificador</span>
              <span class="account-mono">@${esc(p.id)}</span>
            </div>
            <div class="account-info-row">
              <span class="mut">Conta Google</span>
              <span class="pill ${p.googleEmail ? 'ok' : 'warn'}">${p.googleEmail ? `${ICONS.lock}<span>${esc(p.googleEmail)}</span>` : 'Não vinculada'}</span>
            </div>
            <div class="account-info-row">
              <span class="mut">Perfil de acesso</span>
              <span class="pill ${p.lider ? 'ac' : ''}">${p.lider ? 'Líder / Dev' : 'Voluntário'}</span>
            </div>
            <div class="account-info-row">
              <span class="mut">Proteção por senha</span>
              <span class="pill ${p.hasPassword ? 'ok' : 'warn'}">${p.hasPassword ? 'Ativada' : 'Sem senha'}</span>
            </div>
            <div class="account-info-row">
              <span class="mut">Última atualização</span>
              <span class="xs" style="font-weight:600;font-variant-numeric:tabular-nums">${esc(fmtUpdatedAt(p.updatedAt))}</span>
            </div>
          </div>
        </section>

        <section class="card">
          <div class="form-section-head" style="margin-bottom:12px">
            <span class="form-section-ico">${ICONS.lock}</span>
            <div>
              <h2>Senha & acesso</h2>
              <p class="mut xs">Gerencie a segurança de entrada no seu perfil</p>
            </div>
          </div>
          <div class="notice" style="margin-bottom:12px">${ICONS.lock}<span>${p.hasPassword ? 'Sua conta está protegida por senha (SHA-256).' : 'Defina uma senha para proteger o acesso ao seu perfil.'}</span></div>
          <button type="button" class="btn2" style="width:100%" id="btn-change-pw">${ICONS.lock}<span>${p.hasPassword ? 'Alterar ou remover senha' : 'Criar senha de acesso'}</span></button>
        </section>
      </div>

      <div class="desk-2col" style="margin-top:14px">
        <section class="card">
          <div class="card-head">
            <div class="form-section-head">
              <span class="form-section-ico">${ICONS.database}</span>
              <div>
                <h2>Nuvem & backup local</h2>
                <p class="mut xs">Sincronização Supabase e cópia de segurança JSON</p>
              </div>
            </div>
            <span class="pill ${sbConfigured ? 'ok' : 'warn'}">${sbConfigured ? 'Conectado' : 'Modo local'}</span>
          </div>
          <p class="mut xs" style="margin:0 0 12px">${sbConfigured ? `Sincronização ativa.${lastSyncStatus ? ' ' + esc(lastSyncStatus) : ''}` : 'Para ativar a nuvem, execute "supabase-schema.sql" no SQL Editor do Supabase e preencha "supabase-config.js".'}</p>
          ${sbConfigured ? `<div class="btn-row" style="margin-bottom:10px"><button type="button" class="btn2 btn-sm" id="btn-sb-push">${ICONS.cloud}<span>Enviar nuvem</span></button><button type="button" class="btn2 btn-sm" id="btn-sb-pull">${ICONS.download}<span>Buscar nuvem</span></button></div>` : ''}
          <div class="btn-row">
            <button type="button" class="btn2 btn-sm" id="btn-export">${ICONS.download}<span>Exportar JSON</span></button>
            <button type="button" class="btn2 btn-sm" id="btn-import">${ICONS.upload}<span>Importar JSON</span></button>
          </div>
          <input type="file" accept=".json,application/json" id="import-file" class="file-input-hidden" />
        </section>

        <section class="card">
          <div class="form-section-head" style="margin-bottom:12px">
            <span class="form-section-ico">${ICONS.logout}</span>
            <div>
              <h2>Sessão</h2>
              <p class="mut xs">Troque de integrante neste dispositivo</p>
            </div>
          </div>
          <div class="stack-gap">
            <button type="button" class="btn2" style="width:100%" id="sair">${ICONS.logout}<span>${googleUser ? 'Sair da conta Google' : 'Trocar de pessoa'}</span></button>
          </div>
        </section>
      </div>
    `;

    return `
      <div class="view profile-view">
        <div class="page-head">
          <div>
            <h1>Minha conta</h1>
            <p class="mut xs" style="margin:2px 0 0">Organize seus dados pessoais, preferências e segurança</p>
          </div>
          <span class="date-chip">v${APP_VERSION}</span>
        </div>

        <section class="card profile-banner">
          <div class="profile-cover" aria-hidden="true"></div>
          <div class="profile-banner-body">
            <div class="profile-top-row">
              <div class="profile-avatar-wrap">
                ${av(p, 84)}
                <button type="button" class="avatar-fab" id="btn-upload-avatar" aria-label="Trocar foto de perfil" title="Trocar foto">${ICONS.camera}</button>
                <input type="file" id="avatar-file-input" accept="image/*" class="file-input-hidden" />
              </div>
              <div class="profile-identity">
                <div class="row wrap" style="gap:8px;align-items:center">
                  <strong class="profile-name">${esc(p.displayName)}</strong>
                  <span class="pill ${p.lider ? 'ac' : 'ok'}">${ICONS.award}<span>${p.lider ? 'Líder / Dev' : 'Mídia'}</span></span>
                </div>
                <div class="mut profile-sub">${p.apelido ? `@${esc(p.id)} · "${esc(p.apelido)}"` : `@${esc(p.id)} · Ministério de Mídias Sociais`}</div>
                ${p.bio ? `<p class="profile-bio">${esc(p.bio)}</p>` : ''}
                ${metaChips.length ? `<div class="profile-meta-chips">${metaChips.join('')}</div>` : ''}
                ${p.photo ? `<button type="button" class="link-btn danger" style="margin-top:8px" id="btn-remove-avatar">Remover foto atual</button>` : ''}
              </div>
            </div>

            <div class="profile-kpi-strip">
              <div class="profile-kpi"><b>${served}</b><span class="mut xs">Confirmadas</span></div>
              <div class="profile-kpi"><b>${upcoming}</b><span class="mut xs">Próximas</span></div>
              <div class="profile-kpi"><b>${songsSuggested}</b><span class="mut xs">Músicas</span></div>
              <div class="profile-kpi"><b>${confirmRate}%</b><span class="mut xs">Presença</span></div>
            </div>

            <div class="profile-completeness">
              <div class="row sp" style="gap:8px">
                <span class="xs" style="font-weight:600">Perfil ${p.completeness.pct}% completo</span>
                <span class="mut xs">${p.completeness.missing.length ? `Falta: ${esc(p.completeness.missing.slice(0, 3).join(', '))}` : 'Tudo preenchido!'}</span>
              </div>
              <div class="progress-track" role="progressbar" aria-valuenow="${p.completeness.pct}" aria-valuemin="0" aria-valuemax="100">
                <div class="progress-fill" style="width:${p.completeness.pct}%"></div>
              </div>
            </div>
          </div>
        </section>

        <div class="profile-tabs" role="tablist" aria-label="Seções da conta">
          <button type="button" role="tab" aria-selected="${activeTab === 'dados'}" class="profile-tab ${activeTab === 'dados' ? 'on' : ''}" data-prof-tab="dados">
            ${ICONS.user}<span>Dados pessoais</span>${isDirty ? '<span class="dirty-dot" title="Alterações não salvas"></span>' : ''}
          </button>
          <button type="button" role="tab" aria-selected="${activeTab === 'cracha'}" class="profile-tab ${activeTab === 'cracha' ? 'on' : ''}" data-prof-tab="cracha">
            ${ICONS.award}<span>Crachá</span>
          </button>
          <button type="button" role="tab" aria-selected="${activeTab === 'prefs'}" class="profile-tab ${activeTab === 'prefs' ? 'on' : ''}" data-prof-tab="prefs">
            ${ICONS.sliders}<span>Preferências</span>
          </button>
          <button type="button" role="tab" aria-selected="${activeTab === 'conta'}" class="profile-tab ${activeTab === 'conta' ? 'on' : ''}" data-prof-tab="conta">
            ${ICONS.shield}<span>Conta & segurança</span>
          </button>
        </div>

        <div class="profile-tab-panel">
          ${activeTab === 'dados' ? tabDadosHTML : activeTab === 'cracha' ? badgeTabSectionHTML(p.id) : activeTab === 'prefs' ? tabPrefsHTML : tabContaHTML}
        </div>
      </div>
    `;
  }

  function googleAuthStrict() {
    return true;
  }

  function getLinkedGoogleEmail(memberId) {
    const prof = S.profiles && S.profiles[memberId];
    return prof && prof.googleEmail ? String(prof.googleEmail).trim().toLowerCase() : '';
  }

  function findProfileByGoogleEmail(email) {
    const target = String(email || '').trim().toLowerCase();
    if (!target) return null;
    for (const bp of getPeople()) {
      if (getLinkedGoogleEmail(bp.id) === target) return bp.id;
    }
    return null;
  }

  function getUnlockedPeople() {
    return getPeople().filter((bp) => !getLinkedGoogleEmail(bp.id));
  }

  function isOAuthCallbackUrl() {
    try {
      const url = new URL(window.location.href);
      return Boolean(
        url.searchParams.has('code') ||
        url.searchParams.has('error_description') ||
        url.hash.includes('access_token=') ||
        url.hash.includes('refresh_token=')
      );
    } catch (_) {
      return false;
    }
  }

  function clearOAuthUrlParams() {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('code') || url.searchParams.has('state') || url.searchParams.has('error') || url.searchParams.has('error_description') || url.hash.includes('access_token=')) {
        window.history.replaceState({}, document.title, url.origin + url.pathname);
      }
    } catch (_) {}
  }

  async function applyGoogleSession(user) {
    googleUser = user || null;
    pendingClaimId = null;
    googleAuthError = '';
    if (!googleUser) {
      if (googleAuthStrict()) {
        me = null;
        storageRemove(localStorage, SESSION_KEY);
        storageRemove(sessionStorage, SESSION_KEY);
      }
      render();
      return;
    }

    // Antes de decidir se o perfil está livre ou travado, busca o estado mais recente na nuvem
    if (cloudReady()) {
      googleAuthChecking = true;
      render();
      try { await syncNow(); } catch (_) {}
      googleAuthChecking = false;
    }

    const matchedId = findProfileByGoogleEmail(googleUser.email);
    if (matchedId) {
      const prof = ensureProfile(matchedId);
      let changed = false;
      if (!prof.googleName && googleUser.name) { prof.googleName = googleUser.name; changed = true; }
      if (!prof.googleUid && googleUser.id) { prof.googleUid = googleUser.id; changed = true; }
      if (changed) { prof.updatedAt = Date.now(); save(); }
      clearOAuthUrlParams();
      entrar(matchedId);
      return;
    }

    // Primeiro acesso deste Gmail: força a tela de escolha de perfil
    me = null;
    pendingLoginId = null;
    showLegacyPicker = false;
    clearOAuthUrlParams();
    render();
  }

  let googleApplyInFlight = false;
  async function initGoogleAuth() {
    if (!window.SUPABASE_AUTH || !window.SUPABASE_AUTH.isAvailable()) {
      googleAuthError = 'Módulo de autenticação (supabase-config.js) não carregou. Recarregue a página.';
      render();
      return;
    }

    // Lê eventual erro retornado pelo Google / Supabase na URL antes de limpar
    const urlOAuthErr = (typeof window.SUPABASE_AUTH.readOAuthErrorFromUrl === 'function')
      ? window.SUPABASE_AUTH.readOAuthErrorFromUrl()
      : '';
    if (urlOAuthErr) {
      googleAuthError = `Erro no login Google: ${urlOAuthErr}`;
      clearOAuthUrlParams();
      render();
    }

    const safeApplySession = async (user) => {
      if (googleApplyInFlight) return;
      googleApplyInFlight = true;
      try {
        await applyGoogleSession(user);
      } finally {
        googleApplyInFlight = false;
      }
    };

    // Registra o listener ANTES de getSession() para não perder SIGNED_IN do PKCE
    window.SUPABASE_AUTH.onAuthStateChange((event, _session, user) => {
      if (event === 'SIGNED_IN' && user) {
        if (!googleUser || googleUser.email !== user.email) {
          safeApplySession(user);
        }
      } else if (event === 'SIGNED_OUT') {
        googleUser = null;
        pendingClaimId = null;
        me = null;
        storageRemove(localStorage, SESSION_KEY);
        storageRemove(sessionStorage, SESSION_KEY);
        render();
      }
    });

    const hadCallback = isOAuthCallbackUrl();
    if (hadCallback) {
      googleAuthChecking = true;
      render();
    }
    try {
      const res = await window.SUPABASE_AUTH.getSession();
      if (res.ok && res.user) {
        await safeApplySession(res.user);
      } else if (res.ok && !res.user && googleAuthStrict() && me) {
        me = null;
        storageRemove(localStorage, SESSION_KEY);
        storageRemove(sessionStorage, SESSION_KEY);
      }
    } finally {
      googleAuthChecking = false;
      render();
    }
  }

  async function confirmClaimProfile(targetId) {
    if (!googleUser || !targetId) return;
    const confirmBtn = document.getElementById('btn-claim-confirm');
    const errEl = document.getElementById('claim-err');
    if (confirmBtn) confirmBtn.disabled = true;
    if (errEl) errEl.textContent = '';

    // Sincroniza antes de travar para evitar dois membros clicarem no mesmo perfil ao mesmo tempo
    if (cloudReady()) {
      await syncNow();
    }

    const existingOwner = findProfileByGoogleEmail(googleUser.email);
    if (existingOwner && existingOwner !== targetId) {
      pendingClaimId = null;
      if (confirmBtn) confirmBtn.disabled = false;
      showToast(`Este Google já está vinculado ao perfil ${P(existingOwner).nome}.`, { type: 'ok' });
      entrar(existingOwner);
      return;
    }

    const alreadyLinked = getLinkedGoogleEmail(targetId);
    if (alreadyLinked && alreadyLinked !== googleUser.email) {
      pendingClaimId = null;
      if (confirmBtn) confirmBtn.disabled = false;
      googleAuthError = 'Este perfil acabou de ser vinculado por outra pessoa. Escolha outro nome livre.';
      render();
      return;
    }

    const prof = ensureProfile(targetId);
    prof.googleEmail = googleUser.email;
    prof.googleName = googleUser.name || '';
    prof.googleUid = googleUser.id || '';
    prof.googleLinkedAt = Date.now();
    if (!prof.email) prof.email = googleUser.email;
    prof.updatedAt = Date.now();

    save();
    let syncOk = true;
    if (cloudReady()) {
      const sRes = await syncNow(true);
      syncOk = Boolean(sRes && sRes.ok);
    }

    pendingClaimId = null;
    if (syncOk) {
      showToast(`Perfil ${P(targetId).nome} vinculado ao seu Google!`, { type: 'ok' });
    } else {
      showToast(`Vínculo salvo localmente para ${P(targetId).nome}, mas a nuvem não respondeu agora. Sincronize em breve.`, { type: 'err', duration: 4800 });
    }
    entrar(targetId);
  }

  function openLeaderUnlockGoogleModal(memberId) {
    if (!isLeaderActive()) return;
    const p = P(memberId);
    if (!p.googleEmail) return;
    openModal({
      title: `Destravar e-mail de ${p.nome}?`,
      bodyHTML: `
        <p style="margin:0 0 8px">O vínculo com <strong>${esc(p.googleEmail)}</strong> será removido.</p>
        <p class="mut" style="margin:0">O perfil <strong>${esc(p.nome)}</strong> voltará a aparecer como livre na tela de 1º acesso para que a pessoa possa vincular a conta Google correta.</p>
      `,
      footerHTML: `
        <button type="button" class="btn btn-danger" id="ld-unlock-g-confirm">${ICONS.unlock}<span>Sim, destravar e-mail</span></button>
        <button type="button" class="btn2" id="ld-unlock-g-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('ld-unlock-g-cancel').onclick = closeModal;
        document.getElementById('ld-unlock-g-confirm').onclick = async () => {
          const prof = ensureProfile(memberId);
          prof.googleEmail = '';
          prof.googleName = '';
          prof.googleUid = '';
          prof.googleLinkedAt = 0;
          prof.updatedAt = Date.now();
          save();
          let syncOk = true;
          if (cloudReady()) {
            const sRes = await syncNow(true);
            syncOk = Boolean(sRes && sRes.ok);
          }
          closeModal();
          render({ keepScroll: window.scrollY });
          if (syncOk) {
            showToast(`E-mail de ${p.nome} destravado! Perfil liberado para novo vínculo.`, { type: 'ok' });
          } else {
            showToast(`E-mail de ${p.nome} destravado localmente. Falha ao sincronizar com o Supabase.`, { type: 'err', duration: 4800 });
          }
        };
      }
    });
  }

  function loginView() {
    if (pendingLoginId) {
      const p = P(pendingLoginId);
      return `
        <div class="view">
          <div class="login-head">${av(p, 68)}<h1 style="margin-top:14px">${esc(p.displayName)}</h1><p class="mut" style="margin:0">${esc(p.lider ? 'Acesso do líder' : 'Perfil protegido por senha')}</p></div>
          <section class="card">
            <label for="pw" style="margin-top:0">Senha</label>
            <div class="pw-wrap"><input type="${pwVisible ? 'text' : 'password'}" id="pw" autocomplete="current-password" placeholder="Digite sua senha" /><button type="button" class="pw-toggle" id="pw-eye" aria-label="${pwVisible ? 'Ocultar senha' : 'Mostrar senha'}">${pwVisible ? ICONS.eyeOff : ICONS.eye}</button></div>
            <div class="err" id="err">${esc(err)}</div>
            <button type="button" class="btn" id="entrar">Entrar</button>
            <button type="button" class="btn2" style="width:100%;margin-top:10px" id="voltar">${ICONS.back}<span>Voltar</span></button>
          </section>
        </div>
      `;
    }
    // Estado de carregamento inicial do OAuth / sincronização
    if (googleAuthChecking) {
      return `
        <div class="view">
          <div class="login-head">
            <img src="./icon.svg" data-fallback-src="./icon-192.png" alt="Escalas da Mídia" class="login-logo" />
            <h1>Escalas da Mídia<span class="brand-dot">.</span></h1>
          </div>
          <section class="card google-login-card" style="text-align:center">
            <div class="google-spinner" aria-hidden="true"></div>
            <p style="margin:12px 0 4px;font-weight:600">Verificando sua conta Google...</p>
            <p class="mut xs" style="margin:0">Aguarde um instante enquanto sincronizamos seu perfil.</p>
          </section>
        </div>
      `;
    }

    // 1º acesso com Google autenticado: escolha única de perfil com confirmação e trava
    if (googleUser) {
      const userChipHTML = `
        <div class="google-user-chip">
          ${googleUser.avatar
            ? `<img src="${esc(googleUser.avatar)}" alt="${esc(googleUser.name)}" class="google-user-avatar" referrerpolicy="no-referrer" />`
            : `<span class="google-user-avatar fallback">${esc((googleUser.name || googleUser.email || '?')[0].toUpperCase())}</span>`}
          <div class="google-user-info">
            <strong>${esc(googleUser.name)}</strong>
            <span class="mut xs">${esc(googleUser.email)}</span>
          </div>
          <button type="button" class="btn2 btn-sm" id="btn-google-signout">${ICONS.logout}<span>Sair</span></button>
        </div>
      `;

      // Etapa de confirmação anti-erro antes de travar
      if (pendingClaimId) {
        const targetP = P(pendingClaimId);
        return `
          <div class="view">
            <div class="login-head">
              <img src="./icon.svg" data-fallback-src="./icon-192.png" alt="Escalas da Mídia" class="login-logo" />
              <h1>Confirmar seu perfil</h1>
              <p class="mut" style="margin:0">Confira antes de travar o vínculo</p>
            </div>
            ${userChipHTML}
            <section class="card google-claim-confirm">
              <div class="google-claim-preview">
                ${av(targetP, 64)}
                <div class="google-claim-meta">
                  <strong>${esc(targetP.displayName)}</strong>
                  <span class="mut xs">${esc(getDeptName())}</span>
                </div>
              </div>
              <div class="notice notice-holiday" style="margin-top:14px">
                ${ICONS.lock}
                <span>Vincular <strong>${esc(googleUser.email)}</strong> ao perfil <strong>${esc(targetP.nome)}</strong>? Depois de confirmar, este perfil ficará travado e <strong>apenas o líder</strong> poderá destravar.</span>
              </div>
              <div class="err" id="claim-err"></div>
              <button type="button" class="btn" id="btn-claim-confirm" style="margin-top:12px">${ICONS.check}<span>Confirmar e entrar</span></button>
              <button type="button" class="btn2" id="btn-claim-back" style="width:100%;margin-top:8px">${ICONS.back}<span>Voltar para a lista</span></button>
            </section>
          </div>
        `;
      }

      const unlocked = getUnlockedPeople();
      if (!unlocked.length) {
        return `
          <div class="view">
            <div class="login-head">
              <img src="./icon.svg" data-fallback-src="./icon-192.png" alt="Escalas da Mídia" class="login-logo" />
              <h1>Escalas da Mídia<span class="brand-dot">.</span></h1>
            </div>
            ${userChipHTML}
            <section class="card google-empty-box">
              <span class="google-lock-circle">${ICONS.lock}</span>
              <h2 style="margin:10px 0 6px">Todos os perfis estão travados</h2>
              <p class="mut" style="margin:0 0 14px">Não há nenhum perfil livre para vincular ao e-mail <strong>${esc(googleUser.email)}</strong>. Peça ao líder para destravar ou cadastrar o seu perfil.</p>
              <button type="button" class="btn2" id="btn-google-signout-alt" style="width:100%">${ICONS.logout}<span>Sair desta conta Google</span></button>
            </section>
          </div>
        `;
      }

      return `
        <div class="view">
          <div class="login-head">
            <img src="./icon.svg" data-fallback-src="./icon-192.png" alt="Escalas da Mídia" class="login-logo" />
            <h1>Qual desses perfis é o seu?</h1>
            <p class="mut" style="margin:0">Escolha seu nome uma única vez para vincular seu Gmail</p>
          </div>
          ${userChipHTML}
          ${googleAuthError ? `<div class="warning-banner" style="margin-bottom:12px">${ICONS.alertCircle}<span>${esc(googleAuthError)}</span></div>` : ''}
          <div class="who">
            ${unlocked.map((bp) => {
              const p = P(bp.id);
              return `<button type="button" data-claim-pick="${esc(p.id)}">${av(p, 46)}<span class="who-meta"><b>${esc(p.displayName)}</b>${p.sub ? `<br><span class="mut xs">${esc(p.sub)}</span>` : '<br><span class="mut xs">Disponível para vínculo</span>'}</span><span class="pill ac">Vincular</span></button>`;
            }).join('')}
          </div>
          <p class="mut xs" style="text-align:center;margin-top:16px">Perfis já vinculados não aparecem aqui para evitar cliques errados. Somente o líder pode destravar um perfil.</p>
        </div>
      `;
    }

    // Tela principal de Login com Google (única forma de acesso)
    return `
      <div class="view">
        <div class="login-head">
          <img src="./icon.svg" data-fallback-src="./icon-192.png" alt="Escalas da Mídia" class="login-logo" />
          <h1>Escalas da Mídia<span class="brand-dot">.</span></h1>
          <p class="mut" style="margin:0">${esc(getDeptName())} · Entre com sua conta Google para acessar</p>
        </div>

        <section class="card google-login-card">
          <div class="google-login-badge">${ICONS.shield}<span>Acesso seguro e vinculado ao seu perfil</span></div>
          <button type="button" class="btn-google" id="btn-google-login" ${googleAuthBusy ? 'disabled' : ''}>
            ${ICONS.googleG}
            <span>${googleAuthBusy ? 'Abrindo Google...' : 'Entrar com Google'}</span>
          </button>
          ${googleAuthError ? `<div class="warning-banner" style="margin-top:12px">${ICONS.alertCircle}<span>${esc(googleAuthError)}</span></div>` : ''}
          <p class="mut xs" style="margin:12px 0 0;text-align:center">No primeiro acesso você escolhe seu perfil uma única vez. Depois ele fica salvo e travado na sua conta Google.</p>

        </section>
      </div>
    `;
  }

  function renderNavigationShell(meUser) {
    const badges = getNavBadges();
    const pageMeta = {
      home: { label: 'Início', icon: ICONS.home },
      agenda: { label: 'Agenda 2026–2027', icon: ICONS.agenda },
      missoes: { label: 'Missões & Desafios', icon: ICONS.target },
      chat: { label: 'Chat da equipe', icon: ICONS.chat },
      atalhos: { label: 'Atalhos', icon: ICONS.grid },
      perfil: { label: 'Meu perfil', icon: ICONS.perfil },
      lider: { label: 'Área do Líder', icon: ICONS.shield }
    };
    const current = pageMeta[tab] || pageMeta.home;

    const mainItems = [
      { key: 'home', label: 'Início', icon: ICONS.home, badge: badges.home, badgeTone: 'ac' },
      { key: 'agenda', label: 'Agenda', icon: ICONS.agenda, badge: badges.agenda, badgeTone: 'soft' },
      { key: 'missoes', label: 'Missões', icon: ICONS.target, badge: badges.missoes, badgeTone: 'ac' },
      { key: 'chat', label: 'Chat da equipe', icon: ICONS.chat, badge: badges.chat, badgeTone: 'soft' },
      { key: 'atalhos', label: 'Atalhos', icon: ICONS.grid, badge: 0, badgeTone: 'soft' }
    ];
    const accountItems = [
      { key: 'perfil', label: 'Meu perfil', icon: ICONS.perfil, badge: 0, badgeTone: 'soft' }
    ];
    const leaderItems = isLeaderActive()
      ? [{ key: 'lider', label: 'Área do Líder', icon: ICONS.shield, badge: badges.lider, badgeTone: 'ac' }]
      : [];

    const renderNavButton = (item) => {
      const isOn = tab === item.key;
      const badgeHTML = item.badge > 0
        ? `<span class="nav-badge ${item.badgeTone}">${item.badge > 99 ? '99+' : item.badge}</span>`
        : '';
      return `
        <button type="button" class="nav-item ${isOn ? 'on' : ''}" data-tab="${item.key}" data-tooltip="${esc(item.label)}" title="${esc(item.label)}" ${isOn ? 'aria-current="page"' : ''}>
          <span class="nav-ico">${item.icon}</span>
          <span class="nav-label">${esc(item.label)}</span>
          ${badgeHTML}
        </button>
      `;
    };

    const mobileTabs = [
      ['home', 'Início', ICONS.home, badges.home],
      ['agenda', 'Agenda', ICONS.agenda, 0],
      ['missoes', 'Missões', ICONS.target, badges.missoes],
      ['chat', 'Chat', ICONS.chat, 0],
      ['perfil', 'Perfil', ICONS.perfil, 0]
    ];

    const themeBtn = (mode, label, icon) =>
      `<button type="button" class="sidebar-theme-btn ${themeMode === mode ? 'on' : ''}" data-theme-set="${mode}" title="Tema ${label}" aria-label="Tema ${label}">${icon}</button>`;

    return `
      <header class="mobile-topbar" aria-label="Barra superior">
        <button type="button" class="topbar-menu-btn" id="btn-open-drawer" aria-label="Abrir menu lateral" aria-controls="app-sidebar" aria-expanded="${drawerOpen}">
          ${ICONS.menu}
          ${(badges.home > 0 || badges.lider > 0) ? '<span class="topbar-dot" aria-hidden="true"></span>' : ''}
        </button>
        <div class="topbar-title-wrap">
          <span class="topbar-brand-eyebrow">Escalas da Mídia<span class="brand-dot">.</span></span>
          <strong class="topbar-page-title">${esc(current.label)}</strong>
        </div>
        <div class="topbar-right-actions">
          ${renderNoticesBellBtn({ compact: true })}
          <button type="button" class="topbar-avatar-btn" data-tab="perfil" aria-label="Abrir meu perfil">
            ${av(meUser, 34)}
            <span class="topbar-presence" aria-hidden="true"></span>
          </button>
        </div>
      </header>

      <div class="drawer-backdrop ${drawerOpen ? 'open' : ''}" id="drawer-backdrop" aria-hidden="true"></div>

      <aside class="sidebar" id="app-sidebar" aria-label="Menu lateral de navegação">
        <div class="sidebar-head">
          <button type="button" class="sidebar-brand" data-tab="home" aria-label="Ir para o início">
            <img src="./icon.svg" data-fallback-src="./icon-192.png" alt="Logo Escalas da Mídia" />
            <div class="sidebar-brand-text">
              <strong>Escalas da Mídia<span class="brand-dot">.</span></strong>
              <span>Igreja · 2026–2027</span>
            </div>
          </button>
          <button type="button" class="sidebar-collapse-btn" id="btn-collapse-sidebar" aria-label="${sidebarCollapsed ? 'Expandir menu lateral' : 'Recolher menu lateral'}" title="${sidebarCollapsed ? 'Expandir menu' : 'Recolher menu'}">
            ${sidebarCollapsed ? ICONS.panelLeftOpen : ICONS.panelLeftClose}
          </button>
          <button type="button" class="sidebar-close-btn" id="btn-close-drawer" aria-label="Fechar menu lateral">
            ${ICONS.x}
          </button>
        </div>

        <nav class="sidebar-nav" aria-label="Navegação principal">
          <div class="nav-group">
            <div class="nav-section-label">Principal</div>
            ${mainItems.map(renderNavButton).join('')}
          </div>
          <div class="nav-group">
            <div class="nav-section-label">Conta</div>
            ${accountItems.map(renderNavButton).join('')}
          </div>
          ${leaderItems.length ? `
          <div class="nav-group nav-group-leader">
            <div class="nav-section-label">Gestão · Exclusivo</div>
            ${leaderItems.map(renderNavButton).join('')}
          </div>` : ''}
        </nav>

        <div class="sidebar-footer">
          <div class="sidebar-theme-row" role="group" aria-label="Alternar tema">
            <span class="sidebar-theme-label">Tema</span>
            <div class="sidebar-theme-btns">
              ${themeBtn('auto', 'Automático', ICONS.auto)}
              ${themeBtn('dark', 'Escuro', ICONS.moon)}
              ${themeBtn('light', 'Claro', ICONS.sun)}
            </div>
          </div>

          <div class="sidebar-user">
            <button type="button" class="sidebar-user-main" data-tab="perfil" title="Abrir meu perfil">
              ${av(meUser, 36)}
              <div class="sidebar-user-info">
                <div class="sidebar-user-name">${esc(meUser.displayName)}</div>
                <div class="sidebar-user-role">${meUser.lider ? 'Líder / Dev' : 'Voluntário'}</div>
              </div>
            </button>
            <button type="button" class="sidebar-logout-btn" id="sidebar-sair" aria-label="${googleUser ? 'Sair da conta Google' : 'Trocar de pessoa'}" title="${googleUser ? 'Sair da conta Google' : 'Trocar de pessoa'}">
              ${ICONS.logout}
            </button>
          </div>
        </div>
      </aside>

      <nav class="tabs-mobile liquid-glass-nav" id="bottom-nav" aria-label="Navegação rápida">
        ${mobileTabs.map(([k, label, icon, badge]) => `
          <button type="button" data-tab="${k}" class="lg-nav-btn ${tab === k ? 'on' : ''}" ${tab === k ? 'aria-current="page"' : ''}>
            <span class="tab-ico-wrap">
              ${icon}
              ${badge > 0 ? `<span class="tab-dot-badge">${badge > 9 ? '9+' : badge}</span>` : ''}
            </span>
            <span class="lg-nav-label">${label}</span>
          </button>
        `).join('')}
      </nav>
    `;
  }

  function syncBottomNavHeight() {
    const nav = document.getElementById('bottom-nav');
    if (!nav || window.getComputedStyle(nav).display === 'none') {
      document.documentElement.style.setProperty('--bottom-nav-clearance', '0px');
      return;
    }
    const rect = nav.getBoundingClientRect();
    const clearance = Math.ceil(window.innerHeight - rect.top + 18);
    document.documentElement.style.setProperty('--bottom-nav-clearance', `${Math.max(88, clearance)}px`);
  }

  function render(opts) {
    const app = document.getElementById('app');
    if (!app) return;
    if (!me) {
      drawerOpen = false;
      applySidebarClasses();
      app.classList.add('is-login');
      app.innerHTML = loginView();
      bind();
      return;
    }
    app.classList.remove('is-login');
    applySidebarClasses();
    if (tab === 'lider' && !isLeaderActive()) tab = 'home';
    const views = { home: homeView, agenda: agendaView, missoes: missoesView, chat: chatView, atalhos: atalhosView, perfil: perfilView, lider: liderView };
    const body = (views[tab] || homeView)();
    const meUser = P(me);
    const prevProfScroll = (document.querySelector('.profile-tabs') || {}).scrollLeft || 0;
    const prevLdrScroll = (document.querySelector('.leader-tabs') || {}).scrollLeft || 0;
    app.innerHTML = renderNavigationShell(meUser) + `<main id="main-content" class="app-main" tabindex="-1">${body}</main>`;
    const nextProf = document.querySelector('.profile-tabs');
    if (nextProf && prevProfScroll) nextProf.scrollLeft = prevProfScroll;
    const nextLdr = document.querySelector('.leader-tabs');
    if (nextLdr && prevLdrScroll) nextLdr.scrollLeft = prevLdrScroll;
    bind();
    window.requestAnimationFrame(syncBottomNavHeight);
    if (opts && typeof opts.keepScroll === 'number') window.scrollTo(0, opts.keepScroll);
  }

  function resetProfileDraft() {
    profileUI.draft = null;
    profileUI.emojiOpen = false;
    profileUI.availDraftDates = null;
    profileUI.availDraftWeekdays = null;
    profileUI.availDraftOwner = null;
  }

  function getProfileDraft(p) {
    if (!profileUI.draft || profileUI.draft.id !== p.id) {
      profileUI.draft = {
        id: p.id,
        nome: p.nome,
        emoji: p.emoji,
        apelido: p.apelido,
        bio: p.bio,
        telefone: p.telefone,
        email: p.email,
        aniversario: p.aniversario,
        funcoesFav: p.funcoesFav.slice(),
        disponibilidade: p.disponibilidade
      };
    }
    return profileUI.draft;
  }

  function isProfileDraftDirty(p) {
    const d = profileUI.draft;
    if (!d || d.id !== p.id) return false;
    const normRoles = (arr) => Array.from(new Set(arr || [])).sort().join('|');
    return (
      d.nome.trim() !== p.nome ||
      d.emoji.trim() !== p.emoji ||
      d.apelido.trim() !== p.apelido ||
      d.bio.trim() !== p.bio ||
      formatPhoneBR(d.telefone) !== p.telefone ||
      d.email.trim() !== p.email ||
      d.aniversario !== p.aniversario ||
      d.disponibilidade !== p.disponibilidade ||
      normRoles(d.funcoesFav) !== normRoles(p.funcoesFav)
    );
  }

  function go(nextTab) {
    if (nextTab === 'lider' && !isLeaderActive()) {
      showToast('Acesso restrito ao líder (Luan).', { type: 'err' });
      return;
    }
    const curMsg = document.getElementById('msg');
    if (curMsg && tab === 'chat') chatUI.draft = curMsg.value;
    tab = nextTab; err = '';
    if (nextTab !== 'lider') editingId = null;
    if (nextTab !== 'chat') chatUI.emojiOpen = false;
    if (nextTab !== 'perfil') resetProfileDraft();
    setDrawerOpen(false);
    render();
    if (nextTab === 'chat') {
      window.requestAnimationFrame(() => window.scrollTo(0, document.body.scrollHeight));
    } else {
      window.scrollTo(0, 0);
    }
  }

  function entrar(id) {
    me = id; tab = 'home'; err = ''; pendingLoginId = null; pwVisible = false; drawerOpen = false;
    resetProfileDraft();
    profileUI.tab = 'dados';
    storageSet(localStorage, SESSION_KEY, id);
    storageRemove(sessionStorage, SESSION_KEY);
    render(); window.scrollTo(0, 0);
    checkAndFireBrowserNotifications();
  }

  async function logout() {
    const hadGoogle = Boolean(googleUser);
    googleUser = null;
    pendingClaimId = null;
    showLegacyPicker = false;
    me = null; pendingLoginId = null; editingId = null; err = ''; chatUI.emojiOpen = false;
    resetProfileDraft();
    profileUI.tab = 'dados';
    clearTimeout(syncTimer);
    syncTimer = null;
    syncRenderPending = false;
    try { closeModal(); } catch (_) {}
    setDrawerOpen(false);
    storageRemove(localStorage, SESSION_KEY);
    storageRemove(sessionStorage, SESSION_KEY);
    if (hadGoogle && window.SUPABASE_AUTH && window.SUPABASE_AUTH.isAvailable()) {
      try { await window.SUPABASE_AUTH.signOut(); } catch (_) {}
    }
    render(); window.scrollTo(0, 0);
  }

  function syncDraftFieldsFromDOM() {
    const fd = document.getElementById('f-date');
    const fs = document.getElementById('f-start');
    const fe = document.getElementById('f-end');
    const ft = document.getElementById('f-time');
    const fc = document.getElementById('f-culto');
    if (fd) creatorState.draftDate = fd.value;
    if (fs) creatorState.draftStart = fs.value;
    if (fe) creatorState.draftEnd = fe.value;
    if (ft) creatorState.draftTime = ft.value;
    if (fc) creatorState.draftCulto = fc.value;
    const ftx = document.getElementById('f-scale-text');
    if (ftx) creatorState.textDraft = ftx.value;
    creatorState.draftDept = getDeptName();
  }


  /* =========================================================
     ÁREA DO LÍDER v4.1.0 — Acesso Exclusivo (Luan)
     Gestão centralizada de Escalas, Equipe, Funções, Ranking e Org
     ========================================================= */

  function countRoleUsage(roleName) {
    let total = 0;
    let future = 0;
    const today = hoje();
    for (const e of S.escalas) {
      for (const a of (e.assign || [])) {
        if (a.role === roleName) {
          total += 1;
          if (e.date >= today) future += 1;
        }
      }
    }
    return { total, future };
  }

  function countMemberStats(userId) {
    const today = hoje();
    let future = 0;
    let confirmed = 0;
    let total = 0;
    for (const e of S.escalas) {
      for (const a of (e.assign || [])) {
        if (a.who !== userId) continue;
        total += 1;
        if (e.date >= today && a.status !== 'no') future += 1;
        if (e.date < today && a.status === 'ok') confirmed += 1;
      }
    }
    return { total, future, confirmed };
  }

  function openMemberEditModal(memberId) {
    if (!isLeaderActive()) return;
    const target = getPeople().find((m) => m.id === memberId);
    if (!target) return;
    let chosenColor = target.cor || MEMBER_COLORS[0];

    openModal({
      title: `Editar membro · ${target.nome}`,
      bodyHTML: `
        <label for="ld-edit-m-name" style="margin-top:0">Nome *</label>
        <input id="ld-edit-m-name" maxlength="40" value="${esc(target.nome)}" placeholder="Nome do integrante" />
        <label for="ld-edit-m-sub">Subtítulo / descrição (opcional)</label>
        <input id="ld-edit-m-sub" maxlength="60" value="${esc(target.sub || '')}" placeholder="Ex.: Equipe de câmera" />
        <label>Cor do avatar</label>
        <div class="ldr-color-grid" id="ld-edit-color-grid">
          ${MEMBER_COLORS.map((c) => `<button type="button" class="ldr-color-swatch ${chosenColor.toLowerCase() === c.toLowerCase() ? 'on' : ''}" data-pick-mcolor="${c}" style="background:${c}" aria-label="Cor ${c}"></button>`).join('')}
        </div>
        <div class="err" id="ld-edit-m-err"></div>
      `,
      footerHTML: `
        <button type="button" class="btn" id="ld-edit-m-save">${ICONS.check}<span>Salvar membro</span></button>
        <button type="button" class="btn2" id="ld-edit-m-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('ld-edit-m-cancel').onclick = closeModal;
        document.querySelectorAll('#ld-edit-color-grid [data-pick-mcolor]').forEach((btn) => {
          btn.onclick = () => {
            chosenColor = btn.dataset.pickMcolor;
            document.querySelectorAll('#ld-edit-color-grid [data-pick-mcolor]').forEach((x) => x.classList.toggle('on', x === btn));
          };
        });
        document.getElementById('ld-edit-m-save').onclick = () => {
          const nome = document.getElementById('ld-edit-m-name').value.trim().slice(0, 40);
          const sub = document.getElementById('ld-edit-m-sub').value.trim().slice(0, 60);
          const errEl = document.getElementById('ld-edit-m-err');
          if (!nome) { errEl.textContent = 'Informe o nome do integrante.'; return; }
          target.nome = nome;
          target.sub = sub;
          target.cor = sanitizeHexColor(chosenColor, target.cor);
          if (S.profiles && S.profiles[target.id]) {
            S.profiles[target.id].nome = nome;
            S.profiles[target.id].updatedAt = Date.now();
          }
          save(); closeModal(); render({ keepScroll: window.scrollY });
          showToast(`${nome} atualizado(a) com sucesso!`, { type: 'ok' });
        };
      }
    });
  }

  function openMemberDeleteModal(memberId) {
    if (!isLeaderActive()) return;
    const target = getPeople().find((m) => m.id === memberId);
    if (!target) return;
    if (target.lider || target.id === 'luan') {
      showToast('O perfil do líder principal não pode ser removido.', { type: 'err' });
      return;
    }
    const stats = countMemberStats(target.id);
    openModal({
      title: `Remover ${target.nome}?`,
      bodyHTML: `
        <p style="margin:0 0 8px">Esta ação remove <strong>${esc(target.nome)}</strong> da lista de membros e do login.</p>
        <p class="mut" style="margin:0">${stats.total > 0 ? `Ele(a) aparece em <strong>${stats.total}</strong> ${stats.total === 1 ? 'escala' : 'escalas'} (${stats.future} futura${stats.future === 1 ? '' : 's'}). As atribuições desse membro serão removidas das escalas e trocas pendentes encerradas.` : 'Este membro não possui escalas registradas.'}</p>
      `,
      footerHTML: `
        <button type="button" class="btn btn-danger" id="ld-del-m-confirm">${ICONS.trash}<span>Sim, remover membro</span></button>
        <button type="button" class="btn2" id="ld-del-m-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('ld-del-m-cancel').onclick = closeModal;
        document.getElementById('ld-del-m-confirm').onclick = () => {
          S.members = getPeople().filter((m) => m.id !== target.id);
          for (const e of S.escalas) {
            e.assign = (e.assign || []).filter((a) => a.who !== target.id);
          }
          S.swaps = (S.swaps || []).filter((sw) => sw.fromWho !== target.id && sw.toWho !== target.id);
          for (const ms of (S.missions || [])) {
            ms.targetMembers = (ms.targetMembers || []).filter((uid) => uid !== target.id);
            ms.participants = (ms.participants || []).filter((pt) => pt.userId !== target.id);
          }
          if (S.profiles && S.profiles[target.id]) delete S.profiles[target.id];
          if (agendaFilter.person === target.id) agendaFilter.person = '';
          if (leaderUI.filterPerson === target.id) leaderUI.filterPerson = '';
          syncCreatorDefaults();
          save(); closeModal(); render({ keepScroll: window.scrollY });
          showToast(`${target.nome} foi removido(a) da equipe.`, { type: 'ok' });
        };
      }
    });
  }

  function openLeaderPasswordModal(targetId) {
    if (!isLeaderActive()) return;
    const p = P(targetId);
    openModal({
      title: `Senha de ${p.nome}`,
      bodyHTML: `
        <p class="mut" style="margin:0 0 10px">Como líder, você pode definir uma nova senha ou liberar o acesso sem senha para <strong>${esc(p.nome)}</strong>.</p>
        <label for="ld-pw-new">Nova senha (mín. 6 caracteres)</label>
        <input type="password" id="ld-pw-new" autocomplete="new-password" placeholder="Digite a nova senha" />
        <label for="ld-pw-rep">Confirmar nova senha</label>
        <input type="password" id="ld-pw-rep" autocomplete="new-password" placeholder="Repita a nova senha" />
        <div class="err" id="ld-pw-err"></div>
      `,
      footerHTML: `
        <button type="button" class="btn" id="ld-pw-save">${ICONS.lock}<span>Salvar nova senha</span></button>
        ${p.hasPassword ? `<button type="button" class="btn btn-danger" id="ld-pw-remove">${ICONS.x}<span>Remover senha (acesso livre)</span></button>` : ''}
        <button type="button" class="btn2" id="ld-pw-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('ld-pw-cancel').onclick = closeModal;
        const rm = document.getElementById('ld-pw-remove');
        if (rm) {
          rm.onclick = () => {
            const prof = ensureProfile(targetId);
            prof.pwHash = null;
            prof.updatedAt = Date.now();
            save(); closeModal(); render({ keepScroll: window.scrollY });
            showToast(`Senha removida para ${p.nome}.`, { type: 'ok' });
          };
        }
        document.getElementById('ld-pw-save').onclick = async () => {
          const nw = document.getElementById('ld-pw-new').value;
          const rep = document.getElementById('ld-pw-rep').value;
          const errEl = document.getElementById('ld-pw-err');
          if (nw.length < 6) { errEl.textContent = 'A senha deve ter pelo menos 6 caracteres.'; return; }
          if (nw !== rep) { errEl.textContent = 'As senhas não coincidem.'; return; }
          const prof = ensureProfile(targetId);
          prof.pwHash = await hashPassword(nw);
          prof.updatedAt = Date.now();
          save(); closeModal(); render({ keepScroll: window.scrollY });
          showToast(`Senha atualizada para ${p.nome}!`, { type: 'ok' });
        };
      }
    });
  }

  function openRoleRenameModal(oldName) {
    if (!isLeaderActive()) return;
    openModal({
      title: 'Renomear função',
      bodyHTML: `
        <p class="mut" style="margin:0 0 10px">Renomear <strong>${esc(oldName)}</strong> atualiza automaticamente todas as escalas, trocas e favoritos que usam esta função.</p>
        <label for="ld-role-rename-input">Novo nome da função *</label>
        <input id="ld-role-rename-input" maxlength="32" value="${esc(oldName)}" placeholder="Ex.: Projeção / Telão" />
        <div class="err" id="ld-role-rename-err"></div>
      `,
      footerHTML: `
        <button type="button" class="btn" id="ld-role-rename-save">${ICONS.check}<span>Renomear função</span></button>
        <button type="button" class="btn2" id="ld-role-rename-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('ld-role-rename-cancel').onclick = closeModal;
        document.getElementById('ld-role-rename-save').onclick = () => {
          const newName = document.getElementById('ld-role-rename-input').value.trim().slice(0, 32);
          const errEl = document.getElementById('ld-role-rename-err');
          if (!newName) { errEl.textContent = 'Digite um nome válido.'; return; }
          const roles = getRoles();
          const duplicate = roles.some((r) => r !== oldName && r.toLowerCase() === newName.toLowerCase());
          if (duplicate) { errEl.textContent = 'Já existe uma função com esse nome.'; return; }
          S.roles = roles.map((r) => (r === oldName ? newName : r));
          for (const e of S.escalas) {
            for (const a of (e.assign || [])) { if (a.role === oldName) a.role = newName; }
          }
          for (const sw of (S.swaps || [])) { if (sw.role === oldName) sw.role = newName; }
          if (S.profiles) {
            for (const pid of Object.keys(S.profiles)) {
              const pr = S.profiles[pid];
              if (pr && Array.isArray(pr.funcoesFav)) {
                pr.funcoesFav = Array.from(new Set(pr.funcoesFav.map((f) => (f === oldName ? newName : f))));
              }
            }
          }
          creatorState.autoRoles = (creatorState.autoRoles || []).map((f) => (f === oldName ? newName : f));
          if (leaderUI.filterRole === oldName) leaderUI.filterRole = newName;
          syncCreatorDefaults();
          save(); closeModal(); render({ keepScroll: window.scrollY });
          showToast(`Função renomeada para "${newName}".`, { type: 'ok' });
        };
      }
    });
  }

  function openRoleDeleteModal(roleName) {
    if (!isLeaderActive()) return;
    const roles = getRoles();
    if (roles.length <= 1) {
      showToast('Você precisa manter pelo menos 1 função cadastrada.', { type: 'err' });
      return;
    }
    const usage = countRoleUsage(roleName);
    const remaining = roles.filter((r) => r !== roleName);
    openModal({
      title: `Excluir função "${roleName}"?`,
      bodyHTML: `
        <p style="margin:0 0 8px">${usage.total > 0
          ? `A função <strong>${esc(roleName)}</strong> é usada em <strong>${usage.total}</strong> ${usage.total === 1 ? 'atribuição' : 'atribuições'} (${usage.future} futura${usage.future === 1 ? '' : 's'}).`
          : `A função <strong>${esc(roleName)}</strong> não está sendo usada em nenhuma escala.`}</p>
        ${usage.total > 0 ? `
          <label for="ld-role-fallback">Substituir nas escalas existentes por:</label>
          <select id="ld-role-fallback">
            ${remaining.map((r) => `<option value="${esc(r)}">${esc(r)}</option>`).join('')}
          </select>
        ` : ''}
      `,
      footerHTML: `
        <button type="button" class="btn btn-danger" id="ld-del-role-confirm">${ICONS.trash}<span>Sim, excluir função</span></button>
        <button type="button" class="btn2" id="ld-del-role-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('ld-del-role-cancel').onclick = closeModal;
        document.getElementById('ld-del-role-confirm').onclick = () => {
          const fbEl = document.getElementById('ld-role-fallback');
          const fallback = (fbEl && remaining.includes(fbEl.value)) ? fbEl.value : remaining[0];
          S.roles = remaining;
          for (const e of S.escalas) {
            for (const a of (e.assign || [])) { if (a.role === roleName) a.role = fallback; }
          }
          for (const sw of (S.swaps || [])) { if (sw.role === roleName) sw.role = fallback; }
          if (S.profiles) {
            for (const pid of Object.keys(S.profiles)) {
              const pr = S.profiles[pid];
              if (pr && Array.isArray(pr.funcoesFav)) pr.funcoesFav = pr.funcoesFav.filter((f) => f !== roleName);
            }
          }
          if (leaderUI.filterRole === roleName) leaderUI.filterRole = '';
          creatorState.preview = null;
          syncCreatorDefaults();
          save(); closeModal(); render({ keepScroll: window.scrollY });
          showToast(`Função "${roleName}" excluída.`, { type: 'ok' });
        };
      }
    });
  }

  function openClearChatModal() {
    if (!isLeaderActive()) return;
    openModal({
      title: 'Limpar todo o chat?',
      bodyHTML: `<p style="margin:0">Todas as <strong>${S.chat.length}</strong> mensagens e anexos do chat serão removidos permanentemente.</p>`,
      footerHTML: `
        <button type="button" class="btn btn-danger" id="ld-clear-chat-confirm">${ICONS.trash}<span>Sim, limpar chat</span></button>
        <button type="button" class="btn2" id="ld-clear-chat-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('ld-clear-chat-cancel').onclick = closeModal;
        document.getElementById('ld-clear-chat-confirm').onclick = () => {
          S.chat = [];
          save(); closeModal(); render({ keepScroll: window.scrollY });
          showToast('Histórico do chat limpo.', { type: 'ok' });
        };
      }
    });
  }

  function openRestoreRankingModal() {
    if (!isLeaderActive()) return;
    openModal({
      title: 'Restaurar pontos do ranking?',
      bodyHTML: `<p style="margin:0">Isso desfaz os zeramentos anteriores e volta a contar todas as escalas passadas confirmadas no ranking.</p>`,
      footerHTML: `
        <button type="button" class="btn btn-ok" id="ld-restore-rk-confirm">${ICONS.refresh}<span>Restaurar contagem completa</span></button>
        <button type="button" class="btn2" id="ld-restore-rk-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('ld-restore-rk-cancel').onclick = closeModal;
        document.getElementById('ld-restore-rk-confirm').onclick = () => {
          S.rankingExcludedKeys = [];
          save(); closeModal(); render({ keepScroll: window.scrollY });
          showToast('Ranking restaurado com todo o histórico!', { type: 'ok' });
        };
      }
    });
  }

  function liderEscalasTabHTML() {
    const people = getPeople();
    const roles = getRoles();
    const q = (leaderUI.filterQuery || '').trim().toLowerCase();
    const filterFn = (e) => {
      if (leaderUI.filterPerson && !e.assign.some((a) => a.who === leaderUI.filterPerson)) return false;
      if (leaderUI.filterRole && !e.assign.some((a) => a.role === leaderUI.filterRole)) return false;
      if (q && !(`${e.culto} ${fmtFullDate(e.date)}`).toLowerCase().includes(q)) return false;
      return true;
    };
    const futList = futuras().filter(filterFn);
    const pastList = passadas().filter(filterFn);
    const hasFilter = Boolean(leaderUI.filterPerson || leaderUI.filterRole || q);

    return `
      ${creatorFormHTML()}
      <section class="card">
        <div class="card-head">
          <div class="form-section-head">
            <span class="form-section-ico">${ICONS.agenda}</span>
            <div>
              <h2>Agenda gerenciável</h2>
              <p class="mut xs">Edite, exclua ou compartilhe qualquer escala existente</p>
            </div>
          </div>
          <div class="agenda-export-row"><button type="button" class="agenda-export-btn" id="btn-export-month-leader">${ICONS.download}<span>Exportar mês</span></button><span class="pill ac">${futList.length} ${futList.length === 1 ? 'futura' : 'futuras'}</span></div>
        </div>

        <div class="ldr-filters">
          <div class="input-icon-wrap">
            ${ICONS.search}
            <input id="ldr-filter-q" value="${esc(leaderUI.filterQuery)}" placeholder="Buscar culto ou data..." />
          </div>
          <div class="grid-2">
            <select id="ldr-filter-person" aria-label="Filtrar por integrante">
              <option value="">Todos os membros</option>
              ${people.map((m) => `<option value="${esc(m.id)}" ${leaderUI.filterPerson === m.id ? 'selected' : ''}>${esc(P(m.id).nome)}</option>`).join('')}
            </select>
            <select id="ldr-filter-role" aria-label="Filtrar por função">
              <option value="">Todas as funções</option>
              ${roles.map((r) => `<option value="${esc(r)}" ${leaderUI.filterRole === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}
            </select>
          </div>
          ${hasFilter ? `<button type="button" class="link-btn" id="ldr-clear-filters">Limpar filtros</button>` : ''}
        </div>

        ${futList.length
          ? futList.map((e) => escalaHTML(e, { isPast: false, inLeader: true })).join('')
          : `<p class="empty-state">Nenhuma escala futura encontrada${hasFilter ? ' com esses filtros' : ''}.</p>`}

        ${pastList.length ? `
          <details class="past-wrap" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line)">
            <summary><span>Escalas anteriores (${pastList.length})</span>${ICONS.chevDown}</summary>
            ${pastList.map((e) => escalaHTML(e, { isPast: true, inLeader: true })).join('')}
          </details>
        ` : ''}
      </section>
    `;
  }

  function liderEquipeTabHTML() {
    const people = getPeople();
    const selColor = leaderUI.newMemberColor || MEMBER_COLORS[4];
    return `
      <section class="card card-accent">
        <div class="form-section-head" style="margin-bottom:10px">
          <span class="form-section-ico">${ICONS.userPlus}</span>
          <div>
            <h2>Adicionar novo membro</h2>
            <p class="mut xs">O novo integrante já aparecerá no login, escalas, sorteio e ranking</p>
          </div>
        </div>
        <div class="grid-2">
          <div>
            <label for="ld-new-m-name" style="margin-top:4px">Nome *</label>
            <input id="ld-new-m-name" maxlength="40" placeholder="Ex.: Lucas" />
          </div>
          <div>
            <label for="ld-new-m-sub" style="margin-top:4px">Subtítulo (opcional)</label>
            <input id="ld-new-m-sub" maxlength="60" placeholder="Ex.: Fotografia" />
          </div>
        </div>
        <label>Cor do avatar</label>
        <div class="ldr-color-grid" id="ld-new-color-grid">
          ${MEMBER_COLORS.map((c) => `<button type="button" class="ldr-color-swatch ${selColor.toLowerCase() === c.toLowerCase() ? 'on' : ''}" data-new-mcolor="${c}" style="background:${c}" aria-label="Cor ${c}"></button>`).join('')}
        </div>
        <div class="err" id="ld-new-m-err"></div>
        <button type="button" class="btn" id="ld-add-member-btn" style="margin-top:10px">${ICONS.userPlus}<span>Adicionar membro à equipe</span></button>
      </section>

      <section class="card">
        <div class="card-head">
          <div class="form-section-head">
            <span class="form-section-ico">${ICONS.users}</span>
            <div>
              <h2>Membros cadastrados</h2>
              <p class="mut xs">Gerencie nomes, cores, crachás, senhas ou remova integrantes</p>
            </div>
          </div>
          <span class="pill ac">${people.length}</span>
        </div>

        <div class="ldr-member-list">
          ${people.map((bp) => {
            const p = P(bp.id);
            const stats = countMemberStats(bp.id);
            const availInfo = p.unavailWeekdays.length || p.unavailDates.length
              ? `Indisp.: ${p.unavailWeekdays.length} sem · ${p.unavailDates.length} data${p.unavailDates.length === 1 ? '' : 's'}`
              : 'Sem bloqueios';
            return `
              <div class="ldr-member-card">
                <div class="ldr-member-top">
                  ${av(p, 44)}
                  <div class="ldr-member-info">
                    <div class="row wrap" style="gap:6px;align-items:center">
                      <strong>${esc(p.displayName)}</strong>
                      ${p.lider ? `<span class="pill ac">${ICONS.shield}<span>Líder</span></span>` : ''}
                      <span class="pill ${p.googleEmail ? 'ok' : 'warn'}">${p.googleEmail ? `${ICONS.lock}<span>Google travado</span>` : 'Google livre'}</span>
                    </div>
                    <div class="mut xs">@${esc(p.id)} · ${stats.future} futura${stats.future === 1 ? '' : 's'} · ${stats.confirmed} concluída${stats.confirmed === 1 ? '' : 's'} · ${availInfo}</div>
                    ${p.googleEmail ? `<div class="ldr-google-email">${ICONS.googleG}<span>${esc(p.googleEmail)}</span></div>` : ''}
                  </div>
                </div>
                <div class="ldr-member-actions">
                  ${p.googleEmail ? `<button type="button" class="btn btn-danger btn-sm btn-auto" data-ld-unlock-google="${esc(p.id)}">${ICONS.unlock}<span>Destravar e-mail</span></button>` : ''}
                  <button type="button" class="btn2 btn-sm" data-ld-edit-member="${esc(p.id)}">${ICONS.edit}<span>Editar</span></button>
                  <button type="button" class="btn2 btn-sm" data-edit-badge="${esc(p.id)}">${ICONS.award}<span>Crachá</span></button>
                  <button type="button" class="btn2 btn-sm" data-ld-pw-member="${esc(p.id)}">${ICONS.key}<span>Senha</span></button>
                  ${p.lider ? '' : `<button type="button" class="btn btn-danger btn-sm btn-auto" data-ld-del-member="${esc(p.id)}">${ICONS.trash}<span>Remover</span></button>`}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }

  function liderFuncoesTabHTML() {
    const roles = getRoles();
    return `
      <section class="card card-accent">
        <div class="form-section-head" style="margin-bottom:10px">
          <span class="form-section-ico">${ICONS.tag}</span>
          <div>
            <h2>Adicionar nova função</h2>
            <p class="mut xs">Ex.: Iluminação, Live, Edição, Reels, Som, Recepção</p>
          </div>
        </div>
        <div class="ldr-inline-add">
          <input id="ld-new-role-input" maxlength="32" placeholder="Nome da função..." aria-label="Nome da nova função" />
          <button type="button" class="btn btn-auto" id="ld-add-role-btn">${ICONS.plus}<span>Adicionar</span></button>
        </div>
        <div class="err" id="ld-new-role-err"></div>
      </section>

      <section class="card">
        <div class="card-head">
          <div class="form-section-head">
            <span class="form-section-ico">${ICONS.sliders}</span>
            <div>
              <h2>Funções ativas</h2>
              <p class="mut xs">Renomeie ou exclua qualquer função (ex.: Telão, Fotografia)</p>
            </div>
          </div>
          <span class="pill ac">${roles.length}</span>
        </div>

        <div class="ldr-role-list">
          ${roles.map((r) => {
            const usage = countRoleUsage(r);
            return `
              <div class="ldr-role-row">
                <div class="ldr-role-info">
                  <strong>${esc(r)}</strong>
                  <span class="mut xs">${usage.total} ${usage.total === 1 ? 'uso' : 'usos'} no total · ${usage.future} futura${usage.future === 1 ? '' : 's'}</span>
                </div>
                <div class="row" style="gap:6px">
                  <button type="button" class="btn2 btn-sm" data-ld-rename-role="${esc(r)}">${ICONS.edit}<span>Renomear</span></button>
                  <button type="button" class="btn btn-danger btn-sm btn-auto" data-ld-del-role="${esc(r)}" ${roles.length <= 1 ? 'disabled title="Mantenha pelo menos 1 função"' : ''}>${ICONS.trash}<span>Excluir</span></button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }

  function liderRankingTabHTML() {
    const rList = ranking();
    const excludedCount = (S.rankingExcludedKeys || []).length;
    const swapsHTML = swapRequestsCardHTML({ inLeader: true });
    return `
      ${swapsHTML || `
        <section class="card">
          <div class="form-section-head">
            <span class="form-section-ico">${ICONS.swap}</span>
            <div>
              <h2>Trocas de escala</h2>
              <p class="mut xs">Nenhum pedido de troca aguardando decisão no momento.</p>
            </div>
          </div>
        </section>
      `}

      <section class="card">
        <div class="card-head">
          <div class="form-section-head">
            <span class="form-section-ico is-gold">${ICONS.award}</span>
            <div>
              <h2>Controle do Ranking</h2>
              <p class="mut xs">${excludedCount > 0 ? `${excludedCount} registro(s) zerados atualmente` : 'Contando todo o histórico confirmado'}</p>
            </div>
          </div>
          <button type="button" class="btn2 btn-sm" id="btn-ranking-png">${ICONS.download}<span>PNG</span></button>
        </div>

        <div class="rank-list" style="margin-bottom:14px">
          ${rList.map((x, idx) => `
            <div class="rank-row">
              <span class="rank-pos-pill">${idx + 1}º</span>
              ${av(x.p, 34)}
              <span class="rank-row-name truncate">${esc(x.p.displayName)}</span>
              <span class="rank-row-count">${x.n} ${x.n === 1 ? 'escala' : 'escalas'}</span>
            </div>
          `).join('')}
        </div>

        <div class="btn-row">
          <button type="button" class="btn btn-danger btn-sm" id="btn-reset-ranking">${ICONS.reset}<span>Zerar ranking</span></button>
          <button type="button" class="btn2 btn-sm" id="ld-restore-ranking" ${excludedCount === 0 ? 'disabled' : ''}>${ICONS.refresh}<span>Restaurar histórico</span></button>
        </div>
      </section>
    `;
  }

  function liderOrgTabHTML() {
    const org = getOrg();
    const sbConfigured = Boolean(window.SUPABASE_SYNC && window.SUPABASE_SYNC.isConfigured());
    return `
      <section class="card">
        <div class="form-section-head" style="margin-bottom:12px">
          <span class="form-section-ico">${ICONS.settings}</span>
          <div>
            <h2>Configurações da organização</h2>
            <p class="mut xs">Defina nome do departamento, padrões de escala e permissões dos membros</p>
          </div>
        </div>

        <label for="ld-org-dept" style="margin-top:0">Nome do ministério / departamento *</label>
        <input id="ld-org-dept" maxlength="48" value="${esc(org.deptName)}" placeholder="Mídias Sociais" />

        <div class="grid-2">
          <div>
            <label for="ld-org-culto">Nome padrão do culto</label>
            <input id="ld-org-culto" maxlength="80" value="${esc(org.defaultCulto)}" placeholder="Culto da Família" />
          </div>
          <div>
            <label for="ld-org-time">Horário padrão</label>
            <input type="time" id="ld-org-time" value="${esc(org.defaultTime)}" />
          </div>
        </div>

        <div class="account-info-list" style="margin-top:14px">
          <div class="account-info-row">
            <div>
              <div class="account-info-title">Permitir pedido de trocas</div>
              <div class="mut xs">Membros podem solicitar troca com colegas nas escalas</div>
            </div>
            <button type="button" class="switch ${org.allowSwaps !== false ? 'on' : ''}" id="ld-toggle-swaps" role="switch" aria-checked="${org.allowSwaps !== false}" aria-label="Permitir trocas"></button>
          </div>
          <div class="account-info-row">
            <div>
              <div class="account-info-title">Permitir indicar músicas</div>
              <div class="mut xs">Membros podem sugerir músicas nos cultos</div>
            </div>
            <button type="button" class="switch ${org.allowSongs !== false ? 'on' : ''}" id="ld-toggle-songs" role="switch" aria-checked="${org.allowSongs !== false}" aria-label="Permitir indicação de músicas"></button>
          </div>
        </div>

        <div class="err" id="ld-org-err"></div>
        <button type="button" class="btn" id="ld-save-org-btn" style="margin-top:12px">${ICONS.check}<span>Salvar configurações</span></button>
      </section>

      <div class="desk-2col" style="margin-top:14px">
        <section class="card">
          <div class="card-head">
            <div class="form-section-head">
              <span class="form-section-ico">${ICONS.database}</span>
              <div>
                <h2>Nuvem & Backup</h2>
                <p class="mut xs">Sincronize ou faça cópia completa de todos os dados</p>
              </div>
            </div>
            <span class="pill ${sbConfigured ? 'ok' : 'warn'}">${sbConfigured ? 'Conectado' : 'Local'}</span>
          </div>
          ${sbConfigured ? `<div class="btn-row" style="margin-bottom:10px"><button type="button" class="btn2 btn-sm" id="btn-sb-push">${ICONS.cloud}<span>Enviar nuvem</span></button><button type="button" class="btn2 btn-sm" id="btn-sb-pull">${ICONS.download}<span>Buscar nuvem</span></button></div>` : ''}
          <div class="btn-row">
            <button type="button" class="btn2 btn-sm" id="btn-export">${ICONS.download}<span>Exportar JSON</span></button>
            <button type="button" class="btn2 btn-sm" id="btn-import">${ICONS.upload}<span>Importar JSON</span></button>
          </div>
          <input type="file" accept=".json,application/json" id="import-file" class="file-input-hidden" />
        </section>

        <section class="card danger-zone">
          <div class="form-section-head" style="margin-bottom:12px">
            <span class="form-section-ico is-danger">${ICONS.trash}</span>
            <div>
              <h2>Manutenção</h2>
              <p class="mut xs">Ações de limpeza e organização geral</p>
            </div>
          </div>
          <button type="button" class="btn btn-danger btn-sm" id="ld-clear-chat-btn">${ICONS.trash}<span>Limpar chat (${S.chat.length} msg${S.chat.length === 1 ? '' : 's'})</span></button>
        </section>
      </div>
    `;
  }

  function liderView() {
    if (!isLeaderActive()) return homeView();
    const activeTab = ['escalas', 'missoes', 'avisos', 'senhas', 'equipe', 'funcoes', 'ranking', 'org'].includes(leaderUI.tab) ? leaderUI.tab : 'escalas';
    const pendingSwaps = getNavBadges().lider;
    const futCount = futuras().length;

    const badgesNow = getNavBadges();
    const tabs = [
      { key: 'escalas', label: 'Escalas', icon: ICONS.agenda, badge: 0 },
      { key: 'missoes', label: 'Missões', icon: ICONS.target, badge: badgesNow.leaderMissions },
      { key: 'avisos', label: 'Avisos', icon: ICONS.bell, badge: 0 },
      { key: 'senhas', label: 'Senhas', icon: ICONS.key, badge: 0 },
      { key: 'equipe', label: 'Equipe', icon: ICONS.users, badge: 0 },
      { key: 'funcoes', label: 'Funções', icon: ICONS.tag, badge: 0 },
      { key: 'ranking', label: 'Ranking & Trocas', icon: ICONS.award, badge: badgesNow.leaderSwaps },
      { key: 'org', label: 'Organização', icon: ICONS.settings, badge: 0 }
    ];

    const panelHTML = activeTab === 'escalas'
      ? liderEscalasTabHTML()
      : activeTab === 'missoes'
        ? liderMissoesTabHTML()
        : activeTab === 'avisos'
          ? liderAvisosTabHTML()
          : activeTab === 'senhas'
            ? liderSenhasTabHTML()
            : activeTab === 'equipe'
          ? liderEquipeTabHTML()
          : activeTab === 'funcoes'
            ? liderFuncoesTabHTML()
            : activeTab === 'ranking'
              ? liderRankingTabHTML()
              : liderOrgTabHTML();

    return `
      <div class="view leader-view">
        <section class="card leader-hero">
          <div class="leader-hero-top">
            <div class="leader-hero-title">
              <span class="leader-shield-badge">${ICONS.shield}</span>
              <div>
                <span class="home-eyebrow">Acesso exclusivo · Luan</span>
                <h1>Área do Líder</h1>
              </div>
            </div>
            <span class="pill ac">Admin</span>
          </div>
          <div class="leader-kpi-grid">
            <div class="leader-kpi"><b>${getPeople().length}</b><span class="mut xs">Membros</span></div>
            <div class="leader-kpi"><b>${getRoles().length}</b><span class="mut xs">Funções</span></div>
            <div class="leader-kpi"><b>${futCount}</b><span class="mut xs">Escalas fut.</span></div>
            <div class="leader-kpi"><b>${pendingSwaps}</b><span class="mut xs">Trocas pend.</span></div>
          </div>
        </section>

        <div class="profile-tabs leader-tabs" role="tablist" aria-label="Seções da Área do Líder">
          ${tabs.map((t) => `
            <button type="button" role="tab" aria-selected="${activeTab === t.key}" class="profile-tab ${activeTab === t.key ? 'on' : ''}" data-leader-tab="${t.key}">
              ${t.icon}<span>${esc(t.label)}</span>${t.badge > 0 ? `<span class="nav-badge ac">${t.badge}</span>` : ''}
            </button>
          `).join('')}
        </div>

        <div class="leader-panel">${panelHTML}</div>
      </div>
    `;
  }

  function bindLeaderControls() {
    if (tab !== 'lider' || !isLeaderActive()) return;
    const q = (sel) => document.querySelectorAll(sel);

    q('[data-leader-tab]').forEach((b) => {
      b.onclick = () => {
        leaderUI.tab = b.dataset.leaderTab;
        if (leaderUI.tab !== 'escalas') editingId = null;
        err = '';
        render();
        window.scrollTo(0, 0);
      };
    });

    // Controles da aba Senhas dos Instagrams
    const addInstaBtn = document.getElementById('btn-add-insta-account');
    if (addInstaBtn) addInstaBtn.onclick = () => {
      const nameEl = document.getElementById('new-insta-name');
      const handleEl = document.getElementById('new-insta-handle');
      const pwdEl = document.getElementById('new-insta-pwd');
      const name = (nameEl ? nameEl.value : '').trim();
      const handle = (handleEl ? handleEl.value : '').trim();
      const password = pwdEl ? pwdEl.value : '';
      if (!name) { showToast('Informe o nome do perfil do Instagram.', { type: 'warn' }); return; }
      const accounts = normalizeInstaAccounts(S.instaAccounts);
      const slugBase = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'conta';
      let id = slugBase;
      let n = 2;
      while (accounts.some((a) => a.id === id)) { id = `${slugBase}-${n++}`; }
      accounts.push({ id, name: name.slice(0, 60), handle: handle.slice(0, 60), password: password.slice(0, 120), updatedAt: Date.now(), updatedBy: me || 'luan', isDefault: false });
      S.instaAccounts = accounts;
      save();
      render({ keepScroll: window.scrollY });
      showToast(`Conta "${name}" adicionada!`, { type: 'ok' });
    };
    q('[data-toggle-ldr-insta-eye]').forEach((b) => {
      b.onclick = () => {
        const key = 'ldr_' + b.dataset.toggleLdrInstaEye;
        const input = document.querySelector(`[data-insta-pwd-input="${b.dataset.toggleLdrInstaEye}"]`);
        if (instaRevealSet.has(key)) instaRevealSet.delete(key);
        else instaRevealSet.add(key);
        if (input) {
          input.type = instaRevealSet.has(key) ? 'text' : 'password';
          b.innerHTML = instaRevealSet.has(key) ? ICONS.eyeOff : ICONS.eye;
        }
      };
    });
    q('[data-save-insta]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.saveInsta;
        const nameEl = document.querySelector(`[data-insta-name-input="${id}"]`);
        const handleEl = document.querySelector(`[data-insta-handle-input="${id}"]`);
        const pwdEl = document.querySelector(`[data-insta-pwd-input="${id}"]`);
        const accounts = normalizeInstaAccounts(S.instaAccounts);
        const acc = accounts.find((a) => a.id === id);
        if (!acc) return;
        const nextName = nameEl ? nameEl.value.trim().slice(0, 60) : acc.name;
        if (!nextName) { showToast('O nome do perfil não pode ficar vazio.', { type: 'warn' }); return; }
        acc.name = nextName;
        acc.handle = handleEl ? handleEl.value.trim().slice(0, 60) : acc.handle;
        acc.password = pwdEl ? pwdEl.value.slice(0, 120) : acc.password;
        acc.updatedAt = Date.now();
        acc.updatedBy = me || 'luan';
        S.instaAccounts = accounts;
        save();
        render({ keepScroll: window.scrollY });
        showToast(`Dados de ${acc.name} salvos!`, { type: 'ok' });
      };
    });
    q('[data-del-insta]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.delInsta;
        const accounts = normalizeInstaAccounts(S.instaAccounts);
        const target = accounts.find((a) => a.id === id);
        if (!target || target.isDefault) return;
        if (!confirm(`Remover a conta "${target.name}" da lista de senhas?`)) return;
        S.instaAccounts = accounts.filter((a) => a.id !== id);
        instaRevealSet.delete(id);
        instaRevealSet.delete('ldr_' + id);
        save();
        render({ keepScroll: window.scrollY });
        showToast(`Conta "${target.name}" removida.`, { type: 'ok' });
      };
    });

    // Filtros da agenda dentro da Área do Líder
    const qInput = document.getElementById('ldr-filter-q');
    if (qInput) {
      qInput.oninput = () => { leaderUI.filterQuery = qInput.value; };
      qInput.onkeydown = (ev) => { if (ev.key === 'Enter') { leaderUI.filterQuery = qInput.value; render({ keepScroll: window.scrollY }); } };
    }
    const fp = document.getElementById('ldr-filter-person');
    if (fp) fp.onchange = () => { leaderUI.filterPerson = fp.value; render({ keepScroll: window.scrollY }); };
    const fr = document.getElementById('ldr-filter-role');
    if (fr) fr.onchange = () => { leaderUI.filterRole = fr.value; render({ keepScroll: window.scrollY }); };
    const cf = document.getElementById('ldr-clear-filters');
    if (cf) cf.onclick = () => { leaderUI.filterPerson = ''; leaderUI.filterRole = ''; leaderUI.filterQuery = ''; render({ keepScroll: window.scrollY }); };

    // Equipe: adicionar, editar, senha, remover
    q('[data-new-mcolor]').forEach((b) => {
      b.onclick = () => {
        leaderUI.newMemberColor = b.dataset.newMcolor;
        q('[data-new-mcolor]').forEach((x) => x.classList.toggle('on', x === b));
      };
    });
    const addMemberBtn = document.getElementById('ld-add-member-btn');
    if (addMemberBtn) {
      const submitMember = () => {
        const nameEl = document.getElementById('ld-new-m-name');
        const subEl = document.getElementById('ld-new-m-sub');
        const errEl = document.getElementById('ld-new-m-err');
        const nome = nameEl ? nameEl.value.trim().slice(0, 40) : '';
        const sub = subEl ? subEl.value.trim().slice(0, 60) : '';
        if (!nome) { if (errEl) errEl.textContent = 'Digite o nome do novo membro.'; if (nameEl) nameEl.focus(); return; }
        const people = getPeople();
        const dup = people.some((m) => m.nome.toLowerCase() === nome.toLowerCase());
        if (dup) { if (errEl) errEl.textContent = 'Já existe um membro com esse nome.'; return; }
        const id = slugifyMemberId(nome, people.map((m) => m.id));
        const cor = sanitizeHexColor(leaderUI.newMemberColor, MEMBER_COLORS[people.length % MEMBER_COLORS.length]);
        S.members = [...people, { id, nome, cor, lider: false, sub }];
        leaderUI.newMemberColor = MEMBER_COLORS[(people.length + 1) % MEMBER_COLORS.length];
        syncCreatorDefaults();
        save(); render({ keepScroll: window.scrollY });
        showToast(`${nome} adicionado(a) à equipe!`, { type: 'ok' });
      };
      addMemberBtn.onclick = submitMember;
      const nameEl = document.getElementById('ld-new-m-name');
      if (nameEl) nameEl.onkeydown = (ev) => { if (ev.key === 'Enter') submitMember(); };
    }
    q('[data-ld-edit-member]').forEach((b) => { b.onclick = () => openMemberEditModal(b.dataset.ldEditMember); });
    q('[data-ld-del-member]').forEach((b) => { b.onclick = () => openMemberDeleteModal(b.dataset.ldDelMember); });
    q('[data-ld-pw-member]').forEach((b) => { b.onclick = () => openLeaderPasswordModal(b.dataset.ldPwMember); });
    q('[data-ld-unlock-google]').forEach((b) => { b.onclick = () => openLeaderUnlockGoogleModal(b.dataset.ldUnlockGoogle); });

    // Funções: adicionar, renomear, excluir
    const addRoleBtn = document.getElementById('ld-add-role-btn');
    if (addRoleBtn) {
      const submitRole = () => {
        const input = document.getElementById('ld-new-role-input');
        const errEl = document.getElementById('ld-new-role-err');
        const name = input ? input.value.trim().slice(0, 32) : '';
        if (!name) { if (errEl) errEl.textContent = 'Digite o nome da função.'; if (input) input.focus(); return; }
        const roles = getRoles();
        if (roles.some((r) => r.toLowerCase() === name.toLowerCase())) {
          if (errEl) errEl.textContent = 'Essa função já está cadastrada.';
          return;
        }
        S.roles = [...roles, name];
        syncCreatorDefaults();
        save(); render({ keepScroll: window.scrollY });
        showToast(`Função "${name}" adicionada!`, { type: 'ok' });
      };
      addRoleBtn.onclick = submitRole;
      const rIn = document.getElementById('ld-new-role-input');
      if (rIn) rIn.onkeydown = (ev) => { if (ev.key === 'Enter') submitRole(); };
    }
    q('[data-ld-rename-role]').forEach((b) => { b.onclick = () => openRoleRenameModal(b.dataset.ldRenameRole); });
    q('[data-ld-del-role]').forEach((b) => { b.onclick = () => openRoleDeleteModal(b.dataset.ldDelRole); });

    // Ranking
    const restoreRk = document.getElementById('ld-restore-ranking');
    if (restoreRk) restoreRk.onclick = openRestoreRankingModal;

    // Organização
    const tgSwaps = document.getElementById('ld-toggle-swaps');
    if (tgSwaps) tgSwaps.onclick = () => {
      S.org = { ...getOrg(), allowSwaps: getOrg().allowSwaps === false ? true : false };
      save(); render({ keepScroll: window.scrollY });
      showToast(S.org.allowSwaps ? 'Trocas liberadas para os membros.' : 'Trocas pausadas para os membros.');
    };
    const tgSongs = document.getElementById('ld-toggle-songs');
    if (tgSongs) tgSongs.onclick = () => {
      S.org = { ...getOrg(), allowSongs: getOrg().allowSongs === false ? true : false };
      save(); render({ keepScroll: window.scrollY });
      showToast(S.org.allowSongs ? 'Indicação de músicas liberada.' : 'Indicação de músicas pausada.');
    };
    const saveOrgBtn = document.getElementById('ld-save-org-btn');
    if (saveOrgBtn) saveOrgBtn.onclick = () => {
      const dept = document.getElementById('ld-org-dept').value.trim().slice(0, 48);
      const culto = document.getElementById('ld-org-culto').value.trim().slice(0, 80);
      const time = document.getElementById('ld-org-time').value;
      const errEl = document.getElementById('ld-org-err');
      if (!dept) { if (errEl) errEl.textContent = 'O nome do departamento não pode ficar vazio.'; return; }
      if (!culto || !TIME_RE.test(time)) { if (errEl) errEl.textContent = 'Preencha culto padrão e horário válido.'; return; }
      S.org = { ...getOrg(), deptName: dept, defaultCulto: culto, defaultTime: time };
      creatorState.draftDept = dept;
      creatorState.draftCulto = culto;
      creatorState.draftTime = time;
      save(); render({ keepScroll: window.scrollY });
      showToast('Configurações da organização salvas!', { type: 'ok' });
    };
    const clearChatBtn = document.getElementById('ld-clear-chat-btn');
    if (clearChatBtn) clearChatBtn.onclick = openClearChatModal;
  }

  function bind() {
    const q = (sel) => document.querySelectorAll(sel);
    q('[data-tab]').forEach((b) => { b.onclick = () => go(b.dataset.tab); });

    // Menu lateral & gaveta móvel
    const openDrawerBtn = document.getElementById('btn-open-drawer');
    if (openDrawerBtn) openDrawerBtn.onclick = () => setDrawerOpen(!drawerOpen);
    const closeDrawerBtn = document.getElementById('btn-close-drawer');
    if (closeDrawerBtn) closeDrawerBtn.onclick = () => setDrawerOpen(false);
    const drawerBackdrop = document.getElementById('drawer-backdrop');
    if (drawerBackdrop) drawerBackdrop.onclick = () => setDrawerOpen(false);
    const collapseBtn = document.getElementById('btn-collapse-sidebar');
    if (collapseBtn) collapseBtn.onclick = toggleSidebarCollapse;
    const sidebarSairBtn = document.getElementById('sidebar-sair');
    if (sidebarSairBtn) sidebarSairBtn.onclick = logout;

    // Google Login & vínculo de 1º acesso
    const gLoginBtn = document.getElementById('btn-google-login');
    if (gLoginBtn) gLoginBtn.onclick = async () => {
      if (!window.SUPABASE_AUTH || !window.SUPABASE_AUTH.isAvailable()) {
        googleAuthError = 'Login com Google ainda não está disponível. Verifique sua conexão e recarregue.';
        render();
        return;
      }
      googleAuthBusy = true;
      googleAuthError = '';
      render();
      const res = await window.SUPABASE_AUTH.signInWithGoogle();
      if (!res.ok) {
        googleAuthBusy = false;
        const rawErr = String(res.error || '');
        if (/provider is not enabled|unsupported provider/i.test(rawErr)) {
          googleAuthError = 'O login com Google ainda não foi ativado no painel do Supabase. Assim que conectarmos a API do Google, este botão entra automaticamente.';
        } else {
          googleAuthError = rawErr || 'Não foi possível iniciar o login com Google.';
        }
        render();
      }
    };
    const openLegacyBtn = document.getElementById('btn-open-legacy');
    if (openLegacyBtn) openLegacyBtn.onclick = () => { showLegacyPicker = true; googleAuthError = ''; render(); };
    const backGoogleBtn = document.getElementById('btn-back-to-google');
    if (backGoogleBtn) backGoogleBtn.onclick = () => { showLegacyPicker = false; pendingLoginId = null; err = ''; render(); };
    const gSignOutBtn = document.getElementById('btn-google-signout');
    if (gSignOutBtn) gSignOutBtn.onclick = logout;
    const gSignOutAltBtn = document.getElementById('btn-google-signout-alt');
    if (gSignOutAltBtn) gSignOutAltBtn.onclick = logout;
    q('[data-claim-pick]').forEach((b) => {
      b.onclick = () => {
        pendingClaimId = b.dataset.claimPick;
        googleAuthError = '';
        render();
      };
    });
    const claimBackBtn = document.getElementById('btn-claim-back');
    if (claimBackBtn) claimBackBtn.onclick = () => { pendingClaimId = null; render(); };
    const claimConfirmBtn = document.getElementById('btn-claim-confirm');
    if (claimConfirmBtn) claimConfirmBtn.onclick = () => confirmClaimProfile(pendingClaimId);

    q('[data-pick]').forEach((b) => {
      b.onclick = () => {
        const p = P(b.dataset.pick);
        if (p.hasPassword) {
          pendingLoginId = p.id; pwVisible = false; err = ''; render();
          const pwEl = document.getElementById('pw'); if (pwEl) pwEl.focus();
        } else { entrar(p.id); }
      };
    });

    const voltarBtn = document.getElementById('voltar');
    if (voltarBtn) voltarBtn.onclick = () => { pendingLoginId = null; pwVisible = false; err = ''; render(); };

    const eyeBtn = document.getElementById('pw-eye');
    if (eyeBtn) eyeBtn.onclick = () => {
      const input = document.getElementById('pw');
      const val = input ? input.value : '';
      pwVisible = !pwVisible; render();
      const nextInput = document.getElementById('pw');
      if (nextInput) { nextInput.value = val; nextInput.focus(); }
    };

    const entrarBtn = document.getElementById('entrar');
    if (entrarBtn) {
      const pwInput = document.getElementById('pw');
      const submitLogin = async () => {
        if (!pendingLoginId) return;
        const val = pwInput ? pwInput.value : '';
        if (!val) { err = 'Digite a senha.'; const e = document.getElementById('err'); if (e) e.textContent = err; return; }
        entrarBtn.disabled = true;
        const hashed = await hashPassword(val);
        entrarBtn.disabled = false;
        if (hashed === getUserPwHash(pendingLoginId)) { entrar(pendingLoginId); }
        else { err = 'Senha incorreta.'; const e = document.getElementById('err'); if (e) e.textContent = err; if (pwInput) { pwInput.focus(); pwInput.select(); } }
      };
      entrarBtn.onclick = submitLogin;
      if (pwInput) pwInput.onkeydown = (ev) => { if (ev.key === 'Enter') submitLogin(); };
    }

    q('[data-resp]').forEach((b) => { b.onclick = () => { const [sid, idx] = b.dataset.resp.split(':'); openResponseModal(Number(sid), Number(idx)); }; });
    q('[data-add-song]').forEach((b) => { b.onclick = () => openSongModal(Number(b.dataset.addSong)); });
    q('[data-copy-scale]').forEach((b) => {
      b.onclick = async () => {
        const scale = S.escalas.find((x) => x.id === Number(b.dataset.copyScale));
        if (!scale) return;
        const ok = await copyTextSafe(formatScaleText(scale));
        showToast(ok ? 'Escala copiada em texto!' : 'Não foi possível copiar automaticamente.', { type: ok ? 'ok' : 'err' });
      };
    });
    q('[data-del-song]').forEach((b) => {
      b.onclick = () => {
        const [sid, songId] = b.dataset.delSong.split(':').map(Number);
        const scale = S.escalas.find((x) => x.id === sid);
        if (!scale) return;
        const y = window.scrollY;
        scale.songs = (scale.songs || []).filter((s) => s.id !== songId);
        save(); render({ keepScroll: y }); showToast('Música removida.');
      };
    });
    q('[data-req-swap]').forEach((b) => { b.onclick = () => { const [sid, idx] = b.dataset.reqSwap.split(':'); openSwapModal(Number(sid), Number(idx)); }; });
    q('[data-swap-peer-accept]').forEach((b) => {
      b.onclick = () => {
        const sw = (S.swaps || []).find((x) => x.id === Number(b.dataset.swapPeerAccept));
        if (!sw || sw.status !== 'pending') return;
        sw.peerAccepted = true;
        const y = window.scrollY; save(); render({ keepScroll: y });
        showToast('Disponibilidade confirmada! Aguardando aprovação do líder.', { type: 'ok' });
      };
    });
    q('[data-swap-approve]').forEach((b) => {
      b.onclick = () => {
        const sw = (S.swaps || []).find((x) => x.id === Number(b.dataset.swapApprove));
        if (!sw || sw.status !== 'pending') return;
        const scale = S.escalas.find((x) => x.id === sw.scaleId);
        if (!scale) {
          sw.status = 'cancelled';
          save(); render({ keepScroll: window.scrollY });
          showToast('A escala deste pedido não existe mais. Pedido encerrado.', { type: 'err' });
          return;
        }
        const item = scale.assign.find((a) => a.who === sw.fromWho && a.role === sw.role);
        if (!item) {
          sw.status = 'cancelled';
          save(); render({ keepScroll: window.scrollY });
          showToast('O integrante não está mais nessa função. Pedido encerrado.', { type: 'err' });
          return;
        }
        const alreadyInScale = scale.assign.some((a) => a !== item && a.who === sw.toWho);
        if (alreadyInScale) {
          showToast(`${P(sw.toWho).nome} já está escalado nesse mesmo culto!`, { type: 'err' });
          return;
        }
        item.who = sw.toWho;
        item.status = sw.peerAccepted ? 'ok' : 'pending';
        sw.status = 'approved';
        // Cancela outros pedidos pendentes duplicados para o mesmo culto/pessoa/função
        for (const other of S.swaps) {
          if (other.id !== sw.id && other.status === 'pending' && other.scaleId === sw.scaleId && other.fromWho === sw.fromWho && other.role === sw.role) {
            other.status = 'cancelled';
          }
        }
        const y = window.scrollY; save(); render({ keepScroll: y });
        showToast('Troca aprovada e escala atualizada!', { type: 'ok' });
      };
    });
    q('[data-swap-reject]').forEach((b) => {
      b.onclick = () => {
        const sw = (S.swaps || []).find((x) => x.id === Number(b.dataset.swapReject));
        if (!sw) return;
        sw.status = 'rejected';
        const y = window.scrollY; save(); render({ keepScroll: y });
        showToast('Pedido de troca recusado.');
      };
    });
    q('[data-swap-cancel]').forEach((b) => {
      b.onclick = () => {
        const sw = (S.swaps || []).find((x) => x.id === Number(b.dataset.swapCancel));
        if (!sw) return;
        sw.status = 'cancelled';
        const y = window.scrollY; save(); render({ keepScroll: y });
        showToast('Pedido cancelado.');
      };
    });

    const rkPngBtn = document.getElementById('btn-ranking-png');
    if (rkPngBtn) rkPngBtn.onclick = openRankingPngModal;
    q('[data-open-badge]').forEach((b) => { b.onclick = () => openBadgeModal(b.dataset.openBadge); });
    q('[data-edit-badge]').forEach((b) => { b.onclick = () => openBadgeEditModal(b.dataset.editBadge); });
    q('[data-export-badge]').forEach((b) => { b.onclick = () => openBadgePngModal(b.dataset.exportBadge); });
    q('[data-home-range]').forEach((b) => {
      b.onclick = () => {
        homeUI.rangeDays = Number(b.dataset.homeRange);
        render({ keepScroll: window.scrollY });
      };
    });
    q('[data-open-leader-tab]').forEach((b) => {
      b.onclick = () => {
        if (!isLeaderActive()) return;
        leaderUI.tab = b.dataset.openLeaderTab || 'escalas';
        go('lider');
      };
    });
    q('[data-home-edit-scale]').forEach((b) => {
      b.onclick = () => {
        if (!isLeaderActive()) return;
        editingId = Number(b.dataset.homeEditScale);
        leaderUI.tab = 'escalas';
        tab = 'lider';
        err = '';
        render();
        window.requestAnimationFrame(() => {
          const card = document.getElementById('scale-form-card');
          if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      };
    });
    const resetRkBtn = document.getElementById('btn-reset-ranking');
    if (resetRkBtn) resetRkBtn.onclick = openResetRankingModal;
    const resetRkProfBtn = document.getElementById('btn-reset-ranking-prof');
    if (resetRkProfBtn) resetRkProfBtn.onclick = openResetRankingModal;

    q('[data-cal-view]').forEach((b) => { b.onclick = () => { calState.view = b.dataset.calView; render({ keepScroll: window.scrollY }); }; });
    q('[data-cal-year]').forEach((b) => { b.onclick = () => { calState.year = Number(b.dataset.calYear); render({ keepScroll: window.scrollY }); }; });
    q('[data-jump-month]').forEach((b) => { b.onclick = () => { calState.month = Number(b.dataset.jumpMonth); calState.view = 'month'; render({ keepScroll: window.scrollY }); }; });
    const calPrev = document.getElementById('cal-prev');
    if (calPrev) calPrev.onclick = () => { if (calState.month > 1) calState.month--; else if (calState.year > 2026) { calState.year--; calState.month = 12; } render({ keepScroll: window.scrollY }); };
    const calNext = document.getElementById('cal-next');
    if (calNext) calNext.onclick = () => { if (calState.month < 12) calState.month++; else if (calState.year < 2027) { calState.year++; calState.month = 1; } render({ keepScroll: window.scrollY }); };
    q('[data-cal-day]').forEach((b) => { b.onclick = () => { const d = b.dataset.calDay; calState.selectedDate = calState.selectedDate === d ? null : d; render({ keepScroll: window.scrollY }); }; });
    const clearDayBtn = document.getElementById('cal-clear-day');
    if (clearDayBtn) clearDayBtn.onclick = () => { calState.selectedDate = null; agendaFilter.person = ''; render({ keepScroll: window.scrollY }); };
    const filterPersonEl = document.getElementById('filter-person');
    if (filterPersonEl) filterPersonEl.onchange = () => { agendaFilter.person = filterPersonEl.value; render({ keepScroll: window.scrollY }); };
    const exportMonthBtn = document.getElementById('btn-export-month-agenda');
    if (exportMonthBtn) exportMonthBtn.onclick = () => openExportAgendaModal(calState.year, calState.month);
    const exportMonthLeaderBtn = document.getElementById('btn-export-month-leader');
    if (exportMonthLeaderBtn) exportMonthLeaderBtn.onclick = () => openExportAgendaModal(calState.year, calState.month);
    const goLeaderSenhasBtn = document.getElementById('btn-go-leader-senhas');
    if (goLeaderSenhasBtn) goLeaderSenhasBtn.onclick = () => {
      if (!isLeaderActive()) return;
      tab = 'lider';
      leaderUI.tab = 'senhas';
      render();
      window.scrollTo(0, 0);
    };
    q('[data-toggle-insta-eye]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.toggleInstaEye;
        if (instaRevealSet.has(id)) instaRevealSet.delete(id);
        else instaRevealSet.add(id);
        render({ keepScroll: window.scrollY });
      };
    });
    q('[data-copy-insta-pwd]').forEach((b) => {
      b.onclick = async () => {
        const acc = normalizeInstaAccounts(S.instaAccounts).find((x) => x.id === b.dataset.copyInstaPwd);
        if (!acc || !acc.password) return;
        const ok = await copyTextSafe(acc.password);
        showToast(ok ? `Senha de ${acc.name} copiada!` : 'Não foi possível copiar.', { type: ok ? 'ok' : 'warn' });
      };
    });
    q('[data-copy-insta-handle]').forEach((b) => {
      b.onclick = async () => {
        const acc = normalizeInstaAccounts(S.instaAccounts).find((x) => x.id === b.dataset.copyInstaHandle);
        if (!acc || !acc.handle) return;
        const ok = await copyTextSafe(acc.handle);
        showToast(ok ? `Usuário de ${acc.name} copiado!` : 'Não foi possível copiar.', { type: ok ? 'ok' : 'warn' });
      };
    });

    q('[data-creator-mode]').forEach((b) => { b.onclick = () => { syncDraftFieldsFromDOM(); creatorState.mode = b.dataset.creatorMode; err = ''; render({ keepScroll: window.scrollY }); }; });
    q('[data-creator-rec]').forEach((b) => { b.onclick = () => { syncDraftFieldsFromDOM(); creatorState.recurrence = b.dataset.creatorRec; creatorState.preview = null; err = ''; render({ keepScroll: window.scrollY }); }; });
    q('[data-wday]').forEach((b) => {
      b.onclick = () => {
        syncDraftFieldsFromDOM();
        const w = Number(b.dataset.wday);
        if (creatorState.weekdays.includes(w)) { if (creatorState.weekdays.length > 1) creatorState.weekdays = creatorState.weekdays.filter((x) => x !== w); }
        else creatorState.weekdays.push(w);
        creatorState.preview = null; render({ keepScroll: window.scrollY });
      };
    });
    q('[data-auto-role]').forEach((b) => {
      b.onclick = () => {
        syncDraftFieldsFromDOM();
        const r = b.dataset.autoRole;
        if (creatorState.autoRoles.includes(r)) { if (creatorState.autoRoles.length > 1) creatorState.autoRoles = creatorState.autoRoles.filter((x) => x !== r); }
        else creatorState.autoRoles.push(r);
        creatorState.preview = null; render({ keepScroll: window.scrollY });
      };
    });
    q('[data-auto-pool]').forEach((b) => {
      b.onclick = () => {
        syncDraftFieldsFromDOM();
        const id = b.dataset.autoPool;
        if (creatorState.autoPool.includes(id)) { if (creatorState.autoPool.length > 1) creatorState.autoPool = creatorState.autoPool.filter((x) => x !== id); }
        else creatorState.autoPool.push(id);
        creatorState.preview = null; render({ keepScroll: window.scrollY });
      };
    });

    const drawBtn = document.getElementById('btn-draw-preview');
    if (drawBtn) drawBtn.onclick = () => {
      syncDraftFieldsFromDOM();
      const time = creatorState.draftTime;
      const culto = (creatorState.draftCulto || '').trim();
      const dept = getDeptName();
      const showFormErr = (msg) => { err = msg; const el = document.getElementById('err'); if (el) el.textContent = msg; };
      if (!culto || !TIME_RE.test(time)) { showFormErr('Preencha horário e nome do culto.'); return; }
      if (!creatorState.autoRoles.length || !creatorState.autoPool.length) { showFormErr('Selecione pelo menos uma função e uma pessoa.'); return; }
      let dates = [];
      if (creatorState.recurrence === 'recurring') {
        dates = generateDatesInPeriod(creatorState.draftStart, creatorState.draftEnd, creatorState.weekdays)
          .filter((iso) => {
            const dt = parseISODate(iso);
            return dt && ALLOWED_YEARS.includes(dt.getFullYear());
          });
        if (!dates.length) { showFormErr('Nenhuma data encontrada nesse período (2026–2027).'); return; }
      } else {
        const parsedDate = parseISODate(creatorState.draftDate);
        if (!parsedDate || !ALLOWED_YEARS.includes(parsedDate.getFullYear())) {
          showFormErr('Escolha uma data válida entre 2026 e 2027.');
          return;
        }
        dates = [creatorState.draftDate];
      }
      err = '';
      creatorState.preview = generateBalancedDraw(dates, creatorState.autoRoles, creatorState.autoPool, culto, dept, time);
      render({ keepScroll: window.scrollY });
      showToast('Sorteio equilibrado gerado! Confira a prévia antes de confirmar.');
    };
    const clearPrevBtn = document.getElementById('btn-clear-preview');
    if (clearPrevBtn) clearPrevBtn.onclick = () => { creatorState.preview = null; render({ keepScroll: window.scrollY }); };
    const textAreaEl = document.getElementById('f-scale-text');
    if (textAreaEl) textAreaEl.oninput = () => { creatorState.textDraft = textAreaEl.value; };
    const fillExampleBtn = document.getElementById('btn-fill-text-example');
    if (fillExampleBtn) fillExampleBtn.onclick = () => {
      const sampleDate = fmtShortDate(creatorState.draftDate || off(3));
      const pList = getPeople().map((x) => x.nome);
      const rList = getRoles();
      const exLines = [
        getOrg().defaultCulto || 'Culto da Família',
        `Domingo ${sampleDate} às ${getOrg().defaultTime || '18h30'}`,
        ...rList.slice(0, Math.min(4, pList.length)).map((r, idx) => `${r}: ${pList[idx]}`)
      ];
      creatorState.textDraft = exLines.join('\n');
      err = '';
      render({ keepScroll: window.scrollY });
    };
    const parseTextBtn = document.getElementById('btn-parse-scale-text');
    if (parseTextBtn) parseTextBtn.onclick = () => {
      syncDraftFieldsFromDOM();
      const raw = (creatorState.textDraft || '').trim();
      if (!raw) {
        err = 'Escreva ou cole o texto da escala antes de ler.';
        const el = document.getElementById('err'); if (el) el.textContent = err;
        return;
      }
      const parsed = parseScaleTextInput(raw);
      if (!parsed.length) {
        err = 'Não foi possível interpretar o texto. Tente incluir culto, dia, horário, pessoas e funções.';
        const el = document.getElementById('err'); if (el) el.textContent = err;
        return;
      }
      err = '';
      creatorState.textParsed = parsed;
      render({ keepScroll: window.scrollY });
      showToast(`${parsed.length} ${parsed.length === 1 ? 'escala lida' : 'escalas lidas'}! Confira a prévia abaixo.`);
    };
    const clearTextPrevBtn = document.getElementById('btn-clear-text-preview');
    if (clearTextPrevBtn) clearTextPrevBtn.onclick = () => { creatorState.textParsed = null; err = ''; render({ keepScroll: window.scrollY }); };
    const loadTextManualBtn = document.getElementById('btn-load-text-manual');
    if (loadTextManualBtn) loadTextManualBtn.onclick = () => {
      if (!creatorState.textParsed || !creatorState.textParsed.length) return;
      const sc = creatorState.textParsed[0];
      creatorState.mode = 'manual';
      creatorState.recurrence = 'single';
      creatorState.draftDate = sc.date;
      creatorState.draftTime = sc.time;
      creatorState.draftCulto = sc.culto;
      creatorState.prefillAssign = sc.assign.map((a) => ({ who: a.who, role: a.role }));
      creatorState.textParsed = null;
      err = '';
      render({ keepScroll: window.scrollY });
      showToast('Campos preenchidos! Revise e clique em Criar escala.');
    };
    const confirmTextScalesBtn = document.getElementById('btn-confirm-text-scales');
    if (confirmTextScalesBtn) confirmTextScalesBtn.onclick = () => {
      if (!creatorState.textParsed || !creatorState.textParsed.length) return;
      const valid = creatorState.textParsed.filter((sc) => sc.assign && sc.assign.length > 0);
      if (!valid.length) {
        err = 'Adicione pelo menos uma pessoa e função reconhecida no texto antes de criar.';
        const el = document.getElementById('err'); if (el) el.textContent = err;
        return;
      }
      for (const sc of valid) {
        S.escalas.push({
          id: ++S.nid,
          date: sc.date,
          time: sc.time,
          culto: sc.culto,
          dept: sc.dept || getDeptName(),
          songs: [],
          assign: sc.assign.map((a) => ({ who: a.who, role: a.role, status: 'pending' }))
        });
      }
      creatorState.textParsed = null;
      creatorState.textDraft = '';
      err = '';
      save();
      render();
      showToast(`${valid.length} ${valid.length === 1 ? 'escala criada' : 'escalas criadas'} pelo texto!`, { type: 'ok' });
    };
    const confirmDrawBtn = document.getElementById('btn-confirm-draw');
    if (confirmDrawBtn) confirmDrawBtn.onclick = () => {
      if (!creatorState.preview || !creatorState.preview.length) return;
      const count = creatorState.preview.length;
      for (const sc of creatorState.preview) {
        S.escalas.push({ id: ++S.nid, date: sc.date, time: sc.time, culto: sc.culto, dept: sc.dept, songs: [], assign: sc.assign });
      }
      creatorState.preview = null; save(); render();
      showToast(`${count} ${count === 1 ? 'escala automática criada' : 'escalas automáticas criadas'}!`, { type: 'ok' });
    };

    q('[data-edit]').forEach((b) => { b.onclick = () => { editingId = Number(b.dataset.edit); err = ''; render(); const card = document.getElementById('scale-form-card'); if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
    q('[data-del]').forEach((b) => { b.onclick = () => openDeleteModal(Number(b.dataset.del)); });
    const cancelEditBtn = document.getElementById('cancel-edit');
    if (cancelEditBtn) cancelEditBtn.onclick = () => { editingId = null; err = ''; render(); };
    q('[data-who]').forEach((chk) => { chk.onchange = () => { const row = document.querySelector(`[data-pick-row="${chk.dataset.who}"]`); if (row) row.classList.toggle('on', chk.checked); }; });

    const criarBtn = document.getElementById('criar');
    if (criarBtn) criarBtn.onclick = () => {
      const existing = editingId ? S.escalas.find((x) => x.id === editingId) : null;
      syncDraftFieldsFromDOM();
      const t = document.getElementById('f-time').value;
      const c = document.getElementById('f-culto').value.trim();
      const dept = getDeptName();
      const showFormErr = (msg) => { err = msg; const el = document.getElementById('err'); if (el) el.textContent = msg; };
      const prevMap = new Map();
      if (existing) for (const a of existing.assign) prevMap.set(a.who, a);
      const assign = [...q('[data-who]')].filter((x) => x.checked).map((x) => {
        const roleSel = document.querySelector(`[data-role="${x.dataset.who}"]`);
        const role = roleSel ? roleSel.value : getRoles()[0];
        const prev = prevMap.get(x.dataset.who);
        // Se a função mudou, volta para pendente para evitar confusão no culto
        const status = prev && prev.role === role ? prev.status : 'pending';
        return { who: x.dataset.who, role, status };
      });
      if (!t || !TIME_RE.test(t) || !c) { showFormErr('Preencha horário e nome do culto.'); return; }
      if (!assign.length) { showFormErr('Escolha pelo menos uma pessoa para servir.'); return; }
      if (existing) {
        const d = document.getElementById('f-date').value;
        const parsedDate = parseISODate(d);
        if (!parsedDate || !ALLOWED_YEARS.includes(parsedDate.getFullYear())) {
          showFormErr('Escolha uma data válida entre 2026 e 2027.'); return;
        }
        const prevSongs = Array.isArray(existing.songs) ? existing.songs : [];
        const rawSongs = document.getElementById('f-songs').value.split('\n').map((s) => s.trim()).filter(Boolean);
        const songs = rawSongs.map((line) => {
          const dashIdx = line.indexOf(' - ');
          const title = (dashIdx > 0 ? line.slice(0, dashIdx) : line).trim();
          const artist = (dashIdx > 0 ? line.slice(dashIdx + 3) : '').trim();
          const match = prevSongs.find((ps) => ps.title.toLowerCase() === title.toLowerCase() && (ps.artist || '').toLowerCase() === artist.toLowerCase());
          return match ? { ...match } : { id: ++S.nid, title, artist, by: me };
        });
        existing.date = d; existing.time = t; existing.culto = c; existing.dept = dept; existing.songs = songs; existing.assign = assign;
        editingId = null; err = ''; save(); render(); showToast('Escala atualizada!', { type: 'ok' }); return;
      }
      let dates = [];
      if (creatorState.recurrence === 'recurring') {
        dates = generateDatesInPeriod(creatorState.draftStart, creatorState.draftEnd, creatorState.weekdays)
          .filter((iso) => { const dt = parseISODate(iso); return dt && ALLOWED_YEARS.includes(dt.getFullYear()); });
        if (!dates.length) { showFormErr('Nenhuma data encontrada nesse período (2026–2027).'); return; }
      } else {
        const d = document.getElementById('f-date').value;
        const parsedDate = parseISODate(d);
        if (!parsedDate || !ALLOWED_YEARS.includes(parsedDate.getFullYear())) {
          showFormErr('Escolha uma data válida entre 2026 e 2027.'); return;
        }
        dates = [d];
      }
      for (const date of dates) {
        S.escalas.push({ id: ++S.nid, date, time: t, culto: c, dept, songs: [], assign: assign.map((a) => ({ who: a.who, role: a.role, status: 'pending' })) });
      }
      creatorState.prefillAssign = null;
      err = ''; save(); render();
      showToast(dates.length > 1 ? `${dates.length} escalas criadas!` : 'Escala criada!', { type: 'ok' });
    };

    // Chat (sem áudio)
    const emojiToggle = document.getElementById('btn-emoji-toggle');
    if (emojiToggle) emojiToggle.onclick = () => {
      const input = document.getElementById('msg');
      const curText = input ? input.value : '';
      chatUI.emojiOpen = !chatUI.emojiOpen; render({ keepScroll: window.scrollY });
      const ni = document.getElementById('msg'); if (ni) { ni.value = curText; ni.focus(); }
    };
    q('[data-emoji-cat]').forEach((b) => {
      b.onclick = () => {
        const input = document.getElementById('msg');
        const curText = input ? input.value : '';
        chatUI.emojiCat = Number(b.dataset.emojiCat); render({ keepScroll: window.scrollY });
        const ni = document.getElementById('msg'); if (ni) ni.value = curText;
      };
    });
    q('[data-insert-emoji]').forEach((b) => {
      b.onclick = () => {
        const input = document.getElementById('msg'); if (!input) return;
        const em = b.dataset.insertEmoji;
        const start = input.selectionStart != null ? input.selectionStart : input.value.length;
        const end = input.selectionEnd != null ? input.selectionEnd : input.value.length;
        input.value = input.value.slice(0, start) + em + input.value.slice(end);
        chatUI.draft = input.value;
        input.focus(); input.selectionStart = input.selectionEnd = start + em.length;
      };
    });
    const photoBtn = document.getElementById('btn-chat-photo');
    const photoInput = document.getElementById('chat-photo-input');
    if (photoBtn && photoInput) {
      photoBtn.onclick = () => { photoInput.value = ''; photoInput.click(); };
      photoInput.onchange = async () => {
        const file = photoInput.files && photoInput.files[0]; if (!file) return;
        try {
          const dataUrl = await readImageAsDataUrl(file, 960, 0.72, false);
          const input = document.getElementById('msg');
          S.chat.push({ id: ++S.nid, who: me, text: input ? input.value.trim() : '', image: dataUrl, t: Date.now() });
          if (input) input.value = '';
          chatUI.emojiOpen = false; save(); render();
          window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        } catch (e) { showToast(e.message || 'Erro ao enviar foto.', { type: 'err' }); }
      };
    }
    const fileBtn = document.getElementById('btn-chat-file');
    const fileInput = document.getElementById('chat-file-input');
    if (fileBtn && fileInput) {
      fileBtn.onclick = () => { fileInput.value = ''; fileInput.click(); };
      fileInput.onchange = async () => {
        const file = fileInput.files && fileInput.files[0]; if (!file) return;
        const extMimeMap = { md: 'text/plain', txt: 'text/plain', csv: 'text/csv', json: 'application/json', pdf: 'application/pdf' };
        const extMatch = (String(file.name || '').toLowerCase().match(/\.([a-z0-9]+)$/) || [])[1] || '';
        const rawMime = String(file.type || '').toLowerCase();
        const mime = (!rawMime || rawMime === 'application/octet-stream') ? (extMimeMap[extMatch] || rawMime) : rawMime;
        const safeName = sanitizeFileName(file.name);
        if (mime.startsWith('audio/') || AUDIO_EXT_RE.test(safeName)) {
          showToast('Envio de áudio não é permitido neste chat.', { type: 'err' }); return;
        }
        if (!SAFE_FILE_EXT_RE.test(safeName) || (mime && mime !== 'application/octet-stream' && !SAFE_FILE_MIMES.has(mime))) {
          showToast('Tipo de arquivo não permitido por segurança.', { type: 'err', duration: 4200 }); return;
        }
        if (file.size > MAX_LOCAL_FILE_BYTES) {
          showToast(`No modo local, envie arquivos de até 400 KB (${fmtBytes(file.size)} selecionado).`, { type: 'err', duration: 4800 }); return;
        }
        try {
          const dataUrl = await readFileAsDataUrl(file);
          if (!safeDataUrl(dataUrl, 'file')) {
            showToast('Conteúdo de arquivo não suportado por segurança.', { type: 'err' }); return;
          }
          const input = document.getElementById('msg');
          S.chat.push({ id: ++S.nid, who: me, text: input ? input.value.trim() : '', file: { name: safeName, size: file.size, type: mime || 'application/octet-stream', data: dataUrl }, t: Date.now() });
          if (input) input.value = '';
          chatUI.draft = '';
          chatUI.emojiOpen = false; save(); render();
          window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        } catch (_) { showToast('Não foi possível anexar o arquivo.', { type: 'err' }); }
      };
    }
    q('[data-lightbox]').forEach((img) => { img.onclick = () => openLightbox(img.dataset.lightbox); });

    const sendBtn = document.getElementById('enviar');
    if (sendBtn) {
      const input = document.getElementById('msg');
      const bindChatListActions = () => {
        const listEl = document.getElementById('chat-list');
        if (!listEl) return;
        listEl.querySelectorAll('[data-lightbox]').forEach((im) => { im.onclick = () => openLightbox(im.dataset.lightbox); });
        listEl.querySelectorAll('[data-del-msg]').forEach((btn) => {
          btn.onclick = () => {
            const msgId = Number(btn.dataset.delMsg);
            const target = S.chat.find((m) => m.id === msgId);
            if (!target) return;
            if (target.who !== me && !isLeaderActive()) return;
            S.chat = S.chat.filter((m) => m.id !== msgId);
            save();
            listEl.innerHTML = buildChatMessagesHTML();
            bindChatListActions();
            const chip = document.getElementById('chat-count-chip');
            if (chip) chip.textContent = `${S.chat.length} ${S.chat.length === 1 ? 'msg' : 'msgs'}`;
            updateNavBadgesDOM();
            showToast('Mensagem apagada.');
          };
        });
      };
      bindChatListActions();
      input.oninput = () => { chatUI.draft = input.value; };
      const sendMessage = () => {
        const text = input.value.trim(); if (!text) return;
        S.chat.push({ id: ++S.nid, who: me, text: text.slice(0, 1200), t: Date.now() });
        save(); input.value = ''; chatUI.draft = ''; chatUI.emojiOpen = false;
        const listEl = document.getElementById('chat-list');
        if (listEl) {
          listEl.innerHTML = buildChatMessagesHTML();
          bindChatListActions();
        }
        const chip = document.getElementById('chat-count-chip');
        if (chip) chip.textContent = `${S.chat.length} ${S.chat.length === 1 ? 'msg' : 'msgs'}`;
        updateNavBadgesDOM();
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        input.focus();
      };
      sendBtn.onclick = sendMessage;
      input.onkeydown = (ev) => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); sendMessage(); } };
    }

    // Perfil
    q('[data-prof-tab]').forEach((b) => {
      b.onclick = () => {
        profileUI.tab = b.dataset.profTab;
        render({ keepScroll: window.scrollY });
      };
    });

    const syncProfileLiveUI = () => {
      const p = P(me);
      const d = getProfileDraft(p);
      const isDirty = isProfileDraftDirty(p);
      const prevName = document.getElementById('prof-prev-name');
      const prevSub = document.getElementById('prof-prev-sub');
      const display = d.emoji.trim() ? `${(d.nome || p.nome).trim()} ${d.emoji.trim()}` : (d.nome || p.nome).trim();
      if (prevName) prevName.textContent = display || p.nome;
      if (prevSub) prevSub.textContent = d.apelido.trim() ? `"${d.apelido.trim()}" · ${p.lider ? 'Líder' : 'Voluntário'}` : (p.lider ? 'Líder / Desenvolvedor' : 'Ministério de Mídias Sociais');
      const bar = document.getElementById('prof-save-bar');
      const status = document.getElementById('prof-dirty-msg');
      if (bar) bar.classList.toggle('is-dirty', isDirty);
      if (status) {
        status.innerHTML = isDirty
          ? `${ICONS.alertCircle}<span>Você tem alterações não salvas</span>`
          : `${ICONS.checkCircle}<span>Dados atualizados${p.updatedAt ? ` · ${fmtUpdatedAt(p.updatedAt)}` : ''}</span>`;
      }
      const tabDados = document.querySelector('[data-prof-tab="dados"]');
      if (tabDados) {
        let dot = tabDados.querySelector('.dirty-dot');
        if (isDirty && !dot) {
          dot = document.createElement('span');
          dot.className = 'dirty-dot';
          dot.title = 'Alterações não salvas';
          tabDados.appendChild(dot);
        } else if (!isDirty && dot) {
          dot.remove();
        }
      }
      const errEl = document.getElementById('prof-err');
      if (errEl) errEl.textContent = '';
    };

    const upAvatar = document.getElementById('btn-upload-avatar');
    const avatarInput = document.getElementById('avatar-file-input');
    if (upAvatar && avatarInput) {
      upAvatar.onclick = () => { avatarInput.value = ''; avatarInput.click(); };
      avatarInput.onchange = async () => {
        const file = avatarInput.files && avatarInput.files[0]; if (!file) return;
        try {
          const dataUrl = await readImageAsDataUrl(file, 220, 0.84, true);
          const prof = ensureProfile(me);
          prof.photo = dataUrl;
          prof.updatedAt = Date.now();
          save(); render({ keepScroll: window.scrollY });
          showToast('Foto de perfil atualizada!', { type: 'ok' });
        } catch (e) { showToast(e.message || 'Erro ao salvar foto.', { type: 'err' }); }
      };
    }
    const rmAvatar = document.getElementById('btn-remove-avatar');
    if (rmAvatar) rmAvatar.onclick = () => {
      if (S.profiles[me]) {
        S.profiles[me].photo = '';
        S.profiles[me].updatedAt = Date.now();
      }
      save(); render({ keepScroll: window.scrollY }); showToast('Foto removida.');
    };

    const toggleProfEmoji = document.getElementById('btn-toggle-prof-emoji');
    if (toggleProfEmoji) toggleProfEmoji.onclick = () => {
      profileUI.emojiOpen = !profileUI.emojiOpen;
      render({ keepScroll: window.scrollY });
    };
    const clearProfEmoji = document.getElementById('btn-clear-prof-emoji');
    if (clearProfEmoji) clearProfEmoji.onclick = () => {
      const p = P(me);
      getProfileDraft(p).emoji = '';
      render({ keepScroll: window.scrollY });
    };
    q('[data-pick-prof-emoji]').forEach((b) => {
      b.onclick = () => {
        const p = P(me);
        const d = getProfileDraft(p);
        d.emoji = b.dataset.pickProfEmoji;
        const el = document.getElementById('prof-emoji');
        if (el) el.value = d.emoji;
        q('[data-pick-prof-emoji]').forEach((x) => x.classList.toggle('on', x === b));
        syncProfileLiveUI();
      };
    });

    q('[data-prof-role]').forEach((b) => {
      b.onclick = () => {
        const p = P(me);
        const d = getProfileDraft(p);
        const role = b.dataset.profRole;
        if (!Array.isArray(d.funcoesFav)) d.funcoesFav = [];
        if (d.funcoesFav.includes(role)) d.funcoesFav = d.funcoesFav.filter((r) => r !== role);
        else d.funcoesFav.push(role);
        render({ keepScroll: window.scrollY });
      };
    });

    const bindProfInput = (id, key, opts) => {
      const el = document.getElementById(id);
      if (!el) return;
      const o = opts || {};
      el.oninput = () => {
        const p = P(me);
        const d = getProfileDraft(p);
        let val = el.value;
        if (o.mask === 'phone') {
          const prevPos = el.selectionStart != null ? el.selectionStart : val.length;
          const digitsBefore = val.slice(0, prevPos).replace(/\D/g, '').length;
          val = formatPhoneBR(val);
          el.value = val;
          let nextPos = val.length;
          let seen = 0;
          for (let i = 0; i < val.length; i++) {
            if (/\d/.test(val[i])) seen++;
            if (seen === digitsBefore) { nextPos = i + 1; break; }
          }
          if (digitsBefore === 0) nextPos = 0;
          try { el.setSelectionRange(nextPos, nextPos); } catch (_) {}
        }
        d[key] = val;
        if (o.counterId && o.max) {
          const cnt = document.getElementById(o.counterId);
          if (cnt) cnt.textContent = `${val.length}/${o.max}`;
        }
        syncProfileLiveUI();
      };
      if (el.tagName === 'SELECT' || el.type === 'date') {
        el.onchange = el.oninput;
      }
    };
    bindProfInput('prof-name', 'nome', { counterId: 'cnt-prof-name', max: 40 });
    bindProfInput('prof-nick', 'apelido', { counterId: 'cnt-prof-nick', max: 30 });
    bindProfInput('prof-emoji', 'emoji');
    bindProfInput('prof-bio', 'bio', { counterId: 'cnt-prof-bio', max: 140 });
    bindProfInput('prof-phone', 'telefone', { mask: 'phone' });
    bindProfInput('prof-email', 'email');
    bindProfInput('prof-bday', 'aniversario');
    bindProfInput('prof-avail', 'disponibilidade');

    // Controles da mini-agenda de disponibilidade
    const availPrevBtn = document.getElementById('avail-prev');
    if (availPrevBtn) availPrevBtn.onclick = () => {
      if (profileUI.availMonth > 1) profileUI.availMonth--;
      else if (profileUI.availYear > 2026) { profileUI.availYear--; profileUI.availMonth = 12; }
      render({ keepScroll: window.scrollY });
    };
    const availNextBtn = document.getElementById('avail-next');
    if (availNextBtn) availNextBtn.onclick = () => {
      if (profileUI.availMonth < 12) profileUI.availMonth++;
      else if (profileUI.availYear < 2027) { profileUI.availYear++; profileUI.availMonth = 1; }
      render({ keepScroll: window.scrollY });
    };
    q('[data-avail-wday]').forEach((b) => {
      b.onclick = () => {
        const w = Number(b.dataset.availWday);
        if (!Array.isArray(profileUI.availDraftWeekdays)) profileUI.availDraftWeekdays = [];
        if (profileUI.availDraftWeekdays.includes(w)) profileUI.availDraftWeekdays = profileUI.availDraftWeekdays.filter((x) => x !== w);
        else profileUI.availDraftWeekdays.push(w);
        render({ keepScroll: window.scrollY });
      };
    });
    q('[data-avail-day]').forEach((b) => {
      b.onclick = () => {
        const iso = b.dataset.availDay;
        if (!Array.isArray(profileUI.availDraftDates)) profileUI.availDraftDates = [];
        if (profileUI.availDraftDates.includes(iso)) profileUI.availDraftDates = profileUI.availDraftDates.filter((x) => x !== iso);
        else profileUI.availDraftDates.push(iso);
        render({ keepScroll: window.scrollY });
      };
    });
    const confirmAvailBtn = document.getElementById('btn-confirm-avail');
    if (confirmAvailBtn) confirmAvailBtn.onclick = () => {
      const prof = ensureProfile(me);
      prof.unavailDates = Array.from(new Set(profileUI.availDraftDates || [])).sort();
      prof.unavailWeekdays = Array.from(new Set(profileUI.availDraftWeekdays || [])).sort();
      prof.availConfirmed = true;
      prof.updatedAt = Date.now();
      save();
      render({ keepScroll: window.scrollY });
      showToast('Disponibilidade confirmada! A criação de escalas vai respeitar seus dias.', { type: 'ok' });
    };

    const discardProfBtn = document.getElementById('btn-discard-profile');
    if (discardProfBtn) discardProfBtn.onclick = () => {
      resetProfileDraft();
      render({ keepScroll: window.scrollY });
      showToast('Alterações descartadas.');
    };

    const saveProfBtn = document.getElementById('btn-save-profile');
    if (saveProfBtn) saveProfBtn.onclick = () => {
      const p = P(me);
      const d = getProfileDraft(p);
      const nome = (d.nome || '').trim().slice(0, 40);
      const emoji = (d.emoji || '').trim().slice(0, 8);
      const apelido = (d.apelido || '').trim().slice(0, 30);
      const bio = (d.bio || '').trim().slice(0, 140);
      const aniversario = d.aniversario && parseISODate(d.aniversario) ? d.aniversario : '';
      const errEl = document.getElementById('prof-err');

      if (!nome) {
        if (errEl) errEl.textContent = 'O nome de exibição não pode ficar vazio.';
        const ne = document.getElementById('prof-name'); if (ne) ne.focus();
        return;
      }

      const prof = ensureProfile(me);
      Object.assign(prof, {
        nome,
        emoji,
        apelido,
        bio,
        aniversario,
        updatedAt: Date.now()
      });
      resetProfileDraft();
      save();
      render({ keepScroll: window.scrollY });
      showToast('Dados do perfil salvos com sucesso!', { type: 'ok' });
    };

    const changePwBtn = document.getElementById('btn-change-pw');
    if (changePwBtn) changePwBtn.onclick = () => openPasswordModal(me);
    const toggleNotif = document.getElementById('toggle-notif');
    if (toggleNotif) toggleNotif.onclick = async () => {
      if (!notifPrefs.enabled) {
        if (typeof Notification !== 'undefined' && Notification.permission === 'default') { try { await Notification.requestPermission(); } catch (_) {} }
        notifPrefs.enabled = true; saveNotifPrefs(); render({ keepScroll: window.scrollY });
        showToast('Lembretes ativados!', { type: 'ok' }); checkAndFireBrowserNotifications();
      } else {
        notifPrefs.enabled = false; saveNotifPrefs(); render({ keepScroll: window.scrollY });
        showToast('Lembretes desativados.');
      }
    };
    const notifLead = document.getElementById('notif-lead');
    if (notifLead) notifLead.onchange = () => { notifPrefs.leadHours = Number(notifLead.value); saveNotifPrefs(); showToast('Antecedência de lembrete atualizada.'); };
    const notifMissionFreq = document.getElementById('notif-mission-freq');
    if (notifMissionFreq) notifMissionFreq.onchange = () => { notifPrefs.missionFreq = notifMissionFreq.value === 'daily2' ? 'daily2' : 'daily1'; saveNotifPrefs(); showToast('Frequência diária de missões atualizada!'); };
    const testNotif = document.getElementById('btn-test-notif');
    if (testNotif) testNotif.onclick = async () => {
      if (typeof Notification === 'undefined') { showToast('Este navegador não suporta notificações.', { type: 'err' }); return; }
      try {
        if (Notification.permission === 'default') await Notification.requestPermission();
        if (Notification.permission === 'granted') {
          const opts = { body: 'Notificações funcionando! Você será lembrado antes das suas escalas.', icon: './icon-192.png' };
          if ('serviceWorker' in navigator) {
            const reg = await navigator.serviceWorker.getRegistration();
            if (reg && typeof reg.showNotification === 'function') {
              await reg.showNotification('Escalas da Mídia', opts);
            } else {
              new Notification('Escalas da Mídia', opts);
            }
          } else {
            new Notification('Escalas da Mídia', opts);
          }
          showToast('Notificação enviada!', { type: 'ok' });
        } else {
          showToast('Permissão de notificação bloqueada no navegador.', { type: 'err' });
        }
      } catch (_) {
        showToast('Não foi possível exibir a notificação neste navegador.', { type: 'err' });
      }
      render({ keepScroll: window.scrollY });
    };

    q('[data-theme-set]').forEach((b) => {
      b.onclick = () => {
        applyTheme(b.dataset.themeSet);
        q('[data-theme-set]').forEach((btn) => {
          const isMatch = btn.dataset.themeSet === themeMode;
          btn.classList.toggle('on', isMatch);
          btn.setAttribute('aria-pressed', String(isMatch));
          const chk = btn.querySelector('.theme-check');
          if (chk) chk.innerHTML = isMatch ? ICONS.check : '';
        });
      };
    });

    const sbPush = document.getElementById('btn-sb-push');
    if (sbPush) sbPush.onclick = async () => {
      sbPush.disabled = true; const res = await syncNow(true); sbPush.disabled = false;
      if (res.ok) { render({ keepScroll: window.scrollY }); showToast('Dados enviados para o Supabase!', { type: 'ok' }); }
      else showToast(`Erro ao enviar: ${res.error || res.reason}`, { type: 'err' });
    };
    const sbPull = document.getElementById('btn-sb-pull');
    if (sbPull) sbPull.onclick = async () => {
      if (!cloudReady()) { showToast('Supabase não configurado neste dispositivo.', { type: 'err' }); return; }
      sbPull.disabled = true; const res = await window.SUPABASE_SYNC.pullState(); sbPull.disabled = false;
      if (!res.ok) { showToast(`Erro ao buscar: ${res.error || res.reason}`, { type: 'err' }); return; }
      if (res.empty || !res.payload) { showToast('Nenhum dado encontrado no Supabase ainda.'); return; }
      const parsed = normalizeState(res.payload);
      if (!parsed) { showToast('Dados remotos em formato inesperado.', { type: 'err' }); return; }
      const merged = normalizeState(mergeState(syncBase || {}, S, parsed)) || parsed;
      S = merged; setSyncBase(parsed); syncVersion = res.updatedAt; resetProfileDraft(); save({ skipCloud: true }); render(); showToast('Dados mesclados com o Supabase!', { type: 'ok' });
    };

    const exportBtn = document.getElementById('btn-export');
    if (exportBtn) exportBtn.onclick = () => {
      try {
        const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = `escalas-midia-backup-${hoje()}.json`;
        document.body.appendChild(a); a.click(); a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('Backup exportado!', { type: 'ok' });
      } catch (_) { showToast('Erro ao exportar backup.', { type: 'err' }); }
    };
    const importBtn = document.getElementById('btn-import');
    const importInput = document.getElementById('import-file');
    if (importBtn && importInput) {
      importBtn.onclick = () => { importInput.value = ''; importInput.click(); };
      importInput.onchange = async () => {
        const file = importInput.files && importInput.files[0]; if (!file) return;
        try {
          const parsed = normalizeState(JSON.parse(await file.text()));
          if (!parsed) { showToast('Arquivo de backup inválido.', { type: 'err' }); return; }
          S = parsed; editingId = null; resetProfileDraft(); save(); render(); showToast('Backup importado com sucesso!', { type: 'ok' });
        } catch (_) { showToast('Não foi possível ler o arquivo JSON.', { type: 'err' }); }
      };
    }
    const sairBtn = document.getElementById('sair');
    if (sairBtn) sairBtn.onclick = logout;
    bindLeaderControls();
    bindMissionsControls();
    bindNoticesControls();
  }

  /* =========================================================
     MISSÕES & DESAFIOS — v4.4.0
     Regras, Permissões, Arquitetura, UI/UX, XP & Banco JSON
     ========================================================= */

  const MISSION_STATUS_META = {
    pending:   { label: 'Pendente',         cls: 'warn' },
    accepted:  { label: 'Em andamento',     cls: 'ac' },
    submitted: { label: 'Em análise',       cls: 'hol' },
    approved:  { label: 'Concluída',        cls: 'ok' },
    rejected:  { label: 'Ajuste pedido',    cls: 'no' }
  };

  function resolveMissionTargets(targetType, targetGroup, targetMembers) {
    const people = getPeople();
    if (targetType === 'department') return people.map((p) => p.id);
    if (targetType === 'group' && targetGroup) {
      const matched = people
        .filter((p) => {
          const prof = S.profiles && S.profiles[p.id];
          return prof && Array.isArray(prof.funcoesFav) && prof.funcoesFav.includes(targetGroup);
        })
        .map((p) => p.id);
      return matched.length ? matched : people.map((p) => p.id);
    }
    const validIds = new Set(people.map((p) => p.id));
    return Array.from(new Set((targetMembers || []).filter((id) => validIds.has(id))));
  }

  function getMissionXpEarned(userId) {
    let total = 0;
    for (const m of (S.missions || [])) {
      const pt = (m.participants || []).find((x) => x.userId === userId);
      if (pt && pt.status === 'approved') {
        total += Math.max(0, Number(pt.xpAwarded) || Number(m.xpReward) || 0);
      }
    }
    return total;
  }

  function getMissionStatsForUser(userId) {
    let received = 0;
    let pending = 0;
    let accepted = 0;
    let submitted = 0;
    let approved = 0;
    let rejected = 0;
    let xpEarned = 0;
    for (const m of (S.missions || [])) {
      const pt = (m.participants || []).find((x) => x.userId === userId);
      if (!pt) continue;
      received += 1;
      if (pt.status === 'pending') pending += 1;
      else if (pt.status === 'accepted') accepted += 1;
      else if (pt.status === 'submitted') submitted += 1;
      else if (pt.status === 'approved') {
        approved += 1;
        xpEarned += Math.max(0, Number(pt.xpAwarded) || Number(m.xpReward) || 0);
      } else if (pt.status === 'rejected') rejected += 1;
    }
    return { received, pending, accepted, submitted, approved, rejected, xpEarned };
  }

  function getMissionDeadlineMeta(mission) {
    const dt = parseISODate(mission.dueDate);
    if (!dt) return { label: 'Sem prazo', cls: '', overdue: false, today: false };
    const [hh, mm] = (mission.dueTime || '23:59').split(':').map(Number);
    dt.setHours(hh || 23, mm || 59, 0, 0);
    const now = new Date();
    const diffMs = dt.getTime() - now.getTime();
    const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startDue = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()).getTime();
    const diffDays = Math.round((startDue - startToday) / 86400000);
    if (diffMs < 0) return { label: `Atrasado (${fmtShortDate(mission.dueDate)})`, cls: 'is-overdue', overdue: true, today: false };
    if (diffDays === 0) return { label: `Hoje às ${esc(mission.dueTime)}`, cls: 'is-today', overdue: false, today: true };
    if (diffDays === 1) return { label: `Amanhã às ${esc(mission.dueTime)}`, cls: 'is-soon', overdue: false, today: false };
    return { label: `Até ${fmtShortDate(mission.dueDate)} (${diffDays}d)`, cls: '', overdue: false, today: false };
  }

  function getMissionTargetLabel(m) {
    if (m.targetType === 'department') return getDeptName();
    if (m.targetType === 'group' && m.targetGroup) return `Grupo: ${m.targetGroup}`;
    const count = (m.participants || []).length;
    return `${count} ${count === 1 ? 'membro' : 'membros'}`;
  }

  function getMissionSummaryCounts(mission) {
    const pts = mission.participants || [];
    const total = pts.length;
    const accepted = pts.filter((pt) => pt.status === 'accepted' || pt.status === 'submitted' || pt.status === 'approved' || pt.status === 'rejected').length;
    const submitted = pts.filter((pt) => pt.status === 'submitted').length;
    const approved = pts.filter((pt) => pt.status === 'approved').length;
    const rejected = pts.filter((pt) => pt.status === 'rejected').length;
    const pending = pts.filter((pt) => pt.status === 'pending').length;
    const pct = total > 0 ? Math.round((approved / total) * 100) : 0;
    return { total, accepted, submitted, approved, rejected, pending, pct };
  }

  function getMissionLeaderboard() {
    return getPeople().map((bp) => {
      const st = getMissionStatsForUser(bp.id);
      return { p: P(bp.id), ...st };
    }).sort((a, b) => b.xpEarned - a.xpEarned || b.approved - a.approved || a.p.nome.localeCompare(b.p.nome, 'pt-BR'));
  }

  function openMissionFormModal(missionId) {
    if (!isLeaderActive()) {
      showToast('Apenas o líder pode criar ou editar missões e desafios.', { type: 'err' });
      return;
    }
    const existing = missionId ? (S.missions || []).find((m) => m.id === Number(missionId)) : null;
    const people = getPeople();
    const roles = getRoles();

    const draft = existing ? {
      type: existing.type,
      mode: existing.mode,
      title: existing.title,
      description: existing.description,
      targetType: existing.targetType,
      targetGroup: existing.targetGroup || roles[0] || '',
      targetMembers: ((Array.isArray(existing.targetMembers) && existing.targetMembers.length) ? existing.targetMembers : (existing.participants || []).map((pt) => pt.userId)).slice(),
      dueDate: existing.dueDate,
      dueTime: existing.dueTime || '23:59',
      xpReward: existing.xpReward || 50
    } : {
      type: 'mission',
      mode: 'individual',
      title: '',
      description: '',
      targetType: 'department',
      targetGroup: roles[0] || '',
      targetMembers: people.map((p) => p.id),
      dueDate: off(7),
      dueTime: '23:59',
      xpReward: 50
    };

    const renderTargetPick = () => {
      if (draft.targetType === 'group') {
        const matchedCount = people.filter((p) => {
          const prof = S.profiles && S.profiles[p.id];
          return prof && Array.isArray(prof.funcoesFav) && prof.funcoesFav.includes(draft.targetGroup);
        }).length;
        return `
          <label for="ms-target-group">Qual função / grupo?</label>
          <select id="ms-target-group">
            ${roles.map((r) => `<option value="${esc(r)}" ${draft.targetGroup === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}
          </select>
          <p class="mut xs" style="margin:6px 0 0">${matchedCount > 0 ? `${matchedCount} membro(s) com esta função marcada no perfil.` : 'Nenhum membro marcou esta função no perfil ainda — será enviado para toda a equipe.'}</p>
        `;
      }
      if (draft.targetType === 'members') {
        return `
          <label>Selecione os membros específicos</label>
          <div class="chip-grid" id="ms-member-chips">
            ${people.map((bp) => {
              const p = P(bp.id);
              const on = draft.targetMembers.includes(p.id);
              return `<button type="button" class="chip-toggle ${on ? 'on' : ''}" data-ms-member="${esc(p.id)}">${esc(p.displayName)}</button>`;
            }).join('')}
          </div>
        `;
      }
      return `<p class="mut xs" style="margin:8px 0 0">Será enviado para todos os <strong>${people.length}</strong> integrantes de <strong>${esc(getDeptName())}</strong>.</p>`;
    };

    openModal({
      title: existing ? 'Editar Missão / Desafio' : 'Nova Missão ou Desafio',
      bodyHTML: `
        <div class="seg-2" style="margin-bottom:10px">
          <button type="button" data-ms-type="mission" class="${draft.type === 'mission' ? 'on' : ''}">${ICONS.target}<span>Missão</span></button>
          <button type="button" data-ms-type="challenge" class="${draft.type === 'challenge' ? 'on' : ''}">${ICONS.trophy}<span>Desafio</span></button>
        </div>

        <div id="ms-mode-wrap" class="${draft.type === 'challenge' ? '' : 'is-hidden'}" style="margin-bottom:10px">
          <label style="margin-top:0">Formato do desafio</label>
          <div class="seg-2">
            <button type="button" data-ms-mode="individual" class="${draft.mode === 'individual' ? 'on' : ''}">Individual</button>
            <button type="button" data-ms-mode="collective" class="${draft.mode === 'collective' ? 'on' : ''}">Coletivo</button>
          </div>
        </div>

        <div class="ms-form-field">
          <label for="ms-title">Título *</label>
          <input id="ms-title" maxlength="80" value="${esc(draft.title)}" placeholder="Ex.: Gravar reels dos bastidores do culto" />
        </div>

        <div class="ms-form-field">
          <div class="field-label-row">
            <label for="ms-desc">Objetivo e instruções</label>
            <span class="field-counter" id="ms-desc-cnt">${(draft.description || '').length}/4000</span>
          </div>
          <textarea id="ms-desc" class="ms-desc-textarea" maxlength="4000" rows="5" placeholder="Explique o que precisa ser feito, cole links e informe como comprovar a conclusão.">${esc(draft.description)}</textarea>
        </div>

        <div class="ms-datetime-grid">
          <div class="ms-form-field">
            <label for="ms-due-date">Prazo (data) *</label>
            <input type="date" id="ms-due-date" value="${esc(draft.dueDate)}" />
          </div>
          <div class="ms-form-field">
            <label for="ms-due-time">Horário</label>
            <input type="time" id="ms-due-time" value="${esc(draft.dueTime)}" />
          </div>
        </div>

        <div class="ms-form-field">
          <label for="ms-xp">Recompensa em XP (10 a 2000) *</label>
          <input type="number" id="ms-xp" min="10" max="2000" step="10" value="${draft.xpReward}" />
        </div>

        <div class="ms-form-field">
          <label>Destinatários</label>
          <div class="seg-3">
          <button type="button" data-ms-target="department" class="${draft.targetType === 'department' ? 'on' : ''}">Departamento</button>
          <button type="button" data-ms-target="group" class="${draft.targetType === 'group' ? 'on' : ''}">Grupo</button>
          <button type="button" data-ms-target="members" class="${draft.targetType === 'members' ? 'on' : ''}">Membros</button>
        </div>
        <div id="ms-target-area">${renderTargetPick()}</div>
        </div>

        <div class="err" id="ms-err"></div>
      `,
      footerHTML: `
        <button type="button" class="btn" id="ms-save">${ICONS.check}<span>${existing ? 'Salvar alterações' : 'Publicar e enviar'}</span></button>
        <button type="button" class="btn2" id="ms-cancel">Cancelar</button>
      `,
      onMount: () => {
        const targetArea = document.getElementById('ms-target-area');
        const modeWrap = document.getElementById('ms-mode-wrap');

        const bindTargetInner = () => {
          const grpSel = document.getElementById('ms-target-group');
          if (grpSel) grpSel.onchange = () => { draft.targetGroup = grpSel.value; };
          document.querySelectorAll('#modal-root [data-ms-member]').forEach((btn) => {
            btn.onclick = () => {
              const uid = btn.dataset.msMember;
              if (draft.targetMembers.includes(uid)) {
                draft.targetMembers = draft.targetMembers.filter((x) => x !== uid);
              } else {
                draft.targetMembers.push(uid);
              }
              btn.classList.toggle('on', draft.targetMembers.includes(uid));
            };
          });
        };

        document.querySelectorAll('#modal-root [data-ms-type]').forEach((btn) => {
          btn.onclick = () => {
            draft.type = btn.dataset.msType;
            document.querySelectorAll('#modal-root [data-ms-type]').forEach((x) => x.classList.toggle('on', x === btn));
            if (modeWrap) modeWrap.classList.toggle('is-hidden', draft.type !== 'challenge');
          };
        });

        document.querySelectorAll('#modal-root [data-ms-mode]').forEach((btn) => {
          btn.onclick = () => {
            draft.mode = btn.dataset.msMode;
            document.querySelectorAll('#modal-root [data-ms-mode]').forEach((x) => x.classList.toggle('on', x === btn));
          };
        });

        document.querySelectorAll('#modal-root [data-ms-target]').forEach((btn) => {
          btn.onclick = () => {
            draft.targetType = btn.dataset.msTarget;
            document.querySelectorAll('#modal-root [data-ms-target]').forEach((x) => x.classList.toggle('on', x === btn));
            if (targetArea) targetArea.innerHTML = renderTargetPick();
            bindTargetInner();
          };
        });

        const descEl = document.getElementById('ms-desc');
        const descCnt = document.getElementById('ms-desc-cnt');
        if (descEl && descCnt) {
          descEl.oninput = () => {
            descCnt.textContent = `${descEl.value.length}/4000`;
          };
        }

        bindTargetInner();
        document.getElementById('ms-cancel').onclick = closeModal;
        document.getElementById('ms-save').onclick = () => {
          const title = document.getElementById('ms-title').value.trim().slice(0, 80);
          const description = document.getElementById('ms-desc').value.trim().slice(0, 4000);
          const dueDate = document.getElementById('ms-due-date').value;
          const dueTime = document.getElementById('ms-due-time').value || '23:59';
          const rawXp = Math.round(Number(document.getElementById('ms-xp').value));
          const xpReward = Number.isFinite(rawXp) ? Math.min(2000, rawXp) : 0;
          const errEl = document.getElementById('ms-err');

          if (!title) { errEl.textContent = 'Informe o título da missão ou desafio.'; return; }
          if (!parseISODate(dueDate)) { errEl.textContent = 'Escolha uma data de prazo válida.'; return; }
          if (!TIME_RE.test(dueTime)) { errEl.textContent = 'Informe um horário válido.'; return; }
          if (xpReward < 10) { errEl.textContent = 'A recompensa mínima é de 10 XP.'; return; }

          const targetIds = resolveMissionTargets(draft.targetType, draft.targetGroup, draft.targetMembers);
          if (!targetIds.length) { errEl.textContent = 'Selecione pelo menos um participante.'; return; }

          if (!Array.isArray(S.missions)) S.missions = [];

          if (existing) {
            const oldMap = new Map((existing.participants || []).map((pt) => [pt.userId, pt]));
            const participants = targetIds.map((uid) => oldMap.get(uid) || {
              userId: uid, status: 'pending', acceptedAt: 0, submittedAt: 0,
              proofText: '', proofLink: '', proofImage: '',
              reviewedAt: 0, reviewedBy: '', feedback: '', xpAwarded: 0
            });
            Object.assign(existing, {
              type: draft.type,
              mode: draft.type === 'challenge' ? draft.mode : 'individual',
              title, description,
              targetType: draft.targetType,
              targetGroup: draft.targetType === 'group' ? draft.targetGroup : '',
              targetMembers: draft.targetType === 'members' ? targetIds : [],
              dueDate, dueTime, xpReward,
              updatedAt: Date.now(),
              participants
            });
            showToast('Missão atualizada!', { type: 'ok' });
          } else {
            const participants = targetIds.map((uid) => ({
              userId: uid, status: 'pending', acceptedAt: 0, submittedAt: 0,
              proofText: '', proofLink: '', proofImage: '',
              reviewedAt: 0, reviewedBy: '', feedback: '', xpAwarded: 0
            }));
            S.missions.push({
              id: ++S.nid,
              type: draft.type,
              mode: draft.type === 'challenge' ? draft.mode : 'individual',
              title, description,
              targetType: draft.targetType,
              targetGroup: draft.targetType === 'group' ? draft.targetGroup : '',
              targetMembers: draft.targetType === 'members' ? targetIds : [],
              dueDate, dueTime, xpReward,
              createdBy: me,
              createdAt: Date.now(),
              updatedAt: Date.now(),
              participants
            });
            showToast(`${draft.type === 'challenge' ? 'Desafio publicado' : 'Missão publicada'} para ${targetIds.length} participante(s)!`, { type: 'ok' });
          }

          const y = window.scrollY;
          save(); closeModal(); render({ keepScroll: y });
        };
      }
    });
  }

  function openMissionDeleteModal(missionId) {
    if (!isLeaderActive()) return;
    const m = (S.missions || []).find((x) => x.id === Number(missionId));
    if (!m) return;
    openModal({
      title: 'Excluir missão / desafio?',
      bodyHTML: `<p style="margin:0 0 6px"><strong>${esc(m.title)}</strong></p><p class="mut" style="margin:0">Isso remove o registro, as comprovações enviadas e os pontos de XP vinculados a esta atividade.</p>`,
      footerHTML: `
        <button type="button" class="btn btn-danger" id="ms-del-confirm">${ICONS.trash}<span>Sim, excluir</span></button>
        <button type="button" class="btn2" id="ms-del-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('ms-del-cancel').onclick = closeModal;
        document.getElementById('ms-del-confirm').onclick = () => {
          S.missions = (S.missions || []).filter((x) => x.id !== m.id);
          const y = window.scrollY;
          save(); closeModal(); render({ keepScroll: y });
          showToast('Missão removida.');
        };
      }
    });
  }

  function openMissionProofModal(missionId) {
    const m = (S.missions || []).find((x) => x.id === Number(missionId));
    if (!m) return;
    const pt = (m.participants || []).find((x) => x.userId === me);
    if (!pt) { showToast('Você não está inscrito nesta missão.', { type: 'err' }); return; }
    let draftImg = pt.proofImage || '';

    openModal({
      title: 'Enviar comprovação',
      bodyHTML: `
        <p style="margin:0 0 6px"><strong>${esc(m.title)}</strong></p>
        <p class="mut xs" style="margin:0 0 12px">Recompensa ao aprovar: <strong>+${m.xpReward} XP</strong></p>
        ${pt.status === 'rejected' && pt.feedback ? `<div class="warning-banner" style="margin:0 0 12px">${ICONS.alertCircle}<span>Ajuste pedido pelo líder: <strong>${esc(pt.feedback)}</strong></span></div>` : ''}
        <label for="ms-proof-text" style="margin-top:0">O que você fez? *</label>
        <textarea id="ms-proof-text" maxlength="500" rows="3" placeholder="Descreva rapidamente a conclusão da atividade...">${esc(pt.proofText)}</textarea>
        <label for="ms-proof-link">Link de comprovação (opcional)</label>
        <input id="ms-proof-link" type="url" maxlength="300" value="${esc(pt.proofLink)}" placeholder="https://instagram.com/... ou Drive" />
        <label>Foto ou print (opcional)</label>
        <div class="ms-proof-upload">
          <button type="button" class="btn2 btn-sm" id="ms-proof-pick-img">${ICONS.camera}<span>${draftImg ? 'Trocar imagem' : 'Anexar imagem'}</span></button>
          <button type="button" class="btn btn-danger btn-sm btn-auto ${draftImg ? '' : 'is-hidden'}" id="ms-proof-rm-img">Remover</button>
          <input type="file" id="ms-proof-img-input" accept="image/*" class="file-input-hidden" />
        </div>
        <div id="ms-proof-img-prev">${draftImg ? `<img src="${esc(draftImg)}" alt="Prévia da comprovação" class="ms-proof-thumb" />` : ''}</div>
        <div class="err" id="ms-proof-err"></div>
      `,
      footerHTML: `
        <button type="button" class="btn" id="ms-proof-submit">${ICONS.send}<span>Enviar para aprovação</span></button>
        <button type="button" class="btn2" id="ms-proof-cancel">Cancelar</button>
      `,
      onMount: () => {
        const imgInput = document.getElementById('ms-proof-img-input');
        const prev = document.getElementById('ms-proof-img-prev');
        const rmBtn = document.getElementById('ms-proof-rm-img');
        const pickBtn = document.getElementById('ms-proof-pick-img');
        pickBtn.onclick = () => { imgInput.value = ''; imgInput.click(); };
        imgInput.onchange = async () => {
          const file = imgInput.files && imgInput.files[0];
          if (!file) return;
          try {
            draftImg = await readImageAsDataUrl(file, 900, 0.74, false);
            prev.innerHTML = `<img src="${esc(draftImg)}" alt="Prévia da comprovação" class="ms-proof-thumb" />`;
            rmBtn.classList.remove('is-hidden');
            pickBtn.querySelector('span').textContent = 'Trocar imagem';
          } catch (e) {
            showToast(e.message || 'Não foi possível anexar a imagem.', { type: 'err' });
          }
        };
        rmBtn.onclick = () => {
          draftImg = '';
          prev.innerHTML = '';
          rmBtn.classList.add('is-hidden');
          pickBtn.querySelector('span').textContent = 'Anexar imagem';
        };
        document.getElementById('ms-proof-cancel').onclick = closeModal;
        document.getElementById('ms-proof-submit').onclick = () => {
          const text = document.getElementById('ms-proof-text').value.trim().slice(0, 500);
          const rawLink = document.getElementById('ms-proof-link').value.trim();
          const errEl = document.getElementById('ms-proof-err');
          if (!text && !draftImg && !rawLink) {
            errEl.textContent = 'Adicione uma descrição, link ou imagem para comprovar.';
            return;
          }
          const normalizedLink = rawLink && !/^https?:\/\//i.test(rawLink) ? `https://${rawLink}` : rawLink;
          const validLink = normalizedLink ? safeExternalUrl(normalizedLink) : '';
          if (rawLink && !validLink) {
            errEl.textContent = 'Informe um link válido (ex.: instagram.com/... ou https://...).';
            return;
          }
          const liveM = (S.missions || []).find((x) => x.id === Number(missionId));
          const livePt = liveM && (liveM.participants || []).find((x) => x.userId === me);
          if (!liveM || !livePt) {
            errEl.textContent = 'A missão foi atualizada. Feche e abra novamente.';
            return;
          }
          livePt.status = 'submitted';
          livePt.acceptedAt = livePt.acceptedAt || Date.now();
          livePt.submittedAt = Date.now();
          livePt.proofText = text;
          livePt.proofLink = validLink;
          livePt.proofImage = draftImg;
          livePt.feedback = '';
          liveM.updatedAt = Date.now();
          const y = window.scrollY;
          save(); closeModal(); render({ keepScroll: y });
          showToast('Comprovação enviada! Aguardando aprovação do líder.', { type: 'ok' });
        };
      }
    });
  }

  function openMissionReviewModal(missionId, targetUserId) {
    if (!isLeaderActive()) return;
    const m = (S.missions || []).find((x) => x.id === Number(missionId));
    if (!m) return;
    const pt = (m.participants || []).find((x) => x.userId === targetUserId);
    if (!pt) return;
    const user = P(targetUserId);
    const meta = MISSION_STATUS_META[pt.status] || MISSION_STATUS_META.pending;

    openModal({
      title: `Revisar envio · ${user.nome}`,
      bodyHTML: `
        <div class="row sp wrap" style="margin-bottom:10px;gap:6px">
          <strong>${esc(m.title)}</strong>
          <span class="pill ${meta.cls}">${meta.label}</span>
        </div>
        <div class="ms-review-box">
          <div class="mut xs" style="margin-bottom:6px">Enviado por <strong>${esc(user.displayName)}</strong>${pt.submittedAt ? ` em ${fmtChatTime(pt.submittedAt)}` : ''}</div>
          ${pt.proofText ? `<p style="margin:0 0 8px;white-space:pre-wrap">${esc(pt.proofText)}</p>` : '<p class="mut xs" style="margin:0 0 8px">Sem texto descritivo.</p>'}
          ${pt.proofLink ? `<a class="btn2 btn-sm" style="width:fit-content;margin-bottom:8px;text-decoration:none" href="${esc(pt.proofLink)}" target="_blank" rel="noopener noreferrer">${ICONS.link}<span>Abrir link anexado</span></a>` : ''}
          ${pt.proofImage ? `<img src="${esc(pt.proofImage)}" alt="Comprovação de ${esc(user.nome)}" class="ms-proof-thumb" data-lightbox="${esc(pt.proofImage)}" style="cursor:pointer" />` : ''}
        </div>
        <label for="ms-rev-feedback">Comentário / motivo (opcional)</label>
        <input id="ms-rev-feedback" maxlength="240" value="${esc(pt.feedback)}" placeholder="Ex.: Excelente trabalho! / Faltou enviar o link." />
      `,
      footerHTML: `
        <button type="button" class="btn btn-ok" id="ms-rev-approve">${ICONS.check}<span>Aprovar (+${m.xpReward} XP)</span></button>
        <button type="button" class="btn btn-danger" id="ms-rev-reject">${ICONS.x}<span>Reprovar / pedir ajuste</span></button>
        <button type="button" class="btn2" id="ms-rev-close">Voltar</button>
      `,
      onMount: () => {
        document.querySelectorAll('#modal-root [data-lightbox]').forEach((img) => {
          img.onclick = () => openLightbox(img.dataset.lightbox);
        });
        document.getElementById('ms-rev-close').onclick = closeModal;
        document.getElementById('ms-rev-approve').onclick = () => {
          const liveM = (S.missions || []).find((x) => x.id === Number(missionId));
          const livePt = liveM && (liveM.participants || []).find((x) => x.userId === targetUserId);
          if (!liveM || !livePt) { showToast('A missão foi atualizada. Reabra para revisar.', { type: 'err' }); return; }
          livePt.status = 'approved';
          livePt.reviewedAt = Date.now();
          livePt.reviewedBy = me;
          livePt.feedback = document.getElementById('ms-rev-feedback').value.trim().slice(0, 240);
          livePt.xpAwarded = liveM.xpReward;
          liveM.updatedAt = Date.now();
          const y = window.scrollY;
          save(); closeModal(); render({ keepScroll: y });
          showToast(`Aprovado! +${liveM.xpReward} XP creditado para ${user.nome}.`, { type: 'ok' });
        };
        document.getElementById('ms-rev-reject').onclick = () => {
          const liveM = (S.missions || []).find((x) => x.id === Number(missionId));
          const livePt = liveM && (liveM.participants || []).find((x) => x.userId === targetUserId);
          if (!liveM || !livePt) { showToast('A missão foi atualizada. Reabra para revisar.', { type: 'err' }); return; }
          livePt.status = 'rejected';
          livePt.reviewedAt = Date.now();
          livePt.reviewedBy = me;
          livePt.feedback = document.getElementById('ms-rev-feedback').value.trim().slice(0, 240);
          livePt.xpAwarded = 0;
          liveM.updatedAt = Date.now();
          const y = window.scrollY;
          save(); closeModal(); render({ keepScroll: y });
          showToast(`Ajuste solicitado para ${user.nome}.`);
        };
      }
    });
  }

  function openMissionDetailModal(missionId) {
    const m = (S.missions || []).find((x) => x.id === Number(missionId));
    if (!m) return;
    const isLeader = isLeaderActive();
    const sum = getMissionSummaryCounts(m);
    const dl = getMissionDeadlineMeta(m);
    const missionWaHref = buildWhatsAppUrl('', formatMissionText(m));
    const rows = (m.participants || []).map((pt) => {
      const u = P(pt.userId);
      const st = MISSION_STATUS_META[pt.status] || MISSION_STATUS_META.pending;
      const canReview = isLeader && (pt.status === 'submitted' || pt.status === 'approved' || pt.status === 'rejected');
      return `
        <div class="ms-pt-row">
          <div class="row" style="min-width:0;flex:1;gap:9px">
            ${av(u, 32)}
            <div style="min-width:0">
              <div style="font-weight:600;font-size:13px">${esc(u.displayName)}</div>
              <div class="mut xs">${pt.status === 'approved' ? `+${pt.xpAwarded} XP ganho` : pt.submittedAt ? `Enviado ${fmtChatTime(pt.submittedAt)}` : pt.acceptedAt ? `Aceito ${fmtChatTime(pt.acceptedAt)}` : 'Aguardando aceite'}</div>
            </div>
          </div>
          <div class="row" style="gap:6px;flex:none">
            <span class="pill ${st.cls}">${st.label}</span>
            ${canReview ? `<button type="button" class="btn2 btn-sm" data-ms-open-rev="${m.id}:${esc(pt.userId)}">Revisar</button>` : ''}
          </div>
        </div>
      `;
    }).join('');

    openModal({
      title: m.title,
      bodyHTML: `
        <div class="row wrap" style="gap:6px;margin-bottom:8px">
          <span class="pill ${m.type === 'challenge' ? 'hol' : 'ac'}">${m.type === 'challenge' ? (m.mode === 'collective' ? 'Desafio Coletivo' : 'Desafio Individual') : 'Missão'}</span>
          <span class="pill ms-xp-pill">${ICONS.zap}<span>+${m.xpReward} XP</span></span>
          <span class="pill">${dl.label}</span>
        </div>
        ${m.description ? `<p class="ms-detail-desc">${esc(m.description)}</p>` : ''}
        <div class="ms-progress-wrap" style="margin-bottom:14px">
          <div class="row sp xs" style="margin-bottom:5px">
            <span>Progresso da equipe</span>
            <strong>${sum.approved}/${sum.total} concluídas (${sum.pct}%)</strong>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${sum.pct}%"></div></div>
        </div>
        <h3 style="margin:0 0 8px">Participantes (${sum.total})</h3>
        <div class="ms-pt-list">${rows || '<p class="empty-state">Sem participantes.</p>'}</div>
      `,
      footerHTML: `
        <a class="btn2 btn-wa-share" href="${esc(missionWaHref)}" target="_blank" rel="noopener noreferrer">${ICONS.phone}<span>Compartilhar no WhatsApp</span></a>
        ${isLeader ? `<button type="button" class="btn2" id="ms-det-edit">${ICONS.edit}<span>Editar missão</span></button>` : ''}
        <button type="button" class="btn2" id="ms-det-close">Fechar</button>
      `,
      onMount: () => {
        document.querySelectorAll('#modal-root [data-ms-open-rev]').forEach((b) => {
          b.onclick = () => {
            const [mid, uid] = b.dataset.msOpenRev.split(':');
            closeModal();
            openMissionReviewModal(Number(mid), uid);
          };
        });
        const ed = document.getElementById('ms-det-edit');
        if (ed) ed.onclick = () => { closeModal(); openMissionFormModal(m.id); };
        document.getElementById('ms-det-close').onclick = closeModal;
      }
    });
  }

  function missionCardHTML(m, opts) {
    const o = opts || {};
    const forLeader = Boolean(o.forLeader) && isLeaderActive();
    const dl = getMissionDeadlineMeta(m);
    const sum = getMissionSummaryCounts(m);
    const pt = (m.participants || []).find((x) => x.userId === me);
    const typeLabel = m.type === 'challenge'
      ? (m.mode === 'collective' ? 'Desafio Coletivo' : 'Desafio Individual')
      : 'Missão';
    const missionWaHref = buildWhatsAppUrl('', formatMissionText(m));

    let bodyFooter = '';
    if (forLeader) {
      bodyFooter = `
        <div class="ms-progress-wrap">
          <div class="row sp xs" style="margin-bottom:5px">
            <span>${sum.accepted}/${sum.total} aceitaram · ${sum.submitted} em análise</span>
            <strong>${sum.approved}/${sum.total} concluíram</strong>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${sum.pct}%"></div></div>
        </div>
        <div class="ms-card-actions is-leader">
          <button type="button" class="btn2 btn-sm" data-ms-detail="${m.id}">${ICONS.users}<span>Acompanhar</span></button>
          <button type="button" class="btn2 btn-sm" data-ms-edit="${m.id}">${ICONS.edit}<span>Editar</span></button>
          <a class="btn2 btn-sm btn-wa-share" href="${esc(missionWaHref)}" target="_blank" rel="noopener noreferrer">${ICONS.phone}<span>WhatsApp</span></a>
          <button type="button" class="btn btn-danger btn-sm btn-auto" data-ms-del="${m.id}">${ICONS.trash}<span>Excluir</span></button>
        </div>
      `;
    } else if (pt) {
      const stMeta = MISSION_STATUS_META[pt.status] || MISSION_STATUS_META.pending;
      const fbHTML = (pt.status === 'rejected' && pt.feedback)
        ? `<div class="warning-banner" style="margin:8px 0 0">${ICONS.alertCircle}<span>Ajuste pedido: ${esc(pt.feedback)}</span></div>`
        : '';
      let actionBtns = '';
      if (pt.status === 'pending') {
        actionBtns = `<button type="button" class="btn btn-sm btn-auto" data-ms-accept="${m.id}">${ICONS.check}<span>Aceitar ${m.type === 'challenge' ? 'desafio' : 'missão'}</span></button>`;
      } else if (pt.status === 'accepted') {
        actionBtns = `<button type="button" class="btn btn-sm btn-auto" data-ms-proof="${m.id}">${ICONS.upload}<span>Enviar comprovação</span></button>`;
      } else if (pt.status === 'rejected') {
        actionBtns = `<button type="button" class="btn btn-sm btn-auto" data-ms-proof="${m.id}">${ICONS.upload}<span>Reenviar comprovação</span></button>`;
      } else if (pt.status === 'submitted') {
        actionBtns = `<button type="button" class="btn2 btn-sm" data-ms-proof="${m.id}">${ICONS.edit}<span>Editar envio</span></button>`;
      }
      let msNotifBar = '';
      if (pt.status === 'accepted' || pt.status === 'rejected') {
        const nActive = isNotifActive();
        msNotifBar = nActive
          ? `<div class="ms-notif-bar is-ok">
               <div class="ms-notif-status">${ICONS.bell}<span>Notificação OK</span></div>
               <div class="ms-freq-toggle" role="group" aria-label="Frequência de lembrete">
                 <button type="button" class="ms-freq-btn ${notifPrefs.missionFreq !== 'daily2' ? 'on' : ''}" data-ms-freq="daily1">1x ao dia</button>
                 <button type="button" class="ms-freq-btn ${notifPrefs.missionFreq === 'daily2' ? 'on' : ''}" data-ms-freq="daily2">2x ao dia</button>
               </div>
             </div>`
          : `<div class="ms-notif-bar is-off">
               <div class="ms-notif-status">${ICONS.bellOff}<span>Lembretes desativados</span></div>
               <button type="button" class="btn2 btn-sm" data-ms-go-notif>${ICONS.bell}<span>Ativar notificações</span></button>
             </div>`;
      }
      bodyFooter = `
        ${m.mode === 'collective' ? `
          <div class="ms-progress-wrap">
            <div class="row sp xs" style="margin-bottom:5px">
              <span>Progresso coletivo</span>
              <strong>${sum.approved}/${sum.total} concluíram</strong>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${sum.pct}%"></div></div>
          </div>
        ` : ''}
        ${fbHTML}
        ${msNotifBar}
        <div class="ms-card-actions is-member">
          <span class="pill ${stMeta.cls}">${pt.status === 'approved' ? `${ICONS.check}<span>+${pt.xpAwarded} XP ganho</span>` : esc(stMeta.label)}</span>
          <div class="ms-member-actions">
            ${actionBtns}
            <button type="button" class="btn2 btn-sm" data-ms-detail="${m.id}">Detalhes</button>
            <a class="btn2 btn-sm btn-wa-share" href="${esc(missionWaHref)}" target="_blank" rel="noopener noreferrer">${ICONS.phone}<span>WhatsApp</span></a>
          </div>
        </div>
      `;
    }

    return `
      <article class="ms-card ${dl.overdue && (!pt || pt.status !== 'approved') ? 'is-overdue' : ''}">
        <div class="ms-card-top">
          <div class="row wrap" style="gap:6px">
            <span class="pill ${m.type === 'challenge' ? 'hol' : 'ac'}">${m.type === 'challenge' ? ICONS.trophy : ICONS.target}<span>${typeLabel}</span></span>
            <span class="pill ms-xp-pill">${ICONS.zap}<span>+${m.xpReward} XP</span></span>
          </div>
          <span class="ms-deadline ${dl.cls}">${ICONS.clock}<span>${dl.label}</span></span>
        </div>
        <h3 class="ms-card-title">${esc(m.title)}</h3>
        ${m.description ? `<p class="ms-card-desc">${esc(m.description)}</p>` : ''}
        <div class="ms-card-meta">
          <span>${ICONS.users} ${esc(getMissionTargetLabel(m))}</span>
        </div>
        ${bodyFooter}
      </article>
    `;
  }

  function liderMissoesTabHTML() {
    if (!isLeaderActive()) return '';
    const allMissionsRaw = [...(S.missions || [])].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    const activeSec = (missionUI && ['mission', 'challenge'].includes(missionUI.section)) ? missionUI.section : 'all';
    const allMissions = activeSec === 'all' ? allMissionsRaw : allMissionsRaw.filter((m) => m.type === activeSec);
    const pendingReviews = [];
    for (const m of allMissionsRaw) {
      for (const pt of (m.participants || [])) {
        if (pt.status === 'submitted') pendingReviews.push({ mission: m, pt });
      }
    }

    const reviewsHTML = pendingReviews.length
      ? `
        <section class="card card-accent">
          <div class="card-head">
            <h2>Aguardando aprovação</h2>
            <span class="pill warn">${pendingReviews.length} envio${pendingReviews.length > 1 ? 's' : ''}</span>
          </div>
          <div class="ms-review-queue">
            ${pendingReviews.map(({ mission, pt }) => {
              const u = P(pt.userId);
              return `
                <div class="ms-pt-row">
                  <div class="row" style="gap:10px;min-width:0;flex:1">
                    ${av(u, 34)}
                    <div style="min-width:0">
                      <div style="font-weight:600;font-size:13.5px">${esc(u.displayName)}</div>
                      <div class="mut xs truncate">${esc(mission.title)} · +${mission.xpReward} XP</div>
                    </div>
                  </div>
                  <button type="button" class="btn btn-sm btn-auto" data-ms-review="${mission.id}:${esc(pt.userId)}">Revisar</button>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      `
      : '';

    return `
      ${reviewsHTML}
      <section class="card">
        <div class="card-head">
          <div class="form-section-head">
            <span class="form-section-ico">${ICONS.target}</span>
            <div>
              <h2>Painel do líder — Missões & Desafios</h2>
              <p class="mut xs">Crie atividades, escolha membros ou grupos, defina prazos e aprove conclusões</p>
            </div>
          </div>
          <button type="button" class="btn btn-sm btn-auto" id="btn-ms-new">${ICONS.plus}<span>Nova missão</span></button>
        </div>
        ${allMissions.length
          ? `<div class="ms-list">${allMissions.map((m) => missionCardHTML(m, { forLeader: true })).join('')}</div>`
          : `<div class="home-empty-box">${ICONS.target}<p>Nenhuma missão ou desafio criado nesta visualização ainda. Toque em <strong>Nova missão</strong> para começar.</p></div>`}
      </section>
    `;
  }

  function missoesView() {
    const isLeader = isLeaderActive();
    const allMissions = [...(S.missions || [])].sort((a, b) => (a.dueDate || '').localeCompare(b.dueDate || ''));
    const countMissions = allMissions.filter((m) => m.type === 'mission').length;
    const countChallenges = allMissions.filter((m) => m.type === 'challenge').length;
    const activeParticipantSet = new Set();
    let totalApprovedAll = 0;
    for (const m of allMissions) {
      for (const pt of (m.participants || [])) {
        activeParticipantSet.add(pt.userId);
        if (pt.status === 'approved') totalApprovedAll += 1;
      }
    }
    const myStats = getMissionStatsForUser(me);
    const section = ['all', 'mission', 'challenge', 'participants', 'performance'].includes(missionUI.section) ? missionUI.section : 'all';

    // Lista filtrada para o Painel do membro
    const myMissions = allMissions.filter((m) => {
      if (!(m.participants || []).some((pt) => pt.userId === me)) return false;
      if (section === 'mission' && m.type !== 'mission') return false;
      if (section === 'challenge' && m.type !== 'challenge') return false;
      if (missionUI.statusFilter !== 'all') {
        const pt = (m.participants || []).find((x) => x.userId === me);
        if (!pt || pt.status !== missionUI.statusFilter) return false;
      }
      return true;
    });

    const leaderboard = getMissionLeaderboard();
    const maxXp = Math.max(100, ...leaderboard.map((x) => x.xpEarned));

    const overviewGridHTML = `
      <div class="ms-overview-grid" role="tablist" aria-label="Categorias de Missões e Desafios">
        <button type="button" class="ms-ov-card ${section === 'mission' ? 'on' : ''}" data-ms-section="mission">
          <div class="ms-ov-head">
            <span class="ms-ov-ico">${ICONS.target}</span>
            <span class="ms-ov-count">${countMissions}</span>
          </div>
          <strong>Missões</strong>
          <span class="ms-ov-desc">Atividades com objetivos e prazos.</span>
        </button>

        <button type="button" class="ms-ov-card ${section === 'challenge' ? 'on' : ''}" data-ms-section="challenge">
          <div class="ms-ov-head">
            <span class="ms-ov-ico">${ICONS.trophy}</span>
            <span class="ms-ov-count">${countChallenges}</span>
          </div>
          <strong>Desafios</strong>
          <span class="ms-ov-desc">Desafios individuais ou coletivos.</span>
        </button>

        <button type="button" class="ms-ov-card ${section === 'participants' ? 'on' : ''}" data-ms-section="participants">
          <div class="ms-ov-head">
            <span class="ms-ov-ico">${ICONS.users}</span>
            <span class="ms-ov-count">${activeParticipantSet.size}</span>
          </div>
          <strong>Participantes</strong>
          <span class="ms-ov-desc">Seleção de membros ou grupos.</span>
        </button>

        <button type="button" class="ms-ov-card ${section === 'performance' ? 'on' : ''}" data-ms-section="performance">
          <div class="ms-ov-head">
            <span class="ms-ov-ico">${ICONS.trendingUp}</span>
            <span class="ms-ov-count">${myStats.xpEarned} XP</span>
          </div>
          <strong>Desempenho</strong>
          <span class="ms-ov-desc">Acompanhamento e pontuação.</span>
        </button>
      </div>
    `;

    let bodyHTML = '';
    if (section === 'performance') {
      bodyHTML = `
        <section class="card">
          <div class="card-head">
            <div class="form-section-head">
              <span class="form-section-ico is-gold">${ICONS.trendingUp}</span>
              <div>
                <h2>Desempenho & Pontuação XP</h2>
                <p class="mut xs">Pontos aprovados somam automaticamente no nível do seu Crachá Digital</p>
              </div>
            </div>
            <span class="pill ok">${totalApprovedAll} concluídas</span>
          </div>
          <div class="ms-perf-list">
            ${leaderboard.map((row, idx) => `
              <div class="ms-perf-row">
                <span class="rank-pos-pill">${idx + 1}º</span>
                ${av(row.p, 36)}
                <div class="ms-perf-main">
                  <div class="row sp" style="gap:6px">
                    <strong class="truncate">${esc(row.p.displayName)}</strong>
                    <span class="ms-perf-xp">+${row.xpEarned} XP</span>
                  </div>
                  <div class="progress-track" style="margin-top:5px"><div class="progress-fill" style="width:${Math.round((row.xpEarned / maxXp) * 100)}%"></div></div>
                  <div class="mut xs" style="margin-top:3px">${row.approved} concluída(s) · ${row.accepted} em andamento · ${row.pending} pendente(s)</div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    } else if (section === 'participants') {
      bodyHTML = `
        <section class="card">
          <div class="card-head">
            <div class="form-section-head">
              <span class="form-section-ico">${ICONS.users}</span>
              <div>
                <h2>Participantes da equipe</h2>
                <p class="mut xs">Acompanhe o engajamento de cada membro em missões e desafios</p>
              </div>
            </div>
            ${isLeader ? `<button type="button" class="btn btn-sm btn-auto" id="btn-ms-new">${ICONS.plus}<span>Nova missão</span></button>` : ''}
          </div>
          <div class="ms-pt-list">
            ${leaderboard.map((row) => `
              <div class="ms-pt-row">
                <div class="row" style="gap:10px;min-width:0;flex:1">
                  ${av(row.p, 38)}
                  <div style="min-width:0">
                    <div style="font-weight:600;font-size:14px">${esc(row.p.displayName)}</div>
                    <div class="mut xs">${row.received} recebida(s) · ${row.approved} concluída(s) · ${row.submitted} em análise</div>
                  </div>
                </div>
                <span class="pill ms-xp-pill">${ICONS.zap}<span>${row.xpEarned} XP</span></span>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    } else {
      const statusFilters = [
        ['all', 'Todas'],
        ['pending', 'Recebidas'],
        ['accepted', 'Em andamento'],
        ['submitted', 'Em análise'],
        ['approved', 'Concluídas']
      ];
      bodyHTML = `
        <section class="card">
          <div class="card-head">
            <div class="form-section-head">
              <span class="form-section-ico">${ICONS.target}</span>
              <div>
                <h2>Painel do membro</h2>
                <p class="mut xs">Visualize missões recebidas, aceite desafios e envie comprovações</p>
              </div>
            </div>
            <span class="pill ac">${myMissions.length}</span>
          </div>
          <div class="ms-filter-row" role="group" aria-label="Filtrar por status">
            ${statusFilters.map(([k, lbl]) => `<button type="button" class="home-range-pill ${missionUI.statusFilter === k ? 'on' : ''}" data-ms-status="${k}">${lbl}</button>`).join('')}
          </div>
          ${myMissions.length
            ? `<div class="ms-list">${myMissions.map((m) => missionCardHTML(m, { forLeader: false })).join('')}</div>`
            : `<div class="home-empty-box">${ICONS.target}<p>Nenhuma missão ou desafio nesta visualização ainda.</p></div>`}
        </section>
        ${isLeader ? liderMissoesTabHTML() : ''}
      `;
    }

    return `
      <div class="view missoes-view">
        <header class="ms-hero-head">
          <div>
            <div class="row wrap" style="gap:10px;align-items:center">
              <h1 style="letter-spacing:0.01em">MISSÕES &amp; DESAFIOS</h1>
              <span class="ms-new-pill">Nova funcionalidade</span>
            </div>
            <p class="mut xs" style="margin:4px 0 0">Cumpra objetivos da equipe, envie comprovações e ganhe XP no seu crachá.</p>
          </div>
          <div class="row" style="gap:8px">
            ${section !== 'all' ? `<button type="button" class="btn2 btn-sm" data-ms-section="all">Ver tudo</button>` : ''}
            ${isLeader && section === 'performance' ? `<button type="button" class="btn btn-sm btn-auto" id="btn-ms-new">${ICONS.plus}<span>Nova missão</span></button>` : ''}
          </div>
        </header>

        ${overviewGridHTML}
        ${bodyHTML}
      </div>
    `;
  }

  function bindMissionsControls() {
    const q = (sel) => document.querySelectorAll(sel);
    const newBtn = document.getElementById('btn-ms-new');
    if (newBtn) newBtn.onclick = () => openMissionFormModal(null);

    q('[data-ms-section]').forEach((b) => {
      b.onclick = () => {
        const next = b.dataset.msSection;
        missionUI.section = (missionUI.section === next && next !== 'all') ? 'all' : next;
        render({ keepScroll: window.scrollY });
      };
    });

    q('[data-ms-status]').forEach((b) => {
      b.onclick = () => {
        missionUI.statusFilter = b.dataset.msStatus;
        render({ keepScroll: window.scrollY });
      };
    });

    q('[data-ms-accept]').forEach((b) => {
      b.onclick = () => {
        const m = (S.missions || []).find((x) => x.id === Number(b.dataset.msAccept));
        if (!m) return;
        const pt = (m.participants || []).find((x) => x.userId === me);
        if (!pt || pt.status !== 'pending') return;
        pt.status = 'accepted';
        pt.acceptedAt = Date.now();
        m.updatedAt = Date.now();
        const y = window.scrollY;
        save(); render({ keepScroll: y });
        showToast(`${m.type === 'challenge' ? 'Desafio aceito' : 'Missão aceita'}! Bom trabalho.`, { type: 'ok' });
      };
    });

    q('[data-ms-proof]').forEach((b) => {
      b.onclick = () => openMissionProofModal(Number(b.dataset.msProof));
    });
    q('[data-ms-detail]').forEach((b) => {
      b.onclick = () => openMissionDetailModal(Number(b.dataset.msDetail));
    });
    q('[data-ms-edit]').forEach((b) => {
      b.onclick = () => openMissionFormModal(Number(b.dataset.msEdit));
    });
    q('[data-ms-del]').forEach((b) => {
      b.onclick = () => openMissionDeleteModal(Number(b.dataset.msDel));
    });
    q('[data-ms-review]').forEach((b) => {
      b.onclick = () => {
        const [mid, uid] = b.dataset.msReview.split(':');
        openMissionReviewModal(Number(mid), uid);
      };
    });
    q('[data-ms-go-notif]').forEach((b) => {
      b.onclick = () => {
        tab = 'perfil';
        profileUI.tab = 'prefs';
        render();
        window.setTimeout(() => {
          const card = document.getElementById('notif-prefs-card');
          if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            card.classList.remove('pulse-highlight');
            void card.offsetWidth;
            card.classList.add('pulse-highlight');
          }
          const btn = document.getElementById('toggle-notif');
          if (btn) btn.focus({ preventScroll: true });
        }, 80);
      };
    });
    q('[data-ms-freq]').forEach((b) => {
      b.onclick = () => {
        notifPrefs.missionFreq = b.dataset.msFreq === 'daily2' ? 'daily2' : 'daily1';
        saveNotifPrefs();
        render({ keepScroll: window.scrollY });
        showToast(`Lembretes de missão: ${notifPrefs.missionFreq === 'daily2' ? '2x ao dia' : '1x ao dia'}.`, { type: 'ok' });
      };
    });
  }



  /* =====================================================================
     ATALHOS RÁPIDOS (MENU LATERAL)
     ===================================================================== */
  const SHORTCUT_APPS = [
    {
      name: 'Instagram',
      desc: 'Stories, Reels e feed',
      url: 'https://www.instagram.com/',
      svg: `<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">
        <defs><radialGradient id="igGrad" cx="30%" cy="107%" r="150%"><stop offset="0%" stop-color="#fdf497"/><stop offset="5%" stop-color="#fdf497"/><stop offset="45%" stop-color="#fd5949"/><stop offset="60%" stop-color="#d6249f"/><stop offset="90%" stop-color="#285AEB"/></radialGradient></defs>
        <rect width="64" height="64" rx="16" fill="url(#igGrad)"/>
        <rect x="14" y="14" width="36" height="36" rx="10" fill="none" stroke="#fff" stroke-width="4"/>
        <circle cx="32" cy="32" r="8.5" fill="none" stroke="#fff" stroke-width="4"/>
        <circle cx="42.5" cy="21.5" r="2.6" fill="#fff"/>
      </svg>`
    },
    {
      name: 'YouTube',
      desc: 'Lives, cultos e vídeos',
      url: 'https://www.youtube.com/',
      svg: `<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#FF0000"/>
        <rect x="12" y="19" width="40" height="26" rx="8" fill="#fff"/>
        <polygon points="28,25 40,32 28,39" fill="#FF0000"/>
      </svg>`
    },
    {
      name: 'Facebook',
      desc: 'Página e transmissões',
      url: 'https://www.facebook.com/',
      svg: `<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#1877F2"/>
        <path d="M40.5 34.5l1.3-8.5h-8.1v-5.5c0-2.3 1.1-4.6 4.8-4.6h3.7V8.7s-3.4-.6-6.6-.6c-6.7 0-11.1 4.1-11.1 11.4V26h-7.5v8.5h7.5V55h9.2V34.5h6.8z" fill="#fff"/>
      </svg>`
    },
    {
      name: 'CapCut',
      desc: 'Edição rápida de vídeos',
      url: 'https://www.capcut.com/',
      svg: `<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#111111"/>
        <path d="M16 20h21l11 9-11 9H16v-5l14-4-14-4v-5zm0 24h21l11-9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M48 20L16 44" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.9"/>
      </svg>`
    },
    {
      name: 'Canva',
      desc: 'Artes, stories e banners',
      url: 'https://www.canva.com/',
      svg: `<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">
        <defs><linearGradient id="cnvGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#00C4CC"/><stop offset="100%" stop-color="#7D2AE8"/></linearGradient></defs>
        <rect width="64" height="64" rx="16" fill="url(#cnvGrad)"/>
        <text x="32" y="40" text-anchor="middle" fill="#fff" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="23">Canva</text>
      </svg>`
    },
    {
      name: 'Google',
      desc: 'Busca, Drive e ferramentas',
      url: 'https://www.google.com/',
      svg: `<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#FFFFFF"/>
        <path d="M48 32.5c0-1.1-.1-2.2-.3-3.2H32v6.1h9c-.4 2-1.5 3.7-3.2 4.8v4h5.2c3-2.8 5-6.9 5-11.7z" fill="#4285F4"/>
        <path d="M32 49c4.5 0 8.3-1.5 11-4.1l-5.2-4c-1.5 1-3.4 1.6-5.8 1.6-4.4 0-8.2-3-9.5-7h-5.4v4.2C19.8 45.2 25.4 49 32 49z" fill="#34A853"/>
        <path d="M22.5 35.5c-.3-1-.5-2.2-.5-3.5s.2-2.5.5-3.5v-4.2h-5.4C15.8 26.8 15 29.3 15 32s.8 5.2 2.1 7.7l5.4-4.2z" fill="#FBBC05"/>
        <path d="M32 21.5c2.5 0 4.7.9 6.5 2.6l4.8-4.8C40.3 16.5 36.5 15 32 15c-6.6 0-12.2 3.8-14.9 9.3l5.4 4.2c1.3-4 5.1-7 9.5-7z" fill="#EA4335"/>
      </svg>`
    }
  ];

  function atalhosView() {
    return `
      <div class="view">
        <div class="card">
          <div class="card-head">
            <div class="form-section-head">
              <span class="form-section-ico">${ICONS.grid}</span>
              <div>
                <h2>Atalhos da Mídia</h2>
                <p class="mut xs">Toque em um ícone para abrir o aplicativo ou site direto</p>
              </div>
            </div>
          </div>
          <div class="shortcuts-grid">
            ${SHORTCUT_APPS.map((app) => `
              <a class="shortcut-card" href="${esc(app.url)}" target="_blank" rel="noopener noreferrer">
                <div class="shortcut-icon">${app.svg}</div>
                <div class="shortcut-name">${esc(app.name)}</div>
                <div class="shortcut-desc mut xs">${esc(app.desc)}</div>
                <span class="shortcut-open xs">${ICONS.externalLink}<span>Abrir</span></span>
              </a>
            `).join('')}
          </div>
        </div>
        ${renderInstaPasswordsMemberCardHTML()}
      </div>
    `;
  }

  function renderInstaPasswordsWarningHTML() {
    return `
      <div class="insta-warning-box" role="alert">
        ${ICONS.alertTriangle}
        <div><strong>Atenção a todo membro:</strong> essas senhas estão sendo confiadas a vocês. Não compartilhe essas senhas para ninguém, de forma alguma, de maneira alguma. O departamento de mídia se resume a nós.</div>
      </div>
    `;
  }

  function renderInstaPasswordsMemberCardHTML() {
    const accounts = normalizeInstaAccounts(S.instaAccounts);
    const savedCount = accounts.filter((a) => Boolean(a.password)).length;
    return `
      <section class="card" id="insta-passwords-card">
        <div class="card-head">
          <div class="form-section-head">
            <span class="form-section-ico">${ICONS.key}</span>
            <div>
              <h2>Senhas dos Instagrams</h2>
              <p class="mut xs">${savedCount} de ${accounts.length} ${accounts.length === 1 ? 'conta com senha' : 'contas com senha salva'}</p>
            </div>
          </div>
          ${isLeaderActive() ? `<button type="button" class="pill ac" id="btn-go-leader-senhas">${ICONS.edit}<span>Gerenciar</span></button>` : ''}
        </div>
        ${renderInstaPasswordsWarningHTML()}
        <div class="insta-pass-list">
          ${accounts.map((acc) => {
            const isShown = instaRevealSet.has(acc.id);
            const hasPwd = Boolean(acc.password);
            const masked = hasPwd ? '•'.repeat(Math.max(8, Math.min(16, acc.password.length))) : '';
            return `
              <div class="insta-pass-item">
                <div class="insta-pass-top">
                  <div class="insta-pass-title">
                    <span class="insta-pass-badge">${ICONS.lock}</span>
                    <span>${esc(acc.name)}</span>
                  </div>
                  ${hasPwd
                    ? `<span class="pill ok">Salva</span>`
                    : `<span class="pill">Não cadastrada</span>`}
                </div>
                ${acc.handle ? `
                  <div class="insta-pass-row">
                    <span class="xs mut" style="flex-shrink:0">Usuário</span>
                    <span class="insta-pass-val">${esc(acc.handle)}</span>
                    <button type="button" class="insta-icon-btn" data-copy-insta-handle="${esc(acc.id)}" aria-label="Copiar usuário" title="Copiar usuário">${ICONS.copy}</button>
                  </div>
                ` : ''}
                ${hasPwd ? `
                  <div class="insta-pass-row">
                    <span class="xs mut" style="flex-shrink:0">Senha</span>
                    <span class="insta-pass-val">${isShown ? esc(acc.password) : masked}</span>
                    <button type="button" class="insta-icon-btn" data-toggle-insta-eye="${esc(acc.id)}" aria-label="${isShown ? 'Ocultar senha' : 'Mostrar senha'}" title="${isShown ? 'Ocultar' : 'Mostrar'}">${isShown ? ICONS.eyeOff : ICONS.eye}</button>
                    <button type="button" class="insta-icon-btn" data-copy-insta-pwd="${esc(acc.id)}" aria-label="Copiar senha" title="Copiar senha">${ICONS.copy}</button>
                  </div>
                ` : `<div class="mut xs">O líder ainda não cadastrou a senha desta conta.</div>`}
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }

  function liderSenhasTabHTML() {
    const accounts = normalizeInstaAccounts(S.instaAccounts);
    return `
      <section class="card card-accent">
        <div class="form-section-head" style="margin-bottom:10px">
          <span class="form-section-ico">${ICONS.plus}</span>
          <div>
            <h2>Adicionar outra conta</h2>
            <p class="mut xs">Cadastre outro Instagram caso precise além dos perfis padrão</p>
          </div>
        </div>
        <div class="insta-edit-fields">
          <div>
            <label for="new-insta-name" style="margin-top:0">Nome do perfil</label>
            <input id="new-insta-name" maxlength="60" placeholder="Ex.: Juventude Sede" />
          </div>
          <div>
            <label for="new-insta-handle" style="margin-top:0">Usuário (@ opcional)</label>
            <input id="new-insta-handle" maxlength="60" placeholder="Ex.: @juventudesede" />
          </div>
          <div>
            <label for="new-insta-pwd" style="margin-top:0">Senha</label>
            <input id="new-insta-pwd" type="password" maxlength="120" placeholder="Digite a senha da conta" autocomplete="new-password" />
          </div>
          <button type="button" class="btn" id="btn-add-insta-account">${ICONS.plus}<span>Adicionar conta</span></button>
        </div>
      </section>

      <section class="card">
        <div class="form-section-head" style="margin-bottom:10px">
          <span class="form-section-ico">${ICONS.key}</span>
          <div>
            <h2>Senhas dos Instagrams</h2>
            <p class="mut xs">Altere nome, @usuario ou senha de cada perfil — todos os membros verão atualizado em Atalhos</p>
          </div>
        </div>
        ${renderInstaPasswordsWarningHTML()}
        <div class="insta-pass-list">
          ${accounts.map((acc) => {
            const isShown = instaRevealSet.has('ldr_' + acc.id);
            const hasPwd = Boolean(acc.password);
            return `
              <div class="insta-pass-item" data-insta-card="${esc(acc.id)}">
                <div class="insta-pass-top">
                  <div class="insta-pass-title">
                    <span class="insta-pass-badge">${ICONS.lock}</span>
                    <span>${esc(acc.name)}</span>
                  </div>
                  ${hasPwd ? `<span class="pill ok">Salva</span>` : `<span class="pill">Sem senha</span>`}
                </div>
                <div class="insta-edit-fields">
                  <input type="text" data-insta-name-input="${esc(acc.id)}" maxlength="60" value="${esc(acc.name)}" placeholder="Nome do perfil" aria-label="Nome do perfil" />
                  <input type="text" data-insta-handle-input="${esc(acc.id)}" maxlength="60" value="${esc(acc.handle || '')}" placeholder="@usuario (opcional)" aria-label="Usuário do Instagram" />
                  <div class="insta-edit-pass-wrap">
                    <input type="${isShown ? 'text' : 'password'}" data-insta-pwd-input="${esc(acc.id)}" maxlength="120" value="${esc(acc.password || '')}" placeholder="Digite a senha de ${esc(acc.name)}" autocomplete="new-password" />
                    <button type="button" class="insta-icon-btn" data-toggle-ldr-insta-eye="${esc(acc.id)}" aria-label="${isShown ? 'Ocultar senha' : 'Mostrar senha'}" title="${isShown ? 'Ocultar' : 'Mostrar'}">${isShown ? ICONS.eyeOff : ICONS.eye}</button>
                  </div>
                  <div class="insta-edit-actions">
                    <button type="button" class="btn btn-ok" data-save-insta="${esc(acc.id)}">${ICONS.check}<span>Salvar</span></button>
                    ${!acc.isDefault ? `<button type="button" class="btn btn-sec" data-del-insta="${esc(acc.id)}" style="flex:0 0 auto;min-width:auto">${ICONS.trash}<span>Excluir</span></button>` : ''}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }

  /* =====================================================================
     AVISOS & NOTIFICAÇÕES INTERNAS (SININHO + ÁREA DO LÍDER)
     ===================================================================== */
  function getNoticeTargetIds(nt) {
    const people = getPeople();
    if (nt.targetType === 'members' && Array.isArray(nt.targetMembers) && nt.targetMembers.length) {
      return nt.targetMembers.filter((uid) => people.some((p) => p.id === uid));
    }
    return people.map((p) => p.id);
  }

  function getNoticesForUser(userId) {
    if (!userId) return [];
    return [...(S.notices || [])]
      .filter((nt) => getNoticeTargetIds(nt).includes(userId))
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }

  function getUnreadNoticesCount(userId) {
    const uid = userId || me;
    if (!uid) return 0;
    return getNoticesForUser(uid).filter((nt) => {
      const rd = (nt.reads || []).find((r) => r.userId === uid);
      return !(rd && rd.confirmedAt > 0);
    }).length;
  }

  function getConfirmedNoticesCount(userId) {
    const uid = userId || me;
    if (!uid) return 0;
    return getNoticesForUser(uid).filter((nt) => {
      const rd = (nt.reads || []).find((r) => r.userId === uid);
      return Boolean(rd && rd.confirmedAt > 0);
    }).length;
  }

  function formatNoticeText(nt) {
    const author = P(nt.createdBy || 'luan').displayName;
    const targetTxt = nt.targetType === 'all'
      ? 'Toda a equipe'
      : getNoticeTargetIds(nt).map((uid) => P(uid).nome).join(', ');
    const lines = [
      `AVISO — ${nt.title}`,
      nt.body ? `\n${nt.body}` : '',
      `\nPara: ${targetTxt}`,
      `Enviado por: ${author}`,
      '\nAbra o app Escalas da Mídia e clique em Confirmar para registrar sua leitura.'
    ];
    return lines.filter(Boolean).join('\n');
  }

  function renderNoticesBellBtn(opts) {
    const unread = getUnreadNoticesCount(me);
    const compact = opts && opts.compact;
    return `
      <button type="button" class="notif-bell-btn ${unread > 0 ? 'has-unread' : 'is-quiet'} ${compact ? 'is-compact' : ''}" data-open-notices aria-label="Avisos (${unread} não ${unread === 1 ? 'confirmado' : 'confirmados'})" title="Avisos">
        ${ICONS.bell}
        ${unread > 0 ? `<span class="notif-bell-badge">${unread > 99 ? '99+' : unread}</span>` : ''}
      </button>
    `;
  }

  function fmtNoticeDate(ts) {
    if (!ts) return '';
    try {
      const d = new Date(ts);
      return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + ' às ' +
        d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    } catch (_) {
      return '';
    }
  }

  function markNoticeSeen(nt, userId) {
    if (!nt || !userId) return false;
    if (!Array.isArray(nt.reads)) nt.reads = [];
    let rd = nt.reads.find((r) => r.userId === userId);
    if (!rd) {
      rd = { userId, seenAt: Date.now(), confirmedAt: 0 };
      nt.reads.push(rd);
      return true;
    }
    if (!rd.seenAt) {
      rd.seenAt = Date.now();
      return true;
    }
    return false;
  }

  function openNoticesModal() {
    if (!me) return;
    const list = getNoticesForUser(me);
    let touched = false;
    for (const nt of list) {
      if (markNoticeSeen(nt, me)) touched = true;
    }
    if (touched) save();

    const buildBody = () => {
      const items = getNoticesForUser(me);
      if (!items.length) {
        return `<div class="empty-state" style="padding:26px 12px"><div class="empty-ico">${ICONS.bell}</div><p class="mut">Nenhum aviso por enquanto.</p></div>`;
      }
      return `<div class="notice-list-modal">
        ${items.map((nt) => {
          const rd = (nt.reads || []).find((r) => r.userId === me);
          const confirmed = Boolean(rd && rd.confirmedAt > 0);
          const author = P(nt.createdBy || 'luan');
          return `
            <article class="notice-card ${confirmed ? 'is-confirmed' : 'is-pending'}">
              <div class="notice-card-head">
                <div>
                  <h3 class="notice-card-title">${esc(nt.title)}</h3>
                  <div class="mut xs">De ${esc(author.displayName)} · ${fmtNoticeDate(nt.createdAt)}</div>
                </div>
                <span class="pill ${confirmed ? 'ok' : 'warn'}">${confirmed ? 'Confirmado' : 'Pendente'}</span>
              </div>
              ${nt.body ? `<p class="notice-card-body">${esc(nt.body).replace(/\n/g, '<br>')}</p>` : ''}
              <div class="notice-card-actions">
                ${confirmed
                  ? `<span class="notice-confirmed-meta xs">${ICONS.checkCircle}<span>Confirmado em ${fmtNoticeDate(rd.confirmedAt)} · +10 XP</span></span>`
                  : `<button type="button" class="btn-confirm-notice" data-confirm-notice="${nt.id}">${ICONS.alertTriangle}<span>Confirmar leitura</span></button>`}
                <button type="button" class="btn2 btn-sm" data-copy-notice="${nt.id}">${ICONS.copy}<span>Copiar</span></button>
              </div>
            </article>
          `;
        }).join('')}
      </div>`;
    };

    openModal({
      title: 'Avisos da Mídia',
      bodyHTML: `<div id="notices-modal-body">${buildBody()}</div>`,
      footerHTML: `<button type="button" class="btn2" data-close-modal>Fechar</button>`,
      onMount: (root) => {
        const wire = () => {
          root.querySelectorAll('[data-confirm-notice]').forEach((btn) => {
            btn.onclick = () => {
              const id = Number(btn.dataset.confirmNotice);
              const nt = (S.notices || []).find((x) => x.id === id);
              if (!nt) return;
              if (!Array.isArray(nt.reads)) nt.reads = [];
              let rd = nt.reads.find((r) => r.userId === me);
              const now = Date.now();
              if (!rd) {
                rd = { userId: me, seenAt: now, confirmedAt: now };
                nt.reads.push(rd);
              } else {
                if (!rd.seenAt) rd.seenAt = now;
                rd.confirmedAt = now;
              }
              nt.updatedAt = now;
              save();
              const wrap = root.querySelector('#notices-modal-body');
              if (wrap) { wrap.innerHTML = buildBody(); wire(); }
              render({ keepScroll: window.scrollY });
              showToast('Aviso confirmado! +10 XP no seu desempenho.', { type: 'ok' });
            };
          });
          root.querySelectorAll('[data-copy-notice]').forEach((btn) => {
            btn.onclick = async () => {
              const nt = (S.notices || []).find((x) => x.id === Number(btn.dataset.copyNotice));
              if (!nt) return;
              await copyTextSafe(formatNoticeText(nt));
              showToast('Texto do aviso copiado!', { type: 'ok' });
            };
          });
        };
        wire();
      }
    });
  }

  function liderAvisosTabHTML() {
    if (!isLeaderActive()) return '';
    const notices = [...(S.notices || [])].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    return `
      <div class="card">
        <div class="card-head">
          <div>
            <h2>Avisos para a equipe</h2>
            <p class="mut xs">Envie comunicados para todos ou para pessoas específicas e acompanhe quem confirmou</p>
          </div>
          <button type="button" class="btn btn-sm btn-auto" id="btn-notice-new">${ICONS.plus}<span>Novo aviso</span></button>
        </div>
        ${notices.length ? `
          <div class="ms-list">
            ${notices.map((nt) => {
              const targets = getNoticeTargetIds(nt);
              const seenCount = targets.filter((uid) => (nt.reads || []).some((r) => r.userId === uid && r.seenAt > 0)).length;
              const confCount = targets.filter((uid) => (nt.reads || []).some((r) => r.userId === uid && r.confirmedAt > 0)).length;
              const pct = targets.length ? Math.round((confCount / targets.length) * 100) : 0;
              const targetLabel = nt.targetType === 'all'
                ? `Todos (${targets.length})`
                : targets.map((uid) => P(uid).nome).join(', ');
              const waHref = buildWhatsAppUrl('', formatNoticeText(nt));
              return `
                <article class="notice-card">
                  <div class="notice-card-head">
                    <div>
                      <h3 class="notice-card-title">${esc(nt.title)}</h3>
                      <div class="mut xs">${fmtNoticeDate(nt.createdAt)} · Para: ${esc(targetLabel)}</div>
                    </div>
                    <span class="pill ${confCount === targets.length && targets.length > 0 ? 'ok' : 'ac'}">${confCount}/${targets.length} conf.</span>
                  </div>
                  ${nt.body ? `<p class="notice-card-body">${esc(nt.body).replace(/\n/g, '<br>')}</p>` : ''}
                  <div class="ms-progress-wrap">
                    <div class="row sp xs" style="margin-bottom:5px">
                      <span>${seenCount}/${targets.length} visualizaram</span>
                      <strong>${confCount}/${targets.length} confirmaram (${pct}%)</strong>
                    </div>
                    <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                  </div>
                  <div class="ms-card-actions is-leader">
                    <button type="button" class="btn2 btn-sm" data-notice-viewers="${nt.id}">${ICONS.eye}<span>Quem viu</span></button>
                    <button type="button" class="btn2 btn-sm" data-copy-notice="${nt.id}">${ICONS.copy}<span>Copiar</span></button>
                    <a class="btn2 btn-sm btn-wa-share" href="${esc(waHref)}" target="_blank" rel="noopener noreferrer">${ICONS.phone}<span>WhatsApp</span></a>
                    <button type="button" class="btn btn-danger btn-sm btn-auto" data-notice-del="${nt.id}">${ICONS.trash}<span>Excluir</span></button>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        ` : `<div class="empty-state" style="padding:28px 12px"><div class="empty-ico">${ICONS.bell}</div><p class="mut">Nenhum aviso cadastrado ainda. Clique em <strong>Novo aviso</strong> para enviar o primeiro.</p></div>`}
      </div>
    `;
  }

  function openNoticeFormModal() {
    if (!isLeaderActive()) return;
    const people = getPeople();
    openModal({
      title: 'Novo aviso',
      bodyHTML: `
        <form id="notice-form" class="col" style="gap:10px">
          <div>
            <label for="nt-title">Título do aviso</label>
            <input id="nt-title" maxlength="90" placeholder="Ex.: Reunião geral neste domingo" required />
          </div>
          <div>
            <label for="nt-body">Mensagem</label>
            <textarea id="nt-body" rows="4" maxlength="2000" placeholder="Escreva os detalhes do aviso..."></textarea>
          </div>
          <div>
            <label for="nt-target-type">Destinatários</label>
            <select id="nt-target-type">
              <option value="all">Todas as pessoas da equipe</option>
              <option value="members">Pessoa(s) específica(s)</option>
            </select>
          </div>
          <div id="nt-members-wrap" style="display:none">
            <label>Selecione quem deve receber</label>
            <div class="nt-members-grid">
              ${people.map((m) => `
                <label class="nt-member-chip">
                  <input type="checkbox" name="nt-member" value="${esc(m.id)}" />
                  <span>${esc(P(m.id).displayName)}</span>
                </label>
              `).join('')}
            </div>
          </div>
        </form>
      `,
      footerHTML: `
        <button type="button" class="btn2" data-close-modal>Cancelar</button>
        <button type="button" class="btn" id="btn-nt-save">${ICONS.send}<span>Publicar aviso</span></button>
      `,
      onMount: (root) => {
        const sel = root.querySelector('#nt-target-type');
        const wrap = root.querySelector('#nt-members-wrap');
        if (sel && wrap) {
          sel.onchange = () => { wrap.style.display = sel.value === 'members' ? 'block' : 'none'; };
        }
        const saveBtn = root.querySelector('#btn-nt-save');
        if (saveBtn) {
          saveBtn.onclick = () => {
            const title = (root.querySelector('#nt-title').value || '').trim();
            const body = (root.querySelector('#nt-body').value || '').trim();
            const targetType = sel.value === 'members' ? 'members' : 'all';
            const targetMembers = targetType === 'members'
              ? Array.from(root.querySelectorAll('input[name="nt-member"]:checked')).map((el) => el.value)
              : [];
            if (!title) { showToast('Informe um título para o aviso.', { type: 'err' }); return; }
            if (targetType === 'members' && !targetMembers.length) {
              showToast('Selecione pelo menos uma pessoa.', { type: 'err' });
              return;
            }
            const now = Date.now();
            if (!Array.isArray(S.notices)) S.notices = [];
            S.notices.push({
              id: S.nid++,
              title: title.slice(0, 90),
              body: body.slice(0, 2000),
              targetType,
              targetMembers,
              createdBy: me || 'luan',
              createdAt: now,
              updatedAt: now,
              reads: []
            });
            save();
            closeModal();
            render({ keepScroll: window.scrollY });
            showToast('Aviso publicado com sucesso!', { type: 'ok' });
          };
        }
      }
    });
  }

  function openNoticeViewersModal(noticeId) {
    const nt = (S.notices || []).find((x) => x.id === Number(noticeId));
    if (!nt) return;
    const targets = getNoticeTargetIds(nt);
    const rows = targets.map((uid) => {
      const p = P(uid);
      const rd = (nt.reads || []).find((r) => r.userId === uid);
      let statusCls = 'soft';
      let statusTxt = 'Não visualizado';
      if (rd && rd.confirmedAt > 0) {
        statusCls = 'ok';
        statusTxt = `Confirmado · ${fmtNoticeDate(rd.confirmedAt)}`;
      } else if (rd && rd.seenAt > 0) {
        statusCls = 'warn';
        statusTxt = `Visualizou · ${fmtNoticeDate(rd.seenAt)}`;
      }
      return `
        <div class="notice-viewer-row">
          <div class="row" style="gap:10px;align-items:center">
            ${av(p, 34)}
            <div>
              <div style="font-weight:700">${esc(p.displayName)}</div>
              <div class="mut xs">${statusTxt}</div>
            </div>
          </div>
          <span class="pill ${statusCls}">${rd && rd.confirmedAt > 0 ? 'OK' : (rd && rd.seenAt > 0 ? 'Viu' : 'Pendente')}</span>
        </div>
      `;
    }).join('');
    openModal({
      title: `Leituras — ${nt.title}`,
      bodyHTML: `<div class="col" style="gap:8px">${rows}</div>`,
      footerHTML: `<button type="button" class="btn2" data-close-modal>Fechar</button>`
    });
  }

  function openNoticeDeleteModal(noticeId) {
    const nt = (S.notices || []).find((x) => x.id === Number(noticeId));
    if (!nt) return;
    openModal({
      title: 'Excluir aviso',
      bodyHTML: `<p>Tem certeza que deseja excluir o aviso <strong>${esc(nt.title)}</strong>?</p>`,
      footerHTML: `
        <button type="button" class="btn2" data-close-modal>Cancelar</button>
        <button type="button" class="btn btn-danger" id="btn-confirm-del-notice">${ICONS.trash}<span>Excluir</span></button>
      `,
      onMount: (root) => {
        const delBtn = root.querySelector('#btn-confirm-del-notice');
        if (delBtn) delBtn.onclick = () => {
          S.notices = (S.notices || []).filter((x) => x.id !== nt.id);
          save();
          closeModal();
          render({ keepScroll: window.scrollY });
          showToast('Aviso excluído.', { type: 'ok' });
        };
      }
    });
  }

  function bindNoticesControls() {
    document.querySelectorAll('[data-open-notices]').forEach((b) => {
      b.onclick = () => openNoticesModal();
    });
    const newBtn = document.getElementById('btn-notice-new');
    if (newBtn) newBtn.onclick = () => openNoticeFormModal();
    document.querySelectorAll('[data-notice-viewers]').forEach((b) => {
      b.onclick = () => openNoticeViewersModal(Number(b.dataset.noticeViewers));
    });
    document.querySelectorAll('[data-notice-del]').forEach((b) => {
      b.onclick = () => openNoticeDeleteModal(Number(b.dataset.noticeDel));
    });
    document.querySelectorAll('[data-copy-notice]').forEach((b) => {
      b.onclick = async () => {
        const nt = (S.notices || []).find((x) => x.id === Number(b.dataset.copyNotice));
        if (!nt) return;
        await copyTextSafe(formatNoticeText(nt));
        showToast('Texto do aviso copiado!', { type: 'ok' });
      };
    });
  }

  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    const isLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    if (window.location.protocol !== 'https:' && !isLocalhost) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .then((reg) => {
          document.addEventListener('visibilitychange', () => {
            if (!document.hidden) reg.update().catch(() => {});
          });
          reg.addEventListener('updatefound', () => {
            const worker = reg.installing;
            if (!worker) return;
            worker.addEventListener('statechange', () => {
              if (worker.state === 'installed' && navigator.serviceWorker.controller) {
                showToast('Nova versão pronta.', {
                  actionLabel: 'Atualizar', duration: 0,
                  onAction: () => {
                    let reloaded = false;
                    navigator.serviceWorker.addEventListener('controllerchange', () => { if (reloaded) return; reloaded = true; window.location.reload(); });
                    worker.postMessage({ type: 'SKIP_WAITING' });
                  }
                });
              }
            });
          });
        })
        .catch(() => {});
    });
  }

  const desktopMq = window.matchMedia ? window.matchMedia('(min-width: 1024px)') : null;
  const syncSidebarAria = () => {
    const drawer = document.getElementById('app-sidebar');
    if (!drawer) return;
    const isDesktop = desktopMq ? desktopMq.matches : window.innerWidth >= 1024;
    if (isDesktop && drawerOpen) {
      drawerOpen = false;
      applySidebarClasses();
      document.removeEventListener('keydown', onDrawerKey);
    }
    drawer.setAttribute('aria-hidden', isDesktop ? 'false' : String(!drawerOpen));
  };
  window.addEventListener('resize', () => { syncSidebarAria(); syncBottomNavHeight(); });
  if (desktopMq && typeof desktopMq.addEventListener === 'function') {
    desktopMq.addEventListener('change', syncSidebarAria);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && me) checkAndFireBrowserNotifications();
  });
  if (notifTimer) window.clearInterval(notifTimer);
  notifTimer = window.setInterval(() => {
    if (me) checkAndFireBrowserNotifications();
  }, 15 * 60 * 1000);

  document.addEventListener('error', (ev) => {
    const img = ev.target;
    if (!(img instanceof HTMLImageElement)) return;
    const fallback = img.dataset.fallbackSrc;
    if (!fallback || img.dataset.fallbackApplied === '1') return;
    img.dataset.fallbackApplied = '1';
    img.src = fallback;
  }, true);

  applyTheme(themeMode);
  applySidebarClasses();
  render();
  syncSidebarAria();
  registerSW();
  startSync();
  initGoogleAuth();
  if (me) checkAndFireBrowserNotifications();
})();