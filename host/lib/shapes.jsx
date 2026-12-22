// shapes.jsx - Extract Shapes, Merge Shapes, Nulls To Point, Selector, Shapes From Vector, Remove Artboards
(function () {
    var T = MMW.tools;
    var ROOT = "ADBE Root Vectors Group";

    function shapeLayers(c) {
        var out = [], L = MMW.selLayers(c);
        for (var i = 0; i < L.length; i++) if (L[i] instanceof ShapeLayer) out.push(L[i]);
        if (!out.length) MMW.fail("Select shape layers.");
        return out;
    }

    // ---------------- Extract Shapes ----------------
    // Click: split each top-level group into its own layer and delete the source layer
    //        (if some groups are selected, only those are extracted and removed from the source).
    // Alt: keep the source layer / groups.
    T.extractShapes = function (o) {
        var c = MMW.comp(), layers = shapeLayers(c), made = 0;
        for (var i = 0; i < layers.length; i++) {
            var L = layers[i], contents = L.property(ROOT), picked = [];
            for (var g = 1; g <= contents.numProperties; g++) if (contents.property(g).selected) picked.push(g);
            var partial = picked.length > 0;
            if (!partial) for (g = 1; g <= contents.numProperties; g++) picked.push(g);
            if (picked.length < 1) continue;

            // duplicate() places the copy right above the source -> iterate from the top group to keep stacking order.
            for (var p = 0; p < picked.length; p++) {
                var keep = picked[p];
                var d = L.duplicate();
                var dc = d.property(ROOT);
                d.name = L.name + " - " + dc.property(keep).name;
                for (var r = dc.numProperties; r >= 1; r--) if (r !== keep) dc.property(r).remove();
                made++;
            }
            if (!o.alt) {
                if (partial) {
                    for (var q = picked.length - 1; q >= 0; q--) L.property(ROOT).property(picked[q]).remove();
                } else {
                    L.remove();
                }
            }
        }
        return "Created " + made + " shape layer(s).";
    };

    // ---------------- Merge Shapes ----------------
    // Merges the selected shape layers into the top one (each source layer becomes a group).
    // Click: delete source layers. Alt: keep them (hidden).
    // Note: source transforms are converted statically at the current time (2D).
    T.mergeShapes = function (o) {
        var c = MMW.comp(), layers = MMW.sortByIndex(shapeLayers(c));
        if (layers.length < 2) MMW.fail("Select at least 2 shape layers.");
        var target = layers[0], h = MMW.helper(c), merged = 0;
        for (var i = 1; i < layers.length; i++) {
            var S = layers[i];
            var tRoot = target.property(ROOT);
            var grp = tRoot.addProperty("ADBE Vector Group");
            grp.name = S.name;
            var gi = grp.propertyIndex;
            MMW.copyGroup(S, [ROOT], target, [ROOT, gi, "ADBE Vectors Group"]);

            // Convert the source layer transform into the target layer's space.
            var expr = "var S=thisComp.layer(" + S.index + "),D=thisComp.layer(" + target.index + ");" +
                "var p=D.fromComp(S.toComp(S.anchorPoint));[p[0],p[1],0]";
            var pos = h.evalAt(expr, c.time, 1);
            var tr = target.property(ROOT).property(gi).property("ADBE Vector Transform Group");
            var sa = S.transform.anchorPoint.value, ss = S.transform.scale.value, ts = target.transform.scale.value;
            tr.property("ADBE Vector Anchor").setValue([sa[0], sa[1]]);
            tr.property("ADBE Vector Position").setValue([pos[0], pos[1]]);
            tr.property("ADBE Vector Scale").setValue([ss[0] / ts[0] * 100, ss[1] / ts[1] * 100]);
            tr.property("ADBE Vector Rotation").setValue(S.transform.rotation.value - target.transform.rotation.value);
            tr.property("ADBE Vector Group Opacity").setValue(S.transform.opacity.value);
            merged++;
        }
        h.remove();
        for (var k = layers.length - 1; k >= 1; k--) {
            if (o.alt) layers[k].enabled = false; else layers[k].remove();
        }
        return "Merged " + merged + " layer(s) into \"" + target.name + "\".";
    };

    // ---------------- Selector ----------------
    // Click: select all Paths. Alt: all Fills. Shift: all Strokes. (in the selected shape layers)
    T.selector = function (o) {
        var c = MMW.comp(), layers = shapeLayers(c), n = 0;
        var want = o.alt ? "ADBE Vector Graphic - Fill" : (o.shift ? "ADBE Vector Graphic - Stroke" : "ADBE Vector Shape");
        function walk(g) {
            for (var i = 1; i <= g.numProperties; i++) {
                var p = g.property(i);
                if (p.matchName === want) { p.selected = true; n++; }
                else if (p.propertyType !== PropertyType.PROPERTY) walk(p);
            }
        }
        for (var i = 0; i < layers.length; i++) walk(layers[i].property(ROOT));
        return "Selected " + n + (o.alt ? " fill(s)" : (o.shift ? " stroke(s)" : " path(s)")) + ".";
    };

    // ---------------- Shape to Path ----------------
    // Rectangle / ellipse / polygon / star -> Bezier path, same place in the group, same start point and direction
    // (Trim Paths keep working). AE's own "Convert To Bezier Path" cannot be called from a script.
    // Shapes whose parameters are animated are left alone: a still path would lose the animation.
    var KAPPA = 0.5522847;
    function makeShape(pts) {  // pts: [x, y, inX, inY, outX, outY]
        var s = new Shape(), v = [], a = [], b = [];
        for (var i = 0; i < pts.length; i++) { v.push([pts[i][0], pts[i][1]]); a.push([pts[i][2], pts[i][3]]); b.push([pts[i][4], pts[i][5]]); }
        s.vertices = v; s.inTangents = a; s.outTangents = b; s.closed = true;
        return s;
    }
    function rectPts(w, h, x, y, r) {
        var R = x + w / 2, L = x - w / 2, B = y + h / 2, U = y - h / 2;
        r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
        if (r <= 0) return [[R, U, 0, 0, 0, 0], [R, B, 0, 0, 0, 0], [L, B, 0, 0, 0, 0], [L, U, 0, 0, 0, 0]];
        var k = r * KAPPA;
        return [[R, U + r, 0, -k, 0, 0], [R, B - r, 0, 0, 0, k], [R - r, B, k, 0, 0, 0], [L + r, B, 0, 0, -k, 0],
            [L, B - r, 0, k, 0, 0], [L, U + r, 0, 0, 0, -k], [L + r, U, -k, 0, 0, 0], [R - r, U, 0, 0, k, 0]];
    }
    function ellipsePts(w, h, x, y) {
        var a = w / 2, b = h / 2, p = a * KAPPA, q = b * KAPPA;
        return [[x, y - b, -p, 0, p, 0], [x + a, y, 0, -q, 0, q], [x, y + b, p, 0, -p, 0], [x - a, y, 0, q, 0, -q]];
    }
    function starPts(isStar, n, x, y, rot, inner, outer, inRound, outRound) {
        n = Math.max(3, Math.floor(n));
        var count = isStar ? n * 2 : n, out = [];
        for (var i = 0; i < count; i++) {
            var isIn = isStar && i % 2 === 1, r = isIn ? inner : outer;
            var ang = -Math.PI / 2 + rot * Math.PI / 180 + i * 2 * Math.PI / count;
            var t = (2 * Math.PI * r / (count * (isStar ? 2 : 4))) * (isIn ? inRound : outRound) / 100;
            var tx = -Math.sin(ang) * t, ty = Math.cos(ang) * t;
            out.push([x + r * Math.cos(ang), y + r * Math.sin(ang), -tx, -ty, tx, ty]);
        }
        return out;
    }
    T.shapeToPath = function () {
        var c = MMW.comp(), layers = shapeLayers(c), found = [], done = 0, skipped = 0, i;
        var KIND = { "ADBE Vector Shape - Rect": 1, "ADBE Vector Shape - Ellipse": 1, "ADBE Vector Shape - Star": 1 };
        function walk(g, path) {
            for (var j = 1; j <= g.numProperties; j++) {
                var p = g.property(j);
                if (KIND[p.matchName]) found.push({ layer: g.propertyGroup(g.propertyDepth), path: path, i: j });
                else if (p.matchName === "ADBE Vector Group") walk(p.property("ADBE Vectors Group"), path.concat([j]));
            }
        }
        for (i = 0; i < layers.length; i++) if (!layers[i].locked) walk(layers[i].property(ROOT), []);
        if (!found.length) MMW.fail("No rectangle, ellipse, polygon or star on the selected layers.");
        function group(f) {  // fresh reference: AE invalidates the old ones after every add / remove
            var g = f.layer.property(ROOT);
            for (var q = 0; q < f.path.length; q++) g = g.property(f.path[q]).property("ADBE Vectors Group");
            return g;
        }
        for (i = 0; i < found.length; i++) {
            var f = found[i], s = group(f).property(f.i), moving = false, kind = s.matchName;
            for (var k = 1; k <= s.numProperties; k++) {
                var pr = s.property(k);
                if (pr.propertyType === PropertyType.PROPERTY && (pr.numKeys > 0 || (pr.expression !== "" && pr.expressionEnabled))) moving = true;
            }
            if (moving) { skipped++; continue; }
            var val = function (n) { return s.property("ADBE Vector " + n).value; }, pts, pos, size;
            if (kind === "ADBE Vector Shape - Rect") {
                size = val("Rect Size"); pos = val("Rect Position");
                pts = rectPts(size[0], size[1], pos[0], pos[1], val("Rect Roundness"));
            } else if (kind === "ADBE Vector Shape - Ellipse") {
                size = val("Ellipse Size"); pos = val("Ellipse Position");
                pts = ellipsePts(size[0], size[1], pos[0], pos[1]);
            } else {
                pos = val("Star Position");
                var isStar = val("Star Type") === 1;
                pts = starPts(isStar, val("Star Points"), pos[0], pos[1], val("Star Rotation"), isStar ? val("Star Inner Radius") : 0, val("Star Outer Radius"),
                    isStar ? val("Star Inner Roundess") : 0, val("Star Outer Roundess"));
            }
            var name = s.name, on = s.enabled, dir = s.property("ADBE Vector Shape Direction") ? s.property("ADBE Vector Shape Direction").value : 1;
            var g2 = group(f);
            g2.addProperty("ADBE Vector Shape - Group");
            group(f).property(group(f).numProperties).moveTo(f.i);
            var np = group(f).property(f.i);
            np.name = name;
            np.property("ADBE Vector Shape").setValue(makeShape(pts));
            if (dir !== 1) try { np.property("ADBE Vector Shape Direction").setValue(dir); } catch (e) { /* default direction */ }
            np.enabled = on;
            group(f).property(f.i + 1).remove();
            done++;
        }
        for (i = 0; i < layers.length; i++) layers[i].selected = true;
        if (!done) MMW.fail("Skipped: the size / roundness of these shapes is animated.");
        return "Converted " + done + " shape(s) to paths" + (skipped ? ", skipped " + skipped + " animated." : ".");
    };

    // ---------------- Key All Paths ----------------
    // Keys every shape path and mask path of the selected layers at the playhead (current shape kept)
    // and leaves only the new keys selected, ready for the Graph Editor.
    T.keyPaths = function () {
        var c = MMW.comp(), layers = MMW.selLayers(c), n = 0, all = [], i, k;
        for (i = 0; i < layers.length; i++) {
            if (layers[i].locked) continue;
            MMW.walkProps(layers[i], function (p) {
                if (p.matchName === "ADBE Vector Shape" || p.matchName === "ADBE Mask Shape") all.push(p);
            });
        }
        if (!all.length) MMW.fail("No paths on the selected layers (run Shape to Path first).");
        for (i = 0; i < all.length; i++) {
            if (all[i].numKeys) k = all[i].addKey(c.time);
            else { all[i].setValueAtTime(c.time, all[i].valueAtTime(c.time, true)); k = 1; }
            for (var j = 1; j <= all[i].numKeys; j++) all[i].setSelectedAtKey(j, j === k);
            n++;
        }
        return "Keyed " + n + " path(s).";
    };

    // ---------------- Nulls To Point ----------------
    // Select a Path (shape) or Mask Path property.
    // Click: nulls follow each path point. Alt: path points follow the nulls.
    // Note: paths inside groups with non-default transforms may be offset.
    T.nullsToPoint = function (o) {
        var c = MMW.comp(), sel = MMW.selProps(c), target = null, layer = null;
        for (var i = 0; i < sel.length && !target; i++) {
            var mn = sel[i].prop.matchName;
            if (mn === "ADBE Vector Shape" || mn === "ADBE Mask Shape") { target = sel[i].prop; layer = sel[i].layer; }
        }
        if (!target) {
            var L = c.selectedLayers;
            for (var a = 0; a < L.length && !target; a++) {
                var sp = L[a].selectedProperties;
                for (var b = 0; b < sp.length; b++) {
                    var cand = sp[b].property ? (sp[b].property("ADBE Vector Shape") || sp[b].property("ADBE Mask Shape")) : null;
                    if (cand) { target = cand; layer = L[a]; break; }
                }
            }
        }
        if (!target) MMW.fail("Select a shape Path or a Mask Path.");
        var ref = MMW.exprRef(target);
        var shape = target.valueAtTime(c.time, false);
        var count = shape.vertices.length;
        if (!count) MMW.fail("The path has no points.");
        var base = layer.name, nulls = [], h = MMW.helper(c);

        for (var v = 0; v < count; v++) {
            var nl = MMW.newNull(c, MMW.uniqueLayerName(c, base + " Pt " + (v + 1)));
            nl.moveBefore(layer);
            nl.label = 2;
            nulls.push(nl);
            var lyr = "thisComp.layer(" + MMW.quote(layer.name) + ")";
            if (!o.alt) {
                nl.transform.position.expression = "var L=" + lyr + ";L.toComp(" + ref + ".points(time)[" + v + "]);";
            } else {
                var pt = h.evalAt("var L=" + lyr + ";var p=L.toComp(" + ref + ".points(time)[" + v + "]);[p[0],p[1],0]", c.time, 1);
                nl.transform.position.setValue([pt[0], pt[1]]);
            }
        }
        h.remove();
        if (o.alt) {
            var names = [];
            for (var q = 0; q < nulls.length; q++) names.push(MMW.quote(nulls[q].name));
            target.expression =
                "// Rising Nulls To Point\nvar ns=[" + names.join(",") + "];var pts=[];\n" +
                "for(var i=0;i<ns.length;i++){var n=thisComp.layer(ns[i]);pts.push(fromComp(n.toComp(n.anchorPoint)));}\n" +
                "createPath(pts, thisProperty.inTangents(), thisProperty.outTangents(), thisProperty.isClosed());";
        }
        return "Created " + count + " null(s)" + (o.alt ? " (path follows nulls)." : " (nulls follow path).");
    };

    // ---------------- Shapes From Vector ----------------
    // Click: Create Shapes from Vector Layer. Alt: delete the source layer. Shift: also remove artboards.
    T.shapesFromVector = function (o) {
        var c = MMW.comp(), layers = MMW.selLayers(c), made = [];
        var cmd = app.findMenuCommandId("Create Shapes from Vector Layer");
        if (!cmd) cmd = 3973;
        for (var i = 0; i < layers.length; i++) {
            var L = layers[i];
            if (!(L instanceof AVLayer) || !(L.source instanceof FootageItem)) continue;
            var before = {};
            for (var b = 1; b <= c.numLayers; b++) before[c.layer(b).id] = true;
            for (var s = 1; s <= c.numLayers; s++) c.layer(s).selected = false;
            L.selected = true;
            app.executeCommand(cmd);
            for (var f = 1; f <= c.numLayers; f++) if (!before[c.layer(f).id]) { made.push(c.layer(f)); break; }
            if (o.alt) L.remove();
        }
        if (!made.length) MMW.fail("Select vector layers (Illustrator/PDF/EPS).");
        var removed = 0;
        if (o.shift) for (var m = 0; m < made.length; m++) removed += removeArtboardGroups(made[m]);
        for (var z = 0; z < made.length; z++) made[z].selected = true;
        return "Created " + made.length + " shape layer(s)" + (o.shift ? ", removed " + removed + " artboard(s)" : "") + ".";
    };

    // ---------------- Remove Artboards ----------------
    // Removes groups whose name contains "Artboard" (Illustrator naming) in the selected shape layers.
    function removeArtboardGroups(L) {
        var root = L.property(ROOT), n = 0;
        for (var g = root.numProperties; g >= 1; g--) {
            if (/artboard/i.test(root.property(g).name)) { root.property(g).remove(); n++; }
        }
        return n;
    }
    T.removeArtboards = function (o) {
        var c = MMW.comp(), layers = shapeLayers(c), n = 0;
        for (var i = 0; i < layers.length; i++) n += removeArtboardGroups(layers[i]);
        return "Removed " + n + " artboard group(s).";
    };
})();
