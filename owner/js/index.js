var peranAktif = "karyawan";
        var aliranKamera = null;
        var timerScan = null;

        function pilihPeran(peran) {
            peranAktif = peran;
            var tabKaryawan = document.getElementById("tabKaryawan");
            var tabOwner = document.getElementById("tabOwner");
            var kartuKaryawan = document.getElementById("kartuKaryawan");
            var kartuOwner = document.getElementById("kartuOwner");
            var judulForm = document.getElementById("judulFormLogin");
            var subjudulForm = document.getElementById("subjudulFormLogin");
            var inputUser = document.getElementById("inputUsername");

            if (peran === "owner") {
                tabOwner.className = "tab-login aktif";
                tabKaryawan.className = "tab-login";
                kartuOwner.className = "kartu-peran terpilih";
                kartuKaryawan.className = "kartu-peran";
                document.getElementById("radioOwner").checked = true;
                judulForm.innerHTML = "Masuk Sebagai Owner";
                subjudulForm.innerHTML = "Masukkan username dan kata sandi akun Pemilik Toko.";
                inputUser.placeholder = "Masukkan username (contoh: owner)";
            } else {
                tabKaryawan.className = "tab-login aktif";
                tabOwner.className = "tab-login";
                kartuKaryawan.className = "kartu-peran terpilih";
                kartuOwner.className = "kartu-peran";
                document.getElementById("radioKaryawan").checked = true;
                judulForm.innerHTML = "Masuk Sebagai Karyawan";
                subjudulForm.innerHTML = "Masukkan username dan kata sandi akun Karyawan operasional.";
                inputUser.placeholder = "Masukkan username (contoh: karyawan)";
            }
        }

        function prosesLogin() {
            var username = document.getElementById("inputUsername").value;
            var password = document.getElementById("inputPassword").value;
            var pesanBox = document.getElementById("kotakPesanLogin");
            var suksesBox = document.getElementById("kotakPesanSukses");
            suksesBox.style.display = "none";

            if (username === "" || password === "") {
                pesanBox.style.display = "block";
                pesanBox.innerHTML = "<b>Perhatian:</b> Username dan Kata Sandi tidak boleh kosong!";
                return false;
            }

            if (peranAktif === "owner") {
                if (username === "owner" && password === "owner123") {
                    window.location.href = "owner_dashboard.html";
                    return false;
                } else {
                    pesanBox.style.display = "block";
                    pesanBox.innerHTML = "<b>Login Gagal:</b> Gunakan username <b>owner</b> dan password <b>owner123</b>.";
                    return false;
                }
            } else {
                if (username === "karyawan" && password === "karyawan123") {
                    window.location.href = "../karyawan/karyawan_dashboard.html";
                    return false;
                } else {
                    pesanBox.style.display = "block";
                    pesanBox.innerHTML = "<b>Login Gagal:</b> Gunakan username <b>karyawan</b> dan password <b>karyawan123</b>.";
                    return false;
                }
            }
        }

        function aturKameraLogin() {
            var videoEl = document.getElementById("videoKameraLogin");
            var standbyEl = document.getElementById("standbyKameraLogin");
            var statusEl = document.getElementById("statusQrLogin");
            var tombolEl = document.getElementById("tombolKameraLogin");

            if (aliranKamera) {
                var tracks = aliranKamera.getTracks();
                for (var i = 0; i < tracks.length; i++) {
                    tracks[i].stop();
                }
                aliranKamera = null;
                if (timerScan) clearInterval(timerScan);
                videoEl.style.display = "none";
                standbyEl.style.display = "block";
                statusEl.innerHTML = "Status: Kamera dimatikan";
                tombolEl.innerHTML = "<b>Buka Kamera</b>";
                return;
            }

            if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
                    .then(function(stream) {
                        aliranKamera = stream;
                        videoEl.srcObject = stream;
                        videoEl.style.display = "block";
                        standbyEl.style.display = "none";
                        statusEl.innerHTML = "Status: Kamera aktif - arahkan kode QR ke depan lensa...";
                        tombolEl.innerHTML = "<b>Matikan Kamera</b>";
                        mulaiPemindaianCanvas(videoEl, statusEl);
                    })
                    .catch(function() {
                        statusEl.innerHTML = "Status: Izin kamera ditolak atau buka melalui http://localhost/";
                    });
            } else {
                statusEl.innerHTML = "Status: Browser memblokir kamera (pastikan buka lewat http://localhost/)";
            }
        }

        function mulaiPemindaianCanvas(videoEl, statusEl) {
            var canvas = document.getElementById("kanvasPemindai");
            var ctx = canvas.getContext("2d");

            timerScan = setInterval(function() {
                if (!aliranKamera || videoEl.readyState < 2) return;

                var w = 360;
                var h = Math.round((videoEl.videoHeight / videoEl.videoWidth) * w) || 270;
                canvas.width = w;
                canvas.height = h;
                ctx.drawImage(videoEl, 0, 0, w, h);

                var imgData = ctx.getImageData(0, 0, w, h);
                var hasilTeks = bacaQRDariPiksel(imgData.data, w, h);

                if (hasilTeks) {
                    statusEl.innerHTML = "<b>BERHASIL TERBACA:</b> Kode QR = <b>" + hasilTeks + "</b>";
                    document.getElementById("inputUsername").value = hasilTeks;

                    var pesanBox = document.getElementById("kotakPesanLogin");
                    var suksesBox = document.getElementById("kotakPesanSukses");
                    pesanBox.style.display = "none";

                    if (hasilTeks === "owner") {
                        pilihPeran("owner");
                        suksesBox.style.display = "block";
                        suksesBox.innerHTML = "<b>QR Owner Terdeteksi!</b> Username <b>owner</b> otomatis terisi. Silakan masukkan kata sandi <b>owner123</b> lalu klik <b>Masuk ke Sistem</b>.";
                    } else if (hasilTeks === "karyawan") {
                        pilihPeran("karyawan");
                        suksesBox.style.display = "block";
                        suksesBox.innerHTML = "<b>QR Karyawan Terdeteksi!</b> Username <b>karyawan</b> otomatis terisi. Silakan masukkan kata sandi <b>karyawan123</b> lalu klik <b>Masuk ke Sistem</b>.";
                    } else {
                        suksesBox.style.display = "block";
                        suksesBox.innerHTML = "<b>QR Terbaca:</b> " + hasilTeks;
                    }
                }
            }, 300);
        }

        var GF_EXP = new Array(512);
        var GF_LOG = new Array(256);
        (function() {
            var x = 1;
            for (var i = 0; i < 255; i++) {
                GF_EXP[i] = x;
                GF_LOG[x] = i;
                x <<= 1;
                if (x & 256) x ^= 285;
            }
            for (var j = 255; j < 512; j++) GF_EXP[j] = GF_EXP[j - 255];
        })();

        function gfMul(a, b) {
            return (a === 0 || b === 0) ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
        }

        function cekReedSolomon(cw, dataCap, eccLen) {
            if (cw.length < dataCap + eccLen) return false;
            var g = [1];
            for (var i = 0; i < eccLen; i++) {
                var ng = new Array(g.length + 1).fill(0);
                for (var j = 0; j < g.length; j++) {
                    ng[j] ^= g[j];
                    ng[j + 1] ^= gfMul(g[j], GF_EXP[i]);
                }
                g = ng;
            }
            var res = cw.slice(0, dataCap + eccLen);
            for (var k = 0; k < dataCap; k++) {
                var coef = res[k];
                if (coef !== 0) {
                    for (var m = 1; m < g.length; m++) {
                        res[k + m] ^= gfMul(g[m], coef);
                    }
                }
            }
            for (var n = dataCap; n < dataCap + eccLen; n++) {
                if (res[n] !== 0) return false;
            }
            return true;
        }

        function bacaQRDariPiksel(rgba, w, h) {
            var gray = new Uint8Array(w * h);
            for (var i = 0, p = 0; i < rgba.length; i += 4, p++) {
                gray[p] = (rgba[i] * 77 + rgba[i + 1] * 150 + rgba[i + 2] * 29) >> 8;
            }

            var stride = w + 1;
            var integ = new Int32Array((w + 1) * (h + 1));
            for (var y = 0; y < h; y++) {
                var rowSum = 0;
                for (var x = 0; x < w; x++) {
                    rowSum += gray[y * w + x];
                    integ[(y + 1) * stride + (x + 1)] = integ[y * stride + (x + 1)] + rowSum;
                }
            }

            var half = Math.max(10, Math.floor(Math.min(w, h) / 14));
            var bin = new Uint8Array(w * h);
            for (var yy = 0; yy < h; yy++) {
                var y0 = Math.max(0, yy - half);
                var y1 = Math.min(h, yy + half + 1);
                for (var xx = 0; xx < w; xx++) {
                    var x0 = Math.max(0, xx - half);
                    var x1 = Math.min(w, xx + half + 1);
                    var area = (y1 - y0) * (x1 - x0);
                    var sum = integ[y1 * stride + x1] - integ[y0 * stride + x1] - integ[y1 * stride + x0] + integ[y0 * stride + x0];
                    bin[yy * w + xx] = (gray[yy * w + xx] * area < sum * 0.90) ? 1 : 0;
                }
            }

            function cekRasio(l) {
                var tot = l[0] + l[1] + l[2] + l[3] + l[4];
                if (tot < 7) return false;
                var u = tot / 7.0;
                var tol = u * 0.55;
                return Math.abs(l[0] - u) < tol &&
                       Math.abs(l[1] - u) < tol &&
                       Math.abs(l[2] - 3 * u) < 3 * tol &&
                       Math.abs(l[3] - u) < tol &&
                       Math.abs(l[4] - u) < tol;
            }

            var kandidat = [];
            for (var sy = 2; sy < h - 2; sy += 2) {
                var runs = [];
                var starts = [0];
                var cur = bin[sy * w];
                var cnt = 1;
                for (var sx = 1; sx < w; sx++) {
                    var v = bin[sy * w + sx];
                    if (v === cur) {
                        cnt++;
                    } else {
                        runs.push([cur, cnt]);
                        starts.push(sx);
                        cur = v;
                        cnt = 1;
                    }
                }
                runs.push([cur, cnt]);

                for (var r = 0; r <= runs.length - 5; r++) {
                    if (runs[r][0] === 1) {
                        var lens = [runs[r][1], runs[r+1][1], runs[r+2][1], runs[r+3][1], runs[r+4][1]];
                        if (cekRasio(lens)) {
                            var cx = starts[r] + (lens[0] + lens[1] + lens[2] + lens[3] + lens[4]) / 2.0;
                            var ix = Math.round(cx);
                            if (ix >= 0 && ix < w && bin[sy * w + ix] === 1) {
                                var c2 = 1, ty = sy - 1;
                                while (ty >= 0 && bin[ty * w + ix] === 1) { c2++; ty--; }
                                var c1 = 0;
                                while (ty >= 0 && bin[ty * w + ix] === 0) { c1++; ty--; }
                                var c0 = 0;
                                while (ty >= 0 && bin[ty * w + ix] === 1) { c0++; ty--; }
                                var topY = ty + 1;

                                var by = sy + 1;
                                while (by < h && bin[by * w + ix] === 1) { c2++; by++; }
                                var c3 = 0;
                                while (by < h && bin[by * w + ix] === 0) { c3++; by++; }
                                var c4 = 0;
                                while (by < h && bin[by * w + ix] === 1) { c4++; by++; }

                                var vlens = [c0, c1, c2, c3, c4];
                                if (cekRasio(vlens)) {
                                    var vtot = c0 + c1 + c2 + c3 + c4;
                                    var cy = topY + vtot / 2.0;
                                    var unit = ((lens[0]+lens[1]+lens[2]+lens[3]+lens[4])/7.0 + vtot/7.0) / 2.0;
                                    kandidat.push([cx, cy, unit]);
                                }
                            }
                        }
                    }
                }
            }

            var klaster = [];
            for (var ki = 0; ki < kandidat.length; ki++) {
                var kx = kandidat[ki][0], ky = kandidat[ki][1], ku = kandidat[ki][2];
                var gabung = false;
                for (var ci = 0; ci < klaster.length; ci++) {
                    var cl = klaster[ci];
                    var dx = kx - cl[0] / cl[3];
                    var dy = ky - cl[1] / cl[3];
                    if (Math.sqrt(dx * dx + dy * dy) < ku * 2.5) {
                        cl[0] += kx; cl[1] += ky; cl[2] += ku; cl[3] += 1;
                        gabung = true;
                        break;
                    }
                }
                if (!gabung) klaster.push([kx, ky, ku, 1]);
            }

            var pusat = [];
            for (var pi = 0; pi < klaster.length; pi++) {
                if (klaster[pi][3] >= 2) {
                    pusat.push([
                        klaster[pi][0] / klaster[pi][3],
                        klaster[pi][1] / klaster[pi][3],
                        klaster[pi][2] / klaster[pi][3],
                        klaster[pi][3]
                    ]);
                }
            }
            if (pusat.length < 3) return null;
            pusat.sort(function(a, b) { return b[3] - a[3]; });
            var pts = pusat.slice(0, 3);

            var susunan = [];
            for (var i0 = 0; i0 < 3; i0++) {
                var p0 = pts[i0];
                var lain = [];
                for (var j0 = 0; j0 < 3; j0++) if (j0 !== i0) lain.push(pts[j0]);
                var pasang = [[lain[0], lain[1]], [lain[1], lain[0]]];
                for (var ps = 0; ps < 2; ps++) {
                    var pa = pasang[ps][0], pb = pasang[ps][1];
                    var vx1 = pa[0] - p0[0], vy1 = pa[1] - p0[1];
                    var vx2 = pb[0] - p0[0], vy2 = pb[1] - p0[1];
                    var l1 = Math.hypot(vx1, vy1), l2 = Math.hypot(vx2, vy2);
                    if (l1 > 0 && l2 > 0) {
                        var cosA = Math.abs((vx1 * vx2 + vy1 * vy2) / (l1 * l2));
                        var rasioL = Math.abs(l1 - l2) / Math.max(l1, l2);
                        if (cosA + rasioL < 0.45) {
                            susunan.push([p0, pa, pb, cosA + rasioL]);
                        }
                    }
                }
            }
            susunan.sort(function(a, b) { return a[3] - b[3]; });

            for (var s = 0; s < susunan.length; s++) {
                var teks = ekstrakDataQR(bin, w, h, susunan[s][0], susunan[s][1], susunan[s][2]);
                if (teks) return teks;
            }
            return null;
        }

        function ekstrakDataQR(bin, w, h, tl, tr, bl) {
            var dist = (Math.hypot(tr[0] - tl[0], tr[1] - tl[1]) + Math.hypot(bl[0] - tl[0], bl[1] - tl[1])) / 2.0;
            var modSize = (tl[2] + tr[2] + bl[2]) / 3.0;
            var est = Math.round((dist / modSize + 7) / 4.0) * 4 + 1;
            var size = (Math.abs(est - 21) <= Math.abs(est - 25)) ? 21 : 25;
            var span = size - 7.0;

            var ux = (tr[0] - tl[0]) / span, uy = (tr[1] - tl[1]) / span;
            var vx = (bl[0] - tl[0]) / span, vy = (bl[1] - tl[1]) / span;
            var ox = tl[0] - 3.5 * ux - 3.5 * vx;
            var oy = tl[1] - 3.5 * uy - 3.5 * vy;

            var grid = [];
            for (var r = 0; r < size; r++) {
                var baris = new Uint8Array(size);
                for (var c = 0; c < size; c++) {
                    var px = Math.round(ox + (c + 0.5) * ux + (r + 0.5) * vx);
                    var py = Math.round(oy + (c + 0.5) * uy + (r + 0.5) * vy);
                    if (px >= 0 && px < w && py >= 0 && py < h) {
                        baris[c] = bin[py * w + px];
                    }
                }
                grid.push(baris);
            }

            var FORMAT_ALL = [
                [0x77C4, 0], [0x72F3, 1], [0x7DAA, 2], [0x789D, 3],
                [0x662F, 4], [0x6318, 5], [0x6C41, 6], [0x6976, 7]
            ];
            var coords1 = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
            var fmtBits = 0;
            for (var f = 0; f < 15; f++) {
                fmtBits = (fmtBits << 1) | grid[coords1[f][0]][coords1[f][1]];
            }

            var bestMask = 0, bestDiff = 99;
            for (var fi = 0; fi < FORMAT_ALL.length; fi++) {
                var xorVal = FORMAT_ALL[fi][0] ^ fmtBits;
                var diff = 0;
                while (xorVal) { diff += xorVal & 1; xorVal >>= 1; }
                if (diff < bestDiff) { bestDiff = diff; bestMask = FORMAT_ALL[fi][1]; }
            }
            if (bestDiff > 4) return null;

            var func = [];
            for (var fr = 0; fr < size; fr++) func.push(new Uint8Array(size));
            for (var a = 0; a < 9; a++) for (var b = 0; b < 9; b++) func[a][b] = 1;
            for (var a2 = 0; a2 < 9; a2++) for (var b2 = size - 8; b2 < size; b2++) func[a2][b2] = 1;
            for (var a3 = size - 8; a3 < size; a3++) for (var b3 = 0; b3 < 9; b3++) func[a3][b3] = 1;
            for (var t = 0; t < size; t++) { func[6][t] = 1; func[t][6] = 1; }
            if (size === 25) {
                for (var ar = 16; ar < 21; ar++) for (var ac = 16; ac < 21; ac++) func[ar][ac] = 1;
            }

            var bits = [];
            var up = true;
            var col = size - 1;
            while (col > 0) {
                if (col === 6) col--;
                for (var step = 0; step < size; step++) {
                    var row = up ? (size - 1 - step) : step;
                    for (var dc = 0; dc >= -1; dc--) {
                        var cc = col + dc;
                        if (!func[row][cc]) {
                            var val = grid[row][cc];
                            var cond = false;
                            if (bestMask === 0) cond = (row + cc) % 2 === 0;
                            else if (bestMask === 1) cond = row % 2 === 0;
                            else if (bestMask === 2) cond = cc % 3 === 0;
                            else if (bestMask === 3) cond = (row + cc) % 3 === 0;
                            else if (bestMask === 4) cond = (Math.floor(row / 2) + Math.floor(cc / 3)) % 2 === 0;
                            else if (bestMask === 5) cond = ((row * cc) % 2) + ((row * cc) % 3) === 0;
                            else if (bestMask === 6) cond = (((row * cc) % 2) + ((row * cc) % 3)) % 2 === 0;
                            else if (bestMask === 7) cond = (((row + cc) % 2) + ((row * cc) % 3)) % 2 === 0;
                            if (cond) val ^= 1;
                            bits.push(val);
                        }
                    }
                }
                up = !up;
                col -= 2;
            }

            var cw = [];
            for (var bi = 0; bi + 8 <= bits.length; bi += 8) {
                var byteVal = 0;
                for (var bj = 0; bj < 8; bj++) byteVal = (byteVal << 1) | bits[bi + bj];
                cw.push(byteVal);
            }

            var dataCap = (size === 21) ? 19 : 34;
            var eccLen = (size === 21) ? 7 : 10;
            if (!cekReedSolomon(cw, dataCap, eccLen)) return null;

            var mode = (bits[0] << 3) | (bits[1] << 2) | (bits[2] << 1) | bits[3];
            if (mode !== 4) return null;

            var len = 0;
            for (var li = 4; li < 12; li++) len = (len << 1) | bits[li];
            if (len <= 0 || 12 + len * 8 > bits.length) return null;

            var teksHasil = "";
            for (var ci2 = 0; ci2 < len; ci2++) {
                var ch = 0;
                for (var cj = 0; cj < 8; cj++) ch = (ch << 1) | bits[12 + ci2 * 8 + cj];
                teksHasil += String.fromCharCode(ch);
            }
            return teksHasil;
        }