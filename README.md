# InkBoard 2.8
Local webpage annotator for teaching. No accounts, no network.

## Install / update
1. Extract this archive into a folder (for example `inkboard_personal`).
2. Add your local font files inside `fonts/` (`Caveat-Bold.ttf` and `HindSiliguri-Bold.ttf`, or update the filenames in `content.js`).
3. Open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select the folder.
4. If updating, reload the extension and refresh open tabs.

## Use
- Click the extension icon or press `Alt+Shift+A`. Hover any button for its name.
- Drag the toolbar by its empty edges; the minimized circle can be dragged too.
- Marks and board pages save automatically.

## Features
- **Dynamic Shapes Button:** Displays a square-and-circle mark when no shape is active, shows the active shape icon while drawing (`line`, `arrow`, `wavy`, `curve`, `rect`, `ellipse`), and resets when switching to another tool.
- **Minimal Text Notes (`S`):** Click anywhere to place a clean blinking cursor without a box or placeholder text. Notes start at 28 px, styled with handwriting and Bangla font fallbacks.
- **Whiteboard (`W`):** Press `U` (or open **More → Board page style**) to cycle between **Ruled paper** (default), **Graph paper**, and **Plain board**.
- **Fading ink (`F`):** Drawn shapes vanish after 4 seconds and are not saved.
- **Move (`V`):** Drag a mark, or press `Delete` / `Backspace` to remove it.
- **Sessions (`B`):** Save, load, rename, delete, export, and import sessions.

## Keys (while InkBoard is open and you are not typing in a field)
`M` minimize / restore, `P` pen, `T` text highlighter, `E` eraser, `H` marker, `S` text note, `N` number, `I` line, `A` arrow, `R` box, `O` circle, `V` move, `L` laser, `F` fading ink, `W` whiteboard, `U` cycle board page style, `X` hide, `Z` undo, `Y` redo, `C` or `Esc` use page. `1` dot, `2` ring, `3` spotlight, `0` no pointer, `4` wavy arrow, `5` curved arrow, `Q` next color, `[` `]` size, `J` restart numbers, `K` clear all, `G` screenshot, `B` sessions, `D` toolbar layout, `,` / `.` board pages. `Alt+Shift+A` opens / closes.
