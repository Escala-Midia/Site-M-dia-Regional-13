/* Escalas da Mídia — Feriados 2026–2027 (Nacionais, Pernambuco e Caruaru) */
(function () {
  'use strict';

  var SCOPE_LABELS = {
    nacional: 'Feriado Nacional',
    estadual: 'Feriado Estadual · PE',
    municipal: 'Feriado Municipal · Caruaru/PE',
    facultativo: 'Ponto Facultativo'
  };

  var HOLIDAYS = [
    /* ===== 2026 ===== */
    { date: '2026-01-01', name: 'Confraternização Universal', scope: 'nacional', note: 'Feriado nacional · Ano Novo' },
    { date: '2026-02-16', name: 'Segunda-feira de Carnaval', scope: 'facultativo', note: 'Ponto facultativo' },
    { date: '2026-02-17', name: 'Terça-feira de Carnaval', scope: 'facultativo', note: 'Ponto facultativo' },
    { date: '2026-02-18', name: 'Quarta-feira de Cinzas', scope: 'facultativo', note: 'Ponto facultativo até 14h' },
    { date: '2026-03-06', name: 'Data Magna de Pernambuco', scope: 'estadual', note: 'Revolução Pernambucana de 1817 · Lei nº 16.241/2017' },
    { date: '2026-04-03', name: 'Sexta-feira Santa', scope: 'nacional', note: 'Paixão de Cristo · Feriado nacional' },
    { date: '2026-04-21', name: 'Tiradentes', scope: 'nacional', note: 'Feriado nacional' },
    { date: '2026-05-01', name: 'Dia do Trabalhador', scope: 'nacional', note: 'Feriado nacional' },
    { date: '2026-05-18', name: 'Aniversário de Caruaru', scope: 'municipal', note: 'Lei Municipal nº 2.959/1985' },
    { date: '2026-06-04', name: 'Corpus Christi', scope: 'facultativo', note: 'Ponto facultativo' },
    { date: '2026-06-24', name: 'São João', scope: 'municipal', note: 'Feriado municipal · Caruaru/PE' },
    { date: '2026-06-29', name: 'São Pedro', scope: 'municipal', note: 'Lei Municipal nº 2.959/1985' },
    { date: '2026-09-07', name: 'Independência do Brasil', scope: 'nacional', note: 'Feriado nacional' },
    { date: '2026-09-15', name: 'Nossa Senhora das Dores', scope: 'municipal', note: 'Padroeira de Caruaru · Lei nº 2.959/1985' },
    { date: '2026-10-12', name: 'Nossa Senhora Aparecida', scope: 'nacional', note: 'Padroeira do Brasil · Dia das Crianças' },
    { date: '2026-10-28', name: 'Dia do Servidor Público', scope: 'facultativo', note: 'Ponto facultativo' },
    { date: '2026-11-02', name: 'Finados', scope: 'nacional', note: 'Feriado nacional' },
    { date: '2026-11-15', name: 'Proclamação da República', scope: 'nacional', note: 'Feriado nacional' },
    { date: '2026-11-20', name: 'Consciência Negra', scope: 'nacional', note: 'Dia Nacional de Zumbi · Lei nº 14.759/2023' },
    { date: '2026-12-24', name: 'Véspera de Natal', scope: 'facultativo', note: 'Ponto facultativo após 13h' },
    { date: '2026-12-25', name: 'Natal', scope: 'nacional', note: 'Feriado nacional' },
    { date: '2026-12-31', name: 'Véspera de Ano Novo', scope: 'facultativo', note: 'Ponto facultativo após 13h' },

    /* ===== 2027 ===== */
    { date: '2027-01-01', name: 'Confraternização Universal', scope: 'nacional', note: 'Feriado nacional · Ano Novo' },
    { date: '2027-02-08', name: 'Segunda-feira de Carnaval', scope: 'facultativo', note: 'Ponto facultativo' },
    { date: '2027-02-09', name: 'Terça-feira de Carnaval', scope: 'facultativo', note: 'Ponto facultativo' },
    { date: '2027-02-10', name: 'Quarta-feira de Cinzas', scope: 'facultativo', note: 'Ponto facultativo até 14h' },
    { date: '2027-03-06', name: 'Data Magna de Pernambuco', scope: 'estadual', note: 'Revolução Pernambucana de 1817 · Lei nº 16.241/2017' },
    { date: '2027-03-26', name: 'Sexta-feira Santa', scope: 'nacional', note: 'Paixão de Cristo · Feriado nacional' },
    { date: '2027-04-21', name: 'Tiradentes', scope: 'nacional', note: 'Feriado nacional' },
    { date: '2027-05-01', name: 'Dia do Trabalhador', scope: 'nacional', note: 'Feriado nacional' },
    { date: '2027-05-18', name: 'Aniversário de Caruaru', scope: 'municipal', note: 'Lei Municipal nº 2.959/1985' },
    { date: '2027-05-27', name: 'Corpus Christi', scope: 'facultativo', note: 'Ponto facultativo' },
    { date: '2027-06-24', name: 'São João', scope: 'municipal', note: 'Feriado municipal · Caruaru/PE' },
    { date: '2027-06-29', name: 'São Pedro', scope: 'municipal', note: 'Lei Municipal nº 2.959/1985' },
    { date: '2027-09-07', name: 'Independência do Brasil', scope: 'nacional', note: 'Feriado nacional' },
    { date: '2027-09-15', name: 'Nossa Senhora das Dores', scope: 'municipal', note: 'Padroeira de Caruaru · Lei nº 2.959/1985' },
    { date: '2027-10-12', name: 'Nossa Senhora Aparecida', scope: 'nacional', note: 'Padroeira do Brasil · Dia das Crianças' },
    { date: '2027-10-28', name: 'Dia do Servidor Público', scope: 'facultativo', note: 'Ponto facultativo' },
    { date: '2027-11-02', name: 'Finados', scope: 'nacional', note: 'Feriado nacional' },
    { date: '2027-11-15', name: 'Proclamação da República', scope: 'nacional', note: 'Feriado nacional' },
    { date: '2027-11-20', name: 'Consciência Negra', scope: 'nacional', note: 'Dia Nacional de Zumbi · Lei nº 14.759/2023' },
    { date: '2027-12-24', name: 'Véspera de Natal', scope: 'facultativo', note: 'Ponto facultativo após 14h' },
    { date: '2027-12-25', name: 'Natal', scope: 'nacional', note: 'Feriado nacional' },
    { date: '2027-12-31', name: 'Véspera de Ano Novo', scope: 'facultativo', note: 'Ponto facultativo após 14h' }
  ];

  function getByDate(iso) {
    if (typeof iso !== 'string') return [];
    return HOLIDAYS.filter(function (h) { return h.date === iso; });
  }

  function getByMonth(year, monthOneBased) {
    var prefix = String(year) + '-' + String(monthOneBased).padStart(2, '0') + '-';
    return HOLIDAYS.filter(function (h) { return h.date.indexOf(prefix) === 0; });
  }

  function getByYear(year) {
    var prefix = String(year) + '-';
    return HOLIDAYS.filter(function (h) { return h.date.indexOf(prefix) === 0; });
  }

  window.HOLIDAYS_DATA = {
    list: HOLIDAYS,
    scopeLabels: SCOPE_LABELS,
    getByDate: getByDate,
    getByMonth: getByMonth,
    getByYear: getByYear
  };
})();
