import React, { Fragment, useEffect, useMemo } from 'react';

// プライバシーポリシー・特定商取引法に基づく表記など、規約類のページの共通部品。
//   <LegalPage title="..." lang="ja|en"> … </LegalPage>  ページの枠（見出し、タブのタイトル、先頭へのスクロール）
//   <LegalMarkdown markdown={...} />                       本文（Markdown のごく一部）を表示する
//
// 本文で使える書き方：## 見出し、段落、- 箇条書き、| 表 |、**太字**、[リンク](https://...)
// 表のセルの中で改行したいときは、その行を「|」で終わらせずに次の行へ続ける（行が「|」で終わるまでが1行）。

const parseTableRow = (row) =>
  row.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());

const parseBlocks = (markdown) => {
  const lines = markdown.trim().split('\n');
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
    } else if (line.startsWith('## ')) {
      blocks.push({ type: 'h2', text: line.slice(3) });
      i += 1;
    } else if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) {
        let row = lines[i];
        i += 1;
        // セルの中の改行：行が「|」で終わるまで、次の行をつなげる
        while (!row.trimEnd().endsWith('|') && i < lines.length) {
          row += `\n${lines[i]}`;
          i += 1;
        }
        rows.push(parseTableRow(row));
      }
      // rows[1] は「| --- | --- |」の区切り行
      blocks.push({ type: 'table', head: rows[0], body: rows.slice(2) });
    } else if (line.startsWith('- ')) {
      const items = [];
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(lines[i].slice(2));
        i += 1;
      }
      blocks.push({ type: 'ul', items });
    } else {
      blocks.push({ type: 'p', text: line });
      i += 1;
    }
  }
  return blocks;
};

// **太字** と [文字](https://...) を表示する。外部リンクは新しいタブで開く。
const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g;

const renderInline = (text) => {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      out.push(<strong key={m.index} className="text-slate-900">{m[1]}</strong>);
    } else {
      out.push(
        <a
          key={m.index}
          href={m[3]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-600 underline underline-offset-2 hover:text-indigo-800 whitespace-nowrap"
        >
          {m[2]}
        </a>
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
};

// セルの中の改行は <br> にする
const renderCell = (text) =>
  text.split('\n').map((part, idx) => (
    <Fragment key={idx}>
      {idx > 0 && <br />}
      {renderInline(part.trim())}
    </Fragment>
  ));

// 列が多い表は、狭い画面では表の部分だけ横にスクロールさせる
const tableMinWidth = (columns) => {
  if (columns >= 4) return 'min-w-[36rem]';
  if (columns === 3) return 'min-w-[30rem]';
  return '';
};

const Table = ({ head, body }) => {
  // 2列の表は「左に項目、右に内容」として、左の列を見出しにする（狭い画面でも横スクロールなし）
  const keyValue = head.length === 2;
  return (
    <div
      className="my-6 overflow-x-auto rounded border border-slate-300 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
      tabIndex={0}
    >
      <table className={`w-full border-collapse text-sm leading-relaxed ${tableMinWidth(head.length)}`}>
        <thead>
          <tr>
            {head.map((cell, idx) => (
              <th
                key={idx}
                scope="col"
                className={`border-b border-slate-300 bg-slate-100 px-3 py-2 text-left align-top font-bold text-slate-900 [&:not(:first-child)]:border-l ${
                  keyValue && idx === 0 ? 'w-[38%] sm:w-52' : ''
                }`}
              >
                {renderCell(cell)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, r) => (
            <tr key={r} className="border-t border-slate-200 first:border-t-0">
              {row.map((cell, c) =>
                keyValue && c === 0 ? (
                  <th
                    key={c}
                    scope="row"
                    className="px-3 py-2 text-left align-top font-bold text-slate-800 bg-slate-50"
                  >
                    {renderCell(cell)}
                  </th>
                ) : (
                  <td key={c} className="px-3 py-2 align-top border-slate-200 [&:not(:first-child)]:border-l">
                    {renderCell(cell)}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const Block = ({ block }) => {
  switch (block.type) {
    case 'h2':
      return <LegalHeading>{block.text}</LegalHeading>;
    case 'ul':
      return (
        <ul className="list-disc pl-5 space-y-2 my-4">
          {block.items.map((item, idx) => <li key={idx}>{renderInline(item)}</li>)}
        </ul>
      );
    case 'table':
      return <Table head={block.head} body={block.body} />;
    default:
      return <p className="my-4">{renderInline(block.text)}</p>;
  }
};

export const LegalMarkdown = ({ markdown }) => {
  const blocks = useMemo(() => parseBlocks(markdown), [markdown]);
  return (
    <div>
      {blocks.map((block, idx) => <Block key={idx} block={block} />)}
    </div>
  );
};

// 規約類のページで使う見出し（本文の Markdown の「## 見出し」と同じ見た目）
export const LegalHeading = ({ children }) => (
  <h2 className="text-xl font-bold border-b pb-2 mt-14 first:mt-0 mb-4 text-slate-900">{children}</h2>
);

// subtitle：見出しの下に小さく出す一文（任意）。subtitleLang はその言語（本文と違うとき）
const LegalPage = ({ title, lang, subtitle, subtitleLang, children }) => {
  // フッターのリンクから来たときに、ページの途中から表示されないようにする
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // ブラウザのタブのタイトル。ほかのページへ移るときは元に戻す
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);

  return (
    <div className="py-16 sm:py-24 px-4 sm:px-8 max-w-4xl mx-auto min-h-[60vh]">
      <article lang={lang} className="text-slate-700 leading-loose break-words">
        <header className="mb-10 border-b border-slate-900 pb-6 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{title}</h1>
          {subtitle && (
            <p lang={subtitleLang} className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-500">
              {subtitle}
            </p>
          )}
        </header>
        {children}
      </article>
    </div>
  );
};

export default LegalPage;
