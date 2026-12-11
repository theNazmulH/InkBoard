# InkBoard 2.6
Local webpage annotator for teaching. No accounts, no network.

## Install / update
Extract, open chrome://extensions, enable Developer mode, Load unpacked, pick `inkboard_personal`.
If updating, remove or reload the old version, then refresh open tabs.

## Use
- Click the extension icon or press Alt+Shift+A. Hover any button for its name.
- Drag the toolbar by its empty edges; the minimized circle can be dragged too.
- Shortcuts (Alt+Shift+): C use page, P pen, H highlighter, E eraser, N number, L laser, W whiteboard, Z undo, Y redo, X hide marks.
- Marks and board pages save automatically.

## New in 2.1
- Fading ink (Alt+Shift+F): drawn shapes vanish after 4 seconds and are not saved.
- Hold Shift while drawing for straight lines, squares and circles.
- Text: click, type, press Enter (Esc cancels).
- Move (Alt+Shift+V): drag a mark, or press Delete. Grab outline shapes by their edge.
- Sessions: save, load, rename, delete, export and import. A session holds the board pages and the current page's marks.

## New in 2.2
- Horizontal or vertical toolbar: More (⋯) > layout button.
- Text highlighter (Alt+Shift+T): select text and it is highlighted.

## New in 2.6
- Wavy arrow (key 4, Shapes menu): a squiggly ray with an arrowhead, good for sunlight, heat or sound.
- Curved arrow (key 5, Shapes menu): a tapered curve with a solid head. Drag the way you want it to bend: drag in an arc and the arrow follows that arc and side. A straight drag gives a default bow.
- Both snap to 45-degree angles while Shift is held, and can be moved and erased like other marks.
- A click without dragging no longer leaves an invisible zero-length shape.
- Text marks are now grabbed and erased by their real width.

## Keys (while InkBoard is open and you are not typing in a field)
M minimize / restore, P pen, T text highlighter, E eraser, H marker, S text note, N number, I line, A arrow, R box, O circle, V move, L laser, F fading ink, W whiteboard, X hide, Z undo, Y redo, C or Esc use page. 1 dot, 2 ring, 3 spotlight, 0 no pointer, 4 wavy arrow, 5 curved arrow, Q next color, [ ] size, J restart numbers, K clear all, G screenshot, B sessions, D toolbar layout, comma / period board pages. Alt+Shift+A opens / closes.

## Whiteboard
The pen writes smooth, variable-width ink. **U** cycles the whiteboard background between **Ruled paper** (default), **Graph paper**, and **Plain board**.

## Limits
- Marks follow page scrolling, not inner scrolling panels or layout changes.
- Drawings saved by version 1 are not loaded.
- chrome:// pages, the Web Store and the built-in PDF viewer are not supported.
