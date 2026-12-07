import { useCallback, useMemo, useRef, useState, type ClipboardEvent, type KeyboardEvent } from 'react';
import { set, unset, type ArrayOfObjectsInputProps, type PatchArg, type PatchEvent } from 'sanity';
import { Box, Button, Card, Flex, Grid, Stack, Text, TextInput, Tooltip } from '@sanity/ui';
import { AddIcon, CloseIcon, TrashIcon } from '@sanity/icons';

/**
 * Spreadsheet-style editor for the "Table" block.
 *
 * 1. Empty table: pick a size (hover the grid like in Word, or type rows and
 *    columns) and press "Create table".
 * 2. Then type straight into the cells. Tab / Enter move between cells.
 * 3. Paste from Excel or Google Sheets into any cell to fill many cells at once.
 *
 * Data shape is unchanged: rows[] { _key, _type: 'row', cells: string[] },
 * so the website renderer keeps working.
 */

interface Row {
  _key: string;
  _type: 'row';
  cells?: string[];
}

const PICKER_ROWS = 8;
const PICKER_COLS = 8;
const MAX_ROWS = 100;
const MAX_COLS = 12;

const newKey = () => Math.random().toString(36).slice(2, 12);
const makeRow = (cols: number, cells: string[] = []): Row & { cells: string[] } => ({
  _key: newKey(),
  _type: 'row',
  cells: Array.from({ length: cols }, (_, i) => cells[i] ?? ''),
});
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(n) || min));

/** Field input used inside the table's dialog. */
export function TableInput(props: ArrayOfObjectsInputProps) {
  return <TableEditor value={props.value as Row[] | undefined} onChange={props.onChange} readOnly={props.readOnly} />;
}

export interface TableEditorProps {
  value: Row[] | undefined;
  /** Receives patches relative to the `rows` array. */
  onChange: (patch: PatchArg | PatchEvent) => void;
  readOnly?: boolean;
}

export function TableEditor(props: TableEditorProps) {
  const { onChange, readOnly } = props;
  const rows = props.value ?? [];
  const rootRef = useRef<HTMLDivElement>(null);
  const colCount = useMemo(() => Math.max(0, ...rows.map((r) => r.cells?.length ?? 0)), [rows]);

  const [hover, setHover] = useState<{ r: number; c: number } | null>(null);
  const [sizeRows, setSizeRows] = useState(3);
  const [sizeCols, setSizeCols] = useState(3);

  /** Replace the whole table (structure changes). */
  const commit = useCallback(
    (next: Row[]) => onChange(next.length ? set(next) : unset()),
    [onChange],
  );

  /** All rows padded to the same number of cells. */
  const normalized = useCallback(
    (cols = colCount) => rows.map((r) => ({ ...r, cells: Array.from({ length: cols }, (_, i) => r.cells?.[i] ?? '') })),
    [rows, colCount],
  );

  const create = (r: number, c: number) => {
    commit(Array.from({ length: clamp(r, 1, MAX_ROWS) }, () => makeRow(clamp(c, 1, MAX_COLS))));
  };

  const setCell = (rowIndex: number, colIndex: number, text: string) => {
    const row = rows[rowIndex];
    if (!row) return;
    if ((row.cells?.length ?? 0) > colIndex) {
      // Small patch for typing: only this cell changes.
      onChange(set(text, [{ _key: row._key }, 'cells', colIndex]));
    } else {
      const next = normalized();
      next[rowIndex].cells[colIndex] = text;
      commit(next);
    }
  };

  const addRow = (at = rows.length) => {
    const next = normalized();
    next.splice(at, 0, makeRow(Math.max(colCount, 1)));
    commit(next);
  };

  const addColumn = (at = colCount) => {
    commit(normalized().map((r) => ({ ...r, cells: [...r.cells.slice(0, at), '', ...r.cells.slice(at)] })));
  };

  const removeRow = (index: number) => commit(normalized().filter((_, i) => i !== index));

  const removeColumn = (index: number) => {
    const next = normalized().map((r) => ({ ...r, cells: r.cells.filter((_, i) => i !== index) }));
    commit(colCount <= 1 ? [] : next);
  };

  const clearTable = () => {
    if (window.confirm('Delete the whole table? This removes all rows and columns.')) commit([]);
  };

  /** Paste a block copied from Excel / Google Sheets (tab-separated). */
  const onPaste = (rowIndex: number, colIndex: number) => (event: ClipboardEvent<HTMLInputElement>) => {
    const text = event.clipboardData.getData('text/plain');
    if (!text || (!text.includes('\t') && !text.includes('\n'))) return; // normal single-cell paste
    event.preventDefault();
    const grid = text
      .replace(/\r/g, '')
      .replace(/\n$/, '')
      .split('\n')
      .map((line) => line.split('\t'));
    const needCols = Math.min(MAX_COLS, Math.max(colCount, colIndex + Math.max(...grid.map((g) => g.length))));
    const needRows = Math.min(MAX_ROWS, Math.max(rows.length, rowIndex + grid.length));
    const next = normalized(needCols).map((r) => ({ ...r, cells: [...r.cells] }));
    while (next.length < needRows) next.push(makeRow(needCols));
    grid.forEach((line, dr) =>
      line.forEach((value, dc) => {
        const r = rowIndex + dr;
        const c = colIndex + dc;
        if (r < needRows && c < needCols) next[r].cells[c] = value.trim();
      }),
    );
    commit(next);
  };

  /** Enter moves down (adds a row at the end), like a spreadsheet. */
  const onKeyDown = (rowIndex: number, colIndex: number) => (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    const target = rowIndex + 1;
    if (target >= rows.length) addRow();
    requestAnimationFrame(() => {
      rootRef.current?.querySelector<HTMLInputElement>(`[data-cell="${target}-${colIndex}"]`)?.focus();
    });
  };

  // ---------------------------------------------------------------- empty
  if (rows.length === 0 || colCount === 0) {
    const pr = hover ? hover.r + 1 : sizeRows;
    const pc = hover ? hover.c + 1 : sizeCols;
    return (
      <Card ref={rootRef} padding={4} radius={3} border tone="transparent">
        <Stack space={4}>
          <Stack space={2}>
            <Text size={2} weight="semibold">Create a table</Text>
            <Text size={1} muted>
              Move the mouse over the boxes to choose the size, then click. Or type the number of rows and columns.
            </Text>
          </Stack>

          <Flex gap={5} wrap="wrap" align="flex-start">
            <Box>
              <div
                role="grid"
                aria-label="Choose table size"
                onMouseLeave={() => setHover(null)}
                style={{ display: 'grid', gridTemplateColumns: `repeat(${PICKER_COLS}, 22px)`, gap: 3 }}
              >
                {Array.from({ length: PICKER_ROWS * PICKER_COLS }, (_, i) => {
                  const r = Math.floor(i / PICKER_COLS);
                  const c = i % PICKER_COLS;
                  const on = r < pr && c < pc;
                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={readOnly}
                      aria-label={`${r + 1} rows by ${c + 1} columns`}
                      onMouseEnter={() => setHover({ r, c })}
                      onFocus={() => setHover({ r, c })}
                      onClick={() => create(r + 1, c + 1)}
                      style={{
                        width: 22,
                        height: 22,
                        padding: 0,
                        borderRadius: 4,
                        cursor: 'pointer',
                        border: `1px solid ${on ? '#1c8f3f' : '#c9d1d9'}`,
                        background: on ? '#d0eede' : '#fff',
                      }}
                    />
                  );
                })}
              </div>
              <Box marginTop={3}>
                <Text size={1} weight="semibold">
                  {pr} rows × {pc} columns
                </Text>
              </Box>
            </Box>

            <Stack space={3} style={{ minWidth: 200 }}>
              <Grid columns={2} gap={3}>
                <Stack space={2}>
                  <Text size={1} weight="medium">Rows</Text>
                  <TextInput
                    type="number"
                    min={1}
                    max={MAX_ROWS}
                    value={String(sizeRows)}
                    disabled={readOnly}
                    onChange={(e) => setSizeRows(clamp(Number(e.currentTarget.value), 1, MAX_ROWS))}
                  />
                </Stack>
                <Stack space={2}>
                  <Text size={1} weight="medium">Columns</Text>
                  <TextInput
                    type="number"
                    min={1}
                    max={MAX_COLS}
                    value={String(sizeCols)}
                    disabled={readOnly}
                    onChange={(e) => setSizeCols(clamp(Number(e.currentTarget.value), 1, MAX_COLS))}
                  />
                </Stack>
              </Grid>
              <Button
                icon={AddIcon}
                text={`Create ${sizeRows} × ${sizeCols} table`}
                tone="positive"
                disabled={readOnly}
                onClick={() => create(sizeRows, sizeCols)}
              />
              <Text size={1} muted>Tip: the first row becomes the table header.</Text>
            </Stack>
          </Flex>
        </Stack>
      </Card>
    );
  }

  // ---------------------------------------------------------------- editor
  const cellStyle = { padding: 2, verticalAlign: 'top' as const };
  return (
    <Stack ref={rootRef} space={3}>
      <Flex gap={2} wrap="wrap" align="center">
        <Button icon={AddIcon} text="Add row" mode="ghost" disabled={readOnly} onClick={() => addRow()} />
        <Button icon={AddIcon} text="Add column" mode="ghost" disabled={readOnly || colCount >= MAX_COLS} onClick={() => addColumn()} />
        <Box flex={1} />
        <Text size={1} muted>
          {rows.length} rows × {colCount} columns
        </Text>
        <Button icon={TrashIcon} text="Delete table" mode="bleed" tone="critical" disabled={readOnly} onClick={clearTable} />
      </Flex>

      <Card radius={2} border style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: colCount * 140 }}>
          <thead>
            <tr>
              {Array.from({ length: colCount }, (_, c) => (
                <th key={c} style={{ ...cellStyle, textAlign: 'center' }}>
                  <Flex justify="center" gap={1}>
                    <Tooltip content={<Box padding={2}><Text size={1}>Insert column left</Text></Box>} portal>
                      <Button icon={AddIcon} mode="bleed" fontSize={0} padding={1} disabled={readOnly} onClick={() => addColumn(c)} />
                    </Tooltip>
                    <Tooltip content={<Box padding={2}><Text size={1}>Delete column {c + 1}</Text></Box>} portal>
                      <Button icon={CloseIcon} mode="bleed" tone="critical" fontSize={0} padding={1} disabled={readOnly} onClick={() => removeColumn(c)} />
                    </Tooltip>
                  </Flex>
                </th>
              ))}
              <th style={{ width: 72 }} />
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={row._key} style={{ background: r === 0 ? '#eaf7ef' : r % 2 ? '#fafbfc' : '#fff' }}>
                {Array.from({ length: colCount }, (_, c) => (
                  <td key={c} style={cellStyle}>
                    <TextInput
                      data-cell={`${r}-${c}`}
                      fontSize={1}
                      padding={2}
                      value={row.cells?.[c] ?? ''}
                      placeholder={r === 0 ? `Heading ${c + 1}` : ''}
                      readOnly={readOnly}
                      weight={r === 0 ? 'semibold' : undefined}
                      onChange={(e) => setCell(r, c, e.currentTarget.value)}
                      onPaste={onPaste(r, c)}
                      onKeyDown={onKeyDown(r, c)}
                    />
                  </td>
                ))}
                <td style={{ ...cellStyle, whiteSpace: 'nowrap' }}>
                  <Flex gap={1}>
                    <Tooltip content={<Box padding={2}><Text size={1}>Insert row below</Text></Box>} portal>
                      <Button icon={AddIcon} mode="bleed" fontSize={0} padding={2} disabled={readOnly} onClick={() => addRow(r + 1)} />
                    </Tooltip>
                    <Tooltip content={<Box padding={2}><Text size={1}>Delete row {r + 1}</Text></Box>} portal>
                      <Button icon={CloseIcon} mode="bleed" tone="critical" fontSize={0} padding={2} disabled={readOnly} onClick={() => removeRow(r)} />
                    </Tooltip>
                  </Flex>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Text size={1} muted>
        Green row = table header. Press Enter to go to the next row. Paste from Excel / Google Sheets to fill many cells at once.
      </Text>
    </Stack>
  );
}
