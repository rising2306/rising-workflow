# Changelog

All notable changes to Rising Workflow. Versions follow `version.json`; the **Update** button in Rising Tools offers a new version to everyone once `version` there is raised.

---

## 1.0.44 – No more empty folders

**Fixed**
- Opening the panel no longer creates `Documents/Rising Workflow/Scripts`; it is made when you add a script or open the Scripts folder.
- Add Solid, Export PNG, Export GIF and Depth Map no longer create `Rising Export` / `Rising Depth` just by opening their dialog. Exports now suggest the project's folder (Desktop when unsaved); `Rising Depth` is made only when maps are written and removed if you cancel.
- Cancelling Depth Map now really deletes its unfinished files.

---

## 1.0.43 – Collect Colors in All Precomps

**Added**
- **Collect Colors in All Precomps**: with the main comp open, one click links the colors of every layer and every nested precomp to one controller. Locked layers are included; plain solids get a Fill effect.

**Changed**
- Collect Colors lists the most used colors first.

---

## 1.0.42 – Collect Colors fixed

**Fixed**
- **Collect Colors** stopped halfway on layers with hidden colors (layer styles that are off), linking only part of the colors.

**Added**
- Collect Colors also links the fill color of text layers (single-color text, JavaScript expression engine).

---

## 1.0.41 – Add row order

**Changed**
- Add row: Solid, Shape, Text, Null, Adj, Cam, Light.

---

## 1.0.40 – Shape to Path

**Added**
- **Shape to Path**: converts every rectangle, ellipse, polygon and star of the selected shape layers to a Bezier path, in one click. Order, name, start point and direction are kept, so Trim Paths look the same. Animated shapes are skipped.

---

## 1.0.39 – Key All Paths

**Added**
- **Key All Paths**: adds a keyframe at the playhead to every shape path and mask path of the selected layers, in one click.

---

## 1.0.38 – One button per loop type

**Added**
- **Loop Cycle / Ping-pong / Offset / Continue**: each loopOut type has its own button, no modifier keys to remember. Key Looper still works as before.

---

## 1.0.37 – Add at the current frame

**Changed**
- Add **Null / Text / Shape**: the new layer starts at the current frame and runs to the end of the comp. Solid, Adjustment, Camera and Light are unchanged.

---

## 1.0.36 – The graph always applies

**Removed**
- Graph Editor: the **Auto** button (the curve is now always applied to the selected keys on release) and the **Link** button (hold Alt for a symmetric curve).

---

## 1.0.35 – Shorter graph toolbar

**Removed**
- Graph Editor: the **Apply / In / Out** buttons. **Auto** applies the curve on release; to put the same curve on other keys, press Enter in the curve field (Auto on) or in the graph.

---

## 1.0.34 – Depth Map without workers

**Fixed**
- Reloading or closing the panel after a Depth Map still crashed it once. The model now runs on the panel's own thread, with no Web Worker. The panel pauses while a frame is computed, videos take longer, and less memory is kept.

---

## 1.0.33 – Depth Map keeps the panel open

**Fixed**
- **Depth Map** crashed the panel right after a video was imported, and on Cancel: stopping a Web Worker crashes AE 2027's embedded browser. Workers are now kept and used again by the next run, which also starts faster.

---

## 1.0.32 – Export GIF works on After Effects 2027

**Fixed**
- **Export GIF** crashed the panel after rendering, before a file was written: stopping the encoder's Web Worker crashes AE 2027's embedded browser. Encoding now runs in the panel in small slices; the panel keeps responding and Cancel works.
- **Export GIF / PNG** came out half or quarter size when the comp was previewed at Half / Quarter. They now render at full resolution, then restore the preview setting.
- The work area is read again when the export starts, and switching comps during an export no longer mixes their frames.
- FPS is limited to 50: GIF cannot play faster, so 60 played too slowly.
- Cancel removes its temporary folder.

---

## 1.0.31 – Yellow nulls

**Changed**
- Add Null, Parent to Null and Null for Each Layer give the null a yellow label, so it stands apart from text layers.

---

## 1.0.30 – Headings

**Added**
- New item type **Heading**: small text with a line above a row of tools. Right-click it > Edit to rename.

---

## 1.0.29 – Highlighted tools

**Added**
- Right-click a tool > **Highlight**: the tile is filled with color and its label is larger, for the tools used all day.
- **Null for Each Layer**: one null per selected layer (same as Shift + Parent to Null).

---

## 1.0.28 – Smoother graph

**Fixed**
- Graph Editor, Speed view: the curve glides to the pointer, so coarse mouse events and the step at the middle strip no longer show as jumps. The peak keeps its height (it shook while dragging) and high peaks are no longer cut flat.
- The help line under the panel no longer changes during a drag.

**Added**
- `MMW.callOpts`: a script can read Alt / Shift / Ctrl of the click that started it.

---

## 1.0.27 – Undo in scripts

**Added**
- `MMW.inUndo` tells a script that the tool already opened an undo group. A second group inside it made After Effects merge several runs into one undo step.

---

## 1.0.26 – Cleaner graph

**Changed**
- Graph Editor: the dashed copy of the old curve is no longer shown while dragging.

---

## 1.0.25 – First drag on the graph

**Fixed**
- Graph Editor: the first drag after working in another AE panel no longer stops at the press.

---

## 1.0.24 – Speed graph drags like Motion

**Changed**
- Graph Editor, Speed view: click or drag anywhere and the curve follows the pointer's position, like Motion's graph. Left half: across = Out, down = In; right half mirrored; the middle strip sets both.

---

## 1.0.23 – Graph Editor with Snap off

**Fixed**
- Snap off: tools under the Graph Editor move with its height when the panel is resized, instead of being covered by it.

---

## 1.0.22 – Subtitle icon

**Added**
- New icon for items: subtitle.

---

## 1.0.21 – Fade, glow and trim icons

**Added**
- New icons for items: fade in, fade out, glow, trim forward, trim backward.

---

## 1.0.20 – Scale icons

**Added**
- New icons for items: scale up, scale bounce, scale down.

---

## 1.0.19 – Item icons

**Added**
- An item of a panel can carry its own icon (`icon` in the settings); new arrow icons: up, down, left, right.

---

## 1.0.18 – Tool menus

**Added**
- **Tool Menu**: one cell of a panel that opens a group of tools. Right-click a tool ▸ *Move into menu*, or drop it on a menu while editing. Right-click a tool inside a menu to edit, move, take it out or delete it. Deleting a menu keeps its tools in the panel.
- Layout presets and the search in the main panel include the tools inside menus.

---

## 1.0.17 – Rising Workflow

**Changed**
- The extension is now called **Rising Workflow**: panel names, menus, dialogs, output folders and generated expressions.
- Rising Tools: the Contact links are gone; the top row shows the version and the Update button.
- Kept as they were, so nothing is lost: the extension IDs (saved workspaces), the settings folder, and the old tags in projects made before the rename.

---

## 1.0.16 – Text Box settings

**Added**
- **Text Box Generator**: the box has a full set of controls in its Effect Controls.

  | Group | Controls |
  |---|---|
  | **Shape** | Shape Type (Rectangle / Pill), Roundness |
  | **Size** | Lock Size + Sample Time: the box keeps the size the text has at that time, for typewriter or animated text |
  | **Fill** | Enable Fill, Fill Color, Fill Opacity |
  | **Stroke** | Enable Stroke, Stroke Color, Stroke Width, Stroke Distance (space between the box and the stroke), Stroke Opacity, Dash / Gap (Dash 0 = solid line) |
  | **Margins** | Margin Left / Right / Top / Bottom |
  | **Transform** | Uniform Scale %, Scale X / Y %, Anchor X / Y % (the point the box scales from, in % of the box), Offset X / Y % (of the box size), Skew |

- **Boxes made before**: select them and run the tool. They get the new controls, and their Padding X / Y become the margins; the fill color is kept.

## 1.0.15 – Text Box parented to its text

**Changed**
- **Text Box Generator** parents the box to its text, like MoBar. The box moves, scales and rotates with the text.
- **Ctrl+D on both layers**: After Effects parents the new box to the new text. The new box reads its size from its own parent, so editing text 2 resizes box 2.
- **Fallbacks**: without a text parent, the box follows the text layer right above it, then the text's name.
- **Older boxes**: select them and run the tool. Each is parented to the text above it and relinked.

## 1.0.14 – Text Box stays linked after duplicating

**Fixed**
- **Text Box Generator**: after duplicating the text and its box (Ctrl+D), the new box still followed the original text, because it found the text by name.
  - The box now follows the **text layer right above it**, so a duplicated pair stays linked.
  - The text's name is only used when the layer above is not a text layer.
- **Older boxes**: select them and run Text Box Generator again. They are relinked to the text layer above them, and no new box is made.

## 1.0.13 – Add a script by pasting its code

**Added**
- **New script from code**: paste a script, give it a name, and it becomes a tool in **Scripts**. Open it with the **+** button in the Scripts header or from the main menu.
  - It is saved as a `.jsx` in `Documents/Rising Workflow/Scripts` (UTF-8, so Vietnamese comments are fine).
  - Like any script there, it can be starred, searched and added to your panels.
  - **Right-click** a pasted script in Scripts to **Edit code…** (rename it too) or **Delete script**.
- The *Scriptlet* item type (Add New Item) is still there for short snippets that live only inside one panel.

## 1.0.12 – Stagger keeps all keys selected

**Fixed**
- **Stagger** on keys spread over several layers or properties left only some of them selected; for example 4 keys on 2 layers came back with 2 selected. Moving keys on one property can drop the key selection on the others, so Stagger now selects every moved key again at the end.

## 1.0.11 – Snap on / off when editing a layout

**Added**
- **Editing Rising Tools** (or any user panel in Layout view) has a **Snap** button next to the Edit button.
  - **Snap on** (default): tools pack together. Dropping one on another moves it before that one, as before.
  - **Snap off**: every tool keeps its own place on the grid. Drag it onto any empty cells and it stays there, gaps included. A dashed box shows where it will land; cells that are already taken are refused.
- Turning Snap off keeps the layout as it is on screen. Turning it back on packs the tools in their on-screen order.
- New items added while Snap is off take the first free cell.

## 1.0.10 – Decompose keeps the layers in place

**Fixed**
- **Decompose** (1.0.8) moved the layers when it put the control null in the middle of the comp. In After Effects scripting, *setParentWithJump* keeps a layer's values, so the layer moves on screen, and *parent* keeps it in place; 1.0.8 used them the wrong way round.
- The layers now stay exactly where they were seen, and the null sits in the middle of the comp.

## 1.0.9 – Keyframes stay selected

**Fixed**
- **Stagger** (and every tool that moves keyframes: align keys, offset keys…) left the moved keyframes unselected. They now stay selected, so you can click Stagger again or keep working on them.

## 1.0.8 – Decompose null in the middle of the comp

**Changed**
- **Decompose**: the control null (*UnPreComp - …*) is now placed in the **middle of the comp**, above the decomposed layers.
- The layers also land exactly where they were seen. A precomp layer that was moved, scaled or rotated used to drop its layers at the precomp's own coordinates.

## 1.0.7 – Add Solid with its own Solid Settings

**Fixed**
- **Add > Solid** created a solid in the Project panel only: not in the comp, and not at the comp size. While a Rising panel has the focus, After Effects runs *Layer > New > Solid* for the Project panel.
- Clicking **Solid** now opens the plugin's own **Solid Settings**. The solid is added to the active comp, at its center and above the selected layer.
  - **Name**.
  - **Width / Height**: the comp size by default, plus a *Make Comp Size* button.
  - **Color**: a color picker plus a hex field. The last color is remembered.
  - **Enter** or **OK** creates the solid.
  - **Alt** still adds an instant comp-size solid in the last color.
- Solids left in the Project panel by 1.0.4–1.0.6 can be deleted (*File > Dependencies > Remove Unused Footage*).

## 1.0.6 – Add Solid fixed

**Fixed**
- **Add > Solid**: the Solid Settings dialog opened, but the solid could get lost after OK.
  - The command ran inside the plugin's own undo group; it now runs on its own, exactly like *Layer > New > Solid*, with its own *New Solid* undo step.
  - **Alt** still adds an instant solid in the last color.

## 1.0.5 – The main panel no longer opens by itself

**Changed**
- **Rising Tools** no longer opens the main **Rising Workflow** panel when After Effects starts. Open the main panel from `Window > Extensions > Rising Workflow` when you need it.
- Opening the main panel still opens Rising Tools. A setting turns this off.
- After Effects reopens a panel that was open when you quit. Close the main panel once and it stays closed.

## 1.0.4 – Add Solid message

**Fixed**
- **Add > Solid** said *Cancelled* after you clicked OK in Solid Settings, although the solid was created. After Effects can return from the command before the dialog closes. The message no longer guesses: it shows the new solid's name, or *Solid Settings*.

## 1.0.3 – Area Effector guide stays folded

**Changed**
- **Area Effector tools**: the dashed field guide layer (*Area Effector Field*) used to open up in the timeline with all its contents (paths, strokes, dashes) every time a tool was applied.
  - It is now created folded: scripts cannot fold a layer they just built, so a folded copy replaces it.
  - The guide is not left selected.

## 1.0.2 – Stagger offsets keyframes

**Added**
- **Stagger** (Num / Step + align / down / up / random) now staggers **selected keyframes** as well as layers.
  - **Keys on several layers**: each layer's keys move as a group, Num frames apart. Spacing inside a layer is kept.
  - **Keys on several properties of one layer**: each property moves Num frames after the previous one, top to bottom.
  - **Several keys of one property**: the keys spread out, each one Num frames more than the one before.
  - **Align** moves the selected keys to the playhead, keeping their spacing.
  - Up / Random change the order. Step groups units together, as with layers. Clicking again adds more offset.
  - With no keyframes selected, Stagger offsets layers as before.

**Fixed**
- Keyframes on a single layer did not move at all, because the first layer always gets offset 0.

## 1.0.1 – Add Solid and Add Text

**Changed**
- **Add > Solid** opens After Effects' own **Solid Settings** dialog (name, size, color), like *Layer > New > Solid*. **Alt** adds a comp-size solid at once, in the last color used.
- **Add > Text** creates the text **centered**: centered paragraph, anchor point in the middle of the text, placed at the comp center.

## 1.0.0 – Back to the 0.6.4 feature set, easier rows

Numbered 1.0.0 so that installs on 0.7–0.9 are offered this version.

**Changed**
- The plugin is back to the **0.6.4** feature set.
  - FX Search, its floating window and global shortcut, and the Quick Access merge from 0.7.2 are removed.
  - **Rising Panel 2–4** are back.
  - **Restart After Effects** after updating.
- If you used FX Search's *Apply shortcut to After Effects* in 0.9.0:
  - delete `Rising FX Search.jsx` from After Effects' Scripts folder;
  - to restore your keyboard shortcuts, use the `…Shortcuts.txt.rising-backup` file next to After Effects' shortcut file.

### Easier to read one-line rows

**Changed**
- **Rising Tools**: the Add, Align, Distribute and Split rows have a little more space between them.
- The *To:* switch and the *Distribute:* label have the same width, so the icon rows line up.
- The Split row starts with the label **Split text by:**; the lit button (Line / Word / Char) shows the choice. It used to read *By: Word*.

## 0.6.4 – Layers stay selected

**Fixed**
- **Align / Distribute** (and other tools that measure layers, like Arrange Grid, Crop Comp to Layer and the Area Effector placement) no longer deselect your layers. They briefly add a hidden helper layer, which used to take the selection; the selection is now restored, so you can click several align buttons in a row.

## 0.6.3 – Update asks for administrator permission on Windows

**Changed**
- **Update** on Windows when the plugin is installed for all users (`C:\Program Files (x86)\Common Files\Adobe\CEP\extensions`): instead of stopping with *"The extension folder is read-only"*, it runs the update with administrator rights.
  - Windows shows its **User Account Control** prompt. Click **Yes** and the update runs as usual.
  - Click **No** and the dialog says permission was not given, then offers *Try again*.
  - The update dialog tells you beforehand that Windows will ask.
- macOS installs for all users still need a manual update, or moving the plugin to the user extensions folder.

## 0.6.2 – Field Shape: Circle and Ring only

**Changed**
- **Field Shape** keeps only **Circle** and **Ring**; Ellipse, Box and Linear Band are removed, and so is the *Field Aspect %* slider.
- **Controllers from 0.6.0** are converted the next time an Area tool uses them:
  - the menu is rebuilt, and a controller set to Ring stays Ring (any other shape becomes Circle);
  - the expressions on the layers it drives are updated, so they keep working;
  - the field guide is drawn again.

## 0.6.1 – Update removes old files

**Changed**
- **Update** now mirrors the extension folder: files the new version no longer has are deleted, so nothing piles up over many updates.
  - Kept: `library/` (your scripts) and `presets/` (your presets). They only receive the new version's files; nothing in them is deleted.
  - Settings and downloaded models live outside the extension folder and are not affected.
- Tools: macOS uses `rsync --delete` with those folders protected. Windows uses `robocopy /MIR`, plus a plain copy into those folders.
- A git checkout still updates with `git pull`.

## 0.6.0 – Field Shape for the whole Area Effector set

**Added**
- **Field Shape** menu on every Area Effector controller. It applies to Area Opacity / Scale / Position / Rotation / Color and Area Text Effector.

  | Shape | Full effect | Controls |
  |---|---|---|
  | **Circle** | inside *Radius* (as before) | – |
  | **Ellipse** | inside an ellipse | *Field Aspect %* sets the height against the width |
  | **Box** | inside a rectangle | *Radius* is the half-width; *Field Aspect %* sets the height |
  | **Linear Band** | inside a straight band across the comp | *Radius* is the half-thickness; ideal for wipes through a line of text |
  | **Ring** | only on a ring around *Radius* | *Ring Width* sets the ring's thickness |

  - *Falloff* softens the edge of every shape.
- **Rotate or scale the controller** to turn or stretch the field, for example a diagonal band or a tilted ellipse.
- **The field guide** draws the chosen shape (full-effect edge and falloff edge) and turns and stretches with the controller.
- **Existing controllers**: they get the new controls the next time an Area tool uses them, and their guide is redrawn. Layers set up before keep the circle field until you apply the tool to them again.

## 0.5.3 – Area Text Effector: italic

**Added**
- **Area Text Effector** on a variable font with an **Italic** axis (`ital`) gets a **Text Italic** slider.
  - Its default is the font's italic end, usually 1; 0 is upright.
  - The letters the effector passes over turn italic.
- Effectors made with an older version get it when you click the tool again on the text.

## 0.5.2 – Area Text Effector: width and slant

**Added**
- **Area Text Effector** on a variable font also drives the **Width** (`wdth`) and **Slant** (`slnt`) axes, alongside Weight.
  - The effector gets **Text Width** and **Text Slant** sliders, each limited to the font's own range.
  - Defaults: Width = the font's widest, Slant = the font's most slanted.
  - Only the axes the font really has are added.
- Effectors made with an older version get the new axes when you click the tool again on the text.

## 0.5.1 – Area Text Effector: variable font weight

**Added**
- **Area Text Effector** on a **variable font** with a Weight axis: the effector gets a **Text Weight** slider, and the letters it passes over animate to that weight, limited to the font's own range.
  - Its default is the font's heaviest weight.
  - Needs After Effects 2024 or later.
  - Effectors made with 0.5.0 get the Weight axis when you click the tool again on the text.

**Fixed**
- Layer and animator names with special characters (Audio to Precomps, Area Text Effector) are written with escapes, so they appear correctly whatever the system text encoding.

## 0.5.0 – Area Text Effector

**Added**
- **Area Text Effector** (Animation, in the Area Effector set): the letters of a text layer animate when an effector passes over them, then settle again behind it.
  - **Effector**: select a layer together with the text (a cursor, a shape, anything) and that layer becomes the effector. Otherwise the comp's *Area Effector* null is used, or created.
  - **Field**: *Radius* is full effect, it fades out over *Falloff*. *Text Strength %* and *Invert Field* control the amount. The dashed field guide shows the area.
  - **Effects** (sliders on the effector): Text Offset X / Y, Text Scale %, Text Rotation, Text Opacity %, Text Blur, Text Tracking, and Text Color with *Text Use Color*.
  - **Alt** adds a new effector, stacked on the same text. **Shift** removes the Area Text Effector animators.
  - **After editing the text**, click the tool again to refresh the letter positions.
  - The positions are measured once per letter, because expressions cannot read where a letter is. Point text is measured exactly. Box text is measured on its hard line breaks.

## 0.4.18 – Performance

**Changed**
- **Export GIF**
  - After Effects renders the **next frame while the panel reads the current one**. In a test with 60 frames, the render phase went from about 21 s to about 15 s.
  - The status shows the time left.
  - **Encoding runs in the background** (Web Worker), so the panel keeps responding and **Cancel** works during encoding. Before, a 60-frame export froze the panel for 1.5–6 s.
  - Frames are handed to the encoder without copying, which saves memory on big exports.
- **Depth Map / Export GIF**: a rendered frame is picked up sooner. The panel checks quickly at first, then less often.
- **All panels**: the ONNX Runtime library is no longer loaded at every panel start, only when Depth Map needs it on the panel thread.

## 0.4.17 – Export GIF never refuses a big comp

**Fixed**
- **Export GIF**: a long or large export (for example a 4K comp at *Comp size*) disabled the Export button, and clicking it did nothing.
  - The GIF is now scaled down just enough to fit in memory, and the summary line says *(scaled down to fit in memory)*.
  - Example: 60 frames of a 3840×2160 comp export at 2108×1186.

## 0.4.16 – Export GIF works again

**Fixed**
- **Export GIF** failed on newer After Effects versions. Those versions write a rendered frame only after the script returns, so the render step always timed out.
  - Now AE starts each frame render, and the panel waits until AE reports the PNG complete before reading it.
  - Temporary frames go next to the GIF instead of the system temp folder.
- **Depth Map**: frames and image files are read through the extension's file access again.
  - Since 0.4.3 they were loaded as `file://` images. Chromium treats those as foreign, so the canvas could not read their pixels ("tainted canvas").

## 0.4.15 – Align icons like After Effects

**Changed**
- **Align / Distribute icons** in Rising Tools (and in Align & Distribute) are drawn like After Effects' Align panel: a thin guide line plus solid layer bars, easier to read at small sizes.

## 0.4.14 – Distribute row

**Added**
- **Rising Tools**: a **Distribute** row under the Align row with After Effects' six *Distribute Layers* buttons:
  - top edges, vertical centers, bottom edges,
  - left edges, horizontal centers, right edges.
- Select 3 or more layers: the first and last layer stay in place and the chosen edge or center of the others is spaced evenly between them.
- Existing Rising Tools layouts get the row once, right under Align.

**Changed**
- **Rising Tools**: the Graph Editor no longer shows the row of preset curves (still in the expanded Graph Editor).
- **Path Visualizer**: shorter tool description.

## 0.4.13 – Path Visualizer runs at once

**Changed**
- **Path Visualizer** no longer opens a settings dialog. One click creates the overlay with the V2.1 defaults:
  - **Vertex**: white, size 20, Square
  - **Handle**: #FF4444, size 6, Circle
  - **Line**: #FF4444, width 1.5
- Everything is adjusted in **Effect Controls** afterwards.
- **Alt (Update Path)** keeps the colors, sizes, shapes and switches already set in Effect Controls. It used to reset them.

## 0.4.12 – Path Visualizer: shape menus fixed

**Fixed**
- **Path Visualizer**: the shape menus were added as "Dropdown Menu Control" / "Dropdown Menu Control 2" instead of **Vertex Shape** / **Handle Shape**. Changing them did nothing, and the dot expressions reported errors. The menus now get their names.
- **Alt (Update Path)** on an overlay made with 0.4.11 removes the unnamed menus and adds the named ones.

## 0.4.11 – Path Visualizer: shape menus

**Added**
- **Path Visualizer**: Effect Controls of a `PATH_OVERLAY_` layer have **Vertex Shape** and **Handle Shape** menus (Square / Circle / Diamond). Changing them reshapes the dots right away, with no rebuild.
  - The shapes chosen in the tool dialog become the menus' starting values.
  - Overlays made with an older version get the menus after **Alt (Update Path)**.

## 0.4.10 – Path Visualizer: original V2.1 code

**Changed**
- **Path Visualizer** now runs the original *Path Visualizer V2.1* code by Sheikh Sohel, unchanged. Only its ScriptUI panel is replaced by the Rising tool dialog: vertex, handle and line colors, sizes and shapes.
  - Click = **Create Path**, Alt = **Update Path**, Shift = **Cleanup All Paths**.
  - The `PATH_OVERLAY_` layers and Effect Controls are the same as in the standalone script.
- The rewrite from 0.4.9 is removed.

## 0.4.9 – Path Visualizer

**Added**
- **Path Visualizer** (Shapes): a live overlay that draws the **vertices**, **bezier handles** and **handle lines** of the selected layers' paths, for tutorials and design breakdowns.
  - Works on **shape layers** (every Path shape, at any group depth) and on **masks** of any layer.
  - The overlay follows the source's animation and parenting, and copies its opacity and in/out points.
  - Animated paths whose point count changes get enough dots for their largest shape; the extra dots hide while not needed.
  - Handles and handle lines are hidden on **corner points**, where there is no handle to show.
  - **Effect Controls** on the overlay: Vertex / Handle / Line color, Vertex / Handle size, Line width, Show Vertices / Handles / Lines, and *Scale With Layer* (the dots follow the source's scale).
  - Options when creating: vertex and handle shape (square, circle, diamond) and **Show in render**. Turning it off makes the overlay a guide layer: visible while you work, not rendered.
  - **Alt** rebuilds the selected overlays from their source and keeps your Effect Controls settings. Use it after adding points.
  - **Shift** removes every path overlay in the comp (can be undone).

## 0.4.8 – Audio to Precomps plays again

**Fixed**
- **Audio to Precomps**: precomps were silent. The audio was shared as a nested `♪ … Audio` comp used as a guide layer, which After Effects did not play.
  - The selected audio layers themselves are now copied into every precomp, as locked guide layers with audio on, shifted to play in sync.
  - You hear them while working inside a precomp. They are never rendered from a parent comp, so the sound does not double.
  - Running it again replaces the copies. Setups from the previous version, including the old `♪ … Audio` comps, are cleaned up automatically.

## 0.4.7 – Spot Blur reads the blur map correctly

**Fixed**
- **Spot Blur**: Compound Blur could see `blur.Map` as a plain white solid (its *Blur Layer* menu was on *Source*, which ignores masks), so the whole frame blurred the same.
  - By default `blur.Map` is a **precomp** again: a precomp's *Source* already contains the masked circles, so the map works without any extra step.
  - If `presets/Compound Blur (Effects & Masks).ffx` is installed, Spot Blur applies it instead: Compound Blur is set to **Effects & Masks** and `blur.Map` is a masked solid right in the comp (no precomp).
  - Scripts cannot switch that menu themselves, which is why the preset is needed. How to make it: see `presets/README.md`.
- Spot Blur setups made with an older version are not changed: delete them and run Spot Blur again.

## 0.4.6 – Spot Blur map rebuilt

**Changed**
- **Spot Blur**: `blur.Map` is a white solid with **one feathered round mask per spot** (mode Add).
  - Each mask follows its `spot.Blur_0x` guide by expression.
  - The mask size comes from **Spot Size** and the softness from **Feather**, both on `spot.Blur_Controller`.
- The controller and its settings are unchanged: Blur Amount, Spot Size, Feather, Invert, Show Spot Guides.

## 0.4.5 – Version box

**Added**
- The installed version (for example `v0.4.5`) is shown in a box left of the **Update** button in the Contact row.

## 0.4.4 – Faster depth maps for video

**Added**
- **Depth Map → Whole layer** works on several frames at once, one CPU core each.
  - Up to 4 frames at a time with the *Fast* model, 2 with *Best*.
  - After Effects renders the next frames while the model works.
  - Results are still saved in frame order, so the flicker smoothing between frames keeps working.
  - Test result: 50 frames at *Low* took 59 s instead of about 175 s on a 4-core machine.
- The status line shows progress, for example `13 / 50 frames done (3 at once, 51 s left)`.

## 0.4.3 – Depth Map reliability

**Fixed**
- Frames are read straight from disk instead of through huge text strings, which could stall on 4K footage.
- After Effects confirms each rendered frame is completely written before the panel reads it. A half-written PNG used to load as a cut-off image.
- **Still image layers** (jpg, png, webp, bmp, gif) are read directly from their file, with no render in After Effects.
- Temporary frames are written next to the output folder instead of the macOS system temp folder.
- If After Effects writes no frame within 60 s, the run stops with a clear message instead of waiting forever.

## 0.4.2 – Depth Map no longer freezes the panel

**Changed**
- The depth model runs in the **background** (a Web Worker), so the panel keeps responding.
  - A frame at *High* detail can take about 30 s, and the panel used to look frozen during it.
  - If the background worker cannot start, the model runs in the panel as before.
- Each step is shown with a live seconds counter:
  - `After Effects renders it`
  - `depth model`
  - `saving`
- **Cancel** stops immediately, even in the middle of a frame.
- Choosing *High* detail adds a note that it takes about 3× longer than *Normal*.

## 0.4.1 – Update button look

**Changed**
- **Update** is a labelled button styled like **Purge**: the word *Update* plus a download arrow.
- A **red dot** in its corner means a newer version is waiting.

**Fixed**
- **Depth Map**: newer After Effects versions write a rendered frame only after the script finishes. The panel now waits for the file there, instead of failing with *"After Effects did not write …"*.

## 0.4.0 – Updates and Depth Map

**Added**
- **Update button** in the Contact row of Rising Tools.
  - When After Effects starts, one panel checks GitHub for a newer version. If there is one, it asks **Later / Update now** and lists what changed.
  - The button also checks on demand.
  - Updating downloads the latest version and copies it over the installed extension. Files are only added or replaced, so these are kept:
    - your scripts in `library/` and `Documents/Rising Workflow/Scripts`,
    - your settings,
    - downloaded depth models.
  - A git checkout is updated with `git pull --ff-only`.
  - The panels reload afterwards. Restart After Effects if a new version adds panels.
  - An extension installed for all users (read-only folder) cannot update itself and says so.
- **Depth Map** (Depth Anything V2 Small, runs on this computer). Select one layer, choose a range and click **Generate Depth Map**:
  - **First frame**, **Current frame** or **Whole layer** (a PNG sequence).
  - **Model**: *Fast* (27 MB) or *Best* (99 MB), downloaded once, then used offline.
  - **Detail**: *Low* / *Normal* / *High* (model input 364 / 518 / 742 px). Lower is faster, and the output is always at full source size.
  - **Invert**: near = black instead of white.
  - The depth map is imported **right above the layer**:
    - **footage / precomp layers**: parented to the layer so it follows its animation;
    - **text / shape layers**: the comp is rendered with that layer soloed.
  - Files are saved in a `Rising Depth` folder next to the project (Desktop if the project is unsaved) and appear in a *Rising Depth* folder in the Project panel.
- **Timer**: the Pomodoro loop keeps its rhythm.
  - Each phase starts exactly when the previous one ends.
  - Phases that ended while the panel was hidden or closed are caught up.
  - To loop continuously, turn on both *Auto Start Breaks* and *Auto Start Pomodoros*.

---

### Publishing a new version
1. Push the changes to `main`.
2. Raise `version` in `version.json` and list the changes in `notes`, which appear in the update dialog.
3. Push again. Users get the update prompt the next time After Effects starts, or when they click **Update**.
