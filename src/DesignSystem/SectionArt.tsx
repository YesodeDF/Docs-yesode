import type { DocSectionId } from '../AccessControl/Domain/models.ts';

export function HeroBackdropPattern() {
  return (
    <svg
      className="hero-pattern"
      viewBox="0 0 1200 280"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMin slice"
    >
      <g stroke="var(--card-art-stroke)" strokeWidth="1.15" opacity="0.55">
        {/* Stacked layers */}
        <path d="M90 78 L138 56 L186 78 L138 100 Z" />
        <path d="M90 92 L138 114 L186 92" />
        <path d="M90 106 L138 128 L186 106" />

        {/* Terminal frame */}
        <rect x="255" y="128" width="84" height="62" rx="10" />
        <path d="M275 150 L289 160 L275 170" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M297 170 H317" strokeLinecap="round" />

        {/* Wireframe cube */}
        <path d="M430 48 L474 28 L518 48 L518 96 L474 116 L430 96 Z" />
        <path d="M430 48 L474 68 L518 48 M474 68 V116" />

        {/* Architecture nodes */}
        <circle cx="660" cy="60" r="14" />
        <circle cx="718" cy="36" r="10" />
        <circle cx="718" cy="84" r="10" />
        <path d="M674 56 L708 40 M674 64 L708 80" />

        {/* Database cylinder */}
        <ellipse cx="868" cy="68" rx="34" ry="12" />
        <path d="M834 68 V112 C834 119 849 124 868 124 C887 124 902 119 902 112 V68" />
        <path d="M834 90 C834 97 849 102 868 102 C887 102 902 97 902 90" />

        {/* Code brackets */}
        <rect x="980" y="112" width="76" height="58" rx="10" />
        <path d="M1006 132 L994 141 L1006 150 M1030 132 L1042 141 L1030 150 M1022 128 L1014 154" strokeLinecap="round" strokeLinejoin="round" />

        {/* Shield outline */}
        <path d="M1098 34 L1132 46 V74 C1132 95 1117 110 1098 118 C1079 110 1064 95 1064 74 V46 Z" />
        <path d="M1085 74 L1095 84 L1113 64" strokeLinecap="round" strokeLinejoin="round" />

        {/* Subtle geometric guide lines */}
        <circle cx="195" cy="182" r="24" />
        <circle cx="578" cy="166" r="28" strokeDasharray="4 4" />
        <path d="M774 154 H812 M793 135 V173" strokeLinecap="round" />
        <path d="M342 74 C362 52 384 52 404 74" />
      </g>
    </svg>
  );
}

export function SectionArt({ sectionId }: { sectionId: DocSectionId }) {
  switch (sectionId) {
    case 'onboarding':
      return (
        <svg className="bento-art bento-art-wide" viewBox="0 0 420 150" fill="none" aria-hidden="true">
          <path
            d="M42 148 A168 138 0 0 1 378 148"
            stroke="var(--card-art-muted)"
            strokeWidth="1.4"
            strokeDasharray="6 6"
          />
          <path
            className="bento-art-focal"
            d="M42 148 A168 138 0 0 1 210 10"
            stroke="var(--card-art-stroke)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line x1="210" y1="22" x2="210" y2="54" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" className="bento-art-focal-stroke" />
          <line x1="112" y1="54" x2="128" y2="74" stroke="var(--card-art-stroke)" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="308" y1="54" x2="292" y2="74" stroke="var(--card-art-muted)" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="60" y1="108" x2="84" y2="116" stroke="var(--card-art-stroke)" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="360" y1="108" x2="336" y2="116" stroke="var(--card-art-muted)" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="210" cy="148" r="5" fill="var(--card-art-stroke)" className="bento-art-dot" />
        </svg>
      );
    case 'engineering':
      return (
        <svg className="bento-art" viewBox="0 0 220 150" fill="none" aria-hidden="true">
          <rect x="44" y="16" width="132" height="132" rx="30" stroke="var(--card-art-stroke)" strokeWidth="1.3" />
          <rect x="64" y="36" width="92" height="92" rx="18" stroke="var(--card-art-muted)" strokeWidth="1.15" />
          <circle cx="110" cy="82" r="46" stroke="var(--card-art-stroke)" strokeWidth="1.2" className="bento-art-focal" />
          <circle cx="110" cy="82" r="22" stroke="var(--card-art-muted)" strokeWidth="1.15" />
          <line x1="44" y1="82" x2="176" y2="82" stroke="var(--card-art-muted)" strokeWidth="1" />
          <line x1="110" y1="16" x2="110" y2="148" stroke="var(--card-art-muted)" strokeWidth="1" />
          <line x1="62" y1="34" x2="158" y2="130" stroke="var(--card-art-muted)" strokeWidth="1" />
          <line x1="158" y1="34" x2="62" y2="130" stroke="var(--card-art-muted)" strokeWidth="1" />
          <circle cx="110" cy="82" r="4" fill="var(--card-art-stroke)" className="bento-art-dot" />
        </svg>
      );
    case 'company':
      return (
        <svg className="bento-art" viewBox="0 0 220 140" fill="none" aria-hidden="true">
          <circle cx="110" cy="112" r="88" stroke="var(--card-art-stroke)" strokeWidth="1.3" />
          <ellipse cx="110" cy="112" rx="46" ry="88" stroke="var(--card-art-muted)" strokeWidth="1.2" />
          <ellipse cx="110" cy="112" rx="22" ry="88" stroke="var(--card-art-stroke)" strokeWidth="1.15" className="bento-art-focal" />
          <ellipse cx="110" cy="72" rx="76" ry="18" stroke="var(--card-art-muted)" strokeWidth="1.15" />
          <ellipse cx="110" cy="48" rx="56" ry="14" stroke="var(--card-art-muted)" strokeWidth="1.1" />
          <circle cx="110" cy="24" r="3.5" fill="var(--card-art-stroke)" className="bento-art-dot" />
        </svg>
      );
    case 'products':
      return (
        <svg className="bento-art" viewBox="0 0 220 140" fill="none" aria-hidden="true">
          <path d="M24 128 C24 44 110 26 110 128" stroke="var(--card-art-stroke)" strokeWidth="1.25" className="bento-art-focal" />
          <path d="M196 128 C196 44 110 26 110 128" stroke="var(--card-art-stroke)" strokeWidth="1.25" />
          <path d="M46 128 C46 58 110 42 110 128" stroke="var(--card-art-muted)" strokeWidth="1.15" />
          <path d="M174 128 C174 58 110 42 110 128" stroke="var(--card-art-muted)" strokeWidth="1.15" />
          <path d="M70 128 C70 72 110 60 110 128" stroke="var(--card-art-muted)" strokeWidth="1.1" />
          <path d="M150 128 C150 72 110 60 110 128" stroke="var(--card-art-muted)" strokeWidth="1.1" />
          <circle cx="110" cy="60" r="4" fill="var(--card-art-stroke)" className="bento-art-dot" />
        </svg>
      );
    case 'infrastructure':
      return (
        <svg className="bento-art" viewBox="0 0 220 140" fill="none" aria-hidden="true">
          <circle cx="110" cy="112" r="82" stroke="var(--card-art-stroke)" strokeWidth="1.2" />
          <circle cx="110" cy="112" r="58" stroke="var(--card-art-muted)" strokeWidth="1.15" />
          <circle cx="110" cy="112" r="34" stroke="var(--card-art-stroke)" strokeWidth="1.2" className="bento-art-focal" />
          <ellipse cx="110" cy="112" rx="82" ry="30" transform="rotate(-18 110 112)" stroke="var(--card-art-muted)" strokeWidth="1.15" />
          <ellipse cx="110" cy="112" rx="82" ry="30" transform="rotate(18 110 112)" stroke="var(--card-art-stroke)" strokeWidth="1.15" />
          <circle cx="110" cy="78" r="4" fill="var(--card-art-stroke)" className="bento-art-dot" />
        </svg>
      );
  }
}
