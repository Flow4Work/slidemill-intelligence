'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useId, useState, type CSSProperties } from 'react';
import competition from '../../public/data/pm-competition.json';
import searchTrends from '../../public/data/pm-search-trends.json';

type MarkStatus = 'yes' | 'partial' | 'no';
type BenchmarkStatus = MarkStatus | 'text';
type Trends = { sourceUrl: string; periods: { prior: { start: string; end: string }; recent: { start: string; end: string } }; rows: { query: string; en: string; ko: string; prior: number; recent: number; change: number }[] };
type BenchmarkCell = { status: BenchmarkStatus; text?: string; textKo?: string; note?: string; noteKo?: string };
type Benchmark = { columns: { id: string; name: string; own?: boolean; short?: boolean }[]; rows: { id: string; label: string; labelKo: string; cells: BenchmarkCell[] }[] };
import styles from './home-product-benchmark.module.css';
import shared from './home-profit-style.module.css';

// Same mapping as the 6127 lib: a cell is yes / partial when the evidence says so, anything else reads as "no".
// text cells carry a quoted price or free-trial wording in place of the mark.
const benchmarkData: Benchmark = {
  columns: competition.benchmark.columns,
  rows: competition.benchmark.rows.map(({ id, label, labelKo, cells }) => {
    const rowCells: Record<string, { v: string; text?: string; textKo?: string; note?: string; noteKo?: string }> = cells;
    return { id, label, labelKo, cells: competition.benchmark.columns.map((column): BenchmarkCell => {
      const cell = rowCells[column.id];
      const value = cell?.v;
      const status: BenchmarkStatus = value === 'yes' || value === 'partial' || value === 'text' ? value : 'no';
      return { status, text: cell?.text, textKo: cell?.textKo, note: cell?.note, noteKo: cell?.noteKo };
    }) };
  }),
};
const indexFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
const changeFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1, signDisplay: 'exceptZero' });

function periodRange({ start, end }: { start: string; end: string }) {
  return `${start.slice(5).replace('-', '/')}–${end.slice(5).replace('-', '/')}`;
}
const marks: Record<MarkStatus, { symbol: string; en: string; ko: string }> = {
  yes: { symbol: '✓', en: 'Supported', ko: '지원' },
  partial: { symbol: '◐', en: 'Partial', ko: '일부 지원' },
  no: { symbol: '–', en: 'Unavailable', ko: '미지원' },
};

function SearchTrends({ ko, trends }: { ko: boolean; trends: Trends }) {
  const periods = [
    { key: 'prior', label: ko ? '직전 30일' : 'Prior 30d' },
    { key: 'recent', label: ko ? '최근 30일' : 'Last 30d' },
  ] as const;
  const max = Math.max(1, ...trends.rows.flatMap(({ prior, recent }) => [prior, recent]));

  return (
    <figure className={styles.trends} data-pm-search-trends>
      <figcaption className={styles.trendHeader}>
        <div className={styles.trendLegend}>
          {periods.map(({ key, label }) => (
            <span key={key} data-period={key}>
              <span className="sr-only">{label} </span>{periodRange(trends.periods[key])}
            </span>
          ))}
        </div>
        <a href={trends.sourceUrl} target="_blank" rel="noreferrer">Google Trends</a>
      </figcaption>
      <dl className={styles.trendPlot} style={{ '--trend-columns': trends.rows.length } as CSSProperties}>
        {trends.rows.map(row => (
          <div className={styles.trendGroup} key={row.query}>
            <dt>
              <span aria-hidden="true">{ko ? row.ko : row.en}</span>
              <span className="sr-only" lang="en">{row.query}</span>
            </dt>
            <dd className={styles.trendPair}>
              {periods.map(({ key, label }) => (
                <div className={styles.trendLane} key={key}>
                  <span className={styles.trendBar} data-period={key} style={{ height: `${row[key] / max * 100}%` }}>
                    <span className={styles.trendValue}>
                      <span className="sr-only">{label} </span>{indexFormat.format(row[key])}
                    </span>
                  </span>
                </div>
              ))}
            </dd>
            <dd className={styles.trendChange} data-up={row.change > 0 || undefined}>
              <span className="sr-only">{ko ? '지수 변화 ' : 'Index change '}</span>{changeFormat.format(row.change)}
            </dd>
          </div>
        ))}
      </dl>
      <p className={styles.trendUnit}>
        {ko ? '검색 관심도 지수 · 30일 평균' : 'Search interest index · 30-day average'}
      </p>
    </figure>
  );
}

function BenchmarkMatrix({ ko, data, titleId }: { ko: boolean; data: Benchmark; titleId: string }) {
  return (
    <div className={styles.benchmark} data-pm-benchmark>
      <table className={styles.table} aria-labelledby={titleId}>
        <colgroup>
          <col className={styles.featureColumn} />
          {data.columns.map(column => <col key={column.id} className={column.short ? styles.shortColumn : undefined} />)}
        </colgroup>
        <thead>
          <tr>
            <th scope="col" className={styles.feature}><span className="sr-only">{ko ? '기능' : 'Feature'}</span></th>
            {data.columns.map(column => (
              <th scope="col" key={column.id} data-own={column.own || undefined}>
                {column.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map(row => (
            <tr key={row.id}>
              <th scope="row" className={styles.feature}>{ko ? row.labelKo : row.label}</th>
              {data.columns.map((column, index) => {
                const cell = row.cells[index];
                const note = cell.note ? (ko ? cell.noteKo || cell.note : cell.note) : undefined;
                if (cell.status === 'text') {
                  return (
                    <td key={column.id} data-own={column.own || undefined} title={note}>
                      <span className={styles.mark} data-status="text">{ko ? cell.textKo || cell.text : cell.text}</span>
                    </td>
                  );
                }
                const mark = marks[cell.status];
                return (
                  <td key={column.id} data-own={column.own || undefined} title={note}>
                    <span className={styles.mark} data-status={cell.status} aria-hidden="true">{mark.symbol}</span>
                    <span className="sr-only">{ko ? mark.ko : mark.en}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className={styles.legend}>
        {Object.entries(marks).map(([status, mark]) => (
          <li key={status}>
            <span className={styles.mark} data-status={status} aria-hidden="true">{mark.symbol}</span>
            {ko ? mark.ko : mark.en}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HomeProductBenchmark({ ko }: { ko: boolean }) {
  const [showDemand, setShowDemand] = useState(false);
  const titleId = useId();
  const title = showDemand
    ? (ko ? competition.title.demand.ko : competition.title.demand.en)
    : (ko ? competition.title.benchmark.ko : competition.title.benchmark.en);

  function switchPanel() {
    setShowDemand(current => !current);
  }

  return (
    <section className={shared.pattern + ' ' + shared.kpiGoal} data-pm-competition aria-label={ko ? '경쟁 포지션' : 'Competitive position'}>
      <header className={shared.patternHead}>
        <h2 id={titleId} aria-live="polite">{title}</h2>
        <div>
          <button type="button" aria-label={ko ? '이전' : 'Previous'} onClick={switchPanel}>
            <ChevronLeft size={14} aria-hidden="true" />
          </button>
          <span>{showDemand ? 2 : 1} / 2</span>
          <button type="button" aria-label={ko ? '다음' : 'Next'} onClick={switchPanel}>
            <ChevronRight size={14} aria-hidden="true" />
          </button>
        </div>
      </header>
      <div className={styles.panels}>
        <div className={styles.panel} aria-hidden={showDemand || undefined} inert={showDemand}>
          <BenchmarkMatrix ko={ko} data={benchmarkData} titleId={titleId} />
        </div>
        <div className={styles.panel} aria-hidden={!showDemand || undefined} inert={!showDemand}>
          <SearchTrends ko={ko} trends={searchTrends} />
        </div>
      </div>
    </section>
  );
}
