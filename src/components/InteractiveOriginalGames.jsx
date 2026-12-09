import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, RotateCcw, Lightbulb, Sparkles } from 'lucide-react';

function stripAccents(str) {
  return (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();
}

function loadSaved(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignorar si el almacenamiento está restringido
  }
}

// =============================================================================
// CRUCIGRAMA INTERACTIVO (Hoja 27 / Página 26)
// =============================================================================
const CW1_ENTRIES = [
  { num: 4, r: 0, c: 5, dr: 1, dc: 0, word: 'CURRÍCULO' },
  { num: 2, r: 3, c: 3, dr: 0, dc: 1, word: 'SCRUM' },
  { num: 3, r: 6, c: 3, dr: 0, dc: 1, word: 'SPUTNIK' },
  { num: 3, r: 6, c: 3, dr: 1, dc: 0, word: 'STEAM' },
  { num: 1, r: 8, c: 0, dr: 0, dc: 1, word: 'ARTE' },
];

function InteractiveCrossword({
  rows,
  cols,
  entries,
  cellSize,
  interactive = true,
  values,
  onChangeValues,
  checked,
}) {
  const inputRefs = useRef({});
  const [activeDir, setActiveDir] = useState('H');

  const { cellMap, numMap } = useMemo(() => {
    const cMap = new Map();
    const nMap = new Map();
    for (const ent of entries) {
      const startKey = `${ent.r}-${ent.c}`;
      if (!nMap.has(startKey)) {
        nMap.set(startKey, ent.num);
      }
      for (let i = 0; i < ent.word.length; i++) {
        const rr = ent.r + ent.dr * i;
        const cc = ent.c + ent.dc * i;
        cMap.set(`${rr}-${cc}`, {
          expected: ent.word[i],
          r: rr,
          c: cc,
        });
      }
    }
    return { cellMap: cMap, numMap: nMap };
  }, [entries]);

  const moveFocus = (r, c, dr, dc) => {
    const nextKey = `${r + dr}-${c + dc}`;
    if (cellMap.has(nextKey)) {
      inputRefs.current[nextKey]?.focus();
    }
  };

  const handleInput = (r, c, raw) => {
    if (!interactive) return;
    const ch = raw
      .slice(-1)
      .toUpperCase()
      .replace(/[^A-ZÁÉÍÓÚÜÑ]/g, '');
    const key = `${r}-${c}`;
    onChangeValues({ ...values, [key]: ch });

    if (ch) {
      const dr = activeDir === 'V' ? 1 : 0;
      const dc = activeDir === 'H' ? 1 : 0;
      if (cellMap.has(`${r + dr}-${c + dc}`)) {
        moveFocus(r, c, dr, dc);
      } else if (cellMap.has(`${r + dc}-${c + dr}`)) {
        moveFocus(r, c, dc, dr);
      }
    }
  };

  const handleKeyDown = (e, r, c) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveDir('H');
      moveFocus(r, c, 0, 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveDir('H');
      moveFocus(r, c, 0, -1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveDir('V');
      moveFocus(r, c, 1, 0);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveDir('V');
      moveFocus(r, c, -1, 0);
    } else if (e.key === 'Backspace' && !values[`${r}-${c}`]) {
      e.preventDefault();
      const dr = activeDir === 'V' ? -1 : 0;
      const dc = activeDir === 'H' ? -1 : 0;
      moveFocus(r, c, dr, dc);
    }
  };

  const handleCellFocus = (r, c) => {
    const hasH = cellMap.has(`${r}-${c + 1}`) || cellMap.has(`${r}-${c - 1}`);
    const hasV = cellMap.has(`${r + 1}-${c}`) || cellMap.has(`${r - 1}-${c}`);
    if (hasH && !hasV) setActiveDir('H');
    else if (hasV && !hasH) setActiveDir('V');
  };

  return (
    <div
      className="inline-grid"
      style={{
        gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
        gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
      }}
      role="grid"
      aria-label="Crucigrama STEAM"
    >
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const key = `${r}-${c}`;
        const cell = cellMap.get(key);
        if (!cell) return <div key={key} />;

        const num = numMap.get(key);
        const val = values[key] || '';
        const isCorrect =
          checked && val && stripAccents(val) === stripAccents(cell.expected);
        const isWrong =
          checked && val && stripAccents(val) !== stripAccents(cell.expected);

        return (
          <div
            key={key}
            className={`relative border border-stone-800 -ml-px -mt-px ${
              isCorrect ? 'bg-emerald-100' : isWrong ? 'bg-rose-100' : 'bg-white'
            }`}
            style={{ width: `${cellSize}px`, height: `${cellSize}px` }}
          >
            {num && (
              <span
                className="pointer-events-none absolute top-[1px] left-[2px] font-semibold text-stone-500 leading-none"
                style={{ fontSize: `${Math.max(6.2, cellSize * 0.28)}px` }}
              >
                {num}
              </span>
            )}
            <input
              ref={(el) => {
                inputRefs.current[key] = el;
              }}
              type="text"
              maxLength={1}
              readOnly={!interactive}
              value={val}
              onFocus={() => handleCellFocus(r, c)}
              onChange={(e) => handleInput(r, c, e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, r, c)}
              aria-label={`Crucigrama fila ${r + 1} columna ${c + 1}`}
              className="w-full h-full bg-transparent text-center font-extrabold uppercase text-stone-950 outline-none focus:bg-amber-100/80"
              style={{
                fontSize: `${Math.max(8.5, cellSize * 0.52)}px`,
                paddingTop: num ? '2px' : '0px',
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

// =============================================================================
// SOPA DE LETRAS 14x14 + SUDOKU STEAM 5x5 (Hoja 27 / Página 26)
// =============================================================================
const SOPA_GRID = [
  'SDOCURRICULORT',
  'OVMWDUSERXOURE',
  'AACABQCQMZKMQC',
  'IDRWTDRDAVIWTN',
  'RCTTMEUREQNPYO',
  'ERIIECMITTTMDL',
  'IIXECSTASRUKCO',
  'NEOBNCSUTBPNXG',
  'EGOTKCLPFISRKI',
  'GWBLIFICRSCRAA',
  'NCARMYCATIVAFM',
  'IMETSOOXSSNWSN',
  'EYBESSLEPIMTTA',
  'NOICAREPOOCXSA',
];

const SOPA_ANSWERS = [
  { label: 'STEAM', target: 'STEAM', start: [6, 8], dir: [-1, 0], len: 5 },
  { label: 'SPUTNIK', target: 'SPUTNIK', start: [8, 10], dir: [-1, 0], len: 7 },
  { label: 'CURRÍCULO', target: 'CURRICULO', start: [0, 3], dir: [0, 1], len: 9 },
  { label: 'LOMLOE', target: 'LOMLOE', start: [12, 6], dir: [-1, -1], len: 6 },
  { label: 'ARTES', target: 'ARTES', start: [2, 1], dir: [1, 1], len: 5 },
  { label: 'MATEMÁTICAS', target: 'MATEMATICAS', start: [1, 2], dir: [1, 1], len: 11 },
  { label: 'CIENCIAS', target: 'CIENCIAS', start: [4, 1], dir: [1, 1], len: 8 },
  { label: 'TECNOLOGÍA', target: 'TECNOLOGIA', start: [0, 13], dir: [1, 0], len: 10 },
  { label: 'INGENIERÍA', target: 'INGENIERIA', start: [11, 0], dir: [-1, 0], len: 10 },
  { label: 'SCRUM', target: 'SCRUM', start: [1, 6], dir: [1, 0], len: 5 },
  { label: 'SPRINTS', target: 'SPRINTS', start: [7, 6], dir: [1, 1], len: 7 },
  { label: 'ODS', target: 'ODS', start: [0, 2], dir: [0, -1], len: 3 },
  { label: 'STEM', target: 'STEM', start: [11, 4], dir: [0, -1], len: 4 },
  { label: 'COOPERACIÓ', target: 'COOPERACION', alt: 'COOPERACIO', start: [13, 10], dir: [0, -1], len: 11 },
];

// Sudoku STEAM 5x5 con los 5 colores exactos de la página 27 del PDF final
const SUDOKU_REGIONS = [
  [0, 0, 0, 1, 1],
  [0, 0, 1, 1, 1],
  [2, 2, 2, 3, 3],
  [2, 2, 4, 3, 3],
  [4, 4, 4, 4, 3],
];

const SUDOKU_SOLUTION = [
  ['S', 'T', 'E', 'A', 'M'],
  ['A', 'M', 'S', 'T', 'E'],
  ['T', 'A', 'M', 'E', 'S'],
  ['E', 'S', 'T', 'M', 'A'],
  ['M', 'E', 'A', 'S', 'T'],
];

const SUDOKU_GIVENS = new Set([
  '0-0', '0-3',
  '1-1', '1-4',
  '2-2', '2-3',
  '3-0', '3-4',
  '4-1', '4-4',
]);

const SUDOKU_COLORS = [
  '#f1b382', // Región 0: melocotón
  '#5d718c', // Región 1: azul pizarra
  '#b4f158', // Región 2: verde lima
  '#f8b34b', // Región 3: naranja cálido
  '#d63ca2', // Región 4: magenta
];

const STEAM_CYCLE = ['', 'S', 'T', 'E', 'A', 'M'];

function getLineCells(start, end) {
  if (!start || !end) return [];
  const dr = end.r - start.r;
  const dc = end.c - start.c;
  const absR = Math.abs(dr);
  const absC = Math.abs(dc);
  if (dr === 0 && dc === 0) return [start];
  if (dr !== 0 && dc !== 0 && absR !== absC) return [start];

  const steps = Math.max(absR, absC);
  const stepR = dr === 0 ? 0 : dr / absR;
  const stepC = dc === 0 ? 0 : dc / absC;
  const cells = [];
  for (let i = 0; i <= steps; i++) {
    cells.push({ r: start.r + stepR * i, c: start.c + stepC * i });
  }
  return cells;
}

export function InteractiveActivitiesPage({ page, interactive = true }) {
  // 1. Crucigrama (guardado automáticamente en localStorage)
  const [cwValues, setCwValues] = useState(() => loadSaved('gaceta_cw1', {}));
  const [cwChecked, setCwChecked] = useState(false);

  useEffect(() => {
    if (interactive) saveState('gaceta_cw1', cwValues);
  }, [cwValues, interactive]);

  // 2. Sopa de letras (guardado automáticamente)
  const [foundList, setFoundList] = useState(() => loadSaved('gaceta_sopa_words', []));
  const foundWords = useMemo(() => new Set(foundList), [foundList]);
  const foundCells = useMemo(() => {
    const cells = new Set();
    for (const ans of SOPA_ANSWERS) {
      if (foundWords.has(ans.label)) {
        for (let i = 0; i < ans.len; i++) {
          cells.add(`${ans.start[0] + ans.dir[0] * i}-${ans.start[1] + ans.dir[1] * i}`);
        }
      }
    }
    return cells;
  }, [foundWords]);

  useEffect(() => {
    if (interactive) saveState('gaceta_sopa_words', foundList);
  }, [foundList, interactive]);

  const [dragStart, setDragStart] = useState(null);
  const [dragEnd, setDragEnd] = useState(null);
  const [hintCell, setHintCell] = useState(null);
  const isPointerDownRef = useRef(false);

  // 3. Sudoku STEAM 5x5 (guardado automáticamente)
  const [sudokuVals, setSudokuVals] = useState(() => loadSaved('gaceta_sudoku', {}));
  const [sudokuChecked, setSudokuChecked] = useState(false);

  useEffect(() => {
    if (interactive) saveState('gaceta_sudoku', sudokuVals);
  }, [sudokuVals, interactive]);

  const previewCells = useMemo(() => {
    const set = new Set();
    for (const c of getLineCells(dragStart, dragEnd)) {
      set.add(`${c.r}-${c.c}`);
    }
    return set;
  }, [dragStart, dragEnd]);

  const tryCommitSelection = (start, end) => {
    const cells = getLineCells(start, end);
    if (cells.length < 3) return false;
    const forward = cells.map((c) => SOPA_GRID[c.r][c.c]).join('');
    const backward = forward.split('').reverse().join('');

    const matched = SOPA_ANSWERS.find(
      (ans) =>
        !foundWords.has(ans.label) &&
        (forward === ans.target ||
          backward === ans.target ||
          (ans.alt && (forward === ans.alt || backward === ans.alt))),
    );

    if (matched) {
      setFoundList((prev) => (prev.includes(matched.label) ? prev : [...prev, matched.label]));
      setHintCell(null);
      return true;
    }
    return false;
  };

  const handleCellDown = (r, c) => {
    if (!interactive) return;
    if (dragStart && (dragStart.r !== r || dragStart.c !== c) && !isPointerDownRef.current) {
      const ok = tryCommitSelection(dragStart, { r, c });
      setDragStart(null);
      setDragEnd(null);
      if (ok) return;
    }
    isPointerDownRef.current = true;
    setDragStart({ r, c });
    setDragEnd({ r, c });
  };

  const handleCellEnter = (r, c) => {
    if (!interactive || !isPointerDownRef.current || !dragStart) return;
    setDragEnd({ r, c });
  };

  const handleGridUp = () => {
    if (!interactive || !isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    if (dragStart && dragEnd && (dragStart.r !== dragEnd.r || dragStart.c !== dragEnd.c)) {
      tryCommitSelection(dragStart, dragEnd);
      setDragStart(null);
      setDragEnd(null);
    }
  };

  const triggerHint = () => {
    const remaining = SOPA_ANSWERS.find((a) => !foundWords.has(a.label));
    if (!remaining) return;
    setHintCell(`${remaining.start[0]}-${remaining.start[1]}`);
  };

  const cycleSudoku = (r, c) => {
    if (!interactive) return;
    const key = `${r}-${c}`;
    if (SUDOKU_GIVENS.has(key)) return;
    setSudokuChecked(false);
    setSudokuVals((prev) => {
      const cur = prev[key] || '';
      const nextIdx = (STEAM_CYCLE.indexOf(cur) + 1) % STEAM_CYCLE.length;
      return { ...prev, [key]: STEAM_CYCLE[nextIdx] };
    });
  };

  const handleSudokuKey = (e, r, c) => {
    if (!interactive) return;
    const key = `${r}-${c}`;
    if (SUDOKU_GIVENS.has(key)) return;
    const ch = e.key.toUpperCase();
    if (['S', 'T', 'E', 'A', 'M'].includes(ch)) {
      e.preventDefault();
      setSudokuChecked(false);
      setSudokuVals((prev) => ({ ...prev, [key]: ch }));
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault();
      setSudokuChecked(false);
      setSudokuVals((prev) => ({ ...prev, [key]: '' }));
    }
  };

  return (
    <div
      className="h-full flex flex-col justify-center gap-[18px]"
      onPointerUp={handleGridUp}
    >
      {/* BLOQUE SUPERIOR: CRUCIGRAMA INTERACTIVO */}
      <section className="rounded-[4px] border-[1.5px] border-dashed border-stone-800 bg-[#f6f4ec] px-[15px] py-[13px] grid grid-cols-[1fr_232px] gap-[14px] items-center">
        <div className="flex flex-col justify-center space-y-[9px] text-[9.6px] leading-[1.36] text-stone-900">
          <div>
            <h2 className="font-extrabold text-[10px] uppercase tracking-wide mb-[3px] text-stone-950">
              VERTICALES
            </h2>
            <div className="space-y-[3px]">
              {page.verticales.map((v, i) => (
                <p key={i}>{v}</p>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-[8px] py-[1px] opacity-75">
            <div className="h-px flex-1 bg-stone-700" />
            <span className="text-[9px] text-stone-800">✦</span>
            <div className="h-px flex-1 bg-stone-700" />
          </div>

          <div>
            <h2 className="font-extrabold text-[10px] uppercase tracking-wide mb-[3px] text-stone-950">
              HORIZONTALES
            </h2>
            <div className="space-y-[3px]">
              {page.horizontales.map((h, i) => (
                <p key={i}>{h}</p>
              ))}
            </div>
          </div>

          {interactive && (
            <div className="flex items-center gap-[5px] pt-[3px] print:hidden">
              <button
                type="button"
                onClick={() => setCwChecked(true)}
                className="inline-flex items-center gap-1 px-[7px] py-[3px] rounded bg-stone-800 text-white text-[8.2px] font-semibold hover:bg-stone-700 cursor-pointer"
              >
                <Check className="w-[10px] h-[10px]" />
                Comprobar
              </button>
              <button
                type="button"
                onClick={() => {
                  setCwValues({});
                  setCwChecked(false);
                }}
                className="inline-flex items-center gap-1 px-[6px] py-[3px] rounded border border-stone-300 bg-white text-stone-700 text-[8.2px] font-medium hover:bg-stone-100 cursor-pointer"
              >
                <RotateCcw className="w-[9.5px] h-[9.5px]" />
                Limpiar
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-center">
          <InteractiveCrossword
            rows={11}
            cols={10}
            entries={CW1_ENTRIES}
            cellSize={22.5}
            interactive={interactive}
            values={cwValues}
            onChangeValues={(v) => {
              setCwChecked(false);
              setCwValues(v);
            }}
            checked={cwChecked}
          />
        </div>
      </section>

      {/* BLOQUE INFERIOR: PALABRAS + SOPA DE LETRAS 14x14 + SUDOKU STEAM 5x5 */}
      <section className="grid grid-cols-[96px_1fr_166px] gap-[8px] items-stretch">
        {/* Lista de palabras */}
        <div className="rounded-[3px] border border-dashed border-stone-700 bg-[#f6f4ec] px-[6px] py-[8px] flex flex-col justify-between items-center text-center">
          {interactive && (
            <span className="text-[7.2px] font-bold uppercase tracking-wide text-stone-600 print:hidden">
              {foundWords.size}/{SOPA_ANSWERS.length}
            </span>
          )}
          <div className="flex flex-col items-center space-y-[2.2px] my-auto">
            {page.words.map((w, i) => {
              const isFound = foundWords.has(w);
              return (
                <span
                  key={i}
                  className={`text-[8.8px] font-medium tracking-[0.02em] leading-[1.28] transition-all ${
                    isFound
                      ? 'line-through text-emerald-700 font-semibold opacity-75'
                      : 'text-stone-900'
                  }`}
                >
                  {w}
                </span>
              );
            })}
          </div>
          {interactive && (
            <div className="flex items-center gap-[3px] pt-[4px] print:hidden">
              <button
                type="button"
                onClick={triggerHint}
                disabled={foundWords.size === SOPA_ANSWERS.length}
                title="Pista de la siguiente palabra"
                className="inline-flex items-center gap-0.5 px-[5px] py-[2px] rounded border border-amber-500/60 bg-amber-50 text-amber-900 text-[7.2px] font-semibold hover:bg-amber-100 disabled:opacity-40 cursor-pointer"
              >
                <Lightbulb className="w-[8.5px] h-[8.5px]" />
                Pista
              </button>
              <button
                type="button"
                onClick={() => {
                  setFoundList([]);
                  setDragStart(null);
                  setDragEnd(null);
                  setHintCell(null);
                }}
                title="Reiniciar sopa"
                className="p-[2px] rounded border border-stone-300 bg-white text-stone-600 hover:bg-stone-100 cursor-pointer"
              >
                <RotateCcw className="w-[8.5px] h-[8.5px]" />
              </button>
            </div>
          )}
        </div>

        {/* Sopa de letras interactiva 14x14 */}
        <div className="rounded-[3px] border border-stone-300 bg-white px-[5px] py-[7px] flex flex-col items-center justify-center shadow-[0_1px_4px_rgba(0,0,0,0.05)] select-none">
          <div
            className="grid border border-stone-300"
            style={{
              gridTemplateColumns: 'repeat(14, 15.6px)',
              gridTemplateRows: 'repeat(14, 15.6px)',
            }}
            onPointerLeave={() => {
              if (isPointerDownRef.current) {
                isPointerDownRef.current = false;
                setDragStart(null);
                setDragEnd(null);
              }
            }}
          >
            {SOPA_GRID.map((rowStr, r) =>
              rowStr.split('').map((letter, c) => {
                const key = `${r}-${c}`;
                const isFound = foundCells.has(key);
                const isPreview = previewCells.has(key);
                const isHint = hintCell === key;

                return (
                  <button
                    key={key}
                    type="button"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      handleCellDown(r, c);
                    }}
                    onPointerEnter={() => handleCellEnter(r, c)}
                    className={`w-[15.6px] h-[15.6px] border border-stone-200/80 flex items-center justify-center text-[7.8px] font-bold transition-colors ${
                      interactive ? 'cursor-pointer' : 'cursor-default'
                    } ${
                      isPreview
                        ? 'bg-amber-300 text-stone-950'
                        : isFound
                          ? 'bg-yellow-300/85 text-stone-950'
                          : isHint
                            ? 'bg-amber-200 ring-1 ring-inset ring-amber-600 text-amber-950 animate-pulse'
                            : 'bg-white text-stone-900 hover:bg-stone-100'
                    }`}
                  >
                    {letter}
                  </button>
                );
              }),
            )}
          </div>
          {interactive && (
            <p className="mt-[5px] text-[6.8px] text-stone-500 text-center leading-tight print:hidden">
              Arrastra (o clic inicio y fin) para marcar
            </p>
          )}
        </div>

        {/* Sudoku STEAM 5x5 interactivo (exacto al PDF final) */}
        <div className="rounded-[3px] border-[1.5px] border-dashed border-stone-800 bg-[#f6f4ec] px-[8px] py-[8px] flex flex-col items-center justify-between">
          <h2 className="text-center font-extrabold text-[14px] leading-[1.12] text-stone-950">
            Sudoku
            <br />
            STEAM
          </h2>

          <div className="grid grid-cols-5 border-[1.5px] border-stone-900 overflow-hidden my-auto">
            {SUDOKU_SOLUTION.map((row, r) =>
              row.map((correctCh, c) => {
                const key = `${r}-${c}`;
                const isGiven = SUDOKU_GIVENS.has(key);
                const val = isGiven ? correctCh : sudokuVals[key] || '';
                const reg = SUDOKU_REGIONS[r][c];
                const isWrong = sudokuChecked && !isGiven && val && val !== correctCh;
                const isOk = sudokuChecked && !isGiven && val === correctCh;

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => cycleSudoku(r, c)}
                    onKeyDown={(e) => handleSudokuKey(e, r, c)}
                    title={isGiven ? 'Casilla fija' : 'Haz clic o escribe S, T, E, A, M'}
                    style={{
                      backgroundColor: isWrong
                        ? '#fecdd3'
                        : isOk
                          ? '#bbf7d0'
                          : SUDOKU_COLORS[reg],
                    }}
                    className={`w-[27.5px] h-[27.5px] border border-stone-900/85 flex items-center justify-center text-[11px] transition-all ${
                      isGiven
                        ? 'font-extrabold text-stone-950 cursor-default'
                        : 'font-bold text-stone-900 hover:brightness-105 cursor-pointer focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white'
                    }`}
                  >
                    {val}
                  </button>
                );
              }),
            )}
          </div>

          {interactive && (
            <div className="flex items-center gap-[4px] pt-[4px] print:hidden">
              <button
                type="button"
                onClick={() => setSudokuChecked(true)}
                className="inline-flex items-center gap-0.5 px-[6px] py-[2.5px] rounded bg-stone-800 text-white text-[7.4px] font-semibold hover:bg-stone-700 cursor-pointer"
              >
                <Check className="w-[8.5px] h-[8.5px]" />
                Comprobar
              </button>
              <button
                type="button"
                onClick={() => {
                  setSudokuVals({});
                  setSudokuChecked(false);
                }}
                title="Limpiar Sudoku"
                className="p-[2.5px] rounded border border-stone-300 bg-white text-stone-600 hover:bg-stone-100 cursor-pointer"
              >
                <RotateCcw className="w-[8.5px] h-[8.5px]" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

// =============================================================================
// HOJA 28 (Página 27) — TEST «¿QUÉ LETRA STEAM ERES?» (CON OPCIONES REALES a-e)
// =============================================================================
const RESULT_BANDS = [
  { max: 14, label: 'E · Engineering' },
  { max: 19, label: 'S · Science' },
  { max: 24, label: 'M · Mathematics' },
  { max: 29, label: 'T · Technology' },
  { max: 99, label: 'A · Arts' },
];

export function InteractiveQuizPage({ page, interactive = true }) {
  // Guarda índice de opción elegida por pregunta (0..4)
  const [answers, setAnswers] = useState(() => loadSaved('gaceta_quiz_v2', {}));

  useEffect(() => {
    if (interactive) saveState('gaceta_quiz_v2', answers);
  }, [answers, interactive]);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === page.questions.length;

  const totalScore = page.questions.reduce((sum, q, qIdx) => {
    const optIdx = answers[qIdx];
    if (optIdx === undefined) return sum;
    return sum + (q.options[optIdx]?.pts || 0);
  }, 0);

  const winningIdx = allAnswered
    ? RESULT_BANDS.findIndex((b) => totalScore <= b.max)
    : -1;

  return (
    <div className="h-full flex flex-col justify-center">
      <h1 className="text-center font-extrabold text-[19.5px] leading-[1.18] text-stone-950 mb-[10px]">
        {page.title}
      </h1>

      <div className="flex-1 rounded-[4px] border-[1.5px] border-dashed border-stone-800 bg-[#f8f6ef] px-[16px] py-[11px] flex flex-col justify-between min-h-0">
        {/* Las 4 preguntas con sus opciones reales clicables */}
        <div className="space-y-[7.5px]">
          {page.questions.map((q, qIdx) => (
            <div key={qIdx} className="space-y-[2px]">
              <p className="text-[9.2px] font-bold leading-[1.3] text-stone-950">{q.stem}</p>
              <div className="pl-[8px] space-y-[1.5px]">
                {q.options.map((opt, optIdx) => {
                  const selected = answers[qIdx] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => {
                        if (!interactive) return;
                        setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
                      }}
                      className={`w-full text-left flex items-baseline gap-[4px] px-[5px] py-[1.2px] rounded-[3px] text-[8.7px] leading-[1.28] transition-colors ${
                        interactive ? 'cursor-pointer' : 'cursor-default'
                      } ${
                        selected
                          ? 'bg-amber-200/80 text-stone-950 ring-1 ring-amber-700/50'
                          : interactive
                            ? 'text-stone-900 hover:bg-stone-200/70'
                            : 'text-stone-900'
                      }`}
                    >
                      <span className="shrink-0">{opt.letter}</span>
                      <span>
                        {opt.text}{' '}
                        <strong className="font-bold italic text-stone-950">
                          {opt.ptsLabel}
                        </strong>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bloque RESULTADOS */}
        <div className="pt-[8px] mt-[6px] border-t border-dashed border-stone-400/80 space-y-[5.5px]">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-extrabold italic text-[9.5px] uppercase tracking-wide text-stone-950">
              RESULTADOS
            </h2>
            {interactive && answeredCount > 0 && (
              <div className="flex items-center gap-[5px] print:hidden">
                <span className="inline-flex items-center gap-1 px-[7px] py-[1.5px] rounded-full bg-amber-100 border border-amber-500/60 text-[8px] font-bold text-amber-950 tabular-nums">
                  {allAnswered && <Sparkles className="w-[9px] h-[9px] text-amber-700" />}
                  {allAnswered
                    ? `Total: ${totalScore} pts · ${RESULT_BANDS[winningIdx]?.label || ''}`
                    : `${answeredCount}/${page.questions.length} · ${totalScore} pts`}
                </span>
                <button
                  type="button"
                  onClick={() => setAnswers({})}
                  title="Reiniciar test"
                  className="p-[2px] rounded border border-stone-300 bg-white text-stone-600 hover:bg-stone-100 cursor-pointer"
                >
                  <RotateCcw className="w-[8.5px] h-[8.5px]" />
                </button>
              </div>
            )}
          </div>

          {page.results.map((r, i) => {
            const isWinner = i === winningIdx;
            return (
              <p
                key={i}
                className={`text-[8.55px] leading-[1.32] text-justify rounded-[3px] transition-all ${
                  isWinner
                    ? 'bg-amber-200/75 border border-amber-700/60 px-[6px] py-[3.5px] text-stone-950 font-medium'
                    : allAnswered
                      ? 'text-stone-500'
                      : 'text-stone-900'
                }`}
              >
                {r}
              </p>
            );
          })}
        </div>
      </div>
    </div>
  );
}
