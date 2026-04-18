(function () {
    "use strict";

    if (window.plugin_lampac_themes_ready) return;

    var config = {
        version: '1.0.0',
        name: 'Lampac Themes',
        pluginId: 'lampac_themes'
    };

    var TH = {
        seeds: {
            danger_below: 5,
            good_from: 10,
            top_from: 20
        },
        bitrate: {
            warn_from: 50,
            danger_from: 100
        },
        size: {
            mid_from_gb: 50,
            high_from_gb: 100,
            top_from_gb: 200
        },
        debounce_ms: 60
    };

    // ─── Card & focus styles ───────────────────────────────────────────────────

    var cardStyles = {
        '.card__type': {
            'font-size': '1em',
            'padding': '0.4em 0.6em',
            'font-weight': '700',
            'top': '0',
            'left': '0',
            'right': 'auto',
            'bottom': 'auto',
            'border-radius': '1em 0 1em 0'
        },
        '.card--movie .card__type': {
            'background': '#27ae60',
            'color': '#fff'
        },
        '.card--tv .card__type': {
            'background': '#3498db',
            'color': '#fff'
        },
        '.card__vote': {
            'top': '0',
            'right': '0',
            'left': 'auto',
            'bottom': 'auto',
            'font-size': '1em',
            'padding': '0.4em 0.6em',
            'border-radius': '0 1em 0 1em'
        },
        '.card__quality': {
            'right': '0',
            'left': 'auto',
            'bottom': '2.4em',
            'top': 'auto',
            'border-radius': '1em 0 0 1em'
        },
        '.card-watched': {
            'bottom': '4em'
        },
        '.card__age': {
            'position': 'absolute',
            'right': '0',
            'left': 'auto',
            'bottom': '0',
            'top': 'auto',
            'font-size': '1em',
            'padding': '0.4em 0.6em',
            'border-radius': '1em 0 1em 0',
            'background': 'rgba(0,0,0,0.6)',
            'color': '#fff',
            'font-weight': '700'
        },
        '.card.focus .card__view::after, .card.hover .card__view::after': {
            'border-color': 'rgba(255, 255, 255, 0.9)',
            'box-shadow': '0 0 0.8em 0.3em rgba(255, 255, 255, 0.7), 0 0 1.8em 0.6em rgba(255, 255, 255, 0.35)'
        },
        '.torrent-item.selector.focus, .torrent-serial.selector.focus, .torrent-file.selector.focus': {
            'box-shadow': 'none'
        },
        '.torrent-item.focus::after': {
            'border': '0.24em solid rgba(255, 255, 255, 0.9)',
            'box-shadow': '0 0 0.4em 0.15em rgba(255, 255, 255, 0.7), 0 0 0.8em 0.3em rgba(255, 255, 255, 0.3)',
            'border-radius': '0.9em'
        },
        '.watched-history.selector.focus::after': {
            'border-color': 'rgba(255, 255, 255, 0.9)',
            'box-shadow': '0 0 0.4em 0.15em rgba(255, 255, 255, 0.7), 0 0 0.8em 0.3em rgba(255, 255, 255, 0.3)'
        },
        '.online-prestige.focus::after': {
            'box-shadow': '0 0 0.4em 0.15em rgba(255, 255, 255, 0.7), 0 0 0.8em 0.3em rgba(255, 255, 255, 0.3)'
        },
        '.full-episode.focus::after': {
            'box-shadow': '0 0 0.4em 0.15em rgba(255, 255, 255, 0.7), 0 0 0.8em 0.3em rgba(255, 255, 255, 0.3)'
        },
        '.card-more.focus .card-more__box::after': {
            'box-shadow': '0 0 0.8em 0.3em rgba(255, 255, 255, 0.7), 0 0 1.8em 0.6em rgba(255, 255, 255, 0.35)'
        },
        '.torrent-item, .watched-history, .online-prestige + .online-prestige, .online-prestige-watched': {
            'background-color': 'rgba(255,255,255,0.1)'
        }
    };

    // ─── Torrent badge styles ──────────────────────────────────────────────────

    var torrentStyles = {
        '.torrent-item__bitrate > span.ts-bitrate, .torrent-item__seeds > span.ts-seeds, .torrent-item__grabs > span.ts-grabs, .torrent-item__size.ts-size': {
            'display': 'inline-flex',
            '-webkit-box-align': 'center',
            '-webkit-align-items': 'center',
            '-moz-box-align': 'center',
            '-ms-flex-align': 'center',
            'align-items': 'center',
            '-webkit-box-pack': 'center',
            '-webkit-justify-content': 'center',
            '-moz-box-pack': 'center',
            '-ms-flex-pack': 'center',
            'justify-content': 'center',
            'box-sizing': 'border-box',
            'min-height': '1.7em',
            'padding': '0.15em 0.45em',
            'border-radius': '0.5em',
            'font-weight': '700',
            'font-size': '0.9em',
            'line-height': '1',
            'white-space': 'nowrap',
            'vertical-align': 'middle',
            'font-variant-numeric': 'tabular-nums'
        },
        '.torrent-item__bitrate, .torrent-item__grabs, .torrent-item__seeds': {
            'margin-right': '0.55em'
        },
        '.torrent-item__seeds > span.ts-seeds': {
            color: '#fff',
            'background-color': 'rgba(92, 212, 176, 0.14)',
            border: '0.15em solid rgba(92, 212, 176, 0.90)',
            'box-shadow': '0 0 0.75em rgba(92, 212, 176, 0.28)'
        },
        '.torrent-item__seeds > span.ts-seeds.low-seeds': {
            color: '#fff',
            'background-color': 'rgba(255, 95, 109, 0.14)',
            border: '0.15em solid rgba(255, 95, 109, 0.82)',
            'box-shadow': '0 0 0.65em rgba(255, 95, 109, 0.26)'
        },
        '.torrent-item__seeds > span.ts-seeds.good-seeds': {
            color: '#fff',
            'background-color': 'rgba(67, 206, 162, 0.16)',
            border: '0.15em solid rgba(67, 206, 162, 0.92)',
            'box-shadow': '0 0 0.9em rgba(67, 206, 162, 0.34)'
        },
        '.torrent-item__seeds > span.ts-seeds.high-seeds': {
            color: '#fff',
            background: 'linear-gradient(135deg, rgba(255, 195, 113, 0.28), rgba(67, 206, 162, 0.10))',
            border: '0.15em solid rgba(255, 195, 113, 0.92)',
            'box-shadow': '0 0 0.95em rgba(255, 195, 113, 0.38)'
        },
        '.torrent-item__grabs > span.ts-grabs': {
            color: '#fff',
            'background-color': 'rgba(77, 182, 255, 0.12)',
            border: '0.15em solid rgba(77, 182, 255, 0.82)',
            'box-shadow': '0 0 0.35em rgba(77, 182, 255, 0.16)'
        },
        '.torrent-item__grabs > span.ts-grabs.high-grabs': {
            color: '#fff',
            background: 'linear-gradient(135deg, rgba(77, 182, 255, 0.18), rgba(52, 152, 219, 0.10))',
            border: '0.15em solid rgba(77, 182, 255, 0.92)',
            'box-shadow': '0 0 0.55em rgba(77, 182, 255, 0.22)'
        },
        '.torrent-item__bitrate > span.ts-bitrate': {
            color: '#fff',
            'background-color': 'rgba(67, 206, 162, 0.10)',
            border: '0.15em solid rgba(92, 212, 176, 0.78)',
            'box-shadow': '0 0 0.45em rgba(92, 212, 176, 0.20)'
        },
        '.torrent-item__bitrate > span.ts-bitrate.high-bitrate': {
            color: '#fff',
            background: 'linear-gradient(135deg, rgba(255, 195, 113, 0.28), rgba(67, 206, 162, 0.10))',
            border: '0.15em solid rgba(255, 195, 113, 0.92)',
            'box-shadow': '0 0 0.95em rgba(255, 195, 113, 0.38)'
        },
        '.torrent-item__bitrate > span.ts-bitrate.very-high-bitrate': {
            color: '#fff',
            background: 'linear-gradient(135deg, rgba(255, 95, 109, 0.28), rgba(67, 206, 162, 0.08))',
            border: '0.15em solid rgba(255, 95, 109, 0.92)',
            'box-shadow': '0 0 1.05em rgba(255, 95, 109, 0.40)'
        },
        '.torrent-item__size.ts-size': {
            color: '#fff',
            'background-color': 'rgba(92, 212, 176, 0.12)',
            border: '0.15em solid rgba(92, 212, 176, 0.82)',
            'box-shadow': '0 0 0.7em rgba(92, 212, 176, 0.26)',
            'font-weight': '700'
        },
        '.torrent-item__size.ts-size.mid-size': {
            color: '#fff',
            'background-color': 'rgba(67, 206, 162, 0.16)',
            border: '0.15em solid rgba(67, 206, 162, 0.92)',
            'box-shadow': '0 0 0.9em rgba(67, 206, 162, 0.34)'
        },
        '.torrent-item__size.ts-size.high-size': {
            color: '#fff',
            background: 'linear-gradient(135deg, rgba(255, 195, 113, 0.28), rgba(67, 206, 162, 0.10))',
            border: '0.15em solid rgba(255, 195, 113, 0.95)',
            'box-shadow': '0 0 1.05em rgba(255, 195, 113, 0.40)'
        },
        '.torrent-item__size.ts-size.top-size': {
            color: '#fff',
            background: 'linear-gradient(135deg, rgba(255, 95, 109, 0.28), rgba(67, 206, 162, 0.08))',
            border: '0.15em solid rgba(255, 95, 109, 0.95)',
            'box-shadow': '0 0 1.1em rgba(255, 95, 109, 0.42)'
        },
        '.scroll__body': {
            margin: '5px'
        }
    };

    // ─── Style injection ───────────────────────────────────────────────────────

    function addStyles() {
        var allStyles = Object.assign({}, cardStyles, torrentStyles);
        var css = Object.keys(allStyles)
            .map(function (selector) {
                var props = allStyles[selector];
                var rules = Object.keys(props)
                    .map(function (prop) { return prop + ': ' + props[prop] + ' !important'; })
                    .join('; ');
                return selector + ' { ' + rules + ' }';
            })
            .join('\n');

        var style = document.createElement("style");
        style.setAttribute('data-' + config.pluginId + '-styles', 'true');
        style.textContent = css;
        document.head.appendChild(style);
    }

    // ─── Card label patching ───────────────────────────────────────────────────

    function patchVote(card) {
        var vote = card.querySelector(".card__vote");
        if (!vote) return;
        vote.style.background = "";
    }

    function patchLabel(el) {
        var text = el.textContent.trim();
        if (text === "TV" || text === "Сериал") {
            el.textContent = "Сериал";
            var card = el.closest(".card, .card_view");
            if (card) card.classList.add("card--tv");
        } else if (text === "MOV" || text === "Фильм") {
            el.textContent = "Фильм";
            var card = el.closest(".card, .card_view");
            if (card) card.classList.add("card--movie");
        }
    }

    function patchCard(card) {
        if (card.__labelPatched) return;
        card.__labelPatched = true;

        var existing = card.querySelector(".card__type");
        if (existing) {
            patchLabel(existing);
        } else {
            var view = card.querySelector(".card__view");
            if (view) {
                card.classList.add("card--movie");
                var label = document.createElement("div");
                label.className = "card__type";
                label.textContent = "Фильм";
                view.appendChild(label);
            }
        }

        patchVote(card);

        var age = card.querySelector(".card__age");
        var view = card.querySelector(".card__view");
        if (age && view && age.parentNode !== view) {
            view.appendChild(age);
        }
    }

    function patchFullStart(card) {
        if (!card) return;
        var poster = document.querySelector(".full-start-new__poster");
        if (!poster) return;

        var existing = poster.querySelector(".card__type");
        if (existing) existing.remove();

        var label = document.createElement("div");
        label.className = "card__type";

        if (card.name) {
            poster.classList.add("card--tv");
            poster.classList.remove("card--movie");
            label.textContent = "Сериал";
        } else {
            poster.classList.add("card--movie");
            poster.classList.remove("card--tv");
            label.textContent = "Фильм";
        }

        poster.appendChild(label);
    }

    function patchAll() {
        document.querySelectorAll(".card").forEach(patchCard);
    }

    // ─── Torrent badge update ──────────────────────────────────────────────────

    function tsParseFloat(text) {
        var t = ((text || '') + '').trim();
        var m = t.match(/(\d+(?:[.,]\d+)?)/);
        return m ? (parseFloat(m[1].replace(',', '.')) || 0) : 0;
    }

    function tsParseInt(text) {
        var t = ((text || '') + '').trim();
        var v = parseInt(t, 10);
        return isNaN(v) ? 0 : v;
    }

    function tsApplyTier(el, classesToClear, classToAdd) {
        try {
            for (var i = 0; i < classesToClear.length; i++) el.classList.remove(classesToClear[i]);
            if (classToAdd) el.classList.add(classToAdd);
        } catch (e) { }
    }

    function tsParseSizeToGb(text) {
        try {
            var t = ((text || '') + '').replace(/\u00A0/g, ' ').trim();
            var m = t.match(/(\d+(?:[.,]\d+)?)\s*(kb|mb|gb|tb|кб|мб|гб|тб)/i);
            if (!m) return null;

            var num = parseFloat((m[1] || '0').replace(',', '.')) || 0;
            var unit = (m[2] || '').toLowerCase();
            var gb = 0;

            if (unit === 'tb' || unit === 'тб') gb = num * 1024;
            else if (unit === 'gb' || unit === 'гб') gb = num;
            else if (unit === 'mb' || unit === 'мб') gb = num / 1024;
            else if (unit === 'kb' || unit === 'кб') gb = num / (1024 * 1024);
            else gb = 0;

            return gb;
        } catch (e) {
            return null;
        }
    }

    var tsUpdateTimer = null;
    function scheduleUpdate(delayMs) {
        try {
            if (tsUpdateTimer) clearTimeout(tsUpdateTimer);
        } catch (e) { }
        var ms = typeof delayMs === 'number' ? delayMs : TH.debounce_ms;
        tsUpdateTimer = setTimeout(function () {
            tsUpdateTimer = null;
            updateTorrentStyles();
        }, ms);
    }

    function updateTorrentStyles() {
        try {
            document.querySelectorAll('.torrent-item__seeds span').forEach(function (span) {
                var value = tsParseInt(span.textContent);
                span.classList.add('ts-seeds');
                var seedTier = '';
                if (value < TH.seeds.danger_below) seedTier = 'low-seeds';
                else if (value >= TH.seeds.top_from) seedTier = 'high-seeds';
                else if (value >= TH.seeds.good_from) seedTier = 'good-seeds';
                tsApplyTier(span, ['low-seeds', 'good-seeds', 'high-seeds'], seedTier);
            });

            document.querySelectorAll('.torrent-item__bitrate span').forEach(function (span) {
                var value = tsParseFloat(span.textContent);
                span.classList.add('ts-bitrate');
                var brTier = '';
                if (value > TH.bitrate.danger_from) brTier = 'very-high-bitrate';
                else if (value >= TH.bitrate.warn_from) brTier = 'high-bitrate';
                tsApplyTier(span, ['high-bitrate', 'very-high-bitrate'], brTier);
            });

            document.querySelectorAll('.torrent-item__grabs span').forEach(function (span) {
                var value = tsParseInt(span.textContent);
                span.classList.add('ts-grabs');
                tsApplyTier(span, ['high-grabs'], value > 10 ? 'high-grabs' : '');
            });

            document.querySelectorAll('.torrent-item__size').forEach(function (el) {
                var text = (el.textContent || '');
                el.classList.add('ts-size');
                var gb = tsParseSizeToGb(text);
                if (gb === null) {
                    tsApplyTier(el, ['mid-size', 'high-size', 'top-size'], '');
                    return;
                }
                var szTier = '';
                if (gb > TH.size.top_from_gb) szTier = 'top-size';
                else if (gb >= TH.size.high_from_gb) szTier = 'high-size';
                else if (gb >= TH.size.mid_from_gb) szTier = 'mid-size';
                tsApplyTier(el, ['mid-size', 'high-size', 'top-size'], szTier);
            });
        } catch (e) {
            console.error(config.name, 'torrent update error:', e);
        }
    }

    // ─── DOM observers ────────────────────────────────────────────────────────

    function observe() {
        var cardObserver = new MutationObserver(function (mutations) {
            mutations.forEach(function (m) {
                m.addedNodes.forEach(function (node) {
                    if (node.nodeType !== 1) return;
                    if (node.classList && node.classList.contains("card")) {
                        patchCard(node);
                    } else {
                        node.querySelectorAll(".card").forEach(patchCard);
                    }
                });
            });
        });
        cardObserver.observe(document.body, { childList: true, subtree: true });

        var torrentObserver = new MutationObserver(function (mutations) {
            var needsUpdate = false;
            for (var i = 0; i < mutations.length; i++) {
                var mutation = mutations[i];
                if (mutation.addedNodes && mutation.addedNodes.length) {
                    needsUpdate = true;
                    break;
                }
                if (mutation.type === 'characterData' ||
                    (mutation.type === 'childList' && mutation.target &&
                        mutation.target.classList &&
                        (mutation.target.classList.contains('torrent-item__bitrate') ||
                            mutation.target.classList.contains('torrent-item__seeds') ||
                            mutation.target.classList.contains('torrent-item__grabs') ||
                            mutation.target.classList.contains('torrent-item__size')))) {
                    needsUpdate = true;
                    break;
                }
            }
            if (needsUpdate) scheduleUpdate();
        });
        torrentObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
        scheduleUpdate(0);
    }

    // ─── Plugin registration ───────────────────────────────────────────────────

    function registerPlugin() {
        try {
            if (typeof Lampa !== 'undefined') {
                Lampa.Manifest = Lampa.Manifest || {};
                Lampa.Manifest.plugins = Lampa.Manifest.plugins || {};
                Lampa.Manifest.plugins[config.pluginId] = {
                    type: 'other',
                    name: config.name,
                    version: config.version,
                    description: 'Стили карточек, фокуса и торрент-бейджей.'
                };
            }
        } catch (e) {
            console.error(config.name, 'register error:', e);
        } finally {
            window.plugin_lampac_themes_ready = true;
        }
    }

    // ─── Init ─────────────────────────────────────────────────────────────────

    addStyles();
    patchAll();
    observe();

    if (window.appready) {
        registerPlugin();
        scheduleUpdate(200);
    } else if (typeof Lampa !== 'undefined' && Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') {
                registerPlugin();
                scheduleUpdate(200);
            }
        });
    } else {
        setTimeout(registerPlugin, 500);
    }

    Lampa.Listener.follow("full", function (e) {
        if (e.type === "complite" && e.object && e.object.card) {
            setTimeout(function () {
                patchFullStart(e.object.card);
            }, 100);
        }
    });

    console.log(config.name, 'loaded, version:', config.version);

})();
