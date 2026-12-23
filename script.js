/* Escalas da Mídia — v3.7.0 | Liquid Glass & Crachá Studio */
(() => {
  'use strict';

  const APP_VERSION = '3.7.0';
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
  const FUNCOES = ['Telão', 'Câmera', 'Fotografia', 'Stories', 'Transmissão'];
  const DEFAULT_DEPT = 'Mídias Sociais';
  const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const MESES = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];
  const MESES_CURTOS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const VALID_STATUS = new Set(['ok', 'no', 'pending']);
  const VALID_SWAP = new Set(['pending', 'approved', 'rejected', 'cancelled']);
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
    share: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>'
  };

  function storageGet(storage, key) {
    try { return storage.getItem(key); } catch (_) { return null; }
  }
  function storageSet(storage, key, value) {
    try { storage.setItem(key, value); return true; } catch (_) { return false; }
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
      profiles: {},
      rankingExcludedKeys: [],
      nid: 30
    };
  }

  function normalizeSong(s, fallbackIdx) {
    if (typeof s === 'string') {
      const title = s.trim();
      return title ? { id: fallbackIdx, title: title.slice(0, 120), artist: '', by: '' } : null;
    }
    if (s && typeof s === 'object' && typeof s.title === 'string' && s.title.trim()) {
      return {
        id: Number(s.id) || fallbackIdx,
        title: s.title.trim().slice(0, 120),
        artist: typeof s.artist === 'string' ? s.artist.trim().slice(0, 100) : '',
        by: BASE_PEOPLE.some((p) => p.id === s.by) ? s.by : ''
      };
    }
    return null;
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.escalas)) return null;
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
          .filter((a) => a && typeof a === 'object' && BASE_PEOPLE.some((p) => p.id === a.who))
          .map((a) => ({
            who: a.who,
            role: FUNCOES.includes(a.role) ? a.role : FUNCOES[0],
            status: VALID_STATUS.has(a.status) ? a.status : 'pending'
          }))
        : [];

      const songs = Array.isArray(item.songs)
        ? item.songs.map((s, idx) => normalizeSong(s, idx + 1)).filter(Boolean)
        : [];

      escalas.push({
        id,
        date: item.date,
        time: typeof item.time === 'string' && TIME_RE.test(item.time) ? item.time : '18:30',
        culto: String(item.culto || 'Culto').trim().slice(0, 100) || 'Culto',
        dept: DEFAULT_DEPT,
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
            who: BASE_PEOPLE.some((p) => p.id === m.who) ? m.who : 'luan',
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
          BASE_PEOPLE.some((p) => p.id === sw.fromWho) &&
          BASE_PEOPLE.some((p) => p.id === sw.toWho) &&
          Number.isInteger(Number(sw.scaleId)))
        .map((sw, idx) => {
          const id = Number(sw.id) || (maxId + idx + 1);
          if (id > maxId) maxId = id;
          return {
            id,
            scaleId: Number(sw.scaleId),
            fromWho: sw.fromWho,
            toWho: sw.toWho,
            role: FUNCOES.includes(sw.role) ? sw.role : FUNCOES[0],
            reason: typeof sw.reason === 'string' ? sw.reason.trim().slice(0, 200) : '',
            peerAccepted: Boolean(sw.peerAccepted),
            status: VALID_SWAP.has(sw.status) ? sw.status : 'pending',
            t: Number.isFinite(Number(sw.t)) ? Number(sw.t) : Date.now()
          };
        })
      : [];

    const profiles = {};
    if (raw.profiles && typeof raw.profiles === 'object') {
      for (const p of BASE_PEOPLE) {
        const entry = raw.profiles[p.id];
        if (!entry || typeof entry !== 'object') continue;
        const funcoesFav = Array.isArray(entry.funcoesFav)
          ? Array.from(new Set(entry.funcoesFav.filter((f) => FUNCOES.includes(f))))
          : [];
        const aniversario = typeof entry.aniversario === 'string' && parseISODate(entry.aniversario) ? entry.aniversario : '';
        const disponibilidade = DISPONIBILIDADES.includes(entry.disponibilidade) ? entry.disponibilidade : DISPONIBILIDADES[0];
        const rawEmail = typeof entry.email === 'string' ? entry.email.trim().slice(0, 100) : '';
        const validEmail = rawEmail && EMAIL_RE.test(rawEmail) ? rawEmail : '';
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
            theme: ['gold', 'orange', 'navy', 'teal'].includes(entry.badge.theme) ? entry.badge.theme : 'gold',
            font: ['sora', 'playfair', 'montserrat', 'grotesk', 'caveat', 'mono'].includes(entry.badge.font) ? entry.badge.font : 'sora',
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

    const rankingExcludedKeys = Array.isArray(raw.rankingExcludedKeys)
      ? Array.from(new Set(raw.rankingExcludedKeys.map((k) => String(k)).filter((k) => /^\d+:[a-z]+$/.test(k))))
      : [];

    const rawNid = Number(raw.nid);
    const nid = Number.isInteger(rawNid) && rawNid > maxId ? rawNid : maxId + 1;
    return { escalas, chat, swaps, profiles, rankingExcludedKeys, nid };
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
        sentIds: Array.isArray(parsed.sentIds) ? parsed.sentIds.slice(-60) : []
      };
    } catch (_) {
      return { enabled: false, leadHours: 48, sentIds: [] };
    }
  }

  let S = loadState();
  let notifPrefs = loadNotifPrefs();
  let me = (() => {
    const saved = storageGet(localStorage, SESSION_KEY) || storageGet(sessionStorage, SESSION_KEY);
    return saved && BASE_PEOPLE.some((p) => p.id === saved) ? saved : null;
  })();
  let pendingLoginId = null;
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
    autoRoles: ['Telão', 'Câmera'],
    autoPool: BASE_PEOPLE.map((p) => p.id),
    draftCulto: 'Culto da Família',
    draftDept: DEFAULT_DEPT,
    draftTime: '18:30',
    draftDate: off(3),
    draftStart: off(1),
    draftEnd: off(30),
    preview: null
  };

  const chatUI = { emojiOpen: false, emojiCat: 0, draft: '' };
  const profileUI = { tab: 'dados', emojiOpen: false, draft: null, availYear: clampedYear, availMonth: initialNow.getMonth() + 1, availDraftDates: null, availDraftWeekdays: null };
  const agendaFilter = { person: '' };
  const homeUI = { rangeDays: 30 };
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
    const metaColor = resolved === 'light' ? '#ecf2fa' : '#05101f';
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', metaColor));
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
    const base = BASE_PEOPLE.find((p) => p.id === id) || { id: String(id || 'unknown'), nome: 'Membro', cor: '#64748b', lider: false };
    const prof = (S.profiles && S.profiles[base.id]) || {};
    const nome = prof.nome || base.nome;
    const emoji = prof.emoji || '';
    const apelido = prof.apelido || '';
    const bio = prof.bio || '';
    const telefone = prof.telefone || '';
    const email = prof.email || '';
    const aniversario = prof.aniversario || '';
    const funcoesFav = Array.isArray(prof.funcoesFav) ? prof.funcoesFav.filter((f) => FUNCOES.includes(f)) : [];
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

  function scheduleCloudPush() {
    if (!window.SUPABASE_SYNC || !window.SUPABASE_SYNC.isConfigured()) return;
    window.clearTimeout(syncTimer);
    syncTimer = window.setTimeout(async () => {
      const res = await window.SUPABASE_SYNC.pushState(S);
      lastSyncStatus = res.ok
        ? `Sincronizado às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`
        : `Erro sync: ${res.error || res.reason}`;
    }, 1200);
  }

  function save(opts) {
    const ok = storageSet(localStorage, STORAGE_KEY, JSON.stringify(S));
    if (!ok) showToast('Espaço local cheio! Remova anexos antigos do chat ou exporte um backup.', { type: 'err', duration: 5000 });
    if (!opts || !opts.skipCloud) scheduleCloudPush();
    return ok;
  }

  function saveNotifPrefs() {
    notifPrefs.sentIds = Array.isArray(notifPrefs.sentIds) ? notifPrefs.sentIds.slice(-60) : [];
    storageSet(localStorage, NOTIF_KEY, JSON.stringify(notifPrefs));
  }

  function ensureProfile(id) {
    if (!S.profiles || typeof S.profiles !== 'object') S.profiles = {};
    if (!S.profiles[id] || typeof S.profiles[id] !== 'object') {
      S.profiles[id] = {
        nome: '', emoji: '', apelido: '', bio: '',
        telefone: '', email: '', aniversario: '',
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
      try {
        new Notification(`Lembrete: ${r.scale.culto}`, {
          body: `${fmtShortDate(r.scale.date)} às ${r.scale.time} · Função: ${r.assign.role}`,
          icon: './icon-192.png'
        });
        notifPrefs.sentIds.push(key);
        changed = true;
      } catch (_) {}
    }
    if (changed) saveNotifPrefs();
  }

  function sorted() {
    return [...S.escalas].sort((a, b) => (a.date + 'T' + a.time).localeCompare(b.date + 'T' + b.time));
  }
  function futuras() { const t = hoje(); return sorted().filter((e) => e.date >= t); }
  function passadas() { const t = hoje(); return sorted().filter((e) => e.date < t).reverse(); }

  function getNavBadges() {
    const isLeader = me ? P(me).lider : false;
    const pendingMine = me
      ? futuras().reduce((acc, e) => acc + e.assign.filter((a) => a.who === me && a.status === 'pending').length, 0)
      : 0;
    const pendingSwaps = me
      ? (S.swaps || []).filter((sw) => sw.status === 'pending' && (isLeader || sw.fromWho === me || sw.toWho === me)).length
      : 0;
    return {
      home: pendingMine + pendingSwaps,
      agenda: futuras().length,
      chat: S.chat.length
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
      `Departamento: ${DEFAULT_DEPT}`,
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
        <img src="${url}" alt="Prévia do ranking da equipe" class="rank-png-preview" />
        <p class="mut xs" style="text-align:center;margin:10px 0 0">A imagem já foi baixada (${esc(filename)}). Envie direto para o WhatsApp abaixo.</p>
      `,
      footerHTML: `
        ${canNativeShare ? `<button type="button" class="btn btn-ok" id="rk-share-native">${ICONS.phone}<span>Enviar imagem no WhatsApp</span></button>` : ''}
        <a class="btn ${canNativeShare ? 'btn2' : 'btn-ok'}" href="${esc(buildWhatsAppUrl('', waText))}" target="_blank" rel="noopener noreferrer" id="rk-share-wa">${ICONS.phone}<span>Abrir WhatsApp com texto</span></a>
        <a class="btn2" href="${url}" download="${esc(filename)}">${ICONS.download}<span>Baixar PNG novamente</span></a>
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
     CRACHÁ DIGITAL STUDIO — v3.7.0
     Fontes reais · Foto exclusiva · Adesivos Arrastáveis (Touch/Mouse)
     ========================================================= */
  const BADGE_DEFAULT_CODES = {
    luan: '3982',
    julia: '4127',
    miqueias: '5294',
    esther: '6408',
    giovanna: '7851'
  };

  const BADGE_THEMES = {
    gold:   { label: 'Dourado',    accent: '#f2b84b', deep: '#d98c24', light: '#f8cf6c', topA: '#0a1f3a', topB: '#163259', glow: 'rgba(245,197,66,0.62)', ring: '#f5c542', footerTx: '#0b2240', roleTx: '#0b2240' },
    orange: { label: 'Laranja',    accent: '#f26522', deep: '#c94b10', light: '#fb8c4f', topA: '#0d1f3c', topB: '#1a2d4e', glow: 'rgba(242,101,34,0.6)',  ring: '#f26522', footerTx: '#ffffff', roleTx: '#ffffff' },
    navy:   { label: 'Azul-Mar.',  accent: '#38bdf8', deep: '#0284c7', light: '#7dd3fc', topA: '#071628', topB: '#123a6c', glow: 'rgba(56,189,248,0.56)', ring: '#38bdf8', footerTx: '#071628', roleTx: '#071628' },
    teal:   { label: 'Esmeralda',  accent: '#2dd4bf', deep: '#0d9488', light: '#5eead4', topA: '#082032', topB: '#0f3a4a', glow: 'rgba(45,212,191,0.54)', ring: '#2dd4bf', footerTx: '#072024', roleTx: '#072024' }
  };

  const BADGE_FONTS = {
    sora:       { label: 'Sora',       family: "'Sora', system-ui, sans-serif",             canvasFamily: 'Sora, system-ui, sans-serif',          weight: '700', scale: 1.0,  sample: 'Aa' },
    playfair:   { label: 'Playfair',   family: "'Playfair Display', Georgia, serif",        canvasFamily: "'Playfair Display', Georgia, serif",     weight: '800', scale: 1.02, sample: 'Aa' },
    montserrat: { label: 'Montserrat', family: "'Montserrat', system-ui, sans-serif",       canvasFamily: 'Montserrat, system-ui, sans-serif',    weight: '800', scale: 0.94, sample: 'Aa' },
    grotesk:    { label: 'Space',      family: "'Space Grotesk', system-ui, sans-serif",    canvasFamily: "'Space Grotesk', system-ui, sans-serif", weight: '700', scale: 1.02, sample: 'Aa' },
    caveat:     { label: 'Caveat',     family: "'Caveat', cursive",                         canvasFamily: "'Caveat', cursive",                      weight: '700', scale: 1.24, sample: 'Aa' },
    mono:       { label: 'Mono',       family: "'JetBrains Mono', ui-monospace, monospace", canvasFamily: "'JetBrains Mono', monospace",            weight: '700', scale: 0.88, sample: 'Aa' }
  };

  const BADGE_SVGS = {
    calendar: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="6" y="10" width="36" height="32" rx="7" fill="#fffaf0" stroke="#cbd5e1" stroke-width="1.6"/>
      <path d="M6 17a7 7 0 0 1 7-7h22a7 7 0 0 1 7 7v4H6v-4Z" fill="#f26522"/>
      <rect x="13" y="6" width="5" height="8" rx="2.5" fill="#94a3b8"/>
      <rect x="30" y="6" width="5" height="8" rx="2.5" fill="#94a3b8"/>
      <text x="24" y="18.2" text-anchor="middle" font-size="6.4" font-weight="700" fill="#ffffff" font-family="Sora,sans-serif">Mídia</text>
      <rect x="12" y="25" width="6" height="5" rx="1.4" fill="#fb923c"/>
      <rect x="21" y="25" width="6" height="5" rx="1.4" fill="#fdba74"/>
      <rect x="30" y="25" width="6" height="5" rx="1.4" fill="#f97316"/>
      <rect x="12" y="33" width="6" height="5" rx="1.4" fill="#fdba74"/>
      <rect x="21" y="33" width="6" height="5" rx="1.4" fill="#f97316"/>
      <rect x="30" y="33" width="6" height="5" rx="1.4" fill="#fb923c"/>
    </svg>`,
    crown: `<svg viewBox="0 0 72 54" fill="none" aria-hidden="true">
      <path d="M10 42 6 18l16 11L36 10l14 19 16-11-4 24H10Z" fill="#f5c542" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="10" y="40" width="52" height="8" rx="3" fill="#eab308" stroke="#1e293b" stroke-width="2.4"/>
      <circle cx="6" cy="16" r="3.4" fill="#ef4444" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="36" cy="8" r="3.8" fill="#38bdf8" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="66" cy="16" r="3.4" fill="#22c55e" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="24" cy="44" r="2.6" fill="#ec4899" stroke="#1e293b" stroke-width="1.2"/>
      <circle cx="36" cy="44" r="2.8" fill="#38bdf8" stroke="#1e293b" stroke-width="1.2"/>
      <circle cx="48" cy="44" r="2.6" fill="#22c55e" stroke="#1e293b" stroke-width="1.2"/>
    </svg>`,
    medal: `<svg viewBox="0 0 56 64" fill="none" aria-hidden="true">
      <path d="M14 2h10l6 20H20L14 2Z" fill="#dc2626" stroke="#1e293b" stroke-width="2"/>
      <path d="M42 2H32l-6 20h10L42 2Z" fill="#2563eb" stroke="#1e293b" stroke-width="2"/>
      <circle cx="28" cy="40" r="17" fill="#f5c542" stroke="#1e293b" stroke-width="2.4"/>
      <circle cx="28" cy="40" r="12" fill="#eab308" stroke="#b45309" stroke-width="1.6"/>
      <path d="m28 30 3.1 6.3 6.9 1-5 4.9 1.2 6.8L28 45.8 21.8 49l1.2-6.8-5-4.9 6.9-1L28 30Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.1" stroke-linejoin="round"/>
    </svg>`,
    monitor: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <rect x="6" y="10" width="44" height="30" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="2.4"/>
      <rect x="10" y="14" width="36" height="22" rx="2.5" fill="#60a5fa"/>
      <circle cx="38" cy="21" r="3.2" fill="#fef08a"/>
      <path d="M10 33l10-9 8 7 6-5 12 7v3H10v-3Z" fill="#0ea5e9"/>
      <path d="M28 40v7M19 47h18" stroke="#334155" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
    laptop: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <rect x="10" y="10" width="36" height="24" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2.4"/>
      <rect x="14" y="14" width="28" height="16" rx="2" fill="#38bdf8"/>
      <circle cx="35" cy="19" r="2.6" fill="#fef08a"/>
      <path d="M14 28l7-6 6 5 5-4 10 5v2H14v-2Z" fill="#0284c7"/>
      <path d="M5 36h46l-3 8H8l-3-8Z" fill="#94a3b8" stroke="#334155" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="23" y="38.5" width="10" height="2.4" rx="1.2" fill="#475569"/>
    </svg>`,
    live: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="28" r="5.5" fill="#ef4444"/>
      <path d="M19.5 20a11.5 11.5 0 0 0 0 16M36.5 20a11.5 11.5 0 0 1 0 16" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M12.5 14.5a20 20 0 0 0 0 27M43.5 14.5a20 20 0 0 1 0 27" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    gamepad: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <rect x="5" y="15" width="46" height="26" rx="13" fill="#6366f1" stroke="#1e1b4b" stroke-width="2.4"/>
      <path d="M16 23v10M11 28h10" stroke="#e0e7ff" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="38" cy="24" r="2.2" fill="#facc15"/>
      <circle cx="43" cy="28" r="2.2" fill="#ef4444"/>
      <circle cx="33" cy="28" r="2.2" fill="#22c55e"/>
      <circle cx="38" cy="32" r="2.2" fill="#38bdf8"/>
    </svg>`,
    youtube: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <rect x="4" y="12" width="48" height="32" rx="9" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>
      <path d="M23 21.5 36.5 28 23 34.5v-13Z" fill="#ffffff" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
    </svg>`,
    globe: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="28" r="20" fill="#38bdf8" stroke="#1e3a8a" stroke-width="2.4"/>
      <path d="M16 16c4 2 6 6 4 10-2 3-1 7 2 10 2 2 1 6-1 8a20 20 0 0 1-5-28ZM33 11c2 4 1 7-2 9-2 1-3 5 0 7 4 3 9 2 12-1 2 6 1 13-3 17-3-3-7-4-9-8-2-3-5-4-8-3 1-5 3-10 3-16 0-3 4-5 7-5Z" fill="#22c55e" opacity="0.88"/>
      <ellipse cx="28" cy="28" rx="9.5" ry="20" stroke="#1e3a8a" stroke-width="1.6" opacity="0.65"/>
      <path d="M8.5 28h39" stroke="#1e3a8a" stroke-width="1.6" opacity="0.65"/>
    </svg>`,
    camera: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <rect x="10" y="11" width="12" height="6" rx="2" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2"/>
      <rect x="4" y="17" width="48" height="28" rx="7" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.4"/>
      <circle cx="28" cy="31" r="9.2" fill="#e2e8f0" stroke="#1e3a8a" stroke-width="2.4"/>
      <circle cx="28" cy="31" r="5.2" fill="#1e293b"/>
      <circle cx="30.5" cy="28.5" r="1.8" fill="#ffffff"/>
      <circle cx="43" cy="24" r="2.2" fill="#fef08a"/>
    </svg>`,
    clapper: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <g transform="rotate(-10 28 24)">
        <rect x="8" y="10" width="40" height="10" rx="2.5" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
        <path d="M14 10l6 10M26 10l6 10M38 10l6 10" stroke="#f8fafc" stroke-width="4"/>
      </g>
      <rect x="8" y="23" width="40" height="25" rx="4" fill="#334155" stroke="#0f172a" stroke-width="2.4"/>
      <path d="M23 30 35 35.5 23 41V30Z" fill="#f5c542" stroke="#92400e" stroke-width="1.2" stroke-linejoin="round"/>
    </svg>`,
    mic: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <rect x="20" y="7" width="16" height="24" rx="8" fill="#f26522" stroke="#1e293b" stroke-width="2.4"/>
      <path d="M20 17h16M20 22h16" stroke="#ffedd5" stroke-width="1.8"/>
      <path d="M14 25a14 14 0 0 0 28 0" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M28 39v9M20 48h16" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,
    headphones: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path d="M12 30v-3a16 16 0 0 1 32 0v3" stroke="#1e293b" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="7" y="28" width="10" height="16" rx="5" fill="#0ea5e9" stroke="#1e293b" stroke-width="2.4"/>
      <rect x="39" y="28" width="10" height="16" rx="5" fill="#0ea5e9" stroke="#1e293b" stroke-width="2.4"/>
      <rect x="10" y="32" width="4" height="8" rx="2" fill="#bae6fd"/>
      <rect x="42" y="32" width="4" height="8" rx="2" fill="#bae6fd"/>
    </svg>`,
    spark: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path d="m28 6 5.6 15.6L49 28l-15.4 6.4L28 50l-5.6-15.6L7 28l15.4-6.4L28 6Z" fill="#facc15" stroke="#854d0e" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="43" cy="13" r="3" fill="#fb923c" stroke="#7c2d12" stroke-width="1.2"/>
    </svg>`,
    palette: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path d="M28 8C16.95 8 8 16.5 8 27s8.2 19 19 19c2.8 0 4.5-1.7 4.5-4.1 0-1.1-.4-2.1-1.1-2.9-.7-.8-1-1.8-1-2.8 0-2.3 1.9-4.1 4.2-4.1h4.8C44.1 32.1 48 27.9 48 22.8 48 14.6 39 8 28 8Z" fill="#fde68a" stroke="#78350f" stroke-width="2.4"/>
      <circle cx="19" cy="24" r="3.2" fill="#ef4444"/>
      <circle cx="25" cy="16.5" r="3.2" fill="#3b82f6"/>
      <circle cx="34.5" cy="17.5" r="3.2" fill="#22c55e"/>
      <circle cx="39" cy="25" r="2.8" fill="#a855f7"/>
    </svg>`,
    circuit: `<svg class="badge-circuit-svg" viewBox="0 0 360 280" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <circle cx="180" cy="155" r="78" stroke="#93c5fd" stroke-width="1.2"/>
      <circle cx="180" cy="155" r="108" stroke="#93c5fd" stroke-width="1"/>
      <circle cx="180" cy="155" r="138" stroke="#93c5fd" stroke-width="1"/>
      <circle cx="180" cy="155" r="168" stroke="#93c5fd" stroke-width="0.9"/>
      <path d="M0 112h58l14 14M0 164h44M360 110h-54l-14 14M360 182h-60l-12-12" stroke="#93c5fd" stroke-width="1.2"/>
      <circle cx="58" cy="112" r="2.8" fill="#93c5fd"/>
      <circle cx="44" cy="164" r="2.8" fill="#93c5fd"/>
      <circle cx="306" cy="110" r="2.8" fill="#93c5fd"/>
      <circle cx="300" cy="182" r="2.8" fill="#93c5fd"/>
      <circle cx="118" cy="64" r="2.5" fill="#93c5fd"/>
      <circle cx="242" cy="70" r="2.5" fill="#93c5fd"/>
    </svg>`
  };

  /* Catálogo enumerado de todos os ícones/adesivos do crachá */
  const BADGE_STICKER_CATALOG = [
    { key: 'monitor',    label: 'Telão',     size: 42, rot: 0 },
    { key: 'laptop',     label: 'Notebook',  size: 42, rot: 0 },
    { key: 'live',       label: 'Ao Vivo',   size: 38, rot: 0 },
    { key: 'gamepad',    label: 'Controle',  size: 44, rot: -6 },
    { key: 'youtube',    label: 'YouTube',   size: 38, rot: 0 },
    { key: 'globe',      label: 'Web',       size: 38, rot: 0 },
    { key: 'camera',     label: 'Câmera',    size: 42, rot: 0 },
    { key: 'clapper',    label: 'Claquete',  size: 42, rot: -4 },
    { key: 'mic',        label: 'Microfone', size: 40, rot: -6 },
    { key: 'headphones', label: 'Fone',      size: 40, rot: 4 },
    { key: 'spark',      label: 'Destaque',  size: 36, rot: 0 },
    { key: 'palette',    label: 'Criativo',  size: 40, rot: 5 }
  ];

  function getDefaultBadgeStickers() {
    return [
      { uid: 'def_1', key: 'monitor', x: 11, y: 15, size: 42, rot: 0 },
      { uid: 'def_2', key: 'laptop',  x: 89, y: 19, size: 42, rot: 0 },
      { uid: 'def_3', key: 'live',    x: 10, y: 48, size: 38, rot: 0 },
      { uid: 'def_4', key: 'gamepad', x: 89, y: 46, size: 44, rot: -6 },
      { uid: 'def_5', key: 'youtube', x: 25, y: 63, size: 36, rot: 0 },
      { uid: 'def_6', key: 'globe',   x: 76, y: 62, size: 38, rot: 0 },
      { uid: 'def_7', key: 'camera',  x: 11, y: 84, size: 42, rot: 0 },
      { uid: 'def_8', key: 'clapper', x: 89, y: 86, size: 42, rot: -4 }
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
    for (let i = 0; i < 40; i++) {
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

    const xp = confirmedPast * 120 + upcoming * 30 + songsSuggested * 25 + swapsApproved * 20 + (p.completeness.done * 25);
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
      const cls = ['badge-sticker', interactive ? 'is-draggable' : '', isSel ? 'is-selected' : ''].filter(Boolean).join(' ');
      const style = `left:${sk.x}%;top:${sk.y}%;width:${sk.size}px;height:${sk.size}px;transform:translate(-50%,-50%) rotate(${sk.rot || 0}deg);`;
      if (interactive) {
        return `<div class="${cls}" data-sticker-uid="${esc(sk.uid)}" style="${style}" role="button" tabindex="0" aria-label="Ícone ${esc(sk.key)}. Arraste para mover ou toque para remover.">${svg}<button type="button" class="badge-sticker-del" data-del-sticker="${esc(sk.uid)}" aria-label="Remover ícone">${ICONS.x}</button></div>`;
      }
      return `<span class="${cls}" style="${style}" aria-hidden="true">${svg}</span>`;
    }).join('');
  }

  function badgeCardHTML(userId, opts) {
    const o = opts || {};
    const st = computeBadgeStats(userId, o.override);
    const p = st.p;
    const isInteractive = Boolean(o.interactive);
    const canEdit = !isInteractive && Boolean(o.editable) && Boolean(me) && (me === userId || P(me).lider);
    const scalesLabel = `${st.totalAssigned} ${st.totalAssigned === 1 ? 'ESCALA' : 'ESCALAS'}`;
    const avatarInner = st.photo
      ? `<img src="${esc(st.photo)}" alt="${esc(p.nome)}" />`
      : esc((p.nome || '?')[0].toUpperCase());
    const avatarBg = st.photo ? '#14355c' : esc(p.cor);
    const fontMeta = BADGE_FONTS[st.font] || BADGE_FONTS.sora;

    const { bars } = getBarcodeBars(st.code);
    const barcodeHTML = bars.map((b) => `<span style="width:${b.w}px"></span>`).join('');

    const progressHTML = (st.showXp || st.showRank)
      ? `<div class="badge-rank-xp">
          <div class="badge-rank-xp-labels">
            <span>${st.showRank ? `#${st.rankPos} NO RANKING` : ''}</span>
            <span>${st.showXp ? `${st.xp} XP` : ''}</span>
          </div>
          ${st.showXp ? `<div class="badge-xp-track"><div class="badge-xp-fill" style="width:${Math.max(8, st.xpInLevel)}%"></div></div>` : ''}
        </div>`
      : `<div class="badge-spacer"></div>`;

    return `
      <div class="badge-card-wrap ${isInteractive ? 'is-studio-mode' : ''}" data-badge-theme="${esc(st.theme)}">
        <div class="badge-lanyard" aria-hidden="true"></div>
        <div class="badge-card" role="region" aria-label="Crachá digital de ${esc(p.nome)}">
          <div class="badge-top">
            ${BADGE_SVGS.circuit}
            <div class="badge-hole" aria-hidden="true"></div>
            <div class="badge-head">
              <span class="badge-head-cal">${BADGE_SVGS.calendar}</span>
              <span class="badge-head-title">ESCALAS DA MÍDIA</span>
            </div>
            ${canEdit ? `<button type="button" class="badge-edit-fab" data-edit-badge="${esc(p.id)}" aria-label="Personalizar crachá" title="Personalizar crachá">${ICONS.edit}</button>` : ''}
            <div class="badge-avatar-stage">
              <div class="badge-avatar-aura" aria-hidden="true"></div>
              <div class="badge-crown" aria-hidden="true">${BADGE_SVGS.crown}</div>
              <div class="badge-avatar-ring">
                <div class="badge-avatar-inner" style="background:${avatarBg}">${avatarInner}</div>
              </div>
              <div class="badge-medal" aria-hidden="true">${BADGE_SVGS.medal}</div>
            </div>
          </div>

          <div class="badge-bottom ${isInteractive ? 'is-drop-zone' : ''}" ${isInteractive ? 'id="bdg-studio-zone"' : ''}>
            <div class="badge-stickers-layer ${isInteractive ? 'is-editable' : ''}" ${isInteractive ? 'id="bdg-studio-stickers"' : ''}>
              ${renderStickersLayerHTML(st.stickers, isInteractive, o.selectedUid || null)}
            </div>

            <div class="badge-center-content ${isInteractive ? 'is-ghost-events' : ''}">
              <div class="badge-role-pill">${esc(st.roleLabel)}</div>
              <div class="badge-name" style="font-family:${fontMeta.family};font-weight:${fontMeta.weight};font-size:calc(clamp(23px, 6.4vw, 30px) * ${fontMeta.scale})">${esc(p.nome)}</div>
              <div class="badge-stats-row">
                <span class="badge-stat-pill badge-stat-lvl">NÍVEL ${st.level}</span>
                <span class="badge-stat-pill badge-stat-scales">${scalesLabel}</span>
              </div>
              ${progressHTML}
              <div class="badge-code-row">
                <div class="badge-barcode" aria-hidden="true">${barcodeHTML}</div>
                <span class="badge-id-text">ID ${esc(st.code)}</span>
              </div>
            </div>
          </div>

          <div class="badge-footer">• EQUIPE DE MÍDIAS SOCIAIS •</div>
        </div>
      </div>
    `;
  }

  function formatBadgeShareText(st) {
    return [
      `*Crachá Digital — Escalas da Mídia*`,
      `Nome: ${st.p.nome}`,
      `Função: ${st.roleLabel}`,
      `Nível: ${st.level} (${st.xp} XP)`,
      `Escalas: ${st.totalAssigned} (${st.confirmedPast} concluídas)`,
      `Ranking: #${st.rankPos} de ${st.rankTotal}`,
      `ID: ${st.code}`
    ].join('\n');
  }

  /* Desenho vetorial em Canvas 2D — Exportação PNG em alta resolução (1080×1560) */
  function canvasDrawCalendarIcon(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    const sc = s / 48;
    ctx.scale(sc, sc);
    roundRectPath(ctx, 6, 10, 36, 32, 7);
    ctx.fillStyle = '#fffaf0';
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.save();
    roundRectPath(ctx, 6, 10, 36, 32, 7);
    ctx.clip();
    ctx.fillStyle = '#f26522';
    ctx.fillRect(6, 10, 36, 11);
    ctx.restore();
    roundRectPath(ctx, 13, 6, 5, 8, 2.5);
    ctx.fillStyle = '#94a3b8';
    ctx.fill();
    roundRectPath(ctx, 30, 6, 5, 8, 2.5);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 6.8px Sora, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Mídia', 24, 15.8);
    const colors = [['#fb923c', '#fdba74', '#f97316'], ['#fdba74', '#f97316', '#fb923c']];
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        roundRectPath(ctx, 12 + c * 9, 25 + r * 8, 6, 5, 1.4);
        ctx.fillStyle = colors[r][c];
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function canvasDrawCrown(ctx, cx, bottomY, w, h) {
    ctx.save();
    ctx.translate(cx - w / 2, bottomY - h);
    ctx.scale(w / 72, h / 54);
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    ctx.beginPath();
    ctx.moveTo(10, 42); ctx.lineTo(6, 18); ctx.lineTo(22, 29); ctx.lineTo(36, 10); ctx.lineTo(50, 29); ctx.lineTo(66, 18); ctx.lineTo(62, 42);
    ctx.closePath();
    ctx.fillStyle = '#f5c542'; ctx.fill();
    ctx.lineWidth = 2.4; ctx.strokeStyle = '#1e293b'; ctx.lineJoin = 'round'; ctx.stroke();
    roundRectPath(ctx, 10, 40, 52, 8, 3);
    ctx.fillStyle = '#eab308'; ctx.fill(); ctx.stroke();
    ctx.shadowColor = 'transparent';
    [[6, 16, 3.6, '#ef4444'], [36, 8, 4.0, '#38bdf8'], [66, 16, 3.6, '#22c55e']].forEach(([tx, ty, r, col]) => {
      ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = '#1e293b'; ctx.stroke();
    });
    [[24, 44, '#ec4899'], [36, 44, '#38bdf8'], [48, 44, '#22c55e']].forEach(([gx, gy, col]) => {
      ctx.beginPath(); ctx.arc(gx, gy, 2.7, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = '#1e293b'; ctx.stroke();
    });
    ctx.restore();
  }

  function canvasDrawMedal(ctx, cx, topY, w, h) {
    ctx.save();
    ctx.translate(cx - w / 2, topY);
    ctx.scale(w / 56, h / 64);
    ctx.shadowColor = 'rgba(0,0,0,0.36)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    ctx.beginPath(); ctx.moveTo(14, 2); ctx.lineTo(24, 2); ctx.lineTo(30, 22); ctx.lineTo(20, 22); ctx.closePath();
    ctx.fillStyle = '#dc2626'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#1e293b'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(42, 2); ctx.lineTo(32, 2); ctx.lineTo(26, 22); ctx.lineTo(36, 22); ctx.closePath();
    ctx.fillStyle = '#2563eb'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(28, 40, 17, 0, Math.PI * 2);
    ctx.fillStyle = '#f5c542'; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = '#1e293b'; ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.beginPath(); ctx.arc(28, 40, 12, 0, Math.PI * 2);
    ctx.fillStyle = '#eab308'; ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = '#b45309'; ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? 9.5 : 4.2;
      const px = 28 + Math.cos(ang) * rad;
      const py = 40 + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fillStyle = '#ef4444'; ctx.fill(); ctx.lineWidth = 1.1; ctx.strokeStyle = '#7f1d1d'; ctx.stroke();
    ctx.restore();
  }

  /* Desenha qualquer sticker do catálogo na posição exata (cx, cy) no PNG */
  function canvasDrawSingleSticker(ctx, key, cx, cy, sizePx, rotDeg) {
    ctx.save();
    ctx.translate(cx, cy);
    if (rotDeg) ctx.rotate((rotDeg * Math.PI) / 180);
    ctx.scale(sizePx / 56, sizePx / 56);
    ctx.translate(-28, -28);
    ctx.shadowColor = 'rgba(11,34,64,0.18)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;

    if (key === 'monitor') {
      roundRectPath(ctx, 6, 10, 44, 30, 5); ctx.fillStyle = '#e2e8f0'; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = '#334155'; ctx.stroke();
      ctx.shadowColor = 'transparent';
      roundRectPath(ctx, 10, 14, 36, 22, 2.5); ctx.fillStyle = '#60a5fa'; ctx.fill();
      ctx.beginPath(); ctx.arc(38, 21, 3.2, 0, Math.PI * 2); ctx.fillStyle = '#fef08a'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(10, 33); ctx.lineTo(20, 24); ctx.lineTo(28, 31); ctx.lineTo(34, 26); ctx.lineTo(46, 33); ctx.lineTo(46, 36); ctx.lineTo(10, 36); ctx.closePath(); ctx.fillStyle = '#0ea5e9'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(28, 40); ctx.lineTo(28, 47); ctx.moveTo(19, 47); ctx.lineTo(37, 47); ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.strokeStyle = '#334155'; ctx.stroke();
    } else if (key === 'laptop') {
      roundRectPath(ctx, 10, 10, 36, 24, 4); ctx.fillStyle = '#cbd5e1'; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = '#334155'; ctx.stroke();
      ctx.shadowColor = 'transparent';
      roundRectPath(ctx, 14, 14, 28, 16, 2); ctx.fillStyle = '#38bdf8'; ctx.fill();
      ctx.beginPath(); ctx.arc(35, 19, 2.6, 0, Math.PI * 2); ctx.fillStyle = '#fef08a'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(14, 28); ctx.lineTo(21, 22); ctx.lineTo(27, 27); ctx.lineTo(32, 23); ctx.lineTo(42, 28); ctx.lineTo(42, 30); ctx.lineTo(14, 30); ctx.closePath(); ctx.fillStyle = '#0284c7'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(5, 36); ctx.lineTo(51, 36); ctx.lineTo(48, 44); ctx.lineTo(8, 44); ctx.closePath(); ctx.fillStyle = '#94a3b8'; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = '#334155'; ctx.stroke();
      roundRectPath(ctx, 23, 38.5, 10, 2.4, 1.2); ctx.fillStyle = '#475569'; ctx.fill();
    } else if (key === 'live') {
      ctx.beginPath(); ctx.arc(28, 28, 5.5, 0, Math.PI * 2); ctx.fillStyle = '#ef4444'; ctx.fill();
      ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(28, 28, 12, Math.PI * 0.72, Math.PI * 1.28); ctx.stroke();
      ctx.beginPath(); ctx.arc(28, 28, 12, -Math.PI * 0.28, Math.PI * 0.28); ctx.stroke();
      ctx.strokeStyle = '#f87171'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(28, 28, 20, Math.PI * 0.74, Math.PI * 1.26); ctx.stroke();
      ctx.beginPath(); ctx.arc(28, 28, 20, -Math.PI * 0.26, Math.PI * 0.26); ctx.stroke();
    } else if (key === 'gamepad') {
      roundRectPath(ctx, 5, 15, 46, 26, 13); ctx.fillStyle = '#6366f1'; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = '#1e1b4b'; ctx.stroke();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#e0e7ff'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(16, 23); ctx.lineTo(16, 33); ctx.moveTo(11, 28); ctx.lineTo(21, 28); ctx.stroke();
      [[38, 24, '#facc15'], [43, 28, '#ef4444'], [33, 28, '#22c55e'], [38, 32, '#38bdf8']].forEach(([gx, gy, col]) => {
        ctx.beginPath(); ctx.arc(gx, gy, 2.2, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
      });
    } else if (key === 'youtube') {
      roundRectPath(ctx, 4, 12, 48, 32, 9); ctx.fillStyle = '#ef4444'; ctx.fill(); ctx.lineWidth = 2.2; ctx.strokeStyle = '#991b1b'; ctx.stroke();
      ctx.shadowColor = 'transparent';
      ctx.beginPath(); ctx.moveTo(23, 21.5); ctx.lineTo(36.5, 28); ctx.lineTo(23, 34.5); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill();
    } else if (key === 'globe') {
      ctx.beginPath(); ctx.arc(28, 28, 20, 0, Math.PI * 2); ctx.fillStyle = '#38bdf8'; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = '#1e3a8a'; ctx.stroke();
      ctx.shadowColor = 'transparent';
      ctx.save(); ctx.beginPath(); ctx.arc(28, 28, 19, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath(); ctx.ellipse(18, 22, 8, 11, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(38, 31, 9, 10, 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.beginPath(); ctx.ellipse(28, 28, 9.5, 20, 0, 0, Math.PI * 2); ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(30,58,138,0.65)'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8.5, 28); ctx.lineTo(47.5, 28); ctx.stroke();
    } else if (key === 'camera') {
      roundRectPath(ctx, 10, 11, 12, 6, 2); ctx.fillStyle = '#93c5fd'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#1e3a8a'; ctx.stroke();
      roundRectPath(ctx, 4, 17, 48, 28, 7); ctx.fillStyle = '#3b82f6'; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = '#1e3a8a'; ctx.stroke();
      ctx.shadowColor = 'transparent';
      ctx.beginPath(); ctx.arc(28, 31, 9.2, 0, Math.PI * 2); ctx.fillStyle = '#e2e8f0'; ctx.fill(); ctx.lineWidth = 2.4; ctx.stroke();
      ctx.beginPath(); ctx.arc(28, 31, 5.2, 0, Math.PI * 2); ctx.fillStyle = '#1e293b'; ctx.fill();
      ctx.beginPath(); ctx.arc(30.5, 28.5, 1.8, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.beginPath(); ctx.arc(43, 24, 2.2, 0, Math.PI * 2); ctx.fillStyle = '#fef08a'; ctx.fill();
    } else if (key === 'clapper') {
      ctx.save(); ctx.translate(28, 18); ctx.rotate(-0.16); ctx.translate(-28, -18);
      roundRectPath(ctx, 8, 10, 40, 10, 2.5); ctx.fillStyle = '#1e293b'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#0f172a'; ctx.stroke();
      ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(15, 10); ctx.lineTo(20, 20); ctx.moveTo(27, 10); ctx.lineTo(32, 20); ctx.moveTo(39, 10); ctx.lineTo(44, 20); ctx.stroke();
      ctx.restore();
      roundRectPath(ctx, 8, 23, 40, 25, 4); ctx.fillStyle = '#334155'; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = '#0f172a'; ctx.stroke();
      ctx.shadowColor = 'transparent';
      ctx.beginPath(); ctx.moveTo(23, 30); ctx.lineTo(35, 35.5); ctx.lineTo(23, 41); ctx.closePath(); ctx.fillStyle = '#f5c542'; ctx.fill();
    } else if (key === 'mic') {
      roundRectPath(ctx, 20, 7, 16, 24, 8); ctx.fillStyle = '#f26522'; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = '#1e293b'; ctx.stroke();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#ffedd5'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(20, 17); ctx.lineTo(36, 17); ctx.moveTo(20, 22); ctx.lineTo(36, 22); ctx.stroke();
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(28, 25, 14, 0, Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(28, 39); ctx.lineTo(28, 48); ctx.moveTo(20, 48); ctx.lineTo(36, 48); ctx.stroke();
    } else if (key === 'headphones') {
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(28, 27, 16, Math.PI, 0); ctx.stroke();
      roundRectPath(ctx, 7, 28, 10, 16, 5); ctx.fillStyle = '#0ea5e9'; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = '#1e293b'; ctx.stroke();
      roundRectPath(ctx, 39, 28, 10, 16, 5); ctx.fillStyle = '#0ea5e9'; ctx.fill(); ctx.stroke();
    } else if (key === 'spark') {
      ctx.beginPath();
      ctx.moveTo(28, 6); ctx.lineTo(33.6, 21.6); ctx.lineTo(49, 28); ctx.lineTo(33.6, 34.4);
      ctx.lineTo(28, 50); ctx.lineTo(22.4, 34.4); ctx.lineTo(7, 28); ctx.lineTo(22.4, 21.6);
      ctx.closePath();
      ctx.fillStyle = '#facc15'; ctx.fill(); ctx.lineWidth = 2.2; ctx.strokeStyle = '#854d0e'; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.beginPath(); ctx.arc(43, 13, 3, 0, Math.PI * 2); ctx.fillStyle = '#fb923c'; ctx.fill();
    } else if (key === 'palette') {
      ctx.beginPath(); ctx.arc(28, 27, 19, 0, Math.PI * 2);
      ctx.fillStyle = '#fde68a'; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = '#78350f'; ctx.stroke();
      ctx.shadowColor = 'transparent';
      [[19, 24, 3.2, '#ef4444'], [25, 16.5, 3.2, '#3b82f6'], [34.5, 17.5, 3.2, '#22c55e'], [39, 25, 2.8, '#a855f7']].forEach(([dx, dy, r, col]) => {
        ctx.beginPath(); ctx.arc(dx, dy, r, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
      });
      ctx.beginPath(); ctx.arc(34, 36, 4.4, 0, Math.PI * 2); ctx.fillStyle = '#faf8f3'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#78350f'; ctx.stroke();
    }
    ctx.restore();
  }

  async function generateBadgePngBlob(userId) {
    const st = computeBadgeStats(userId);
    const th = BADGE_THEMES[st.theme] || BADGE_THEMES.gold;
    const fMeta = BADGE_FONTS[st.font] || BADGE_FONTS.sora;

    // Garante que a fonte escolhida esteja carregada antes de renderizar no Canvas
    try {
      if (document.fonts && typeof document.fonts.load === 'function') {
        await Promise.race([
          document.fonts.load(`${fMeta.weight} 72px ${fMeta.canvasFamily}`),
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

    // Fundo ambiente escuro azul/laranja
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#071426');
    bgGrad.addColorStop(0.5, '#0d1d33');
    bgGrad.addColorStop(1, '#1a1417');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const amb1 = ctx.createRadialGradient(W * 0.12, H * 0.15, 40, W * 0.12, H * 0.15, 580);
    amb1.addColorStop(0, 'rgba(30, 86, 158, 0.42)');
    amb1.addColorStop(1, 'rgba(30, 86, 158, 0)');
    ctx.fillStyle = amb1;
    ctx.fillRect(0, 0, W, H);

    const amb2 = ctx.createRadialGradient(W * 0.88, H * 0.85, 40, W * 0.88, H * 0.85, 560);
    amb2.addColorStop(0, 'rgba(242, 101, 34, 0.28)');
    amb2.addColorStop(1, 'rgba(242, 101, 34, 0)');
    ctx.fillStyle = amb2;
    ctx.fillRect(0, 0, W, H);

    const cardX = 110;
    const cardY = 166;
    const cardW = W - 220;
    const cardH = 1280;
    const cardR = 64;
    const topH = 602;
    const footerH = 124;
    const botY = cardY + topH;
    const botH = cardH - topH - footerH;

    // Sombra do cartão
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.52)';
    ctx.shadowBlur = 70;
    ctx.shadowOffsetY = 34;
    roundRectPath(ctx, cardX, cardY, cardW, cardH, cardR);
    ctx.fillStyle = '#faf8f3';
    ctx.fill();
    ctx.restore();

    ctx.save();
    roundRectPath(ctx, cardX, cardY, cardW, cardH, cardR);
    ctx.clip();

    // Parte superior
    const topGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, botY);
    topGrad.addColorStop(0, th.topA);
    topGrad.addColorStop(0.55, th.topB);
    topGrad.addColorStop(1, th.topA);
    ctx.fillStyle = topGrad;
    ctx.fillRect(cardX, cardY, cardW, topH);

    const tg1 = ctx.createRadialGradient(cardX + cardW * 0.86, cardY + 90, 20, cardX + cardW * 0.86, cardY + 90, 360);
    tg1.addColorStop(0, 'rgba(242,101,34,0.34)');
    tg1.addColorStop(1, 'rgba(242,101,34,0)');
    ctx.fillStyle = tg1;
    ctx.fillRect(cardX, cardY, cardW, topH);

    const avCx = W / 2;
    const avCy = cardY + 356;
    ctx.save();
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.2)';
    ctx.lineWidth = 2.4;
    [186, 258, 330, 404].forEach((rad) => { ctx.beginPath(); ctx.arc(avCx, avCy, rad, 0, Math.PI * 2); ctx.stroke(); });
    ctx.fillStyle = 'rgba(147, 197, 253, 0.35)';
    [[cardX + 120, cardY + 230], [cardX + 94, cardY + 380], [cardX + cardW - 118, cardY + 224], [cardX + cardW - 128, cardY + 410]].forEach(([dx, dy]) => {
      ctx.beginPath(); ctx.arc(dx, dy, 6, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();

    roundRectPath(ctx, W / 2 - 74, cardY + 30, 148, 28, 14);
    ctx.fillStyle = '#071426'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.stroke();

    canvasDrawCalendarIcon(ctx, cardX + 168, cardY + 86, 72);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 34px Sora, system-ui, sans-serif';
    ctx.fillText('ESCALAS DA MÍDIA', cardX + 256, cardY + 122);

    // Aura & foto (usa foto exclusiva do crachá se existir!)
    const avR = 148;
    const aura = ctx.createRadialGradient(avCx, avCy, avR * 0.72, avCx, avCy, avR * 1.65);
    aura.addColorStop(0, th.glow);
    aura.addColorStop(0.55, 'rgba(245,197,66,0.16)');
    aura.addColorStop(1, 'rgba(245,197,66,0)');
    ctx.fillStyle = aura;
    ctx.beginPath(); ctx.arc(avCx, avCy, avR * 1.65, 0, Math.PI * 2); ctx.fill();

    const ringGrad = ctx.createLinearGradient(avCx - avR, avCy - avR, avCx + avR, avCy + avR);
    ringGrad.addColorStop(0, th.light);
    ringGrad.addColorStop(0.5, th.ring);
    ringGrad.addColorStop(1, th.deep);
    ctx.beginPath(); ctx.arc(avCx, avCy, avR + 12, 0, Math.PI * 2); ctx.fillStyle = ringGrad; ctx.fill();
    ctx.beginPath(); ctx.arc(avCx, avCy, avR, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();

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
      ctx.font = '700 112px Sora, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText((st.p.nome || '?')[0].toUpperCase(), avCx, avCy + 6);
    }
    ctx.restore();

    canvasDrawCrown(ctx, avCx, avCy - avR + 24, 150, 114);
    canvasDrawMedal(ctx, avCx, avCy + avR - 34, 108, 122);

    // Parte inferior creme
    const botGrad = ctx.createLinearGradient(cardX, botY, cardX, botY + botH);
    botGrad.addColorStop(0, '#fbfaf6');
    botGrad.addColorStop(1, '#f4f1e8');
    ctx.fillStyle = botGrad;
    ctx.fillRect(cardX, botY, cardW, botH);

    // Faixa inferior
    const footGrad = ctx.createLinearGradient(cardX, botY + botH, cardX + cardW, botY + botH);
    footGrad.addColorStop(0, th.deep);
    footGrad.addColorStop(0.28, th.accent);
    footGrad.addColorStop(0.5, th.light);
    footGrad.addColorStop(0.72, th.accent);
    footGrad.addColorStop(1, th.deep);
    ctx.fillStyle = footGrad;
    ctx.fillRect(cardX, botY + botH, cardW, footerH);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = th.footerTx;
    ctx.font = '700 30px Sora, system-ui, sans-serif';
    ctx.fillText('•  EQUIPE DE MÍDIAS SOCIAIS  •', W / 2, botY + botH + footerH / 2 + 2);

    // Stickers personalizados nas posições EXATAS (%)
    (st.stickers || []).forEach((sk) => {
      const cx = cardX + (sk.x / 100) * cardW;
      const cy = botY + (sk.y / 100) * botH;
      const sz = (sk.size / 360) * cardW * 1.05;
      canvasDrawSingleSticker(ctx, sk.key, cx, cy, sz, sk.rot || 0);
    });

    // Pílula de função
    ctx.font = '700 26px Sora, system-ui, sans-serif';
    const roleW = Math.min(cardW - 220, Math.max(290, ctx.measureText(st.roleLabel).width + 68));
    const roleY = botY + 76;
    const roleGrad = ctx.createLinearGradient(0, roleY, 0, roleY + 58);
    roleGrad.addColorStop(0, th.light);
    roleGrad.addColorStop(1, th.accent);
    roundRectPath(ctx, W / 2 - roleW / 2, roleY, roleW, 58, 29);
    ctx.fillStyle = roleGrad; ctx.fill();
    ctx.fillStyle = th.roleTx;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(st.roleLabel, W / 2, roleY + 30);

    // Nome com a FONTE escolhida no Crachá Studio!
    const nameFontPx = Math.round(74 * fMeta.scale);
    ctx.fillStyle = '#0b2240';
    ctx.font = `${fMeta.weight} ${nameFontPx}px ${fMeta.canvasFamily}`;
    ctx.fillText(st.p.nome.slice(0, 16), W / 2, botY + 190);

    // Pílulas Nível & Escalas
    const lvlText = `NÍVEL ${st.level}`;
    const scText = `${st.totalAssigned} ${st.totalAssigned === 1 ? 'ESCALA' : 'ESCALAS'}`;
    ctx.font = '700 25px Sora, system-ui, sans-serif';
    const p1W = ctx.measureText(lvlText).width + 48;
    const p2W = ctx.measureText(scText).width + 48;
    const gap = 18;
    const startX = W / 2 - (p1W + p2W + gap) / 2;
    const pillY = botY + 252;

    roundRectPath(ctx, startX, pillY, p1W, 52, 26); ctx.fillStyle = '#c7b8f0'; ctx.fill();
    ctx.fillStyle = '#1f1747'; ctx.fillText(lvlText, startX + p1W / 2, pillY + 27);
    roundRectPath(ctx, startX + p1W + gap, pillY, p2W, 52, 26); ctx.fillStyle = '#a9d0f5'; ctx.fill();
    ctx.fillStyle = '#0b2a4a'; ctx.fillText(scText, startX + p1W + gap + p2W / 2, pillY + 27);

    // Ranking & XP
    if (st.showRank || st.showXp) {
      const xpW = 300;
      const xpX = W / 2 - xpW / 2;
      const xpY = botY + 344;
      ctx.font = '700 20px Sora, system-ui, sans-serif';
      ctx.fillStyle = '#48607e';
      if (st.showRank) { ctx.textAlign = 'left'; ctx.fillText(`#${st.rankPos} NO RANKING`, xpX, xpY); }
      if (st.showXp) {
        ctx.textAlign = 'right'; ctx.fillText(`${st.xp} XP`, xpX + xpW, xpY);
        roundRectPath(ctx, xpX, xpY + 18, xpW, 12, 6); ctx.fillStyle = 'rgba(11,34,64,0.12)'; ctx.fill();
        roundRectPath(ctx, xpX, xpY + 18, Math.max(24, (xpW * Math.max(8, st.xpInLevel)) / 100), 12, 6);
        ctx.fillStyle = th.accent; ctx.fill();
      }
    }

    // Código de barras + ID
    const { bars, totalW } = getBarcodeBars(st.code);
    const barScale = 360 / Math.max(1, totalW);
    const barStartX = W / 2 - 255;
    const barY = botY + botH - 102;
    const barH = 62;
    ctx.fillStyle = '#0b2240';
    bars.forEach((b) => { ctx.fillRect(barStartX + b.x * barScale, barY, Math.max(2, b.w * barScale), barH); });
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#243b5a';
    ctx.font = '700 26px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.fillText(`ID ${st.code}`, barStartX + 388, barY + barH / 2 + 2);

    ctx.restore();
    roundRectPath(ctx, cardX, cardY, cardW, cardH, cardR);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Presilha superior
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 10;
    const strapGrad = ctx.createLinearGradient(W / 2, 72, W / 2, cardY + 56);
    strapGrad.addColorStop(0, th.light);
    strapGrad.addColorStop(0.5, th.accent);
    strapGrad.addColorStop(1, th.deep);
    roundRectPath(ctx, W / 2 - 64, 72, 128, cardY - 72 + 56, 16);
    ctx.fillStyle = strapGrad;
    ctx.fill();
    ctx.restore();

    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/png');
    });
  }

  async function openBadgePngModal(userId) {
    const st = computeBadgeStats(userId);
    showToast('Gerando crachá em alta resolução...');
    const blob = await generateBadgePngBlob(userId);
    if (!blob) {
      showToast('Não foi possível gerar a imagem PNG do crachá.', { type: 'err' });
      return;
    }
    const filename = `cracha-midia-${st.p.id}-${hoje()}.png`;
    revokeRankingPngUrl();
    const url = URL.createObjectURL(blob);
    activeRankingPngUrl = url;
    const waText = formatBadgeShareText(st);

    try {
      const a = document.createElement('a');
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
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
      title: `Crachá de ${st.p.nome} pronto!`,
      bodyHTML: `
        <img src="${url}" alt="Prévia do crachá de ${esc(st.p.nome)}" class="rank-png-preview" />
        <p class="mut xs" style="text-align:center;margin:10px 0 0">PNG em alta resolução (${esc(filename)}) salvo no seu dispositivo.</p>
      `,
      footerHTML: `
        ${canNativeShare ? `<button type="button" class="btn btn-ok" id="bdg-share-native">${ICONS.phone}<span>Enviar imagem no WhatsApp</span></button>` : ''}
        <a class="btn ${canNativeShare ? 'btn2' : 'btn-ok'}" href="${esc(buildWhatsAppUrl('', waText))}" target="_blank" rel="noopener noreferrer">${ICONS.phone}<span>Abrir WhatsApp com texto</span></a>
        <a class="btn2" href="${url}" download="${esc(filename)}">${ICONS.download}<span>Baixar PNG novamente</span></a>
        <button type="button" class="btn2" id="bdg-png-close">Fechar</button>
      `,
      onMount: () => {
        const nativeBtn = document.getElementById('bdg-share-native');
        if (nativeBtn) {
          nativeBtn.onclick = async () => {
            try {
              const file = new File([blob], filename, { type: 'image/png' });
              await navigator.share({ files: [file], title: `Crachá — ${st.p.nome}`, text: waText });
            } catch (_) {}
          };
        }
        document.getElementById('bdg-png-close').onclick = closeModal;
      }
    });
  }

  /* =========================================================
     EDITOR INTERATIVO: CRACHÁ STUDIO
     Fontes · Foto exclusiva · Arrastar/Remover/Adicionar ícones
     ========================================================= */
  function openBadgeEditModal(userId) {
    if (!me || (me !== userId && !P(me).lider)) return;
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
          <p class="bdg-studio-hint">Toque num ícone para mostrar o <strong>X</strong> e remover. Deslize para mover onde quiser.</p>
        </div>

        <div class="bdg-studio-section">
          <div class="bdg-studio-sec-head">
            <span class="bdg-studio-sec-title">Ícones do crachá (${draft.stickers.length})</span>
            <div class="row" style="gap:6px">
              <button type="button" class="btn2 btn-sm" id="bdg-stickers-reset">${ICONS.reset}<span>Padrão</span></button>
              <button type="button" class="btn btn-danger btn-sm btn-auto" id="bdg-stickers-clear">${ICONS.trash}<span>Limpar</span></button>
            </div>
          </div>
          <div class="bdg-catalog-grid" id="bdg-catalog-grid">${buildCatalogHTML()}</div>
        </div>

        <div class="bdg-studio-section">
          <span class="bdg-studio-sec-title">Fonte do nome</span>
          <div class="bdg-font-grid" id="bdg-font-grid">${buildFontGridHTML()}</div>
        </div>

        <div class="bdg-studio-section">
          <span class="bdg-studio-sec-title">Foto do crachá (opcional)</span>
          <div class="bdg-photo-row">
            <div class="bdg-photo-thumb" id="bdg-photo-thumb" style="background:${(draft.photo || initSt.p.photo) ? '#14355c' : esc(initSt.p.cor)}">
              ${(draft.photo || initSt.p.photo) ? `<img src="${esc(draft.photo || initSt.p.photo)}" alt="Prévia" />` : esc((initSt.p.nome || '?')[0].toUpperCase())}
            </div>
            <div class="bdg-photo-meta">
              <div class="xs" id="bdg-photo-status" style="font-weight:600">${draft.photo ? 'Usando foto exclusiva do crachá' : 'Usando a mesma foto do perfil'}</div>
              <div class="row wrap" style="gap:6px;margin-top:6px">
                <button type="button" class="btn2 btn-sm" id="bdg-photo-upload">${ICONS.camera}<span>Escolher foto</span></button>
                <button type="button" class="btn btn-danger btn-sm btn-auto ${draft.photo ? '' : 'is-hidden'}" id="bdg-photo-remove">Usar a do perfil</button>
              </div>
              <input type="file" id="bdg-photo-input" accept="image/*" class="file-input-hidden" />
            </div>
          </div>
        </div>

        <div class="bdg-studio-section">
          <span class="bdg-studio-sec-title">Tema visual</span>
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
        <button type="button" class="btn" id="bdg-save">${ICONS.check}<span>Salvar crachá</span></button>
        <button type="button" class="btn2" id="bdg-cancel">Cancelar</button>
      `,
      onMount: () => {
        const refreshPreview = () => {
          const host = document.getElementById('bdg-studio-card-host');
          if (host) host.innerHTML = badgeCardHTML(userId, { interactive: true, override: draft, selectedUid });
          const catGrid = document.getElementById('bdg-catalog-grid');
          if (catGrid) catGrid.innerHTML = buildCatalogHTML();
          const secTitle = catGrid && catGrid.previousElementSibling && catGrid.previousElementSibling.querySelector('.bdg-studio-sec-title');
          if (secTitle) secTitle.textContent = `Ícones do crachá (${draft.stickers.length})`;
          bindStickerDragAndDelete();
          bindCatalogAdd();
        };

        const refreshPhotoThumb = () => {
          const thumb = document.getElementById('bdg-photo-thumb');
          const status = document.getElementById('bdg-photo-status');
          const rmBtn = document.getElementById('bdg-photo-remove');
          const effective = draft.photo || initSt.p.photo;
          if (thumb) {
            thumb.style.background = effective ? '#14355c' : initSt.p.cor;
            thumb.innerHTML = effective ? `<img src="${esc(effective)}" alt="Prévia" />` : esc((initSt.p.nome || '?')[0].toUpperCase());
          }
          if (status) status.textContent = draft.photo ? 'Usando foto exclusiva do crachá' : 'Usando a mesma foto do perfil';
          if (rmBtn) rmBtn.classList.toggle('is-hidden', !draft.photo);
        };

        const bindCatalogAdd = () => {
          document.querySelectorAll('#modal-root [data-add-sticker]').forEach((btn) => {
            btn.onclick = () => {
              if (draft.stickers.length >= 16) {
                showToast('Limite de 16 ícones no crachá atingido.', { type: 'err' });
                return;
              }
              const key = btn.dataset.addSticker;
              const meta = BADGE_STICKER_CATALOG.find((c) => c.key === key) || { size: 40, rot: 0 };
              const uid = `st_${++uidCounter}`;
              const jitterX = 16 + ((draft.stickers.length * 19) % 68);
              const jitterY = 20 + ((draft.stickers.length * 17) % 58);
              draft.stickers.push({ uid, key, x: jitterX, y: jitterY, size: meta.size, rot: meta.rot });
              selectedUid = uid;
              refreshPreview();
            };
          });
        };

        const bindStickerDragAndDelete = () => {
          const zone = document.getElementById('bdg-studio-zone');
          if (!zone) return;

          // Tocar no fundo do crachá desmarca o ícone selecionado
          zone.addEventListener('pointerdown', (ev) => {
            if (ev.target.closest('.badge-sticker') || ev.target.closest('.badge-sticker-del')) return;
            if (selectedUid) {
              selectedUid = null;
              zone.querySelectorAll('.badge-sticker.is-selected').forEach((el) => el.classList.remove('is-selected'));
            }
          });

          // Botão X para remover ícone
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

          // Arrastar/deslizar ícone pelo crachá (mouse e touch via Pointer Events)
          zone.querySelectorAll('.badge-sticker.is-draggable').forEach((el) => {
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
              zone.querySelectorAll('.badge-sticker').forEach((node) => {
                node.classList.toggle('is-selected', node === el);
              });
              el.classList.add('is-dragging');
              try { el.setPointerCapture(ev.pointerId); } catch (_) {}

              const onMove = (moveEv) => {
                const dx = moveEv.clientX - startX;
                const dy = moveEv.clientY - startY;
                if (Math.hypot(dx, dy) > 4) moved = true;
                if (!moved) return;
                const px = ((moveEv.clientX - rect.left) / Math.max(1, rect.width)) * 100;
                const py = ((moveEv.clientY - rect.top) / Math.max(1, rect.height)) * 100;
                item.x = Math.round(Math.min(93, Math.max(7, px)) * 10) / 10;
                item.y = Math.round(Math.min(94, Math.max(8, py)) * 10) / 10;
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

        // Botões restaurar padrão / limpar todos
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

        // Fontes
        document.querySelectorAll('#modal-root [data-bdg-font]').forEach((b) => {
          b.onclick = () => {
            draft.font = b.dataset.bdgFont;
            document.querySelectorAll('#modal-root [data-bdg-font]').forEach((x) => x.classList.toggle('on', x === b));
            refreshPreview();
          };
        });

        // Temas
        document.querySelectorAll('#modal-root [data-bdg-theme]').forEach((b) => {
          b.onclick = () => {
            draft.theme = b.dataset.bdgTheme;
            document.querySelectorAll('#modal-root [data-bdg-theme]').forEach((x) => x.classList.toggle('on', x === b));
            refreshPreview();
          };
        });

        // Cargo & ID em tempo real
        document.getElementById('bdg-role-input').oninput = (ev) => {
          draft.roleLabel = ev.target.value.slice(0, 28);
          const pill = document.querySelector('#bdg-studio-card-host .badge-role-pill');
          if (pill) pill.textContent = draft.roleLabel.trim() || (initSt.p.lider ? 'LÍDER DA MÍDIA' : 'MEMBRO DA MÍDIA');
        };
        document.getElementById('bdg-code-input').oninput = (ev) => {
          const val = ev.target.value.replace(/\D/g, '').slice(0, 4);
          ev.target.value = val;
          draft.code = val;
          const idEl = document.querySelector('#bdg-studio-card-host .badge-id-text');
          if (idEl) idEl.textContent = `ID ${getBadgeCode(userId, val)}`;
        };
        document.getElementById('bdg-show-rank').onchange = (ev) => { draft.showRank = ev.target.checked; refreshPreview(); };
        document.getElementById('bdg-show-xp').onchange = (ev) => { draft.showXp = ev.target.checked; refreshPreview(); };

        // Foto exclusiva do crachá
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
            showToast('Foto exclusiva aplicada ao crachá!', { type: 'ok' });
          } catch (e) {
            showToast(e.message || 'Não foi possível carregar a foto.', { type: 'err' });
          }
        };
        document.getElementById('bdg-photo-remove').onclick = () => {
          draft.photo = '';
          refreshPhotoThumb();
          refreshPreview();
        };

        // Montagem inicial dos handlers de adesivos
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
          showToast('Crachá personalizado e salvo!', { type: 'ok' });
        };
      }
    });
  }

  function openBadgeModal(userId) {
    const st = computeBadgeStats(userId);
    const canEdit = Boolean(me) && (me === userId || P(me).lider);
    const waText = formatBadgeShareText(st);
    openModal({
      title: `Crachá de ${st.p.nome}`,
      bodyHTML: `<div class="badge-modal-preview">${badgeCardHTML(userId, { editable: canEdit })}</div>`,
      footerHTML: `
        <button type="button" class="btn" id="bdg-modal-png">${ICONS.download}<span>Baixar PNG em alta resolução</span></button>
        <a class="btn btn-ok" href="${esc(buildWhatsAppUrl('', waText))}" target="_blank" rel="noopener noreferrer">${ICONS.phone}<span>Compartilhar no WhatsApp</span></a>
        ${canEdit ? `<button type="button" class="btn2" id="bdg-modal-edit">${ICONS.edit}<span>Personalizar crachá</span></button>` : ''}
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
          <button type="button" class="btn2 btn-sm" data-edit-badge="${esc(userId)}">${ICONS.edit}<span>Personalizar</span></button>
        </div>
        <p class="mut xs" style="margin:0;text-align:center">Dados integrados em tempo real: <strong>${st.xp} XP</strong> · <strong>#${st.rankPos}º</strong> no ranking · <strong>${st.confirmedPast}</strong> cultos concluídos.</p>
      </section>
    `;
  }

  function ranking() {
    const excluded = new Set(S.rankingExcludedKeys || []);
    const counts = Object.create(null);
    BASE_PEOPLE.forEach((p) => { counts[p.id] = 0; });
    const today = hoje();
    for (const e of S.escalas) {
      if (e.date >= today) continue;
      for (const a of e.assign) {
        if (a.status === 'ok' && Object.prototype.hasOwnProperty.call(counts, a.who) && !excluded.has(`${e.id}:${a.who}`)) {
          counts[a.who] += 1;
        }
      }
    }
    return BASE_PEOPLE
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
    BASE_PEOPLE.forEach((p) => { loadCount[p.id] = 0; });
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
      preview.push({ date, time, culto, dept: DEFAULT_DEPT, assign, songs: [], skippedCount, allUnavailable: availPool.length === 0 });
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
    const options = BASE_PEOPLE.filter((p) => p.id !== item.who).map((p) => `<option value="${esc(p.id)}">${esc(P(p.id).displayName)}</option>`).join('');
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

  function swapRequestsCardHTML() {
    const isLeader = P(me).lider;
    const pending = (S.swaps || []).filter((sw) => sw.status === 'pending' && (isLeader || sw.fromWho === me || sw.toWho === me));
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
      if (sw.toWho === me && !sw.peerAccepted) {
        actions = `<div class="swap-actions">
          <button type="button" class="btn btn-ok btn-sm btn-auto" data-swap-peer-accept="${sw.id}">${ICONS.check}<span>Posso cobrir</span></button>
          <button type="button" class="btn btn-danger btn-sm btn-auto" data-swap-reject="${sw.id}">${ICONS.x}<span>Não posso</span></button>
          ${isLeader ? `<button type="button" class="btn2 btn-sm" data-swap-approve="${sw.id}">Aprovar direto</button>` : ''}
        </div>`;
      } else if (isLeader) {
        actions = `<div class="swap-actions">
          <button type="button" class="btn btn-ok btn-sm btn-auto" data-swap-approve="${sw.id}">${ICONS.check}<span>Aprovar</span></button>
          <button type="button" class="btn btn-danger btn-sm btn-auto" data-swap-reject="${sw.id}">${ICONS.x}<span>Recusar</span></button>
          ${waLink}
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
    const isLeader = P(me).lider;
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
          const canDel = isLeader || (s.by && s.by === me);
          return `<li class="song-item"><span class="song-info"><span class="song-title">${esc(s.title)}</span><span class="song-meta">${s.artist ? esc(s.artist) : 'Artista não informado'}${byP ? ` · por ${esc(byP.nome)}` : ''}</span></span>${canDel ? `<button type="button" class="btn-icon btn-icon-xs danger" data-del-song="${e.id}:${s.id}" aria-label="Remover música">${ICONS.trash}</button>` : ''}</li>`;
        }).join('')}</ul></div>`
      : '';
    const actions = isLeader
      ? `<div class="scale-actions">${isPast ? '' : `<button type="button" class="btn-icon" data-edit="${e.id}" aria-label="Editar escala">${ICONS.edit}</button>`}<button type="button" class="btn-icon danger" data-del="${e.id}" aria-label="Excluir escala">${ICONS.trash}</button></div>`
      : '';
    const holidayBadge = hols.length
      ? `<div class="row wrap" style="gap:5px;margin-top:5px">${hols.map((h) => `<span class="pill hol">${esc(h.name)}</span>`).join('')}</div>`
      : '';
    const scaleWaHref = buildWhatsAppUrl('', formatScaleText(e));
    const footerActions = `<div class="scale-footer-actions">
      ${!isPast ? `<button type="button" class="btn2 btn-sm" data-add-song="${e.id}">${ICONS.music}<span>Indicar música</span></button>` : ''}
      ${(!isPast && myAssignIdx >= 0) ? `<button type="button" class="btn2 btn-sm" data-req-swap="${e.id}:${myAssignIdx}">${ICONS.swap}<span>Trocar escala</span></button>` : ''}
      <button type="button" class="btn2 btn-sm" data-copy-scale="${e.id}">${ICONS.copy}<span>Copiar texto</span></button>
      <a class="btn2 btn-sm btn-wa-share" href="${esc(scaleWaHref)}" target="_blank" rel="noopener noreferrer">${ICONS.phone}<span>WhatsApp</span></a>
    </div>`;
    return `
      <div class="item item-top">
        <div class="date"><span class="mut">${f.dia}</span><b>${f.d}</b><span class="mut xs">${MESES_CURTOS[Number(f.m) - 1]}</span></div>
        <div class="item-body">
          <div class="row sp" style="gap:8px;align-items:flex-start">
            <div style="min-width:0"><div class="item-title">${esc(e.culto)}</div><div class="mut">${fmtFullDate(e.date)} às ${esc(e.time)} · ${DEFAULT_DEPT}</div>${holidayBadge}</div>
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
              ${isLeader ? `<button type="button" class="scale-act-btn" data-home-edit-scale="${e.id}">${ICONS.edit}<span>Editar</span></button>` : `<button type="button" class="scale-act-btn" data-add-song="${e.id}">${ICONS.music}<span>Música</span></button>`}
              <button type="button" class="scale-act-btn" data-req-swap="${e.id}:${idx}">${ICONS.swap}<span>Trocar</span></button>
              ${isLeader ? `<button type="button" class="scale-act-btn is-danger" data-del="${e.id}">${ICONS.trash}<span>Remover</span></button>` : ''}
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
            <span class="home-eyebrow">${DEFAULT_DEPT}</span>
            <h1>Olá, <span class="home-greet-name">${esc(firstName)}</span></h1>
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
        ${swapRequestsCardHTML()}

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
                ${isLeader ? `<button type="button" class="btn btn-danger btn-sm btn-auto" id="btn-reset-ranking">${ICONS.reset}<span>Zerar</span></button>` : ''}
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
    if (!P(me).lider) return '';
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
          <div class="mut xs" style="margin-top:8px">Departamento: <strong>${DEFAULT_DEPT}</strong></div>
          <label for="f-songs">Músicas (uma por linha, opcional: Título - Artista)</label>
          <textarea id="f-songs" placeholder="Bondade de Deus - Isaías Saad">${esc(songLines)}</textarea>
          <label>Quem vai servir</label>
          ${BASE_PEOPLE.map((bp) => {
            const p = P(bp.id);
            const checked = assignedMap.has(p.id);
            const role = checked ? assignedMap.get(p.id) : FUNCOES[0];
            const unavail = isUserUnavailableOnDate(p.id, editing.date);
            return `<div class="member-pick ${checked ? 'on' : ''} ${unavail.unavailable ? 'is-unavail' : ''}" data-pick-row="${p.id}"><label><input type="checkbox" data-who="${p.id}" ${checked ? 'checked' : ''} /><span>${esc(p.displayName)}${unavail.unavailable ? ` <span class="pill warn" style="padding:2px 7px;font-size:10px">Indisponível (${esc(unavail.reason)})</span>` : ''}</span></label><select data-role="${p.id}">${FUNCOES.map((f) => `<option value="${esc(f)}" ${role === f ? 'selected' : ''}>${esc(f)}</option>`).join('')}</select></div>`;
          }).join('')}
          <div class="err" id="err">${esc(err)}</div>
          <button type="button" class="btn" id="criar">Salvar alterações</button>
        </section>
      `;
    }

    const isAuto = creatorState.mode === 'auto';
    const isRec = creatorState.recurrence === 'recurring';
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

    const modeBody = isAuto
      ? `<label>Funções necessárias</label>
        <div class="chip-grid">${FUNCOES.map((f) => `<button type="button" class="chip-toggle ${creatorState.autoRoles.includes(f) ? 'on' : ''}" data-auto-role="${esc(f)}">${esc(f)}</button>`).join('')}</div>
        <label>Voluntários participantes do sorteio</label>
        <div class="chip-grid">${BASE_PEOPLE.map((bp) => { const p = P(bp.id); return `<button type="button" class="chip-toggle ${creatorState.autoPool.includes(p.id) ? 'on' : ''}" data-auto-pool="${p.id}">${esc(p.displayName)}</button>`; }).join('')}</div>
        <p class="mut xs" style="margin:10px 0 0">Sorteio aleatório equilibrado: quem serviu na escala anterior fica de fora na próxima rodada sempre que houver colegas disponíveis.</p>
        <div class="err" id="err">${esc(err)}</div>
        <button type="button" class="btn btn-navy" id="btn-draw-preview">${ICONS.shuffle}<span>${creatorState.preview ? 'Sortear novamente' : 'Gerar sorteio automático'}</span></button>
        ${creatorState.autoRoles.length > creatorState.autoPool.length ? `<div class="warning-banner">${ICONS.alertCircle}<span>Há mais funções (${creatorState.autoRoles.length}) do que pessoas selecionadas (${creatorState.autoPool.length}). Algumas pessoas serão escaladas em mais de uma função.</span></div>` : ''}${creatorState.preview ? `<div class="draw-preview"><div class="row sp"><strong>Prévia (${creatorState.preview.length} ${creatorState.preview.length === 1 ? 'escala' : 'escalas'})</strong><button type="button" class="pill" id="btn-clear-preview">Limpar</button></div>${creatorState.preview.map((sc) => `<div class="draw-preview-item"><strong>${fmtFullDate(sc.date)} · ${esc(sc.culto)} (${esc(sc.time)})</strong><div class="mut">${sc.assign.map((a) => `${esc(P(a.who).nome)}: ${esc(a.role)}`).join(' · ')}</div>${sc.allUnavailable ? `<div class="xs" style="color:var(--warn);margin-top:3px">Todos do grupo marcaram indisponibilidade neste dia (sorteio feito mesmo assim).</div>` : (sc.skippedCount > 0 ? `<div class="xs mut" style="margin-top:3px">${sc.skippedCount} ${sc.skippedCount === 1 ? 'indisponível poupado' : 'indisponíveis poupados'} automaticamente.</div>` : '')}</div>`).join('')}<button type="button" class="btn" id="btn-confirm-draw">${ICONS.check}<span>Confirmar e criar ${creatorState.preview.length} ${creatorState.preview.length === 1 ? 'escala' : 'escalas'}</span></button></div>` : ''}`
      : `<label>Quem vai servir</label>
        ${BASE_PEOPLE.map((bp) => {
          const p = P(bp.id);
          const unavail = !isRec ? isUserUnavailableOnDate(p.id, creatorState.draftDate) : { unavailable: creatorState.weekdays.some((w) => p.unavailWeekdays.includes(w)), reason: 'dia da semana' };
          return `<div class="member-pick ${unavail.unavailable ? 'is-unavail' : ''}" data-pick-row="${p.id}"><label><input type="checkbox" data-who="${p.id}" /><span>${esc(p.displayName)}${unavail.unavailable ? ` <span class="pill warn" style="padding:2px 7px;font-size:10px">Indisponível (${esc(unavail.reason)})</span>` : ''}</span></label><select data-role="${p.id}">${FUNCOES.map((f) => `<option value="${esc(f)}">${esc(f)}</option>`).join('')}</select></div>`;
        }).join('')}
        <div class="err" id="err">${esc(err)}</div>
        <button type="button" class="btn" id="criar">Criar ${isRec ? 'escalas recorrentes' : 'escala'}</button>`;

    return `
      <section class="card" id="scale-form-card">
        <div class="card-head"><h2>Criar escalas</h2><span class="pill ac">Área do líder</span></div>
        <div class="seg-2" style="margin-bottom:10px">
          <button type="button" data-creator-mode="manual" class="${!isAuto ? 'on' : ''}">Manual</button>
          <button type="button" data-creator-mode="auto" class="${isAuto ? 'on' : ''}">${ICONS.shuffle}<span>Automática</span></button>
        </div>
        <div class="seg-2" style="margin-bottom:8px">
          <button type="button" data-creator-rec="single" class="${!isRec ? 'on' : ''}">Data única</button>
          <button type="button" data-creator-rec="recurring" class="${isRec ? 'on' : ''}">Dias repetitivos</button>
        </div>
        ${dateInputsHTML}
        ${isRec ? `<label for="f-time">Horário</label><input type="time" id="f-time" value="${esc(creatorState.draftTime)}" />` : ''}
        <label for="f-culto">Nome do culto / evento (${DEFAULT_DEPT})</label>
        <input id="f-culto" maxlength="100" value="${esc(creatorState.draftCulto)}" placeholder="Culto da Família" />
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
        <div class="page-head"><h1>Agenda 2026–2027</h1><span class="date-chip">${allFuture.length} ${allFuture.length === 1 ? 'futura' : 'futuras'}</span></div>
        <section class="card">
          <div class="seg-2" style="margin-bottom:12px">
            <button type="button" data-cal-view="month" class="${calState.view === 'month' ? 'on' : ''}">Visão Mensal</button>
            <button type="button" data-cal-view="year" class="${calState.view === 'year' ? 'on' : ''}">Visão Anual</button>
          </div>
          ${calState.view === 'month' ? renderMonthCalendarHTML() : renderYearCalendarHTML()}
        </section>
        ${creatorFormHTML()}
        <section class="card">
          <div class="card-head"><h2>${selectedDate ? `Dia ${fmtFullDate(selectedDate)}` : 'Próximos cultos'}</h2>${(selectedDate || hasFilter) ? `<button type="button" class="pill" id="cal-clear-day">${hasFilter ? 'Limpar filtros' : 'Mostrar todas'}</button>` : ''}</div>
          <div class="agenda-filters" aria-label="Filtrar escalas">
            <select id="filter-person" aria-label="Filtrar por integrante">
              <option value="">Todos os integrantes</option>
              ${BASE_PEOPLE.map((bp) => `<option value="${esc(bp.id)}" ${agendaFilter.person === bp.id ? 'selected' : ''}>${esc(P(bp.id).nome)}</option>`).join('')}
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
    const isLeader = P(me).lider;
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

        <section class="card">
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

          <label for="notif-lead">Avisar com antecedência</label>
          <select id="notif-lead">
            <option value="24" ${notifPrefs.leadHours === 24 ? 'selected' : ''}>24 horas antes</option>
            <option value="48" ${notifPrefs.leadHours === 48 ? 'selected' : ''}>48 horas antes</option>
            <option value="168" ${notifPrefs.leadHours === 168 ? 'selected' : ''}>7 dias antes</option>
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

        <section class="card ${p.lider ? 'danger-zone' : ''}">
          <div class="form-section-head" style="margin-bottom:12px">
            <span class="form-section-ico ${p.lider ? 'is-danger' : ''}">${ICONS.logout}</span>
            <div>
              <h2>Sessão${p.lider ? ' & administração' : ''}</h2>
              <p class="mut xs">Troque de integrante ou execute ações administrativas</p>
            </div>
          </div>
          <div class="stack-gap">
            ${p.lider ? `<button type="button" class="btn btn-danger btn-sm" id="btn-reset-ranking-prof">${ICONS.reset}<span>Zerar ranking da equipe</span></button>` : ''}
            <button type="button" class="btn2" style="width:100%" id="sair">${ICONS.logout}<span>Trocar de pessoa</span></button>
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
    return `
      <div class="view">
        <div class="login-head"><img src="./icon.svg" data-fallback-src="./icon-192.png" alt="Escalas da Mídia" class="login-logo" /><h1>Escalas da Mídia<span class="brand-dot">.</span></h1><p class="mut" style="margin:0">Selecione seu perfil para acessar as escalas</p></div>
        <div class="who">
          ${BASE_PEOPLE.map((bp) => {
            const p = P(bp.id);
            return `<button type="button" data-pick="${p.id}">${av(p, 46)}<span class="who-meta"><b>${esc(p.displayName)}</b>${p.sub ? `<br><span class="mut xs">${esc(p.sub)}</span>` : ''}</span>${p.hasPassword ? `<span class="who-lock" title="Protegido por senha">${ICONS.lock}</span>` : ''}</button>`;
          }).join('')}
        </div>
        <p class="mut xs" style="text-align:center;margin-top:16px">Login com Google será adicionado na próxima etapa.</p>
      </div>
    `;
  }

  function renderNavigationShell(meUser) {
    const badges = getNavBadges();
    const pageMeta = {
      home: { label: 'Início', icon: ICONS.home },
      agenda: { label: 'Agenda 2026–2027', icon: ICONS.agenda },
      chat: { label: 'Chat da equipe', icon: ICONS.chat },
      perfil: { label: 'Meu perfil', icon: ICONS.perfil }
    };
    const current = pageMeta[tab] || pageMeta.home;

    const mainItems = [
      { key: 'home', label: 'Início', icon: ICONS.home, badge: badges.home, badgeTone: 'ac' },
      { key: 'agenda', label: 'Agenda', icon: ICONS.agenda, badge: badges.agenda, badgeTone: 'soft' },
      { key: 'chat', label: 'Chat da equipe', icon: ICONS.chat, badge: badges.chat, badgeTone: 'soft' }
    ];
    const accountItems = [
      { key: 'perfil', label: 'Meu perfil', icon: ICONS.perfil, badge: 0, badgeTone: 'soft' }
    ];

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
      ['chat', 'Chat', ICONS.chat, 0],
      ['perfil', 'Perfil', ICONS.perfil, 0]
    ];

    const themeBtn = (mode, label, icon) =>
      `<button type="button" class="sidebar-theme-btn ${themeMode === mode ? 'on' : ''}" data-theme-set="${mode}" title="Tema ${label}" aria-label="Tema ${label}">${icon}</button>`;

    return `
      <header class="mobile-topbar" aria-label="Barra superior">
        <button type="button" class="topbar-menu-btn" id="btn-open-drawer" aria-label="Abrir menu lateral" aria-controls="app-sidebar" aria-expanded="${drawerOpen}">
          ${ICONS.menu}
          ${badges.home > 0 ? '<span class="topbar-dot" aria-hidden="true"></span>' : ''}
        </button>
        <div class="topbar-title-wrap">
          <span class="topbar-brand-eyebrow">Escalas da Mídia<span class="brand-dot">.</span></span>
          <strong class="topbar-page-title">${esc(current.label)}</strong>
        </div>
        <button type="button" class="topbar-avatar-btn" data-tab="perfil" aria-label="Abrir meu perfil">
          ${av(meUser, 34)}
          <span class="topbar-presence" aria-hidden="true"></span>
        </button>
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
            <button type="button" class="sidebar-logout-btn" id="sidebar-sair" aria-label="Trocar de pessoa" title="Trocar de pessoa">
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
    const views = { home: homeView, agenda: agendaView, chat: chatView, perfil: perfilView };
    const body = (views[tab] || homeView)();
    const meUser = P(me);
    app.innerHTML = renderNavigationShell(meUser) + `<main class="app-main">${body}</main>`;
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
    const curMsg = document.getElementById('msg');
    if (curMsg && tab === 'chat') chatUI.draft = curMsg.value;
    tab = nextTab; err = '';
    if (nextTab !== 'agenda') editingId = null;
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

  function logout() {
    me = null; pendingLoginId = null; editingId = null; err = ''; chatUI.emojiOpen = false;
    resetProfileDraft();
    profileUI.tab = 'dados';
    setDrawerOpen(false);
    storageRemove(localStorage, SESSION_KEY);
    storageRemove(sessionStorage, SESSION_KEY);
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
    creatorState.draftDept = DEFAULT_DEPT;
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
    q('[data-home-edit-scale]').forEach((b) => {
      b.onclick = () => {
        editingId = Number(b.dataset.homeEditScale);
        tab = 'agenda';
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
      const dept = DEFAULT_DEPT;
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
      const dept = DEFAULT_DEPT;
      const showFormErr = (msg) => { err = msg; const el = document.getElementById('err'); if (el) el.textContent = msg; };
      const prevMap = new Map();
      if (existing) for (const a of existing.assign) prevMap.set(a.who, a);
      const assign = [...q('[data-who]')].filter((x) => x.checked).map((x) => {
        const roleSel = document.querySelector(`[data-role="${x.dataset.who}"]`);
        const role = roleSel ? roleSel.value : FUNCOES[0];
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
        const mime = String(file.type || '').toLowerCase();
        const safeName = sanitizeFileName(file.name);
        if (mime.startsWith('audio/') || AUDIO_EXT_RE.test(safeName)) {
          showToast('Envio de áudio não é permitido neste chat.', { type: 'err' }); return;
        }
        if (!SAFE_FILE_EXT_RE.test(safeName) || (mime && !SAFE_FILE_MIMES.has(mime))) {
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
            if (target.who !== me && !P(me).lider) return;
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
      sbPush.disabled = true; const res = await window.SUPABASE_SYNC.pushState(S); sbPush.disabled = false;
      if (res.ok) { lastSyncStatus = `Sincronizado às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`; render({ keepScroll: window.scrollY }); showToast('Dados enviados para o Supabase!', { type: 'ok' }); }
      else showToast(`Erro ao enviar: ${res.error || res.reason}`, { type: 'err' });
    };
    const sbPull = document.getElementById('btn-sb-pull');
    if (sbPull) sbPull.onclick = async () => {
      sbPull.disabled = true; const res = await window.SUPABASE_SYNC.pullState(); sbPull.disabled = false;
      if (!res.ok) { showToast(`Erro ao buscar: ${res.error || res.reason}`, { type: 'err' }); return; }
      if (res.empty || !res.payload) { showToast('Nenhum dado encontrado no Supabase ainda.'); return; }
      const parsed = normalizeState(res.payload);
      if (!parsed) { showToast('Dados remotos em formato inesperado.', { type: 'err' }); return; }
      S = parsed; resetProfileDraft(); save({ skipCloud: true }); render(); showToast('Dados atualizados do Supabase!', { type: 'ok' });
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
  }

  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    const isLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    if (window.location.protocol !== 'https:' && !isLocalhost) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .then((reg) => {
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
  if (me) checkAndFireBrowserNotifications();
})();