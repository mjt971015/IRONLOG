// Offline crisp SVG Exercise Movement & Target-Muscle Diagrams
// Automatically selects front/back silhouette, highlights primary target muscle(s),
// and overlays movement direction arrow + equipment indicator.
// Works 100% offline in both Pickle mini-apps and standalone PWA, light & dark mode aware.

(function () {
  'use strict';

  // Exercise IDs that have a generated Strong-style anatomical illustration at img/<id>.jpg
  const ANAT_IMG_IDS = new Set([
 'bk_05', 'lg_01', 'sh_11', 'ch_01', 'lg_18',
 'bk_26', 'ch_05', 'lg_14', 'bk_19', 'ch_11',
 'bk_01', 'sh_06', 'ch_22', 'lg_10', 'sh_03',
 'bk_23', 'bk_12', 'sh_08', 'sh_17', 'lg_20',
 'bk_14', 'bk_27', 'ch_02', 'tr_02', 'ch_24',
 'sh_16', 'ch_17', 'sh_02', 'bk_10', 'sh_01',
 'ch_10', 'lg_05', 'bk_39', 'ch_14', 'co_04',
 'sh_20', 'sh_19', 'sh_13', 'tr_07', 'lg_29',
 'lg_35', 'bk_38', 'bk_31', 'bi_05', 'bi_01',
 'ch_09', 'bk_04', 'bk_17', 'ch_04', 'bi_08',
 'lg_17', 'sh_04', 'bk_07', 'sh_09', 'lg_19',
 'bi_15', 'ch_18', 'co_09', 'sh_14', 'lg_44',
 'bk_02', 'ch_08', 'bi_10', 'lg_04', 'lg_15',
 'lg_08', 'sh_05', 'bi_03', 'lg_24', 'sh_24',
 'lg_26', 'bk_13', 'ch_29', 'bi_06', 'tr_05',
 'tr_20', 'tr_10', 'tr_09', 'sh_21', 'bk_21',
 'sh_10', 'sh_07', 'lg_11', 'bk_32', 'lg_23',
 'ch_06', 'bk_46', 'bi_18', 'bk_41', 'sh_22',
 'lg_12', 'lg_07', 'co_15', 'ch_38', 'ch_30',
 'ch_12', 'tr_12', 'tr_16', 'lg_53', 'lg_30',
 'ch_07', 'bi_04', 'bk_20', 'ch_03', 'lg_22',
 'lg_03', 'tr_01', 'co_10', 'bi_02', 'ca_01',
 'bi_07', 'bi_11', 'bi_14', 'bi_17', 'bk_03',
 'bk_06', 'bk_11', 'bk_16', 'bk_18', 'bk_42',
 'ca_03', 'ca_07', 'ca_08', 'ca_09', 'ca_11',
 'ch_13', 'ch_16', 'ch_19', 'ch_32', 'ch_33',
 'ch_36', 'co_03', 'co_05', 'co_08', 'co_11',
 'co_12', 'fa_01', 'fa_05', 'fa_06', 'fb_01',
 'lg_02', 'lg_09', 'lg_21', 'lg_25', 'lg_33',
 'lg_37', 'lg_42', 'lg_43', 'sh_12', 'sh_18',
 'sh_23', 'sh_28', 'sh_34', 'tr_03', 'tr_08',
 'tr_13', 'tr_19', 'fb_02', 'fb_04', 'fb_05',
 'fb_07', 'fb_10', 'fb_03', 'fb_06', 'fb_08',
 'fb_09', 'co_01', 'co_02', 'co_06', 'co_07',
 'co_13', 'co_14', 'co_16', 'fa_02', 'fa_03',
 'fa_04', 'fa_07', 'fa_08', 'ca_02', 'ca_04',
 'ca_10', 'ca_12', 'bi_09', 'bi_12', 'bi_13',
 'bi_16', 'tr_04', 'tr_06', 'tr_11', 'tr_14',
 'tr_17', 'sh_15', 'sh_25', 'sh_29', 'sh_31',
 'ch_15', 'ch_25', 'ch_26', 'ch_34', 'ch_37',
 'bk_08', 'bk_24', 'bk_28', 'bk_35', 'bk_37',
 'bk_43', 'lg_27', 'lg_32', 'lg_38', 'lg_40',
 'lg_48', 'lg_50', 'ch_20', 'ch_21', 'ch_23',
 'ch_27', 'ch_28', 'ch_31', 'ch_35', 'ch_39',
 'ch_40', 'bk_09', 'bk_15', 'bk_22', 'bk_25',
 'bk_29', 'bk_30', 'bk_33', 'bk_34', 'bk_36',
 'bk_40', 'bk_44', 'bk_45', 'sh_26', 'sh_27',
 'sh_30', 'sh_32', 'sh_33', 'lg_06', 'lg_13',
 'lg_16', 'lg_28', 'lg_31', 'lg_34', 'lg_36',
 'lg_39', 'lg_41', 'lg_45', 'lg_46', 'lg_47',
 'lg_49', 'lg_51', 'lg_52', 'lg_54', 'bi_19',
 'bi_20', 'tr_15', 'tr_18', 'co_17', 'co_18',
 'co_19', 'fa_09', 'ca_05', 'ca_06',
 'ch_inner_chest',
 'ch_41', 'ch_42', 'ch_43', 'bk_47', 'bk_48',
 'bk_49', 'bk_50', 'bk_51', 'bk_52', 'sh_35', 'sh_36',
 'sh_37', 'sh_38', 'lg_55', 'lg_56', 'lg_57',
 'lg_58', 'lg_59', 'lg_60', 'bi_21', 'bi_22',
 'tr_21', 'tr_22', 'fa_10', 'co_20', 'co_21'
  ]);

  // Resolve an illustration source: Pickle mini-app bundles images in aa_imgdata_1.js + aa_imgdata_2.js (window.EX_IMG_DATA); PWA uses img/<id>.jpg
  function exImgSrc(id) {
    return (window.EX_IMG_DATA && window.EX_IMG_DATA[id]) || ('img/' + id + '.jpg');
  }

  // Keyword-matched illustrations for custom / Strong-CSV imported exercises (e.g. "이너체스트 짐80")
  const KEYWORD_IMG_RULES = [
    { re: /이너\s*체스트|inner\s*chest/i, id: 'ch_inner_chest' },
  ];
  function resolveExImgId(ex) {
    if (!ex) return null;
    const name = `${ex.ko || ''} ${ex.en || ''}`;
    for (const r of KEYWORD_IMG_RULES) {
      if (r.re.test(name) && ANAT_IMG_IDS.has(r.id)) return r.id;
    }
    return (ex.id && ANAT_IMG_IDS.has(ex.id)) ? ex.id : null;
  }

  function escAttr(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/"/g, '&quot;')
      .replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function detectPattern(ex) {
    const t = `${ex.ko || ''} ${ex.en || ''} ${ex.sub || ''}`.toLowerCase();
    const p = ex.part || 'other';
    if (p === 'chest') {
      if (/이너\s*체스트|inner\s*chest|컨버징|converg/.test(t)) return 'chest_converge';
      if (/플라이|fly|펙덱|pec deck|크로스오버|crossover/.test(t)) return 'chest_fly';
      if (/딥스|dip|푸시업|push-up/.test(t)) return 'chest_dip';
      return 'chest_press';
    }
    if (p === 'back') {
      if (/랫풀|풀업|친업|pulldown|pull-up|chin-up|넥 다운/.test(t)) return 'back_pull_down';
      if (/슈러그|shrug/.test(t)) return 'back_shrug';
      if (/암풀다운|풀오버|straight-arm|pullover/.test(t)) return 'back_pullover';
      if (/기립근|익스텐션|back extension/.test(t)) return 'back_ext';
      return 'back_row';
    }
    if (p === 'shoulders') {
      if (/리어|후면|reverse|face pull|페이스풀/.test(t)) return 'sh_rear';
      if (/사이드|래터럴|사레레|lateral|lu raise/.test(t)) return 'sh_lat';
      if (/프론트|front raise/.test(t)) return 'sh_front';
      return 'sh_press';
    }
    if (p === 'legs') {
      if (/카프|종아리|calf|티비아/.test(t)) return 'leg_calf';
      if (/레그 컬|leg curl|노르딕/.test(t)) return 'leg_curl';
      if (/레그 익스|익스텐션|leg extension/.test(t)) return 'leg_ext';
      if (/데드리프트|deadlift|rdl|굿모닝|good morning|풀쓰루/.test(t)) return 'leg_dead';
      if (/힙|글루트|어브덕|아웃타이|킥백|hip|glute|abduct/.test(t)) return 'leg_glute';
      if (/레그 프레스|leg press/.test(t)) return 'leg_press';
      if (/런지|lunge|스플릿|split/.test(t)) return 'leg_lunge';
      return 'leg_squat';
    }
    if (p === 'biceps') return 'arm_curl';
    if (p === 'triceps') {
      if (/오버헤드|overhead|스컬|skull|프렌치|french/.test(t)) return 'tri_overhead';
      if (/킥백|kickback/.test(t)) return 'tri_kick';
      return 'tri_push';
    }
    if (p === 'core') {
      if (/플랭크|plank|홀드|hold/.test(t)) return 'core_plank';
      if (/로터리|트위스트|우드찹|사이드|torso|twist|woodchop|side/.test(t)) return 'core_twist';
      if (/레그 레이즈|니 레이즈|leg raise|knee raise|토 투 바/.test(t)) return 'core_legraise';
      return 'core_crunch';
    }
    if (p === 'forearms') return 'arm_forearm';
    if (p === 'cardio') {
      if (/계단|스텝밀|stair|step/.test(t)) return 'cardio_stair';
      if (/자전거|바이크|사이클|스피닝|bike/.test(t)) return 'cardio_bike';
      if (/로잉|row/.test(t)) return 'cardio_row';
      return 'cardio_run';
    }
    return 'full_body';
  }

  function bodyBase(isBack, hiColor) {
    // Stylized minimal athletic torso silhouette in viewBox 0 0 80 80
    // Head, neck, torso, pelvis, thighs, arms
    return `
      <g fill="currentColor" opacity="0.22">
        <circle cx="40" cy="14" r="6.5"/>
        <rect x="36.5" y="20" width="7" height="4" rx="2"/>
        <path d="M27 25c0-2 2-3 5-3h16c3 0 5 1 5 3l2 14c.4 3-1.6 6-4.5 6H29.5c-2.9 0-4.9-3-4.5-6z"/>
        <path d="M29 45h22l1.5 10.5c.3 2-1.2 3.5-3.2 3.5H42v-8h-4v8h-7.3c-2 0-3.5-1.5-3.2-3.5z"/>
        <rect x="19" y="25" width="7" height="22" rx="3.5" transform="rotate(8 22.5 36)"/>
        <rect x="54" y="25" width="7" height="22" rx="3.5" transform="rotate(-8 57.5 36)"/>
        <rect x="30" y="57" width="8.5" height="17" rx="4"/>
        <rect x="41.5" y="57" width="8.5" height="17" rx="4"/>
      </g>
    `;
  }

  function highlightFor(pattern) {
    const C = 'var(--accent)';
    const C2 = '#38BDF8';
    const arrow = (d) => `<path d="${d}" fill="none" stroke="${C2}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    switch (pattern) {
      case 'chest_press':
        return {
          back: false,
          label: '대흉근 · 밀기',
          hi: `<rect x="28.5" y="26.5" width="10.5" height="9" rx="3.5" fill="${C}"/>
               <rect x="41" y="26.5" width="10.5" height="9" rx="3.5" fill="${C}"/>
               <line x1="12" y1="31" x2="68" y2="31" stroke="currentColor" stroke-width="2.4" opacity="0.65" stroke-linecap="round"/>
               <rect x="11" y="26" width="3.5" height="10" rx="1.2" fill="currentColor" opacity="0.75"/>
               <rect x="65.5" y="26" width="3.5" height="10" rx="1.2" fill="currentColor" opacity="0.75"/>
               ${arrow('M40 20v-7m-4 4 4-4 4 4')}`,
        };
      case 'chest_converge':
        return {
          back: false,
          label: '대흉근 내측 · 앞으로 모아 밀기',
          hi: `<rect x="28.5" y="26.5" width="10.5" height="9" rx="3.5" fill="${C}"/>
               <rect x="41" y="26.5" width="10.5" height="9" rx="3.5" fill="${C}"/>
               ${arrow('M15 32c4-3 9-3 13 0m-4-2 4 2-4 2')}
               ${arrow('M65 32c-4-3-9-3-13 0m4-2-4 2 4 2')}`,
        };
      case 'chest_fly':
        return {
          back: false,
          label: '대흉근 · 모으기',
          hi: `<rect x="29" y="26.5" width="10" height="9.5" rx="3.5" fill="${C}"/>
               <rect x="41" y="26.5" width="10" height="9.5" rx="3.5" fill="${C}"/>
               ${arrow('M16 32c3-5 8-7 13-4m-3-3 3 3-3 2')}
               ${arrow('M64 32c-3-5-8-7-13-4m3-3-3 3 3 2')}`,
        };
      case 'chest_dip':
        return {
          back: false,
          label: '하부가슴 · 딥스',
          hi: `<path d="M29 29c0-1.5 2-2.5 5-2.5h5v9h-5c-3 0-5-2-5-4.5z" fill="${C}"/>
               <path d="M51 29c0-1.5-2-2.5-5-2.5h-5v9h5c3 0 5-2 5-4.5z" fill="${C}"/>
               ${arrow('M40 18v12m-3.5-3.5 3.5 3.5 3.5-3.5')}`,
        };
      case 'back_pull_down':
        return {
          back: true,
          label: '광배근 · 수직 당김',
          hi: `<path d="M27.5 26l11 4-2 15-7.5-1.5z" fill="${C}"/>
               <path d="M52.5 26l-11 4 2 15 7.5-1.5z" fill="${C}"/>
               <line x1="16" y1="10" x2="64" y2="10" stroke="currentColor" stroke-width="2.5" opacity="0.6" stroke-linecap="round"/>
               ${arrow('M24 14v11m-3-3 3 3 3-3')}
               ${arrow('M56 14v11m-3-3 3 3 3-3')}`,
        };
      case 'back_row':
        return {
          back: true,
          label: '등 중부 · 수평 당김',
          hi: `<rect x="30" y="25.5" width="20" height="11" rx="4" fill="${C}"/>
               <path d="M28 31l10 3-2 10-7-2z" fill="${C}" opacity="0.8"/>
               <path d="M52 31l-10 3 2 10 7-2z" fill="${C}" opacity="0.8"/>
               ${arrow('M15 36h11m-3.5-3.5 3.5 3.5-3.5 3.5')}
               ${arrow('M65 36H54m3.5-3.5-3.5 3.5 3.5 3.5')}`,
        };
      case 'back_shrug':
        return {
          back: true,
          label: '승모근 · 올리기',
          hi: `<path d="M31 25l9-5 9 5-4 6H35z" fill="${C}"/>
               ${arrow('M27 22v-7m-3 3 3-3 3 3')}
               ${arrow('M53 22v-7m-3 3 3-3 3 3')}`,
        };
      case 'back_pullover':
        return {
          back: true,
          label: '광배근 · 풀오버',
          hi: `<path d="M27.5 28l11 3-2 14-7.5-1.5z" fill="${C}"/>
               <path d="M52.5 28l-11 3 2 14 7.5-1.5z" fill="${C}"/>
               ${arrow('M18 16c10-6 22-6 30 6m-4-1 4 1 1-4')}`,
        };
      case 'back_ext':
        return {
          back: true,
          label: '척추기립근',
          hi: `<rect x="35.5" y="28" width="9" height="18" rx="4" fill="${C}"/>
               ${arrow('M62 42c2-7 0-13-5-17m1 4-1-4 4 0')}`,
        };
      case 'sh_press':
        return {
          back: false,
          label: '삼각근 · 수직 프레스',
          hi: `<circle cx="24" cy="27" r="5.5" fill="${C}"/>
               <circle cx="56" cy="27" r="5.5" fill="${C}"/>
               ${arrow('M21 20V10m-3 3 3-3 3 3')}
               ${arrow('M59 20V10m-3 3 3-3 3 3')}`,
        };
      case 'sh_lat':
        return {
          back: false,
          label: '측면 삼각근 · 레이즈',
          hi: `<ellipse cx="23.5" cy="27" rx="5" ry="6" fill="${C}"/>
               <ellipse cx="56.5" cy="27" rx="5" ry="6" fill="${C}"/>
               ${arrow('M18 36c-5-6-5-12-2-17m-2 3 2-3 2 3')}
               ${arrow('M62 36c5-6 5-12 2-17m-2 3 2-3 2 3')}`,
        };
      case 'sh_rear':
        return {
          back: true,
          label: '후면 삼각근',
          hi: `<ellipse cx="25" cy="27" rx="5.5" ry="5.5" fill="${C}"/>
               <ellipse cx="55" cy="27" rx="5.5" ry="5.5" fill="${C}"/>
               ${arrow('M18 28h-7m3-3-3 3 3 3')}
               ${arrow('M62 28h7m-3-3 3 3-3 3')}`,
        };
      case 'sh_front':
        return {
          back: false,
          label: '전면 삼각근',
          hi: `<circle cx="26" cy="27.5" r="5.5" fill="${C}"/>
               <circle cx="54" cy="27.5" r="5.5" fill="${C}"/>
               ${arrow('M40 30V16m-4 4 4-4 4 4')}`,
        };
      case 'leg_squat':
      case 'leg_press':
      case 'leg_lunge':
        return {
          back: false,
          label: pattern === 'leg_press' ? '대퇴사두 · 프레스' : (pattern === 'leg_lunge' ? '대퇴사두/둔근 · 런지' : '대퇴사두/둔근 · 스쿼트'),
          hi: `<rect x="29" y="45" width="9.5" height="16" rx="4.5" fill="${C}"/>
               <rect x="41.5" y="45" width="9.5" height="16" rx="4.5" fill="${C}"/>
               <ellipse cx="40" cy="46" rx="11" ry="4" fill="${C}" opacity="0.45"/>
               ${pattern === 'leg_press'
                 ? arrow('M56 54l10-10m-5 0h5v5')
                 : arrow('M15 40v14m-3.5-3.5 3.5 3.5 3.5-3.5')}`,
        };
      case 'leg_ext':
        return {
          back: false,
          label: '대퇴사두 · 익스텐션',
          hi: `<rect x="29" y="45" width="9.5" height="16" rx="4.5" fill="${C}"/>
               <rect x="41.5" y="45" width="9.5" height="16" rx="4.5" fill="${C}"/>
               ${arrow('M54 64c6-2 9-7 9-14m-3 3 3-3 3 3')}`,
        };
      case 'leg_curl':
        return {
          back: true,
          label: '햄스트링 · 컬',
          hi: `<rect x="29" y="46" width="9.5" height="15" rx="4.5" fill="${C}"/>
               <rect x="41.5" y="46" width="9.5" height="15" rx="4.5" fill="${C}"/>
               ${arrow('M60 66c0-7-3-12-8-14m2 4-2-4 4-1')}`,
        };
      case 'leg_dead':
        return {
          back: true,
          label: '후면사슬 · 데드리프트',
          hi: `<rect x="34" y="29" width="12" height="13" rx="4" fill="${C}" opacity="0.7"/>
               <rect x="29" y="44" width="22" height="10" rx="5" fill="${C}"/>
               <rect x="30" y="53" width="8.5" height="11" rx="4" fill="${C}"/>
               <rect x="41.5" y="53" width="8.5" height="11" rx="4" fill="${C}"/>
               ${arrow('M14 60V42m-3.5 3.5 3.5-3.5 3.5 3.5')}`,
        };
      case 'leg_glute':
        return {
          back: true,
          label: '둔근 · 힙',
          hi: `<ellipse cx="34.5" cy="48" rx="7" ry="6.5" fill="${C}"/>
               <ellipse cx="45.5" cy="48" rx="7" ry="6.5" fill="${C}"/>
               ${arrow('M58 52h10m-3.5-3.5 3.5 3.5-3.5 3.5')}`,
        };
      case 'leg_calf':
        return {
          back: true,
          label: '종아리 · 카프',
          hi: `<ellipse cx="34" cy="65" rx="4.5" ry="7.5" fill="${C}"/>
               <ellipse cx="46" cy="65" rx="4.5" ry="7.5" fill="${C}"/>
               ${arrow('M16 68V54m-3.5 3.5 3.5-3.5 3.5 3.5')}`,
        };
      case 'arm_curl':
        return {
          back: false,
          label: '상완이두근 · 컬',
          hi: `<rect x="18" y="27" width="7.5" height="13" rx="3.5" fill="${C}" transform="rotate(8 21.7 33.5)"/>
               <rect x="54.5" y="27" width="7.5" height="13" rx="3.5" fill="${C}" transform="rotate(-8 58.2 33.5)"/>
               ${arrow('M14 44c-3-6-2-12 2-16m-4 1 4-1 1 4')}
               ${arrow('M66 44c3-6 2-12-2-16m4 1-4-1-1 4')}`,
        };
      case 'tri_overhead':
        return {
          back: true,
          label: '삼두 장두 · 오버헤드',
          hi: `<rect x="18" y="26" width="7.5" height="14" rx="3.5" fill="${C}"/>
               <rect x="54.5" y="26" width="7.5" height="14" rx="3.5" fill="${C}"/>
               ${arrow('M40 20V8m-3.5 3.5L40 8l3.5 3.5')}`,
        };
      case 'tri_kick':
      case 'tri_push':
        return {
          back: true,
          label: '상완삼두근 · 펴기',
          hi: `<rect x="18" y="27" width="7.5" height="13" rx="3.5" fill="${C}" transform="rotate(6 21.7 33.5)"/>
               <rect x="54.5" y="27" width="7.5" height="13" rx="3.5" fill="${C}" transform="rotate(-6 58.2 33.5)"/>
               ${arrow('M14 28v13m-3-3 3 3 3-3')}
               ${arrow('M66 28v13m-3-3 3 3 3-3')}`,
        };
      case 'core_plank':
        return {
          back: false,
          label: '코어 전체 · 버티기',
          hi: `<rect x="31" y="33" width="18" height="13" rx="4" fill="${C}"/>
               <rect x="20" y="54" width="40" height="4" rx="2" fill="currentColor" opacity="0.4"/>
               ${arrow('M32 62h16')}`,
        };
      case 'core_twist':
        return {
          back: false,
          label: '복사근 · 회전',
          hi: `<rect x="29" y="33" width="7" height="12" rx="3" fill="${C}"/>
               <rect x="44" y="33" width="7" height="12" rx="3" fill="${C}"/>
               ${arrow('M20 40c12 5 28 5 40 0m-4-2 4 2-2 4')}`,
        };
      case 'core_legraise':
      case 'core_crunch':
        return {
          back: false,
          label: pattern === 'core_legraise' ? '하복근 · 레그레이즈' : '복직근 · 크런치',
          hi: `<rect x="33" y="32" width="6" height="5.5" rx="1.8" fill="${C}"/>
               <rect x="41" y="32" width="6" height="5.5" rx="1.8" fill="${C}"/>
               <rect x="33" y="39" width="6" height="5.5" rx="1.8" fill="${C}"/>
               <rect x="41" y="39" width="6" height="5.5" rx="1.8" fill="${C}"/>
               ${arrow('M58 50c2-7 0-12-6-15m2 4-2-4 4-1')}`,
        };
      case 'arm_forearm':
        return {
          back: false,
          label: '전완 · 악력',
          hi: `<rect x="17" y="37" width="6.5" height="11" rx="3" fill="${C}" transform="rotate(8 20.2 42.5)"/>
               <rect x="56.5" y="37" width="6.5" height="11" rx="3" fill="${C}" transform="rotate(-8 59.7 42.5)"/>`,
        };
      case 'cardio_stair':
        return {
          back: false,
          label: '심폐/하체 · 계단',
          hi: `<path d="M18 60h12V48h12V36h12V24h10" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
               ${arrow('M24 38l16-16m-5 0h5v5')}`,
        };
      case 'cardio_bike':
        return {
          back: false,
          label: '심폐/하체 · 사이클',
          hi: `<circle cx="24" cy="54" r="10" fill="none" stroke="${C}" stroke-width="3.5"/>
               <circle cx="56" cy="54" r="10" fill="none" stroke="${C}" stroke-width="3.5"/>
               <path d="M24 54l12-16h12l8 16M36 38l8 16" fill="none" stroke="${C2}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
        };
      case 'cardio_row':
        return {
          back: true,
          label: '전신 유산소 · 로잉',
          hi: `<path d="M16 44c12-10 36-10 48 0" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
               ${arrow('M58 50H22m5-5-5 5 5 5')}`,
        };
      case 'cardio_run':
        return {
          back: false,
          label: '심폐지구력 · 러닝',
          hi: `<path d="M14 52c8-18 18-18 26 0s18 18 26 0" fill="none" stroke="${C}" stroke-width="3.8" stroke-linecap="round"/>
               ${arrow('M18 28h44m-5-5 5 5-5 5')}`,
        };
      default:
        return {
          back: false,
          label: '전신 운동',
          hi: `<rect x="30" y="27" width="20" height="16" rx="5" fill="${C}" opacity="0.85"/>
               <rect x="30" y="45" width="9" height="16" rx="4" fill="${C}" opacity="0.85"/>
               <rect x="41" y="45" width="9" height="16" rx="4" fill="${C}" opacity="0.85"/>`,
        };
    }
  }

  window.getExVisualInfo = function (ex) {
    const pattern = detectPattern(ex || {});
    return highlightFor(pattern);
  };

  window.renderExThumb = function (ex, size) {
    const s = size || 44;
    const imgId = resolveExImgId(ex);
    if (imgId) {
      return `<div class="ex-thumb ex-thumb-img" style="width:${s}px;height:${s}px;"><img src="${exImgSrc(imgId)}" alt="${escAttr(ex.ko || '')}" loading="lazy" style="width:100%;height:100%;object-fit:contain;border-radius:10px;background:#fff;"></div>`;
    }
    const info = window.getExVisualInfo(ex);
    const isCardio = (ex && ex.part === 'cardio');
    return `<div class="ex-thumb" style="width:${s}px;height:${s}px;" aria-hidden="true">
      <svg viewBox="0 0 80 80" width="${s - 4}" height="${s - 4}">
        ${isCardio ? '' : bodyBase(info.back)}
        ${info.hi}
      </svg>
    </div>`;
  };

  // v65: 전체 화면 코칭에서 종목 일러스트 경로 판별 (없으면 null → 벡터 다이어그램 폴백)
  window.exImgSrcFor = function (ex) {
    const id = resolveExImgId(ex);
    return id ? exImgSrc(id) : null;
  };

  window.renderExHeroVisual = function (ex) {
    const info = window.getExVisualInfo(ex);
    const isCardio = (ex && ex.part === 'cardio');
    const equipTxt = (window.EQUIP_LABELS && window.EQUIP_LABELS[ex.equip]) || '';
    const imgId = resolveExImgId(ex);
    if (imgId) {
      const caption = [ex.sub, info.label, equipTxt].filter(Boolean).join(' · ');
      return `<div class="ex-hero-vis ex-hero-img-card" style="background:#FFFFFF; border-radius:16px; padding:12px; margin-bottom:12px; text-align:center; display:block;">
        <img src="${exImgSrc(imgId)}" alt="${escAttr(ex.ko || '')}" loading="lazy" style="max-width:240px; width:100%; height:auto; display:block; margin:0 auto; border-radius:12px;">
        <div class="ex-hero-img-caption" style="font-size:12.5px; color:#666C75; line-height:1.45; margin-top:6px;">${escAttr(caption)}</div>
      </div>`;
    }
    return `<div class="ex-hero-vis">
      <div class="ex-hero-svg">
        <svg viewBox="0 0 80 80" width="96" height="96">
          ${isCardio ? '' : bodyBase(info.back)}
          ${info.hi}
        </svg>
      </div>
      <div class="ex-hero-meta">
        <div class="ex-hero-label">${info.label}</div>
        <div class="ex-hero-sub">${info.back ? '후면 타겟' : (isCardio ? '유산소 동작' : '전면 타겟')}${equipTxt ? ' · ' + equipTxt : ''}</div>
      </div>
    </div>`;
  };
})();
