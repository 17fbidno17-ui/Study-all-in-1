import React from 'react';

interface BookDiagramProps {
  id: string;
}

const ArrowDefs: React.FC<{ prefix: string }> = ({ prefix }) => (
  <defs>
    <marker
      id={`${prefix}-arr`}
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="currentColor" />
    </marker>
  </defs>
);

export const BookDiagram: React.FC<BookDiagramProps> = ({ id }) => {
  const m = `url(#${id}-arr)`;

  switch (id) {
    case 'coding-48':
      return (
        <div className="my-2 overflow-x-auto">
          <svg
            viewBox="0 0 430 105"
            className="mx-auto w-full max-w-[430px] text-slate-800 dark:text-slate-100"
            role="img"
            aria-label="COMPUTER to OCPMTURE and INTERNET to NIETNRTE letter swap diagram"
          >
            <rect x="2" y="2" width="426" height="101" rx="4" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <text x="108" y="22" textAnchor="middle" fontSize="13.5" fontWeight="700" letterSpacing="2" fill="currentColor">
              C O M P U T E R
            </text>
            {[
              [47, 73],
              [84, 108],
              [120, 144],
              [155, 178],
            ].map(([x1, x2], idx) => (
              <g key={idx} stroke="currentColor" strokeWidth="1.15">
                <line x1={x1} y1="27" x2={x2} y2="54" />
                <line x1={x2} y1="27" x2={x1} y2="54" />
              </g>
            ))}
            <text x="108" y="70" textAnchor="middle" fontSize="13.5" fontWeight="600" letterSpacing="2" fill="currentColor">
              O C P M T U R E
            </text>

            <text x="322" y="22" textAnchor="middle" fontSize="13.5" fontWeight="700" letterSpacing="2" fill="currentColor">
              I N T E R N E T
            </text>
            {[
              [262, 286],
              [298, 322],
              [334, 358],
              [370, 394],
            ].map(([x1, x2], idx) => (
              <g key={idx} stroke="currentColor" strokeWidth="1.15">
                <line x1={x1} y1="27" x2={x2} y2="54" />
                <line x1={x2} y1="27" x2={x1} y2="54" />
              </g>
            ))}
            <text x="322" y="70" textAnchor="middle" fontSize="13.5" fontWeight="600" letterSpacing="2" fill="currentColor">
              N I E T N R T E
            </text>

            <text x="215" y="92" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="currentColor">
              ∴ INTERNET = NIETNRTE.
            </text>
          </svg>
        </div>
      );

    case 'blood-1':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 340 110" className="mx-auto w-full max-w-[340px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="72" y="22" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">দাদা</text>
            <text x="195" y="34" textAnchor="middle" fontSize="12" fill="currentColor">একমাত্র পুত্র</text>
            <text x="300" y="65" textAnchor="middle" fontSize="11.5" fill="currentColor">একমাত্র পুত্র</text>
            <text x="26" y="72" fontSize="11.5" fontWeight="700" fill="currentColor">শুরু</text>
            <text x="72" y="94" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">সুজাতা</text>
            <text x="175" y="94" textAnchor="middle" fontSize="12" fill="currentColor">সে ☞</text>
            <text x="262" y="94" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">বালক</text>
            <line x1="52" y1="76" x2="52" y2="54" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="72" y1="78" x2="72" y2="30" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="92" y1="18" x2="155" y2="27" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="228" y1="40" x2="255" y2="78" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="100" y1="90" x2="152" y2="90" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="202" y1="90" x2="236" y2="90" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" markerEnd={m} />
          </svg>
        </div>
      );

    case 'blood-3':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 360 110" className="mx-auto w-full max-w-[360px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="115" y="20" fontSize="11.5" fill="currentColor">(-)</text>
            <text x="148" y="20" fontSize="12" fill="currentColor">বোন</text>
            <text x="182" y="20" fontSize="11.5" fill="currentColor">(-)</text>
            <text x="110" y="38" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">A</text>
            <text x="200" y="38" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">B</text>
            <rect x="262" y="20" width="76" height="24" fill="none" stroke="currentColor" strokeWidth="1.1" />
            <text x="300" y="36" textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">১ম প্রজন্ম</text>
            <line x1="258" y1="32" x2="216" y2="32" stroke="currentColor" strokeWidth="1.4" markerEnd={m} />
            <line x1="126" y1="34" x2="186" y2="34" stroke="currentColor" strokeWidth="1.3" markerStart={m} markerEnd={m} />

            <text x="48" y="58" fontSize="11.5" fill="currentColor">মেয়ে</text>
            <text x="125" y="72" fontSize="11.5" fill="currentColor">(+)</text>
            <text x="185" y="72" fontSize="11.5" fill="currentColor">(+)</text>
            <text x="22" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">X</text>
            <text x="110" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">R</text>
            <text x="200" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">S</text>
            <text x="155" y="102" textAnchor="middle" fontSize="11.5" fill="currentColor">ভাই</text>
            <text x="68" y="102" textAnchor="middle" fontSize="11.5" fill="currentColor">বোন</text>
            <rect x="262" y="72" width="76" height="24" fill="none" stroke="currentColor" strokeWidth="1.1" />
            <text x="300" y="88" textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">২য় প্রজন্ম</text>
            <line x1="258" y1="84" x2="216" y2="84" stroke="currentColor" strokeWidth="1.4" markerEnd={m} />
            <line x1="100" y1="42" x2="36" y2="78" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="98" y1="86" x2="36" y2="86" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="124" y1="86" x2="186" y2="86" stroke="currentColor" strokeWidth="1.3" markerStart={m} markerEnd={m} />
          </svg>
        </div>
      );

    case 'blood-4':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 320 68" className="mx-auto w-full max-w-[320px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="45" y="20" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">গ</text>
            <line x1="45" y1="24" x2="45" y2="44" stroke="currentColor" strokeWidth="1.4" markerEnd={m} />
            <text x="45" y="60" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">ঘ</text>
            <text x="80" y="44" fontSize="13" fill="currentColor">কন্যা না হলে অবশ্যই পুত্র হবে।</text>
          </svg>
        </div>
      );

    case 'blood-5':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 340 105" className="mx-auto w-full max-w-[340px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="72" y="22" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">কাকা</text>
            <text x="200" y="22" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">কাকার একমাত্র ভাই</text>
            <text x="160" y="42" textAnchor="middle" fontSize="12" fontStyle="italic" fill="currentColor">আপনার বাবা</text>
            <text x="28" y="84" fontSize="11.5" fontWeight="700" fill="currentColor">শুরু</text>
            <text x="72" y="94" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">আপনি</text>
            <text x="176" y="94" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">মেয়ের ভাই</text>
            <text x="275" y="94" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">মেয়ে</text>
            <line x1="72" y1="76" x2="72" y2="30" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="94" y1="18" x2="132" y2="18" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="252" y1="30" x2="270" y2="76" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="254" y1="90" x2="216" y2="90" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="138" y1="90" x2="96" y2="90" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="90" y1="76" x2="134" y2="38" stroke="currentColor" strokeWidth="1.2" markerEnd={m} />
          </svg>
        </div>
      );

    case 'blood-8':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 340 96" className="mx-auto w-full max-w-[340px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="34" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="currentColor">Q⁽⁺⁾</text>
            <text x="165" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="currentColor">P⁽⁻⁾</text>
            <text x="248" y="24" textAnchor="middle" fontSize="11.5" fill="currentColor">ভাই</text>
            <text x="305" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="currentColor">Y⁽⁻⁾</text>
            <line x1="52" y1="28" x2="288" y2="28" stroke="currentColor" strokeWidth="1.3" markerStart={m} markerEnd={m} />
            <line x1="165" y1="30" x2="165" y2="62" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="182" y="54" fontSize="13" fontWeight="700" fill="currentColor">+</text>
            <line x1="165" y1="64" x2="245" y2="64" stroke="currentColor" strokeWidth="1.3" />
            <line x1="245" y1="64" x2="245" y2="72" stroke="currentColor" strokeWidth="1.3" />
            <text x="165" y="86" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="currentColor">X⁽⁻⁾</text>
            <text x="245" y="86" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="currentColor">Z⁽⁺⁾</text>
          </svg>
        </div>
      );

    case 'blood-9':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 340 108" className="mx-auto w-full max-w-[340px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="108" y="18" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">বাবার মা</text>
            <text x="100" y="52" textAnchor="middle" fontSize="12.5" fill="currentColor">বাবা</text>
            <text x="64" y="96" fontSize="11.5" fontWeight="700" fill="currentColor">শুরু</text>
            <text x="106" y="96" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">আমি</text>
            <line x1="100" y1="80" x2="100" y2="58" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="100" y1="38" x2="100" y2="24" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="242" y="52" textAnchor="middle" fontSize="12.5" fill="currentColor">বাবার মায়ের নাতি</text>
            <line x1="142" y1="16" x2="215" y2="38" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="240" y1="58" x2="240" y2="74" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="242" y="92" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">নাতির মেয়ে মৌসুমি</text>
          </svg>
        </div>
      );

    case 'blood-10':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 320 112" className="mx-auto w-full max-w-[320px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="135" y="20" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">A⁽⁻⁾</text>
            <text x="172" y="18" fontSize="11.5" fontWeight="700" fill="currentColor">শুরু</text>
            <text x="78" y="34" fontSize="11.5" fill="currentColor">মা</text>
            <text x="216" y="58" fontSize="11.5" fill="currentColor">ছেলে</text>
            <text x="90" y="60" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="currentColor">B</text>
            <text x="192" y="60" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="currentColor">C⁽⁺⁾</text>
            <line x1="126" y1="24" x2="100" y2="46" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="150" y1="24" x2="182" y2="46" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="138" y1="26" x2="178" y2="90" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="148" y="66" textAnchor="middle" fontSize="11.5" fill="currentColor">দাদি</text>
            <text x="42" y="88" fontSize="11.5" fill="currentColor">মেয়ে</text>
            <line x1="82" y1="65" x2="55" y2="92" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="98" y1="65" x2="168" y2="95" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="50" y="106" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="currentColor">E⁽⁻⁾</text>
            <text x="180" y="106" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="currentColor">D⁽⁺⁾</text>
            <text x="115" y="105" textAnchor="middle" fontSize="11.5" fill="currentColor">ভাই</text>
            <line x1="68" y1="100" x2="158" y2="100" stroke="currentColor" strokeWidth="1.2" markerStart={m} markerEnd={m} />
          </svg>
        </div>
      );

    case 'blood-11':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 300 108" className="mx-auto w-full max-w-[300px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="135" y="20" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">P⁽⁻⁾</text>
            <text x="170" y="18" fontSize="11.5" fontWeight="700" fill="currentColor">শুরু</text>
            <text x="72" y="34" fontSize="11.5" fill="currentColor">মা</text>
            <text x="86" y="60" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="currentColor">D⁺</text>
            <text x="190" y="60" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="currentColor">K⁽⁻⁾</text>
            <line x1="126" y1="24" x2="96" y2="46" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="146" y1="24" x2="180" y2="46" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="38" y="84" fontSize="11.5" fill="currentColor">মেয়ে</text>
            <line x1="78" y1="65" x2="54" y2="92" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="132" y1="26" x2="62" y2="96" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="52" y="106" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="currentColor">J</text>
            <text x="128" y="92" fontSize="11.5" fill="currentColor">দাদী</text>
          </svg>
        </div>
      );

    case 'blood-15':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 320 112" className="mx-auto w-full max-w-[320px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="140" y="18" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">ঘ⁻</text>
            <text x="95" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">খ⁺</text>
            <text x="165" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">গ⁺</text>
            <text x="230" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">চ⁻</text>
            <text x="95" y="92" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">ক⁺</text>
            <text x="56" y="106" fontSize="11.5" fontWeight="700" fill="currentColor">শুরু</text>
            <text x="200" y="106" fontSize="12" fontWeight="600" fill="currentColor">ফুফু</text>
            <line x1="95" y1="76" x2="95" y2="60" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="112" y1="50" x2="150" y2="50" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="108" y1="40" x2="128" y2="20" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="154" y1="22" x2="220" y2="44" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <path d="M 110 92 Q 190 95 225 60" fill="none" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
          </svg>
        </div>
      );

    case 'blood-16':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 320 105" className="mx-auto w-full max-w-[320px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="160" y="18" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">ঘ⁻</text>
            <text x="115" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">খ⁻</text>
            <text x="160" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">গ⁻</text>
            <text x="208" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">চ⁺</text>
            <text x="115" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">ক⁺</text>
            <text x="72" y="92" fontSize="11.5" fontWeight="700" fill="currentColor">শুরু</text>
            <text x="215" y="92" fontSize="12" fontWeight="600" fill="currentColor">মামা</text>
            <line x1="115" y1="74" x2="115" y2="60" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="130" y1="50" x2="146" y2="50" stroke="currentColor" strokeWidth="1.3" markerStart={m} markerEnd={m} />
            <line x1="160" y1="38" x2="160" y2="24" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="172" y1="22" x2="202" y2="42" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <path d="M 132 88 Q 185 90 206 62" fill="none" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
          </svg>
        </div>
      );

    case 'blood-17':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 320 108" className="mx-auto w-full max-w-[320px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="90" y="18" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">পিতামহ</text>
            <text x="155" y="54" textAnchor="middle" fontSize="12" fill="currentColor">একমাত্র পুত্র</text>
            <text x="255" y="54" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">স্ত্রী⁻</text>
            <text x="45" y="98" fontSize="11.5" fontWeight="700" fill="currentColor">শুরু</text>
            <text x="90" y="98" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">A</text>
            <text x="172" y="98" textAnchor="middle" fontSize="12.5" fill="currentColor">সে ☞</text>
            <text x="255" y="98" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">B⁻</text>
            <line x1="90" y1="80" x2="90" y2="24" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="108" y1="22" x2="142" y2="42" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="196" y1="50" x2="236" y2="50" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="255" y1="60" x2="255" y2="82" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="195" y1="94" x2="238" y2="94" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          </svg>
        </div>
      );

    case 'blood-18':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 300 84" className="mx-auto w-full max-w-[300px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="150" y="20" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="currentColor">শ্বশুর + পিতা</text>
            <line x1="95" y1="60" x2="132" y2="28" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="205" y1="60" x2="168" y2="28" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="90" y="76" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="currentColor">মহিলা</text>
            <text x="148" y="76" textAnchor="middle" fontSize="12" fill="currentColor">ঐ ☞</text>
            <text x="208" y="76" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="currentColor">পুরুষ</text>
          </svg>
        </div>
      );

    case 'blood-19':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 320 96" className="mx-auto w-full max-w-[320px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="140" y="16" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor">শুরু</text>
            <text x="72" y="42" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">গ⁻</text>
            <text x="140" y="42" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">ক⁺</text>
            <text x="210" y="42" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">খ</text>
            <line x1="126" y1="38" x2="88" y2="38" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="154" y1="38" x2="196" y2="38" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="140" y1="48" x2="140" y2="74" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="140" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">ঙ⁻</text>
            <text x="210" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">ঘ⁺</text>
            <line x1="154" y1="86" x2="194" y2="86" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <path d="M 225 40 C 242 40 242 86 225 86" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <text x="248" y="67" fontSize="12" fontWeight="600" fill="currentColor">চাচা</text>
          </svg>
        </div>
      );

    case 'blood-20':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 320 120" className="mx-auto w-full max-w-[320px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="145" y="18" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">ঙ⁻</text>
            <text x="145" y="48" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">ঘ⁺</text>
            <text x="145" y="78" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">গ⁻</text>
            <text x="145" y="110" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">ক⁻</text>
            <text x="215" y="110" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">খ</text>
            <text x="255" y="112" fontSize="11.5" fontWeight="700" fill="currentColor">শুরু</text>
            <line x1="145" y1="34" x2="145" y2="23" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="145" y1="64" x2="145" y2="53" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="145" y1="94" x2="145" y2="83" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="202" y1="106" x2="160" y2="106" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <path d="M 128 45 C 108 45 108 106 128 106" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <text x="64" y="80" fontSize="12.5" fontWeight="600" fill="currentColor">নাতনী</text>
          </svg>
        </div>
      );

    case 'blood-22':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 300 76" className="mx-auto w-full max-w-[300px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="155" y="20" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">R</text>
            <line x1="148" y1="25" x2="122" y2="52" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="162" y1="25" x2="188" y2="52" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="58" y="68" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">P⁺</text>
            <text x="118" y="68" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">Q</text>
            <text x="192" y="68" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">S</text>
            <line x1="72" y1="64" x2="106" y2="64" stroke="currentColor" strokeWidth="1.3" markerStart={m} markerEnd={m} />
          </svg>
        </div>
      );

    case 'blood-23':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 320 100" className="mx-auto w-full max-w-[320px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="75" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">শুরু</text>
            <text x="200" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">বৌমা</text>
            <text x="120" y="42" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">A</text>
            <text x="64" y="88" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">E⁺</text>
            <text x="120" y="88" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">B⁺</text>
            <text x="200" y="88" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">C⁻</text>
            <text x="260" y="88" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">D⁻</text>
            <line x1="120" y1="48" x2="120" y2="70" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="132" y1="42" x2="250" y2="72" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
          </svg>
        </div>
      );

    case 'blood-24':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 300 94" className="mx-auto w-full max-w-[300px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="72" y="22" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">M⁽⁻⁾</text>
            <text x="148" y="18" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">+</text>
            <text x="220" y="22" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">O⁽⁺⁾</text>
            <line x1="92" y1="24" x2="202" y2="24" stroke="currentColor" strokeWidth="1.3" markerStart={m} markerEnd={m} />
            <text x="150" y="48" fontSize="11.5" fill="currentColor">কন্যা</text>
            <text x="225" y="48" fontSize="11.5" fill="currentColor">কন্যা</text>
            <line x1="72" y1="30" x2="72" y2="70" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="84" y1="30" x2="204" y2="74" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="216" y1="30" x2="216" y2="68" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="72" y="86" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">P</text>
            <text x="216" y="86" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">N⁽⁻⁾</text>
          </svg>
        </div>
      );

    case 'blood-25':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 320 96" className="mx-auto w-full max-w-[320px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="72" y="22" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">A⁽⁺⁾</text>
            <text x="140" y="16" textAnchor="middle" fontSize="11.5" fill="currentColor">ভাই</text>
            <text x="210" y="22" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">B⁽⁺⁾</text>
            <line x1="90" y1="22" x2="192" y2="22" stroke="currentColor" strokeWidth="1.3" markerStart={m} markerEnd={m} />
            <text x="48" y="54" fontSize="11.5" fill="currentColor">ছেলে</text>
            <line x1="72" y1="28" x2="72" y2="72" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="140" y="76" textAnchor="middle" fontSize="11.5" fill="currentColor">ভাই</text>
            <text x="210" y="76" textAnchor="middle" fontSize="11.5" fill="currentColor">বোন</text>
            <text x="140" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">D⁽⁻⁾</text>
            <text x="242" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">C⁽⁻⁾</text>
            <line x1="72" y1="84" x2="122" y2="84" stroke="currentColor" strokeWidth="1.2" markerEnd={m} />
            <line x1="158" y1="84" x2="224" y2="84" stroke="currentColor" strokeWidth="1.3" markerStart={m} markerEnd={m} />
            <path d="M 228 20 L 278 20 L 278 86 L 260 86" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <text x="285" y="56" fontSize="12" fontWeight="600" fill="currentColor">চাচা</text>
          </svg>
        </div>
      );

    case 'blood-27':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 340 106" className="mx-auto w-full max-w-[340px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="72" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor">শুরু</text>
            <text x="72" y="38" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">ক⁻</text>
            <text x="146" y="38" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">খ⁻</text>
            <line x1="88" y1="34" x2="132" y2="34" stroke="currentColor" strokeWidth="1.3" markerStart={m} markerEnd={m} />
            <text x="235" y="38" fontSize="12" fontWeight="600" fill="currentColor">← ১ম প্রজন্ম</text>
            <line x1="72" y1="42" x2="72" y2="56" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="146" y1="42" x2="146" y2="56" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="72" y="70" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">ঙ⁺</text>
            <text x="146" y="70" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">গ</text>
            <text x="235" y="70" fontSize="12" fontWeight="600" fill="currentColor">← ২য় প্রজন্ম</text>
            <line x1="146" y1="74" x2="146" y2="88" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="146" y="102" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">ঘ⁺</text>
            <text x="235" y="102" fontSize="12" fontWeight="600" fill="currentColor">← ৩য় প্রজন্ম</text>
          </svg>
        </div>
      );

    case 'blood-34':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 360 118" className="mx-auto w-full max-w-[360px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="180" y="18" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">বাবা-মা</text>
            <line x1="45" y1="30" x2="315" y2="30" stroke="currentColor" strokeWidth="1.2" />
            <line x1="180" y1="22" x2="180" y2="30" stroke="currentColor" strokeWidth="1.2" />
            {[45, 130, 215, 315].map((x, idx) => (
              <line key={idx} x1={x} y1="30" x2={x} y2="48" stroke="currentColor" strokeWidth="1.2" markerEnd={m} />
            ))}
            <text x="45" y="64" textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">ছেলে/বউ</text>
            <text x="130" y="64" textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">ছেলে/বউ</text>
            <text x="215" y="64" textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">ছেলে/বউ</text>
            <text x="315" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">মেয়ে</text>
            <text x="315" y="80" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor">(অবিবাহিত)</text>
            {[45, 130, 215].map((x, idx) => (
              <line key={idx} x1={x} y1="70" x2={x} y2="90" stroke="currentColor" strokeWidth="1.2" markerEnd={m} />
            ))}
            <text x="45" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">২ মেয়ে</text>
            <text x="130" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">২ মেয়ে</text>
            <text x="215" y="106" textAnchor="middle" fontSize="12" fill="currentColor">১ ছেলে</text>
          </svg>
        </div>
      );

    case 'blood-39':
      return (
        <div className="my-2 overflow-x-auto">
          <svg viewBox="0 0 320 96" className="mx-auto w-full max-w-[320px] text-slate-800 dark:text-slate-100">
            <ArrowDefs prefix={id} />
            <text x="72" y="20" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">X⁽⁻⁾</text>
            <text x="138" y="16" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">+</text>
            <text x="205" y="20" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">Y⁽⁺⁾</text>
            <line x1="92" y1="20" x2="186" y2="20" stroke="currentColor" strokeWidth="1.3" markerStart={m} markerEnd={m} />
            <line x1="72" y1="26" x2="72" y2="42" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="72" y="56" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">V⁽⁺⁾</text>
            <text x="138" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">+</text>
            <text x="205" y="56" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">W⁽⁻⁾</text>
            <line x1="92" y1="56" x2="186" y2="56" stroke="currentColor" strokeWidth="1.3" markerStart={m} markerEnd={m} />
            <line x1="72" y1="60" x2="72" y2="76" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <line x1="205" y1="60" x2="205" y2="76" stroke="currentColor" strokeWidth="1.3" markerEnd={m} />
            <text x="72" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">U</text>
            <text x="205" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">Z⁽⁻⁾</text>
            <path d="M 226 18 L 266 18 L 266 86 L 226 86" fill="none" stroke="currentColor" strokeWidth="1.2" markerEnd={m} />
            <text x="272" y="56" fontSize="12" fontWeight="600" fill="currentColor">নাতনী</text>
          </svg>
        </div>
      );

    default:
      return null;
  }
};
