// export.jsx - Export PNG (current frame) and the frame renderer behind Export GIF.
// GIF encoding itself happens in the panel (client/js/gif.js); AE only renders PNG frames.
(function () {
    var T = MMW.tools;

    function q(s) { return '"' + String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]/g, " ") + '"'; }
    function safe(s) { return String(s).replace(/[\\\/:*?"<>|]/g, "_"); }
    function defaultDir() {
        return app.project.file ? app.project.file.parent : Folder.desktop;
    }
    // saveFrameToPng can return before the file is written (newer AE): wait until it exists and stops growing.
    function waitFile(file, ms) {
        var t = 0, last = -1;
        while (t < ms) {
            if (file.exists && file.length > 0) {
                if (file.length === last) return true;
                last = file.length;
            }
            $.sleep(15); t += 15;
        }
        return file.exists && file.length > 0;
    }
    function render(c, time, file) {
        if (file.exists) file.remove();
        c.saveFrameToPng(time, file);
        if (!waitFile(file, 20000)) MMW.fail("After Effects did not write " + file.fsName);
    }

    function compOf(o) {
        var c = o && o.comp ? app.project.itemByID(o.comp) : MMW.comp();
        if (!c || !(c instanceof CompItem)) MMW.fail("The comp was removed");
        return c;
    }
    // saveFrameToPng follows the comp's preview resolution (Half -> half-size image): full while exporting, then back.
    var kept = {};
    T.exportBegin = function (o) {
        var c = compOf(o), r = c.resolutionFactor;
        if (r[0] !== 1 || r[1] !== 1) { kept[c.id] = [r[0], r[1]]; c.resolutionFactor = [1, 1]; }
        return "";
    };
    T.exportEnd = function (o) {
        var c = compOf(o), r = kept[c.id];
        if (r) { delete kept[c.id]; c.resolutionFactor = r; }
        return "";
    };

    // Comp info for the export dialogs (hand-built JSON: ExtendScript has no JSON object)
    T.exportInfo = function () {
        var c = MMW.comp(), fr = c.frameRate, bg = c.bgColor;
        return "{" + [
            '"id":' + c.id, '"name":' + q(c.name), '"w":' + c.width, '"h":' + c.height, '"fps":' + fr,
            '"duration":' + c.duration, '"time":' + c.time, '"frame":' + Math.round(c.time * fr),
            '"workStart":' + c.workAreaStart, '"workDuration":' + c.workAreaDuration,
            '"bg":[' + bg[0] + "," + bg[1] + "," + bg[2] + "]",
            '"dir":' + q(defaultDir().fsName.replace(/\\/g, "/")),
            '"temp":' + q(Folder.temp.fsName.replace(/\\/g, "/"))
        ].join(",") + "}";
    };

    // Current frame -> PNG (comp resolution). o.path from the panel's save dialog, else next to the project (Desktop when unsaved).
    T.exportPng = function (o) {
        var c = MMW.comp();
        var file = o.path ? new File(o.path) : new File(defaultDir().fsName + "/" + safe(c.name) + "_f" + Math.round(c.time * c.frameRate) + ".png");
        if (!/\.png$/i.test(file.name)) file = new File(file.fsName + ".png");
        T.exportBegin({ comp: c.id });
        try { render(c, c.time, file); } finally { T.exportEnd({ comp: c.id }); }
        if (o.alt) file.parent.execute();  // Alt: reveal the folder
        return "PNG saved: " + file.fsName;
    };

    // Renders frames o.from..o.to (inclusive) of a sequence starting at o.start seconds, o.fps apart,
    // into o.dir as f00000.png... The panel calls this in small batches to show progress.
    T.gifFrames = function (o) {
        var c = compOf(o), dir = new Folder(o.dir);  // always the comp the export started with
        if (!dir.exists) dir.create();
        var n = 0;
        for (var i = o.from; i <= o.to; i++) {
            var t = o.start + i / o.fps;
            var name = "f" + ("00000" + i).slice(-5) + ".png";
            var f = new File(dir.fsName + "/" + name);
            if (f.exists) f.remove();
            c.saveFrameToPng(t, f);  // no waiting: newer AE writes the file after this script returns (the panel waits)
            n++;
        }
        return n;
    };

    T.removeFolder = function (o) {
        var d = new Folder(o.dir);
        var ours = d.name.indexOf("RisingGIF_") === 0 || d.name.indexOf("RisingDepth_") === 0 || (d.parent && d.parent.displayName === "Rising Depth");
        if (!d.exists || !ours) return "skip";  // only our temp / output folders
        var f = d.getFiles();
        for (var i = 0; i < f.length; i++) f[i].remove();
        var up = d.parent;
        d.remove();
        if (up && up.displayName === "Rising Depth" && !up.getFiles().length) up.remove();  // nothing was kept: no empty folder left
        return "removed";
    };
    T.revealFile = function (o) {
        var f = new File(o.path);
        if (f.exists) f.parent.execute();
        return f.fsName;
    };
})();
