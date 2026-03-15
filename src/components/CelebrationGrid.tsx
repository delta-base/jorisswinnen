import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const COLUMNS = [
  { label: 'Mistakes', title: 'Mistakes Column', color: '#d63b38', btn: '#b02e2e' },
  { label: 'Experiments', title: 'Experiments Column', color: '#2eb89e', btn: '#1e9b85' },
  { label: 'Practices', title: 'Practices Column', color: '#2eb89e', btn: '#1e9b85' },
];

export const CelebrationGrid = () => {
  const [notes, setNotes] = useState<Record<number, { failure: string; success: string }>>({});
  const [activeCol, setActiveCol] = useState<number | null>(null);
  const [failure, setFailure] = useState('');
  const [success, setSuccess] = useState('');

  const openModal = (idx: number) => {
    setActiveCol(idx);
    setFailure(notes[idx]?.failure || '');
    setSuccess(notes[idx]?.success || '');
  };

  const handleSave = () => {
    if (activeCol === null) return;
    setNotes((prev) => ({ ...prev, [activeCol]: { failure, success } }));
    toast.success('Notes saved!');
    setActiveCol(null);
  };

  return (
    <div className="rounded-lg border bg-card p-6 space-y-3">
      <h2 className="text-center font-bold text-xl tracking-wide" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '.08em' }}>
        Celebration Grid
      </h2>

      <div
        className="w-full"
        style={{
          display: 'grid',
          gridTemplateColumns: '42px 34px 1fr 34px',
          gridTemplateRows: 'auto auto 1fr auto',
          gap: 0,
        }}
      >
        {/* Row 1: BEHAVIOR bar */}
        <div
          style={{ gridColumn: 3, gridRow: 1, border: '3px solid #111', fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '.2em', fontSize: 'clamp(.95rem,2.4vw,1.35rem)' }}
          className="bg-card text-center py-2.5 mb-2.5 text-foreground"
        >
          BEHAVIOR
        </div>

        {/* Row 2: Column headers */}
        <div style={{ gridColumn: 3, gridRow: 2 }} className="grid grid-cols-3 mb-1.5">
          {['MISTAKES', 'EXPERIMENTS', 'PRACTICES'].map((h) => (
            <div key={h} className="text-center text-foreground" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '.14em', fontSize: 'clamp(.78rem,2vw,1.05rem)' }}>
              {h}
            </div>
          ))}
        </div>

        {/* Row 3 col 1: OUTCOME bar */}
        <div
          style={{ gridColumn: 1, gridRow: 3, border: '3px solid #111', writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '.2em', fontSize: 'clamp(.95rem,2.4vw,1.35rem)', fontWeight: 900 }}
          className="flex items-center justify-center bg-card text-foreground"
        >
          OUTCOME
        </div>

        {/* Row 3 col 2: FAILURE label */}
        <div style={{ gridColumn: 2, gridRow: 3, paddingBottom: '32%' }} className="flex items-end justify-center">
          <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '.2em', fontSize: 'clamp(.72rem,1.6vw,.92rem)', fontWeight: 700 }} className="text-foreground">
            FAILURE
          </span>
        </div>

        {/* Row 3 col 3: SVG Grid */}
        <div style={{ gridColumn: 3, gridRow: 3 }} className="w-full">
          <svg viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto block">
            <style>{`
              .col-g{cursor:pointer}
              .col-g .base{fill:#fff;transition:fill .3s}
              .col-g .trap-s{opacity:0;transition:opacity .32s}
              .col-g .trap-f{opacity:0;transition:opacity .32s}
              .col-g .lbl{opacity:0;transition:opacity .25s;pointer-events:none}
              .col-g:hover .base{fill:transparent}
              .col-g:hover .trap-s,.col-g:hover .trap-f{opacity:1}
              .col-g:hover .lbl{opacity:1}
            `}</style>

            {/* COL 1: MISTAKES */}
            <g className="col-g" onClick={() => openModal(0)}>
              <polygon className="base" points="0,0 200,0 200,480 0,480" />
              <polygon className="trap-s" points="0,0 200,0 200,185 0,100" fill="#8ea4a6" />
              <polygon className="trap-f" points="0,160 200,245 200,480 0,480" fill="#d63b38" />
              <line x1="0" y1="130" x2="200" y2="215" stroke="#fff" strokeWidth="8" />
              <line x1="0" y1="100" x2="200" y2="185" stroke="#111" strokeWidth="1.5" />
              <line x1="0" y1="160" x2="200" y2="245" stroke="#111" strokeWidth="1.5" />
              <g className="lbl">
                <text fontFamily="'DM Sans',sans-serif" fontWeight="700" fontSize="13.5" fill="#fff" textAnchor="middle" x="120" y="56">You lucky bastard!</text>
              </g>
              <g className="lbl">
                <text fontFamily="'DM Sans',sans-serif" fontWeight="700" fontSize="14.5" fill="#fff" textAnchor="middle">
                  <tspan x="100" y="318">WTF, dude!</tspan>
                  <tspan x="100" dy="22">You screwed up!</tspan>
                  <tspan x="100" dy="22">Where's your brain?</tspan>
                </text>
              </g>
            </g>

            {/* COL 2: EXPERIMENTS */}
            <g className="col-g" onClick={() => openModal(1)}>
              <polygon className="base" points="200,0 400,0 400,480 200,480" />
              <polygon className="trap-s" points="200,0 400,0 400,270 200,185" fill="#2eb89e" />
              <polygon className="trap-f" points="200,245 400,330 400,480 200,480" fill="#259e87" />
              <line x1="200" y1="215" x2="400" y2="300" stroke="#fff" strokeWidth="8" />
              <line x1="200" y1="185" x2="400" y2="270" stroke="#111" strokeWidth="1.5" />
              <line x1="200" y1="245" x2="400" y2="330" stroke="#111" strokeWidth="1.5" />
              <g className="lbl">
                <text fontFamily="'DM Sans',sans-serif" fontWeight="700" fontSize="14.5" fill="#fff" textAnchor="middle">
                  <tspan x="300" y="85">Yay! You exceeded</tspan>
                  <tspan x="300" dy="22">AND you learned!</tspan>
                </text>
              </g>
              <g className="lbl">
                <text fontFamily="'DM Sans',sans-serif" fontWeight="700" fontSize="14.5" fill="#fff" textAnchor="middle">
                  <tspan x="300" y="402">Ok, you failed</tspan>
                  <tspan x="300" dy="22">BUT you learned!</tspan>
                </text>
              </g>
            </g>

            {/* COL 3: PRACTICES */}
            <g className="col-g" onClick={() => openModal(2)}>
              <polygon className="base" points="400,0 600,0 600,480 400,480" />
              <polygon className="trap-s" points="400,0 600,0 600,360 400,270" fill="#2eb89e" />
              <polygon className="trap-f" points="400,330 600,420 600,480 400,480" fill="#8ea4a6" />
              <line x1="400" y1="300" x2="600" y2="390" stroke="#fff" strokeWidth="8" />
              <line x1="400" y1="270" x2="600" y2="360" stroke="#111" strokeWidth="1.5" />
              <line x1="400" y1="330" x2="600" y2="420" stroke="#111" strokeWidth="1.5" />
              <g className="lbl">
                <text fontFamily="'DM Sans',sans-serif" fontWeight="700" fontSize="14.5" fill="#fff" textAnchor="middle">
                  <tspan x="500" y="116">Yay! You exceeded</tspan>
                  <tspan x="500" dy="22">by doing the</tspan>
                  <tspan x="500" dy="22">right things!</tspan>
                </text>
              </g>
              <g className="lbl">
                <text fontFamily="'DM Sans',sans-serif" fontWeight="700" fontSize="13" fill="#fff" textAnchor="middle">
                  <tspan x="510" y="458">Argh, bad luck!</tspan>
                </text>
              </g>
            </g>

            {/* Border + dividers */}
            <rect x="1.5" y="1.5" width="597" height="477" fill="none" stroke="#111" strokeWidth="3" />
            <line x1="200" y1="0" x2="200" y2="480" stroke="#111" strokeWidth="3" />
            <line x1="400" y1="0" x2="400" y2="480" stroke="#111" strokeWidth="3" />
          </svg>
        </div>

        {/* Row 3 col 4: SUCCESS label */}
        <div style={{ gridColumn: 4, gridRow: 3 }} className="flex items-center justify-center">
          <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '.2em', fontSize: 'clamp(.72rem,1.6vw,.92rem)', fontWeight: 700 }} className="text-foreground">
            SUCCESS
          </span>
        </div>

        {/* Row 4: Learning bar */}
        <div style={{ gridColumn: 3, gridRow: 4 }} className="w-full mt-1.5">
          <svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto block">
            <rect x="1.5" y="1.5" width="597" height="87" fill="#e0e0da" stroke="#111" strokeWidth="2.5" />
            <polygon points="120,2 480,2 300,88" fill="#f5a623" stroke="#111" strokeWidth="2" />
            <text x="300" y="42" textAnchor="middle" dominantBaseline="middle" fontFamily="'DM Sans',sans-serif" fontWeight="700" fontSize="28" fill="#111">Learning</text>
            <text x="60" y="74" textAnchor="middle" dominantBaseline="middle" fontFamily="'DM Sans',sans-serif" fontWeight="400" fontSize="20" fill="#555">No learning</text>
            <text x="540" y="74" textAnchor="middle" dominantBaseline="middle" fontFamily="'DM Sans',sans-serif" fontWeight="400" fontSize="20" fill="#555">No learning</text>
          </svg>
        </div>
      </div>

      <p className="text-xs text-muted-foreground text-center tracking-wider">Hover to reveal · Click to reflect</p>

      {/* Reflect Modal */}
      <Dialog open={activeCol !== null} onOpenChange={(open) => !open && setActiveCol(null)}>
        <DialogContent className="sm:max-w-[540px]">
          {activeCol !== null && (
            <>
              <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-lg" style={{ background: COLUMNS[activeCol].color }} />
              <DialogHeader>
                <span className="inline-block text-xs font-bold tracking-widest uppercase px-2 py-0.5 rounded text-white w-fit" style={{ background: COLUMNS[activeCol].color, fontFamily: "'Bebas Neue', sans-serif" }}>
                  {COLUMNS[activeCol].label}
                </span>
                <DialogTitle style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '.05em' }}>
                  {COLUMNS[activeCol].title}
                </DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white px-2.5 py-1.5 rounded-t" style={{ background: '#d63b38' }}>
                    ● Failure
                  </label>
                  <Textarea
                    value={failure}
                    onChange={(e) => setFailure(e.target.value)}
                    placeholder="What went wrong? What mistake was made?"
                    className="rounded-t-none border-t-0 min-h-[110px]"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white px-2.5 py-1.5 rounded-t" style={{ background: '#2eb89e' }}>
                    ● Success
                  </label>
                  <Textarea
                    value={success}
                    onChange={(e) => setSuccess(e.target.value)}
                    placeholder="What worked well? What did you learn?"
                    className="rounded-t-none border-t-0 min-h-[110px]"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-2">
                <Button variant="outline" onClick={() => setActiveCol(null)}>Close</Button>
                <Button onClick={handleSave} style={{ background: COLUMNS[activeCol].btn, borderColor: 'transparent' }} className="text-white hover:opacity-90">
                  Save Notes
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
