import { useCallback, useEffect, useRef, type SyntheticEvent } from 'react';
import { PatchEvent, useFormCallbacks, type BlockProps, type PatchArg } from 'sanity';
import { Box, Button, Card, Flex, Text } from '@sanity/ui';
import { CogIcon, ThListIcon, TrashIcon } from '@sanity/icons';
import { TableEditor } from './TableInput';

/**
 * How a Table looks inside the article editor: the full table, editable in
 * place. No dialog to open and close - create it once, then type into cells.
 * "Options" opens the small dialog for the caption and header setting.
 */

interface TableValue {
  _key: string;
  rows?: { _key: string; _type: 'row'; cells?: string[] }[];
  caption?: string;
  hasHeader?: boolean;
}

// Keep keyboard/mouse events inside the table so the article editor around
// it does not treat them as its own (which would move focus or close things).
const stop = (event: SyntheticEvent) => event.stopPropagation();

export function TableBlock(props: BlockProps) {
  const { path, readOnly, onOpen, onRemove, focused, selected } = props;
  const value = props.value as unknown as TableValue;
  const { onChange } = useFormCallbacks();
  const wrapperRef = useRef<HTMLDivElement>(null);

  // The editor listens for native `beforeinput`; typing in a cell must not reach it.
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return undefined;
    const handler = (event: Event) => event.stopPropagation();
    el.addEventListener('beforeinput', handler);
    return () => el.removeEventListener('beforeinput', handler);
  }, []);

  /** Turn patches relative to `rows` into patches at this block's full path. */
  const handleChange = useCallback(
    (patch: PatchArg | PatchEvent) => {
      let event = PatchEvent.from(patch).prefixAll('rows');
      for (let i = path.length - 1; i >= 0; i--) event = event.prefixAll(path[i]);
      onChange(event);
    },
    [onChange, path],
  );

  const rowCount = value?.rows?.length ?? 0;

  return (
    <Card
      contentEditable={false}
      radius={3}
      border
      tone={focused || selected ? 'primary' : 'default'}
      marginY={2}
      style={{ userSelect: 'text' }}
    >
      <Flex align="center" gap={2} paddingX={3} paddingY={2} style={{ borderBottom: '1px solid var(--card-border-color)' }}>
        <ThListIcon />
        <Box flex={1}>
          <Text size={1} weight="semibold">
            Table{value?.caption ? ` - ${value.caption}` : ''}
          </Text>
        </Box>
        {rowCount > 0 && (
          <Button icon={CogIcon} text="Options" mode="bleed" fontSize={1} padding={2} onClick={onOpen} disabled={readOnly} />
        )}
        <Button icon={TrashIcon} mode="bleed" tone="critical" fontSize={1} padding={2} title="Remove table" onClick={onRemove} disabled={readOnly} />
      </Flex>

      <div
        ref={wrapperRef}
        onKeyDown={stop}
        onKeyUp={stop}
        onKeyPress={stop}
        onMouseDown={stop}
        onMouseUp={stop}
        onClick={stop}
        onDoubleClick={stop}
        onPaste={stop}
        onCopy={stop}
        onCut={stop}
        onDrop={stop}
        onDragStart={stop}
        onFocus={stop}
        onBlur={stop}
        onSelect={stop}
        onBeforeInput={stop}
        onInput={stop}
        style={{ padding: 12 }}
      >
        <TableEditor value={value?.rows} onChange={handleChange} readOnly={readOnly} />
      </div>
    </Card>
  );
}
