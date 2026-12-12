/*!
 * moneymap.js
 * Animated MoneyMap cards as a web component.
 *
 *   <skybound-moneymap type="networth"></skybound-moneymap>
 *
 * Types: networth, networth-line, cashflow, cashflow-line, builder, events, report, ipad, ipad-bare, ipad-long, ipad-long-bare
 * Attributes:
 *   type     which card to show (default: networth)
 *   static   show the finished card with no animation
 *   resume   when the card comes back into view, carry on from where it
 *            paused (default: start again from the beginning)
 * Each card loops while it is on screen, pauses when it is not, and shows
 * the finished card for people who turn off motion. No dependencies.
 * Figures are illustrative.
 */
(() => {
"use strict";
const CSS = ":host { display: block; width: 100%; line-height: 1.5; -webkit-font-smoothing: antialiased; }\n:host([hidden]) { display: none; }\n*, *::before, *::after { box-sizing: border-box; }\n:host {\n --sb-white: #ffffff;\n --sb-light-200: #f9f8fa;\n --sb-light-300: #f3f1f5;\n --sb-light-400: #e7e4eb;\n --sb-light-500: #d0c9d8;\n --sb-light-600: #b8aec4;\n --sb-light-700: #a193b1;\n --sb-light-800: #89789d;\n --sb-dark-800: #493462;\n --sb-dark-900: #3a2a52;\n --sb-text: color-mix(in srgb, #3a2a52 90%, #fff);\n --sb-text-o60: color-mix(in srgb, #3a2a52 60%, #fff);\n --sb-border: color-mix(in srgb, #3a2a52 14%, transparent);\n --sb-accent-300: #49bcc5;\n --sb-accent-500: #2b95a5;\n --sb-accent-800: #1b606b;\n --sb-green: #4db591;\n --sb-red: #b5436c;\n --sb-font-body: \"Open Sans\", system-ui, sans-serif;\n --sb-font-heading: \"Cormorant\", Georgia, serif;\n }\n.mmc { container-type: inline-size; width: 100%; }\n.mmc_card {\n font-size: calc(100cqw / 40); /* 1em = 1/40 of the width */\n font-family: var(--sb-font-body);\n color: var(--sb-text);\n background: var(--sb-white);\n border-radius: 2em;\n padding: 2.25em 2.25em 2em;\n box-shadow: 0 2em 5em -2em rgba(20, 12, 32, .45);\n user-select: none;\n }\n.mmc_card svg text { font-family: var(--sb-font-body); }\n.mmc_head { display: flex; justify-content: space-between; align-items: baseline; }\n.mmc_title {\n font-weight: 600; font-size: 2.25em; line-height: 1;\n letter-spacing: -.02em; color: var(--sb-dark-900);\n }\n.mmc_by { font-size: .875em; color: var(--sb-text-o60); }\n.mmc_note { font-size: .75em; color: var(--sb-text-o60); margin-top: 1em; }\n.mmc_chips { display: flex; flex-wrap: wrap; gap: .5em; margin-top: 1.25em; }\n.mmc_chip {\n display: inline-flex; align-items: center; gap: .5em;\n font-size: .8125em; font-weight: 600; padding: .5em 1em; border-radius: 100vw;\n }\n.mmc_dot { width: .6em; height: .6em; border-radius: 50%; flex: none; }\n.is-school { background: #e3f3f4; color: var(--sb-accent-800); }\n.is-school .mmc_dot, .mmc_dot.is-school { background: var(--sb-accent-300); }\n.is-home { background: var(--sb-light-400); color: var(--sb-dark-900); }\n.is-home .mmc_dot, .mmc_dot.is-home { background: var(--sb-light-800); }\n.is-retire { background: #e2f2ec; color: #2c6b55; }\n.is-retire .mmc_dot, .mmc_dot.is-retire { background: var(--sb-green); }\n.mmc_stats {\n display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 1.5em;\n border-top: .0625em solid var(--sb-border); border-bottom: .0625em solid var(--sb-border);\n }\n.mmc_stat { padding: .9em 0 .9em 1.1em; border-left: .0625em solid var(--sb-border); }\n.mmc_stat:first-child { padding-left: 0; border-left: 0; }\n.mmc_stat-label { font-size: .6875em; color: var(--sb-text-o60); letter-spacing: .02em; }\n.mmc_stat-value {\n font-weight: 600; letter-spacing: -.02em; font-size: 1.5em; line-height: 1.2;\n color: var(--sb-dark-900); margin-top: .15em;\n }\n.mmc_stat--accent .mmc_stat-value { color: var(--sb-accent-500); }\n.mmc_stat--good .mmc_stat-value { color: #2f8a6a; }\n.mmc_chart-head { display: flex; justify-content: space-between; align-items: center; margin: 1.4em 0 .6em; }\n.mmc_chart-title { font-size: .8125em; font-weight: 600; color: var(--sb-dark-900); }\n.mmc_legend { display: flex; gap: 1em; }\n.mmc_legend-item { display: flex; align-items: center; gap: .4em; font-size: .6875em; }\n.mmc_legend-dot { width: .8em; height: .8em; border-radius: .2em; }\n.mmc_legend-line { width: 1.1em; height: .2em; border-radius: 1em; }\n.mmc_svg { display: block; width: 100%; height: auto; }\n.mmc_tabs {\n display: flex; gap: .2em; margin-top: 1.4em;\n padding: .3em; background: var(--sb-light-300); border-radius: 100vw;\n }\n.mmc_tab {\n flex: 1; text-align: center; font-size: .75em; padding: .6em 0;\n border-radius: 100vw; color: var(--sb-text-o60);\n }\n.mmc_tab--active {\n background: #fff; color: var(--sb-dark-900); font-weight: 600;\n box-shadow: 0 .15em .5em -.1em color-mix(in srgb, #3a2a52 20%, transparent);\n }\n.mmc_btn {\n display: inline-flex; align-items: center; gap: .5em;\n font-size: .8125em; font-weight: 600; color: #fff;\n background: var(--sb-accent-300); padding: .75em 1.5em; border-radius: 100vw;\n }\n.mmc_btn--dark { background: var(--sb-dark-900); }\n.mmc_btn svg { width: 1.1em; height: 1.1em; }\n.mmc_rows { display: grid; gap: .5em; margin-top: 1.25em; }\n.mmc_row {\n display: flex; align-items: center; gap: .9em;\n padding: .85em 1.1em; border-radius: 1em;\n background: var(--sb-light-200); border: .0625em solid var(--sb-border);\n }\n.mmc_row-icon {\n width: 1.6em; height: 1.6em; border-radius: 50%; flex: none;\n display: grid; place-items: center;\n background: #fff; border: .0625em solid var(--sb-border); color: var(--sb-accent-500);\n }\n.mmc_row-icon svg { width: .8em; height: .8em; }\n.mmc_row-main { flex: 1; }\n.mmc_row-name { font-size: .875em; font-weight: 600; color: var(--sb-dark-900); }\n.mmc_row-sub { font-size: .75em; color: var(--sb-text-o60); margin-top: .1em; }\n.mmc_row-sub b { color: var(--sb-dark-900); font-weight: 600; }\n.mmc_row-tag {\n font-size: .6875em; font-weight: 600; padding: .35em .8em; border-radius: 100vw;\n display: inline-flex; align-items: center; gap: .45em;\n }\n.mmc_form {\n margin-top: -.25em; padding: 1.1em; border-radius: 0 0 1em 1em;\n background: var(--sb-light-200); border: .0625em solid var(--sb-border); border-top: 0;\n }\n.mmc_row--open { border-radius: 1em 1em 0 0; background: #fff; border-color: var(--sb-accent-300); }\n.mmc_row--open .mmc_row-icon { background: var(--sb-accent-300); color: #fff; border-color: var(--sb-accent-300); }\n.mmc_form-grid { display: grid; grid-template-columns: 2fr 1fr 1.2fr 1.4fr; gap: .8em .7em; }\n.mmc_field-label { font-size: .625em; color: var(--sb-text-o60); margin-bottom: .45em; letter-spacing: .02em; }\n.mmc_field {\n display: flex; justify-content: space-between; align-items: center;\n font-size: .8125em; color: var(--sb-dark-900); font-weight: 500;\n background: #fff; border: .0625em solid var(--sb-border); border-radius: .6em;\n padding: .65em .8em; white-space: nowrap;\n }\n.mmc_field svg { width: .8em; height: .8em; color: var(--sb-light-800); }\n.span-2 { grid-column: span 2; }\n.mmc_form-foot { display: flex; align-items: center; justify-content: space-between; margin-top: 1.1em; }\n.mmc_toggles { display: flex; gap: 1.25em; }\n.mmc_toggle { display: flex; align-items: center; gap: .5em; font-size: .75em; }\n.mmc_switch { width: 2.3em; height: 1.3em; border-radius: 100vw; background: var(--sb-light-500); position: relative; }\n.mmc_switch::after {\n content: \"\"; position: absolute; top: .15em; left: .15em; width: 1em; height: 1em;\n border-radius: 50%; background: #fff; box-shadow: 0 .1em .25em rgba(0,0,0,.15);\n }\n.mmc_switch.is-on { background: var(--sb-accent-300); }\n.mmc_switch.is-on::after { left: 1.15em; }\n.mmc_section-label { font-size: .75em; font-weight: 600; color: var(--sb-dark-900); margin: 1.5em 0 .8em; }\n.mmc_checks { display: grid; grid-template-columns: 1fr 1fr; gap: .6em; }\n.mmc_check {\n display: flex; align-items: center; gap: .75em; padding: .85em 1em; border-radius: 1em;\n border: .0625em solid var(--sb-border); font-size: .8125em; color: var(--sb-text-o60);\n }\n.mmc_check.is-checked { color: var(--sb-dark-900); font-weight: 600; border-color: var(--sb-accent-300); background: #f1f9fa; }\n.mmc_box {\n width: 1.35em; height: 1.35em; border-radius: .35em; flex: none;\n border: .1em solid var(--sb-light-600); display: grid; place-items: center; background: #fff;\n }\n.is-checked .mmc_box { background: var(--sb-accent-300); border-color: var(--sb-accent-300); color: #fff; }\n.mmc_box svg { width: .8em; height: .8em; }\n.mmc_summary {\n font-size: .8125em; line-height: 1.6; padding: 1.1em 1.25em; border-radius: 1em;\n background: var(--sb-light-200); border: .0625em solid var(--sb-border);\n }\n.mmc_report-foot { display: flex; justify-content: space-between; align-items: center; margin-top: 1.4em; }\n.mmc_meta { font-size: .75em; color: var(--sb-text-o60); }\n.mmc_timeline { position: relative; margin-top: 1.5em; display: grid; gap: .6em; }\n.mmc_timeline::before {\n content: \"\"; position: absolute; left: 1.05em; top: 1.5em; bottom: 1.5em;\n border-left: .125em dashed var(--sb-light-500);\n }\n.mmc_event { display: flex; align-items: center; gap: 1em; position: relative; }\n.mmc_event-pin {\n width: 2.1em; height: 2.1em; border-radius: 50%; flex: none;\n display: grid; place-items: center; color: #fff;\n }\n.mmc_event-pin svg { width: 1em; height: 1em; }\n.mmc_event-body {\n flex: 1; display: flex; align-items: center; justify-content: space-between;\n padding: .8em 1.1em; border-radius: 1em;\n background: var(--sb-light-200); border: .0625em solid var(--sb-border);\n }\n.mmc_event-name { font-size: .9375em; font-weight: 600; color: var(--sb-dark-900); }\n.mmc_event-when { text-align: right; }\n.mmc_event-age { font-size: .8125em; font-weight: 600; color: var(--sb-dark-900); }\n.mmc_event-year { font-size: .6875em; color: var(--sb-text-o60); }\n.mmc_add { display: flex; justify-content: center; margin-top: 1.1em; }\n.mmc_recs {\n margin-top: 1.4em; padding: 1em 1.1em; border-radius: 1em;\n background: #eef8f9; border: .0625em solid color-mix(in srgb, #49bcc5 35%, transparent);\n }\n.mmc_recs-title { font-size: .75em; font-weight: 600; color: var(--sb-accent-800); display: flex; align-items: center; gap: .5em; }\n.mmc_recs-title svg { width: 1.1em; height: 1.1em; }\n.mmc_recs-list { display: flex; gap: .6em; margin-top: .75em; }\n.mmc_rec {\n flex: 1; display: flex; align-items: center; justify-content: space-between;\n background: #fff; border-radius: .8em; padding: .65em .8em;\n border: .0625em solid var(--sb-border);\n }\n.mmc_rec-name { font-size: .6875em; color: var(--sb-text-o60); }\n.mmc_rec-value { font-size: .875em; font-weight: 600; color: var(--sb-dark-900); }\n.mmc_rec-plus {\n width: 1.6em; height: 1.6em; border-radius: 50%; background: var(--sb-accent-300);\n color: #fff; display: grid; place-items: center;\n }\n.mmc_rec-plus svg { width: .8em; height: .8em; }\n.mmc_card { position: relative; overflow: hidden; }\n.mmc_stat-value, .mmc_field, .mmc_meta { font-variant-numeric: tabular-nums; }\n.mmc_tabs { position: relative; }\n.mmc_tab { position: relative; z-index: 1; }\n.mmc_tab-ind {\n position: absolute; top: .3em; bottom: .3em; left: 0; width: 0;\n background: #fff; border-radius: 100vw;\n box-shadow: 0 .15em .5em -.1em color-mix(in srgb, #3a2a52 20%, transparent);\n }\n.mmc_tabs.is-anim .mmc_tab--active { background: transparent; box-shadow: none; }\n.mmc_field.is-focus { border-color: var(--sb-accent-300); box-shadow: 0 0 0 .2em color-mix(in srgb, #49bcc5 20%, transparent); }\n.mmc_row-open-tags { margin-left: auto; }\n.mmc_btn { position: relative; overflow: hidden; justify-content: center; white-space: nowrap; }\n.mmc_check:not(.is-checked) .mmc_box svg { visibility: hidden; }\n.mmc_btn > span { position: relative; }\n.mmc_btn.is-done { background: var(--sb-green); }\n.mmc_btn--save { min-width: 7.2em; }\n.mmc_btn--report { min-width: 13em; }\n.mmc_btn > .mmc_progress { position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: var(--sb-accent-500); }\n.mmc_val:empty::before { content: \"\\200b\"; }\n.mmc_saved { visibility: hidden; }\n.mmc_saved.is-on { visibility: visible; }\n.mmc_timeline::before { content: none; }\n.mmc_tl-line {\n position: absolute; left: 1.05em; top: 1.5em; bottom: 1.5em;\n border-left: .125em dashed var(--sb-light-500); transform-origin: top;\n }\n.mmc_rec-plus { gap: .35em; }\n.mmc_rec-plus .mmc_added { display: none; font-size: .75em; font-weight: 600; }\n.mmc_rec-plus.is-added { width: auto; padding: 0 .7em; border-radius: 100vw; background: var(--sb-green); display: inline-flex; align-items: center; height: 1.6em; }\n.mmc_rec-plus.is-added .mmc_added { display: inline; }\n.mmc_rec-plus .mmc_tick { display: none; }\n.mmc_rec-plus.is-added .mmc_tick { display: block; }\n.mmc_rec-plus.is-added .mmc_plus { display: none; }\n.mmc_tap {\n position: absolute; left: 0; top: 0; width: 2.4em; height: 2.4em;\n margin: -1.2em 0 0 -1.2em; border-radius: 50%; pointer-events: none; z-index: 5;\n background: color-mix(in srgb, #3a2a52 22%, transparent);\n border: .15em solid rgba(255,255,255,.95);\n box-shadow: 0 .3em 1em -.2em rgba(20,12,32,.35);\n opacity: 0;\n }\n.mmc_tap-ring {\n position: absolute; inset: -.15em; border-radius: 50%;\n border: .15em solid var(--sb-accent-300); opacity: 0;\n }\n.ipad { container-type: inline-size; width: 100%; }\n.ipad_device {\n font-size: calc(100cqw / 75.2); /* 72em screen + 2 x 1.6em bezel */\n background: #1d1726; padding: 1.6em; border-radius: 3.3em;\n box-shadow: 0 2.5em 6em -2em rgba(20, 12, 32, .5), inset 0 0 0 .12em #3a3346;\n user-select: none;\n }\n.ipad_screen {\n position: relative; overflow: hidden;\n width: 72em; height: 54em; border-radius: 1.8em;\n display: flex; background: var(--sb-light-200);\n font-family: var(--sb-font-body); color: var(--sb-text);\n }\n.ipad_screen > .mmc_inner { display: flex; width: 100%; height: 100%; }\n.ipad_screen svg text { font-family: var(--sb-font-body); }\n.ipad_side {\n width: 13.5em; flex: none; background: var(--sb-dark-900); color: var(--sb-light-500);\n padding: 2em 1.1em 1.5em; display: flex; flex-direction: column;\n }\n.ipad_brand { padding: 0 .8em 1.75em; }\n.ipad_logo { font-size: .9375em; font-weight: 600; letter-spacing: .32em; color: #fff; }\n.ipad_suite { font-size: .6875em; color: var(--sb-light-700); margin-top: .35em; letter-spacing: .04em; }\n.ipad_group { font-size: .5625em; font-weight: 600; letter-spacing: .14em; text-transform: uppercase;\n color: var(--sb-light-800); padding: 0 1.45em; margin: 1.2em 0 .7em; }\n.ipad_nav { position: relative; display: grid; gap: .15em; }\n.ipad_nav-ind {\n position: absolute; left: 0; right: 0; top: 0; height: 2.5em; border-radius: .8em;\n background: rgba(255,255,255,.1); box-shadow: inset .2em 0 0 var(--sb-accent-300);\n }\n.ipad_nav-item {\n position: relative; display: flex; align-items: center; gap: .75em;\n height: 2.5em; padding: 0 .8em; border-radius: .8em;\n font-size: 1em;\n }\n.ipad_nav-item span { font-size: .8125em; }\n.ipad_nav-item svg { width: 1.05em; height: 1.05em; flex: none; opacity: .8; }\n.ipad_nav-item.is-active { color: #fff; font-weight: 600; }\n.ipad_nav-item.is-active svg { opacity: 1; color: var(--sb-accent-300); }\n.ipad_user {\n margin-top: auto; display: flex; align-items: center; gap: .7em;\n padding: .8em; border-radius: .9em; background: rgba(255,255,255,.06);\n }\n.ipad_avatar { width: 2.1em; height: 2.1em; border-radius: 50%; background: var(--sb-light-800);\n display: grid; place-items: center; color: #fff; font-size: .75em; font-weight: 600; }\n.ipad_user-name { font-size: .75em; color: #fff; font-weight: 600; }\n.ipad_user-role { font-size: .625em; color: var(--sb-light-700); }\n.ipad_main { flex: 1; min-width: 0; padding: 1.75em 2em 1.75em; display: flex; flex-direction: column; gap: 1.25em; }\n.ipad_top { display: flex; justify-content: space-between; align-items: center; }\n.ipad_search {\n display: flex; align-items: center; gap: .6em; width: 18em; height: 2.4em; padding: 0 1em;\n background: #fff; border: .0625em solid var(--sb-border); border-radius: 100vw;\n font-size: .8125em; color: var(--sb-text-o60);\n }\n.ipad_search svg { width: 1em; height: 1em; }\n.ipad_top-right { display: flex; align-items: center; gap: 1.4em; font-size: .8125em; }\n.ipad_top-right .mmc_switch { font-size: 1.1em; }\n.ipad_bell { width: 2.4em; height: 2.4em; border-radius: 50%; background: #fff; border: .0625em solid var(--sb-border);\n display: grid; place-items: center; color: var(--sb-dark-900); }\n.ipad_bell svg { width: 1.1em; height: 1.1em; }\n.ipad_head { display: flex; justify-content: space-between; align-items: flex-end; }\n.ipad_tag { display: inline-block; font-size: .6875em; font-weight: 600; color: #fff; background: var(--sb-accent-300);\n padding: .4em 1em; border-radius: 100vw; }\n.ipad_title { font-size: 2.125em; font-weight: 600; letter-spacing: -.02em; color: var(--sb-dark-900); margin: .25em 0 .2em; line-height: 1.1; }\n.ipad_meta { font-size: .75em; color: var(--sb-text-o60); }\n.ipad_meta b { color: var(--sb-dark-900); font-weight: 600; }\n.ipad_meta i { font-style: normal; color: var(--sb-light-600); margin: 0 .5em; }\n.ipad_actions { display: flex; gap: .6em; }\n.ipad_action { display: inline-flex; align-items: center; gap: .5em; font-size: .75em; font-weight: 600;\n padding: .75em 1.2em; border-radius: 100vw; background: #fff; border: .0625em solid var(--sb-border); color: var(--sb-dark-900); }\n.ipad_action--primary { background: var(--sb-accent-300); border-color: var(--sb-accent-300); color: #fff; }\n.ipad_action svg { width: 1.1em; height: 1.1em; }\n.ipad_stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1em; }\n.ipad_stat { background: #fff; border: .0625em solid var(--sb-border); border-radius: 1.1em; padding: 1em 1.25em; }\n.ipad_stat-label { font-size: .6875em; color: var(--sb-text-o60); }\n.ipad_stat-value { font-size: 1.625em; font-weight: 600; letter-spacing: -.02em; color: var(--sb-dark-900);\n margin-top: .15em; font-variant-numeric: tabular-nums; }\n.ipad_stat--accent .ipad_stat-value { color: var(--sb-accent-500); }\n.ipad_chart { flex: 1; min-height: 0; background: #fff; border: .0625em solid var(--sb-border); border-radius: 1.25em;\n padding: 1.1em 1.4em 1em; display: flex; flex-direction: column; }\n.ipad_chart-head { display: flex; justify-content: space-between; align-items: center; }\n.ipad_chart .mmc_tabs { margin: 0; width: 30em; }\n.ipad_chart-sub { display: flex; justify-content: space-between; align-items: center; margin: 1em 0 .5em; }\n.ipad_chart .mmc_chips { margin: 0; }\n.ipad_chart .mmc_chip { font-size: .6875em; }\n.ipad_svg { display: block; width: 100%; height: auto; }\n.ipad--bare .ipad_device {\n font-size: calc(100cqw / 72);\n background: none; padding: 0; border-radius: 0; box-shadow: none;\n }\n.ipad--bare .ipad_screen {\n box-shadow: 0 2.5em 6em -2em rgba(20, 12, 32, .45), 0 0 0 .0625em var(--sb-border);\n }\n.ipad_side { will-change: transform; }\n.ipad_dim { position: absolute; inset: 0; background: rgba(29, 23, 38, .38); opacity: 0; z-index: 3; }\n.ipad_panel {\n position: absolute; top: 0; right: 0; bottom: 0; width: 36em; z-index: 4;\n background: #fff; display: flex; flex-direction: column;\n padding: 1.75em 2em 1.75em;\n box-shadow: -1.5em 0 4em -1em rgba(20, 12, 32, .35);\n transform: translateX(100%);\n }\n.ipad_panel-head { display: flex; justify-content: space-between; align-items: center; }\n.ipad_panel-title { font-size: 1.375em; font-weight: 600; letter-spacing: -.02em; color: var(--sb-dark-900); }\n.ipad_panel-sub { font-size: .75em; color: var(--sb-text-o60); margin-top: .25em; }\n.ipad_close { width: 2.2em; height: 2.2em; border-radius: 50%; border: .0625em solid var(--sb-border);\n display: grid; place-items: center; color: var(--sb-dark-900); }\n.ipad_close svg { width: .9em; height: .9em; }\n.ipad_panel .mmc_tabs { margin-top: 1.25em; }\n.ipad_panel .mmc_timeline { margin-top: 1.75em; }\n.ipad_panel .mmc_recs { margin-top: auto; }\n.ipad_views { position: relative; flex: 1; min-height: 0; }\n.ipad_view { position: absolute; inset: 0; display: flex; flex-direction: column; }\n.ipad_view--wd { opacity: 0; }\n.ipad_panel .mmc_rows { margin-top: 1.5em; }";
const TEMPLATES = {"networth": "<div class=\"mmc\" data-mm=\"networth\"><div class=\"mmc_card\" aria-hidden=\"true\"><div class=\"mmc_head\"><div class=\"mmc_title\">MoneyMap</div><div class=\"mmc_by\">Built with your adviser</div></div><div class=\"mmc_chips\"><span class=\"mmc_chip is-school\"><span class=\"mmc_dot\"></span>School fees 2027–40</span><span class=\"mmc_chip is-home\"><span class=\"mmc_dot\"></span>Home abroad 2030</span><span class=\"mmc_chip is-retire\"><span class=\"mmc_dot\"></span>Retire 2041</span></div><div class=\"mmc_stats\"><div class=\"mmc_stat\"><div class=\"mmc_stat-label\">Savings today</div><div class=\"mmc_stat-value\">$175,000</div></div><div class=\"mmc_stat mmc_stat--accent\"><div class=\"mmc_stat-label\">At retirement · 2041</div><div class=\"mmc_stat-value\">$1,496,789</div></div><div class=\"mmc_stat\"><div class=\"mmc_stat-label\">Still left in 2070</div><div class=\"mmc_stat-value\">$312,000</div></div></div><div class=\"mmc_chart-head\"><div class=\"mmc_chart-title\">Net worth by year</div><div class=\"mmc_legend\"><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-accent-500)\"></span>Investments</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-light-600)\"></span>Cash</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-dark-800)\"></span>Pension</div></div></div><svg class=\"mmc_svg\" viewBox=\"0 0 640 288\" data-chart=\"networth\"></svg><div class=\"mmc_note\">Illustrative example, not a forecast.</div></div></div>", "networth-line": "<div class=\"mmc\" data-mm=\"networthLine\"><div class=\"mmc_card\" aria-hidden=\"true\"><div class=\"mmc_head\"><div class=\"mmc_title\">MoneyMap</div><div class=\"mmc_by\">Built with your adviser</div></div><div class=\"mmc_chips\"><span class=\"mmc_chip is-school\"><span class=\"mmc_dot\"></span>School fees 2027–40</span><span class=\"mmc_chip is-home\"><span class=\"mmc_dot\"></span>Home abroad 2030</span><span class=\"mmc_chip is-retire\"><span class=\"mmc_dot\"></span>Retire 2041</span></div><div class=\"mmc_stats\"><div class=\"mmc_stat\"><div class=\"mmc_stat-label\">Savings today</div><div class=\"mmc_stat-value\">$175,000</div></div><div class=\"mmc_stat mmc_stat--accent\"><div class=\"mmc_stat-label\">At retirement · 2041</div><div class=\"mmc_stat-value\">$1,496,789</div></div><div class=\"mmc_stat\"><div class=\"mmc_stat-label\">Still left in 2070</div><div class=\"mmc_stat-value\">$312,000</div></div></div><div class=\"mmc_chart-head\"><div class=\"mmc_chart-title\">Net worth by year</div><div class=\"mmc_legend\"><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-accent-500)\"></span>Investments</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-light-600)\"></span>Cash</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-dark-800)\"></span>Pension</div></div></div><svg class=\"mmc_svg\" viewBox=\"0 0 640 288\" data-chart=\"networth-line\"></svg><div class=\"mmc_note\">Illustrative example, not a forecast.</div></div></div>", "cashflow": "<div class=\"mmc\" data-mm=\"cashflow\"><div class=\"mmc_card\" aria-hidden=\"true\"><div class=\"mmc_head\"><div class=\"mmc_title\">Money in &amp; out</div><div class=\"mmc_by\">Year by year</div></div><div class=\"mmc_stats\"><div class=\"mmc_stat\"><div class=\"mmc_stat-label\">Income this year</div><div class=\"mmc_stat-value\">$150,000</div></div><div class=\"mmc_stat\"><div class=\"mmc_stat-label\">Spending this year</div><div class=\"mmc_stat-value\">$104,000</div></div><div class=\"mmc_stat mmc_stat--good\"><div class=\"mmc_stat-label\">Left to save</div><div class=\"mmc_stat-value\">+$46,000</div></div></div><div class=\"mmc_chart-head\"><div class=\"mmc_chart-title\">Cash flow by year</div><div class=\"mmc_legend\"><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-dark-800)\"></span>Income</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-green)\"></span>Withdrawals</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-red)\"></span>Spending</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-accent-300)\"></span>Saving</div></div></div><svg class=\"mmc_svg\" viewBox=\"0 0 640 300\" data-chart=\"cashflow\"></svg><div class=\"mmc_note\">Illustrative example, not a forecast.</div></div></div>", "cashflow-line": "<div class=\"mmc\" data-mm=\"cashflowLine\"><div class=\"mmc_card\" aria-hidden=\"true\"><div class=\"mmc_head\"><div class=\"mmc_title\">Money in &amp; out</div><div class=\"mmc_by\">Year by year</div></div><div class=\"mmc_stats\"><div class=\"mmc_stat\"><div class=\"mmc_stat-label\">Income this year</div><div class=\"mmc_stat-value\">$150,000</div></div><div class=\"mmc_stat\"><div class=\"mmc_stat-label\">Spending this year</div><div class=\"mmc_stat-value\">$104,000</div></div><div class=\"mmc_stat mmc_stat--good\"><div class=\"mmc_stat-label\">Left to save</div><div class=\"mmc_stat-value\">+$46,000</div></div></div><div class=\"mmc_chart-head\"><div class=\"mmc_chart-title\">Cash flow by year</div><div class=\"mmc_legend\"><div class=\"mmc_legend-item\"><span class=\"mmc_legend-line\" style=\"background:var(--sb-dark-800)\"></span>Income</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-line\" style=\"background:var(--sb-red)\"></span>Spending</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:color-mix(in srgb, #49bcc5 45%, #fff)\"></span>Saving</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:color-mix(in srgb, #4db591 45%, #fff)\"></span>Withdrawals</div></div></div><svg class=\"mmc_svg\" viewBox=\"0 0 640 300\" data-chart=\"cashflow-line\"></svg><div class=\"mmc_note\">Illustrative example, not a forecast.</div></div></div>", "builder": "<div class=\"mmc\" data-mm=\"builder\"><div class=\"mmc_card\" aria-hidden=\"true\"><div class=\"mmc_head\"><div class=\"mmc_title\">Builder</div><div class=\"mmc_by\">Built with your adviser</div></div><div class=\"mmc_tabs\"><span class=\"mmc_tab\">Events</span><span class=\"mmc_tab\">Assets</span><span class=\"mmc_tab\">Income</span><span class=\"mmc_tab\">Spending</span><span class=\"mmc_tab mmc_tab--active\">Withdrawals</span><span class=\"mmc_tab\">Saving</span></div><div class=\"mmc_rows\"><div class=\"mmc_row\"><span class=\"mmc_row-icon\"><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg></span><div class=\"mmc_row-main\"><div class=\"mmc_row-name\">Pension drawdown</div><div class=\"mmc_row-sub\"><b>$4,000</b>/mo · from Pension</div></div><span class=\"mmc_row-tag is-retire\"><span class=\"mmc_dot\"></span>Retire 2041</span></div><div class=\"mmc_row\"><span class=\"mmc_row-icon\"><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg></span><div class=\"mmc_row-main\"><div class=\"mmc_row-name\">Home deposit</div><div class=\"mmc_row-sub\"><b>$90,000</b> once · from Cash</div></div><span class=\"mmc_row-tag is-home\"><span class=\"mmc_dot\"></span>Home abroad 2030</span></div><div class=\"mmc_row mmc_row--open\"><span class=\"mmc_row-icon\" data-open-icon><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M2 6h8\"/></svg></span><div class=\"mmc_row-main\"><div class=\"mmc_row-name\">Retirement income</div><div class=\"mmc_row-sub\"><b>$3,000</b>/mo · from Investments</div></div><span class=\"mmc_row-tag is-retire mmc_saved\"><span class=\"mmc_dot\"></span>Saved</span></div></div><div class=\"mmc_form\"><div class=\"mmc_form-grid\"><div><div class=\"mmc_field-label\">Name</div><div class=\"mmc_field\" data-f=\"name\"><span class=\"mmc_val\">Retirement income</span></div></div><div><div class=\"mmc_field-label\">Currency</div><div class=\"mmc_field\" data-f=\"cur\"><span class=\"mmc_val\">USD</span><svg viewBox=\"0 0 12 12\" fill=\"currentColor\"><path d=\"M2 4h8L6 9Z\"/></svg></div></div><div><div class=\"mmc_field-label\">Amount</div><div class=\"mmc_field\" data-f=\"amount\"><span class=\"mmc_val\">3,000</span></div></div><div><div class=\"mmc_field-label\">How often</div><div class=\"mmc_field\" data-f=\"often\"><span class=\"mmc_val\">Monthly</span><svg viewBox=\"0 0 12 12\" fill=\"currentColor\"><path d=\"M2 4h8L6 9Z\"/></svg></div></div><div><div class=\"mmc_field-label\">From age – to age</div><div class=\"mmc_field\" data-f=\"ages\"><span class=\"mmc_val\">65&nbsp;&nbsp;–&nbsp;&nbsp;90</span></div></div><div class=\"span-2\"><div class=\"mmc_field-label\">Take from account</div><div class=\"mmc_field\" data-f=\"account\"><span class=\"mmc_val\">Investments</span><svg viewBox=\"0 0 12 12\" fill=\"currentColor\"><path d=\"M2 4h8L6 9Z\"/></svg></div></div><div><div class=\"mmc_field-label\">Growth rate</div><div class=\"mmc_field\" data-f=\"growth\"><span class=\"mmc_val\">3%</span></div></div></div><div class=\"mmc_form-foot\"><div class=\"mmc_toggles\"><div class=\"mmc_toggle\"><span class=\"mmc_switch is-on\"></span>Adjust for inflation</div><div class=\"mmc_toggle\"><span class=\"mmc_switch\"></span>Link to an event</div></div><span class=\"mmc_btn mmc_btn--save\" data-save><span>Save</span></span></div></div></div></div>", "events": "<div class=\"mmc\" data-mm=\"events\"><div class=\"mmc_card\" aria-hidden=\"true\"><div class=\"mmc_head\"><div class=\"mmc_title\">Life events</div><div class=\"mmc_by\">Built with your adviser</div></div><div class=\"mmc_timeline\"><div class=\"mmc_tl-line\"></div><div class=\"mmc_event\"><span class=\"mmc_event-pin\" style=\"background:var(--sb-accent-300)\"><svg viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M8 2 1 5.5 8 9l5.5-2.75V10H15V5.5Zm-4 5.3V10c0 1.1 1.8 2.5 4 2.5s4-1.4 4-2.5V7.3L8 9.3Z\"/></svg></span><div class=\"mmc_event-body\"><div class=\"mmc_event-name\">School fees</div><div class=\"mmc_event-when\"><div class=\"mmc_event-age\">Age 51–64</div><div class=\"mmc_event-year\">2027–2040</div></div></div></div><div class=\"mmc_event\"><span class=\"mmc_event-pin\" style=\"background:var(--sb-light-800)\"><svg viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M8 1.8 1.5 7.2l.9 1.1 1.1-.9V14h4v-3.5h1V14h4V7.4l1.1.9.9-1.1Z\"/></svg></span><div class=\"mmc_event-body\"><div class=\"mmc_event-name\">Home abroad</div><div class=\"mmc_event-when\"><div class=\"mmc_event-age\">Age 54</div><div class=\"mmc_event-year\">2030</div></div></div></div><div class=\"mmc_event\"><span class=\"mmc_event-pin\" style=\"background:var(--sb-green)\"><svg viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M3.5 1.5h1v13h-1Zm1.5.5h8l-2 3 2 3H5Z\"/></svg></span><div class=\"mmc_event-body\"><div class=\"mmc_event-name\">Retirement</div><div class=\"mmc_event-when\"><div class=\"mmc_event-age\">Age 65</div><div class=\"mmc_event-year\">2041</div></div></div></div></div><div class=\"mmc_add\"><span class=\"mmc_btn mmc_btn--dark\"><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg>Add an event</span></div><div class=\"mmc_recs\"><div class=\"mmc_recs-title\"><svg viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M8 1l1.6 4.4L14 7l-4.4 1.6L8 13l-1.6-4.4L2 7l4.4-1.6Z\"/></svg> Suggested from your first meeting </div><div class=\"mmc_recs-list\"><div class=\"mmc_rec\"><div><div class=\"mmc_rec-name\">Rental income</div><div class=\"mmc_rec-value\">$2,500/mo</div></div><span class=\"mmc_rec-plus\"><svg class=\"mmc_plus\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg><svg class=\"mmc_tick\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"width:.8em;height:.8em\"><path d=\"m2.5 6.2 2.3 2.3 4.7-5\"/></svg><span class=\"mmc_added\">Added</span></span></div><div class=\"mmc_rec\"><div><div class=\"mmc_rec-name\">Other income</div><div class=\"mmc_rec-value\">$500/mo</div></div><span class=\"mmc_rec-plus\"><svg class=\"mmc_plus\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg><svg class=\"mmc_tick\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"width:.8em;height:.8em\"><path d=\"m2.5 6.2 2.3 2.3 4.7-5\"/></svg><span class=\"mmc_added\">Added</span></span></div></div></div><div class=\"mmc_note\">Illustrative example.</div></div></div>", "report": "<div class=\"mmc\" data-mm=\"report\"><div class=\"mmc_card\" aria-hidden=\"true\"><div class=\"mmc_head\"><div class=\"mmc_title\">Your report</div><div class=\"mmc_by\">Built with your adviser</div></div><div class=\"mmc_section-label\">Choose what to include</div><div class=\"mmc_checks\"><div class=\"mmc_check is-checked\"><span class=\"mmc_box\"><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m2.5 6.2 2.3 2.3 4.7-5\"/></svg></span>Money in &amp; out</div><div class=\"mmc_check is-checked\"><span class=\"mmc_box\"><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m2.5 6.2 2.3 2.3 4.7-5\"/></svg></span>Net worth</div><div class=\"mmc_check\"><span class=\"mmc_box\"></span>Surplus &amp; shortfall</div><div class=\"mmc_check\"><span class=\"mmc_box\"></span>Illustration</div></div><div class=\"mmc_section-label\">Summary</div><div class=\"mmc_summary\"> A year-by-year view of your money, from today to later life. It shows your income, spending, savings and investments, and where you may have a shortfall or a surplus. All figures allow for inflation, growth, saving and withdrawals. </div><div class=\"mmc_report-foot\"><span class=\"mmc_meta\" data-count>PDF · 2 sections selected</span><span class=\"mmc_btn mmc_btn--report\" data-download><span class=\"mmc_progress\"></span><span data-label>Download report</span></span></div></div></div>", "ipad": "<div class=\"ipad\" data-mm=\"ipad\"><div class=\"ipad_device\" aria-hidden=\"true\"><div class=\"ipad_screen\"><aside class=\"ipad_side\"><div class=\"ipad_brand\"><div class=\"ipad_logo\">SKYBOUND</div><div class=\"ipad_suite\">Advice Suite</div></div><div class=\"ipad_group\">Advice tools</div><div class=\"ipad_nav\"><div class=\"ipad_nav-ind\"></div><div class=\"ipad_nav-item is-active\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 7.5 8 3l5.5 4.5V13a.5.5 0 0 1-.5.5H9.5V10h-3v3.5H3a.5.5 0 0 1-.5-.5Z\"/></svg><span>Dashboard</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"8\" cy=\"8\" r=\"5.5\"/><path d=\"m10.2 5.8-1.3 3.1-3.1 1.3 1.3-3.1Z\"/></svg><span>Discovery</span></div><div class=\"ipad_nav-item\" data-target><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 4.2 6 2.5l4 1.7 4-1.7v9.3L10 13.5l-4-1.7-4 1.7Z\"/><path d=\"M6 2.5v9.3M10 4.2v9.3\"/></svg><span>MoneyMap</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5a5.5 5.5 0 0 1 5.5 5.5h-11A5.5 5.5 0 0 1 8 2.5Z\"/><path d=\"M8 8v4.5a1.2 1.2 0 0 1-2.4 0\"/></svg><span>Pensions</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 12.5 6 8.5l2.5 2L13.5 4.5\"/><path d=\"M10.5 4.5h3v3\"/></svg><span>Investments</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2 13 4v4c0 3-2.2 5.2-5 6-2.8-.8-5-3-5-6V4Z\"/></svg><span>Risk profile</span></div></div><div class=\"ipad_group\">Clients</div><div class=\"ipad_nav\"><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"6\" cy=\"5.5\" r=\"2.3\"/><path d=\"M2 13c.4-2.2 2-3.5 4-3.5s3.6 1.3 4 3.5\"/><path d=\"M10.5 3.5a2.2 2.2 0 0 1 0 4.2M12 9.8c1 .5 1.8 1.6 2 3.2\"/></svg><span>Client list</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"3.5\" width=\"11\" height=\"10\" rx=\"1.5\"/><path d=\"M2.5 6.5h11M5.5 2v3M10.5 2v3\"/></svg><span>Appointments</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 1.8h5l3 3v9.4H4Z\"/><path d=\"M9 1.8v3h3M6 8.5h4M6 11h4\"/></svg><span>Reports</span></div></div><div class=\"ipad_user\"><span class=\"ipad_avatar\">SW</span><div><div class=\"ipad_user-name\">Adviser</div><div class=\"ipad_user-role\">Skybound Wealth</div></div></div></aside><main class=\"ipad_main\"><div class=\"ipad_top\" data-rise><div class=\"ipad_search\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"7\" cy=\"7\" r=\"4.5\"/><path d=\"m10.5 10.5 3 3\"/></svg>Search clients, plans…</div><div class=\"ipad_top-right\"><span style=\"display:flex;align-items:center;gap:.6em\">Client view <span class=\"mmc_switch\"></span></span><span class=\"ipad_bell\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3Z\"/><path d=\"M6.5 14a1.6 1.6 0 0 0 3 0\"/></svg></span></div></div><div class=\"ipad_head\" data-rise><div><span class=\"ipad_tag\">MoneyMap</span><div class=\"ipad_title\">MoneyMap for life</div><div class=\"ipad_meta\"><b>Sample client</b><i>·</i>Age 50<i>·</i>Plan to 2070<i>·</i>Updated 16 minutes ago</div></div><div class=\"ipad_actions\"><span class=\"ipad_action\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 3v10M3 8h10\"/></svg>Add item</span><span class=\"ipad_action ipad_action--primary\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5v7.5M5 7l3 3 3-3M3 13h10\"/></svg>Report</span></div></div><div class=\"ipad_stats\" data-rise><div class=\"ipad_stat\"><div class=\"ipad_stat-label\">Savings today</div><div class=\"ipad_stat-value\">$175,000</div></div><div class=\"ipad_stat ipad_stat--accent\"><div class=\"ipad_stat-label\">At retirement · 2041</div><div class=\"ipad_stat-value\">$1,496,789</div></div><div class=\"ipad_stat\"><div class=\"ipad_stat-label\">Still left in 2070</div><div class=\"ipad_stat-value\">$312,000</div></div></div><div class=\"ipad_chart\" data-rise><div class=\"ipad_chart-head\"><div class=\"mmc_tabs\"><span class=\"mmc_tab\">Money in &amp; out</span><span class=\"mmc_tab mmc_tab--active\">Net worth</span><span class=\"mmc_tab\">Net savings</span><span class=\"mmc_tab\">By year</span></div><div class=\"mmc_legend\"><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-accent-500)\"></span>Investments</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-light-600)\"></span>Cash</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-dark-800)\"></span>Pension</div></div></div><div class=\"ipad_chart-sub\"><div class=\"mmc_chart-title\">Net worth by year</div><div class=\"mmc_chips\"><span class=\"mmc_chip is-school\"><span class=\"mmc_dot\"></span>School fees 2027–40</span><span class=\"mmc_chip is-home\"><span class=\"mmc_dot\"></span>Home abroad 2030</span><span class=\"mmc_chip is-retire\"><span class=\"mmc_dot\"></span>Retire 2041</span></div></div><svg class=\"ipad_svg\" viewBox=\"0 0 960 468\" data-chart=\"ipad-networth\"></svg></div></main></div></div></div>", "ipad-bare": "<div class=\"ipad ipad--bare\" data-mm=\"ipadBare\"><div class=\"ipad_device\" aria-hidden=\"true\"><div class=\"ipad_screen\"><aside class=\"ipad_side\"><div class=\"ipad_brand\"><div class=\"ipad_logo\">SKYBOUND</div><div class=\"ipad_suite\">Advice Suite</div></div><div class=\"ipad_group\">Advice tools</div><div class=\"ipad_nav\"><div class=\"ipad_nav-ind\"></div><div class=\"ipad_nav-item is-active\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 7.5 8 3l5.5 4.5V13a.5.5 0 0 1-.5.5H9.5V10h-3v3.5H3a.5.5 0 0 1-.5-.5Z\"/></svg><span>Dashboard</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"8\" cy=\"8\" r=\"5.5\"/><path d=\"m10.2 5.8-1.3 3.1-3.1 1.3 1.3-3.1Z\"/></svg><span>Discovery</span></div><div class=\"ipad_nav-item\" data-target><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 4.2 6 2.5l4 1.7 4-1.7v9.3L10 13.5l-4-1.7-4 1.7Z\"/><path d=\"M6 2.5v9.3M10 4.2v9.3\"/></svg><span>MoneyMap</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5a5.5 5.5 0 0 1 5.5 5.5h-11A5.5 5.5 0 0 1 8 2.5Z\"/><path d=\"M8 8v4.5a1.2 1.2 0 0 1-2.4 0\"/></svg><span>Pensions</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 12.5 6 8.5l2.5 2L13.5 4.5\"/><path d=\"M10.5 4.5h3v3\"/></svg><span>Investments</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2 13 4v4c0 3-2.2 5.2-5 6-2.8-.8-5-3-5-6V4Z\"/></svg><span>Risk profile</span></div></div><div class=\"ipad_group\">Clients</div><div class=\"ipad_nav\"><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"6\" cy=\"5.5\" r=\"2.3\"/><path d=\"M2 13c.4-2.2 2-3.5 4-3.5s3.6 1.3 4 3.5\"/><path d=\"M10.5 3.5a2.2 2.2 0 0 1 0 4.2M12 9.8c1 .5 1.8 1.6 2 3.2\"/></svg><span>Client list</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"3.5\" width=\"11\" height=\"10\" rx=\"1.5\"/><path d=\"M2.5 6.5h11M5.5 2v3M10.5 2v3\"/></svg><span>Appointments</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 1.8h5l3 3v9.4H4Z\"/><path d=\"M9 1.8v3h3M6 8.5h4M6 11h4\"/></svg><span>Reports</span></div></div><div class=\"ipad_user\"><span class=\"ipad_avatar\">SW</span><div><div class=\"ipad_user-name\">Adviser</div><div class=\"ipad_user-role\">Skybound Wealth</div></div></div></aside><main class=\"ipad_main\"><div class=\"ipad_top\" data-rise><div class=\"ipad_search\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"7\" cy=\"7\" r=\"4.5\"/><path d=\"m10.5 10.5 3 3\"/></svg>Search clients, plans…</div><div class=\"ipad_top-right\"><span style=\"display:flex;align-items:center;gap:.6em\">Client view <span class=\"mmc_switch\"></span></span><span class=\"ipad_bell\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3Z\"/><path d=\"M6.5 14a1.6 1.6 0 0 0 3 0\"/></svg></span></div></div><div class=\"ipad_head\" data-rise><div><span class=\"ipad_tag\">MoneyMap</span><div class=\"ipad_title\">MoneyMap for life</div><div class=\"ipad_meta\"><b>Sample client</b><i>·</i>Age 50<i>·</i>Plan to 2070<i>·</i>Updated 16 minutes ago</div></div><div class=\"ipad_actions\"><span class=\"ipad_action\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 3v10M3 8h10\"/></svg>Add item</span><span class=\"ipad_action ipad_action--primary\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5v7.5M5 7l3 3 3-3M3 13h10\"/></svg>Report</span></div></div><div class=\"ipad_stats\" data-rise><div class=\"ipad_stat\"><div class=\"ipad_stat-label\">Savings today</div><div class=\"ipad_stat-value\">$175,000</div></div><div class=\"ipad_stat ipad_stat--accent\"><div class=\"ipad_stat-label\">At retirement · 2041</div><div class=\"ipad_stat-value\">$1,496,789</div></div><div class=\"ipad_stat\"><div class=\"ipad_stat-label\">Still left in 2070</div><div class=\"ipad_stat-value\">$312,000</div></div></div><div class=\"ipad_chart\" data-rise><div class=\"ipad_chart-head\"><div class=\"mmc_tabs\"><span class=\"mmc_tab\">Money in &amp; out</span><span class=\"mmc_tab mmc_tab--active\">Net worth</span><span class=\"mmc_tab\">Net savings</span><span class=\"mmc_tab\">By year</span></div><div class=\"mmc_legend\"><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-accent-500)\"></span>Investments</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-light-600)\"></span>Cash</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-dark-800)\"></span>Pension</div></div></div><div class=\"ipad_chart-sub\"><div class=\"mmc_chart-title\">Net worth by year</div><div class=\"mmc_chips\"><span class=\"mmc_chip is-school\"><span class=\"mmc_dot\"></span>School fees 2027–40</span><span class=\"mmc_chip is-home\"><span class=\"mmc_dot\"></span>Home abroad 2030</span><span class=\"mmc_chip is-retire\"><span class=\"mmc_dot\"></span>Retire 2041</span></div></div><svg class=\"ipad_svg\" viewBox=\"0 0 960 468\" data-chart=\"ipad-networth-bare\"></svg></div></main></div></div></div>", "ipad-long": "<div class=\"ipad\" data-mm=\"ipadLong\"><div class=\"ipad_device\" aria-hidden=\"true\"><div class=\"ipad_screen\"><aside class=\"ipad_side\"><div class=\"ipad_brand\"><div class=\"ipad_logo\">SKYBOUND</div><div class=\"ipad_suite\">Advice Suite</div></div><div class=\"ipad_group\">Advice tools</div><div class=\"ipad_nav\"><div class=\"ipad_nav-ind\"></div><div class=\"ipad_nav-item is-active\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 7.5 8 3l5.5 4.5V13a.5.5 0 0 1-.5.5H9.5V10h-3v3.5H3a.5.5 0 0 1-.5-.5Z\"/></svg><span>Dashboard</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"8\" cy=\"8\" r=\"5.5\"/><path d=\"m10.2 5.8-1.3 3.1-3.1 1.3 1.3-3.1Z\"/></svg><span>Discovery</span></div><div class=\"ipad_nav-item\" data-target><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 4.2 6 2.5l4 1.7 4-1.7v9.3L10 13.5l-4-1.7-4 1.7Z\"/><path d=\"M6 2.5v9.3M10 4.2v9.3\"/></svg><span>MoneyMap</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5a5.5 5.5 0 0 1 5.5 5.5h-11A5.5 5.5 0 0 1 8 2.5Z\"/><path d=\"M8 8v4.5a1.2 1.2 0 0 1-2.4 0\"/></svg><span>Pensions</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 12.5 6 8.5l2.5 2L13.5 4.5\"/><path d=\"M10.5 4.5h3v3\"/></svg><span>Investments</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2 13 4v4c0 3-2.2 5.2-5 6-2.8-.8-5-3-5-6V4Z\"/></svg><span>Risk profile</span></div></div><div class=\"ipad_group\">Clients</div><div class=\"ipad_nav\"><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"6\" cy=\"5.5\" r=\"2.3\"/><path d=\"M2 13c.4-2.2 2-3.5 4-3.5s3.6 1.3 4 3.5\"/><path d=\"M10.5 3.5a2.2 2.2 0 0 1 0 4.2M12 9.8c1 .5 1.8 1.6 2 3.2\"/></svg><span>Client list</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"3.5\" width=\"11\" height=\"10\" rx=\"1.5\"/><path d=\"M2.5 6.5h11M5.5 2v3M10.5 2v3\"/></svg><span>Appointments</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 1.8h5l3 3v9.4H4Z\"/><path d=\"M9 1.8v3h3M6 8.5h4M6 11h4\"/></svg><span>Reports</span></div></div><div class=\"ipad_user\"><span class=\"ipad_avatar\">SW</span><div><div class=\"ipad_user-name\">Adviser</div><div class=\"ipad_user-role\">Skybound Wealth</div></div></div></aside><main class=\"ipad_main\"><div class=\"ipad_top\" data-rise><div class=\"ipad_search\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"7\" cy=\"7\" r=\"4.5\"/><path d=\"m10.5 10.5 3 3\"/></svg>Search clients, plans…</div><div class=\"ipad_top-right\"><span style=\"display:flex;align-items:center;gap:.6em\">Client view <span class=\"mmc_switch\"></span></span><span class=\"ipad_bell\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3Z\"/><path d=\"M6.5 14a1.6 1.6 0 0 0 3 0\"/></svg></span></div></div><div class=\"ipad_head\" data-rise><div><span class=\"ipad_tag\">MoneyMap</span><div class=\"ipad_title\">MoneyMap for life</div><div class=\"ipad_meta\"><b>Sample client</b><i>·</i>Age 50<i>·</i>Plan to 2070<i>·</i>Updated 16 minutes ago</div></div><div class=\"ipad_actions\"><span class=\"ipad_action\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 3v10M3 8h10\"/></svg>Add item</span><span class=\"ipad_action ipad_action--primary\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5v7.5M5 7l3 3 3-3M3 13h10\"/></svg>Report</span></div></div><div class=\"ipad_stats\" data-rise><div class=\"ipad_stat\"><div class=\"ipad_stat-label\">Savings today</div><div class=\"ipad_stat-value\">$175,000</div></div><div class=\"ipad_stat ipad_stat--accent\"><div class=\"ipad_stat-label\">At retirement · 2041</div><div class=\"ipad_stat-value\">$1,496,789</div></div><div class=\"ipad_stat\"><div class=\"ipad_stat-label\">Still left in 2070</div><div class=\"ipad_stat-value\">$312,000</div></div></div><div class=\"ipad_chart\" data-rise><div class=\"ipad_chart-head\"><div class=\"mmc_tabs\"><span class=\"mmc_tab\">Money in &amp; out</span><span class=\"mmc_tab mmc_tab--active\">Net worth</span><span class=\"mmc_tab\">Net savings</span><span class=\"mmc_tab\">By year</span></div><div class=\"mmc_legend\"><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-accent-500)\"></span>Investments</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-light-600)\"></span>Cash</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-dark-800)\"></span>Pension</div></div></div><div class=\"ipad_chart-sub\"><div class=\"mmc_chart-title\">Net worth by year</div><div class=\"mmc_chips\"><span class=\"mmc_chip is-school\"><span class=\"mmc_dot\"></span>School fees 2027–40</span><span class=\"mmc_chip is-home\"><span class=\"mmc_dot\"></span>Home abroad 2030</span><span class=\"mmc_chip is-retire\"><span class=\"mmc_dot\"></span>Retire 2041</span></div></div><svg class=\"ipad_svg\" viewBox=\"0 0 960 468\" data-chart=\"ipad-networth-long\"></svg></div></main><div class=\"ipad_dim\"></div><aside class=\"ipad_panel\"><div class=\"ipad_panel-head\"><div><div class=\"ipad_panel-title\">MoneyMap builder</div><div class=\"ipad_panel-sub\">Sample client · Plan to 2070</div></div><span class=\"ipad_close\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 4l8 8M12 4l-8 8\"/></svg></span></div><div class=\"mmc_tabs\"><span class=\"mmc_tab mmc_tab--active\">Events</span><span class=\"mmc_tab\">Assets</span><span class=\"mmc_tab\">Income</span><span class=\"mmc_tab\">Spending</span><span class=\"mmc_tab\">Withdrawals</span><span class=\"mmc_tab\">Saving</span></div><div class=\"ipad_views\"><div class=\"ipad_view ipad_view--events\"><div class=\"mmc_timeline\"><div class=\"mmc_tl-line\"></div><div class=\"mmc_event\"><span class=\"mmc_event-pin\" style=\"background:var(--sb-accent-300)\"><svg viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M8 2 1 5.5 8 9l5.5-2.75V10H15V5.5Zm-4 5.3V10c0 1.1 1.8 2.5 4 2.5s4-1.4 4-2.5V7.3L8 9.3Z\"/></svg></span><div class=\"mmc_event-body\"><div class=\"mmc_event-name\">School fees</div><div class=\"mmc_event-when\"><div class=\"mmc_event-age\">Age 51–64</div><div class=\"mmc_event-year\">2027–2040</div></div></div></div><div class=\"mmc_event\"><span class=\"mmc_event-pin\" style=\"background:var(--sb-light-800)\"><svg viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M8 1.8 1.5 7.2l.9 1.1 1.1-.9V14h4v-3.5h1V14h4V7.4l1.1.9.9-1.1Z\"/></svg></span><div class=\"mmc_event-body\"><div class=\"mmc_event-name\">Home abroad</div><div class=\"mmc_event-when\"><div class=\"mmc_event-age\">Age 54</div><div class=\"mmc_event-year\">2030</div></div></div></div><div class=\"mmc_event\"><span class=\"mmc_event-pin\" style=\"background:var(--sb-red)\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 13.5S2.5 10.3 2.5 6.4A2.9 2.9 0 0 1 8 5a2.9 2.9 0 0 1 5.5 1.4c0 3.9-5.5 7.1-5.5 7.1Z\"/></svg></span><div class=\"mmc_event-body\"><div class=\"mmc_event-name\">Wedding</div><div class=\"mmc_event-when\"><div class=\"mmc_event-age\">Age 56</div><div class=\"mmc_event-year\">2032</div></div></div></div><div class=\"mmc_event\"><span class=\"mmc_event-pin\" style=\"background:var(--sb-accent-800)\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 6 8 3l6.5 3L8 9Z\"/><path d=\"M4.5 7.6v3c1 1 2.2 1.4 3.5 1.4s2.5-.4 3.5-1.4v-3\"/></svg></span><div class=\"mmc_event-body\"><div class=\"mmc_event-name\">Children’s university</div><div class=\"mmc_event-when\"><div class=\"mmc_event-age\">Age 59–62</div><div class=\"mmc_event-year\">2035–2038</div></div></div></div><div class=\"mmc_event\"><span class=\"mmc_event-pin\" style=\"background:var(--sb-green)\"><svg viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M3.5 1.5h1v13h-1Zm1.5.5h8l-2 3 2 3H5Z\"/></svg></span><div class=\"mmc_event-body\"><div class=\"mmc_event-name\">Retirement</div><div class=\"mmc_event-when\"><div class=\"mmc_event-age\">Age 65</div><div class=\"mmc_event-year\">2041</div></div></div></div></div><div class=\"mmc_add\"><span class=\"mmc_btn mmc_btn--dark\"><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg>Add an event</span></div><div class=\"mmc_recs\"><div class=\"mmc_recs-title\"><svg viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M8 1l1.6 4.4L14 7l-4.4 1.6L8 13l-1.6-4.4L2 7l4.4-1.6Z\"/></svg> Suggested from the first meeting </div><div class=\"mmc_recs-list\"><div class=\"mmc_rec\"><div><div class=\"mmc_rec-name\">Rental income</div><div class=\"mmc_rec-value\">$2,500/mo</div></div><span class=\"mmc_rec-plus\"><svg class=\"mmc_plus\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg><svg class=\"mmc_tick\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"width:.8em;height:.8em\"><path d=\"m2.5 6.2 2.3 2.3 4.7-5\"/></svg><span class=\"mmc_added\">Added</span></span></div><div class=\"mmc_rec\"><div><div class=\"mmc_rec-name\">Other income</div><div class=\"mmc_rec-value\">$500/mo</div></div><span class=\"mmc_rec-plus\"><svg class=\"mmc_plus\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg><svg class=\"mmc_tick\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"width:.8em;height:.8em\"><path d=\"m2.5 6.2 2.3 2.3 4.7-5\"/></svg><span class=\"mmc_added\">Added</span></span></div></div></div></div><div class=\"ipad_view ipad_view--wd\"><div class=\"mmc_rows\"><div class=\"mmc_row\"><span class=\"mmc_row-icon\"><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg></span><div class=\"mmc_row-main\"><div class=\"mmc_row-name\">Pension drawdown</div><div class=\"mmc_row-sub\"><b>$4,000</b>/mo · from Pension</div></div><span class=\"mmc_row-tag is-retire\"><span class=\"mmc_dot\"></span>Retire 2041</span></div><div class=\"mmc_row\"><span class=\"mmc_row-icon\"><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg></span><div class=\"mmc_row-main\"><div class=\"mmc_row-name\">Home deposit</div><div class=\"mmc_row-sub\"><b>$90,000</b> once · from Cash</div></div><span class=\"mmc_row-tag is-home\"><span class=\"mmc_dot\"></span>Home abroad 2030</span></div><div class=\"mmc_row mmc_row--open\"><span class=\"mmc_row-icon\" data-open-icon><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M2 6h8\"/></svg></span><div class=\"mmc_row-main\"><div class=\"mmc_row-name\">Retirement income</div><div class=\"mmc_row-sub\"><b>$3,000</b>/mo · from Investments</div></div><span class=\"mmc_row-tag is-retire mmc_saved\"><span class=\"mmc_dot\"></span>Saved</span></div></div><div class=\"mmc_form\"><div class=\"mmc_form-grid\"><div><div class=\"mmc_field-label\">Name</div><div class=\"mmc_field\" data-f=\"name\"><span class=\"mmc_val\">Retirement income</span></div></div><div><div class=\"mmc_field-label\">Currency</div><div class=\"mmc_field\" data-f=\"cur\"><span class=\"mmc_val\">USD</span><svg viewBox=\"0 0 12 12\" fill=\"currentColor\"><path d=\"M2 4h8L6 9Z\"/></svg></div></div><div><div class=\"mmc_field-label\">Amount</div><div class=\"mmc_field\" data-f=\"amount\"><span class=\"mmc_val\">3,000</span></div></div><div><div class=\"mmc_field-label\">How often</div><div class=\"mmc_field\" data-f=\"often\"><span class=\"mmc_val\">Monthly</span><svg viewBox=\"0 0 12 12\" fill=\"currentColor\"><path d=\"M2 4h8L6 9Z\"/></svg></div></div><div><div class=\"mmc_field-label\">From age – to age</div><div class=\"mmc_field\" data-f=\"ages\"><span class=\"mmc_val\">65&nbsp;&nbsp;–&nbsp;&nbsp;90</span></div></div><div class=\"span-2\"><div class=\"mmc_field-label\">Take from account</div><div class=\"mmc_field\" data-f=\"account\"><span class=\"mmc_val\">Investments</span><svg viewBox=\"0 0 12 12\" fill=\"currentColor\"><path d=\"M2 4h8L6 9Z\"/></svg></div></div><div><div class=\"mmc_field-label\">Growth rate</div><div class=\"mmc_field\" data-f=\"growth\"><span class=\"mmc_val\">3%</span></div></div></div><div class=\"mmc_form-foot\"><div class=\"mmc_toggles\"><div class=\"mmc_toggle\"><span class=\"mmc_switch is-on\"></span>Adjust for inflation</div><div class=\"mmc_toggle\"><span class=\"mmc_switch\"></span>Link to an event</div></div><span class=\"mmc_btn mmc_btn--save\" data-save><span>Save</span></span></div></div></div></div></aside></div></div></div>", "ipad-long-bare": "<div class=\"ipad ipad--bare\" data-mm=\"ipadLongBare\"><div class=\"ipad_device\" aria-hidden=\"true\"><div class=\"ipad_screen\"><aside class=\"ipad_side\"><div class=\"ipad_brand\"><div class=\"ipad_logo\">SKYBOUND</div><div class=\"ipad_suite\">Advice Suite</div></div><div class=\"ipad_group\">Advice tools</div><div class=\"ipad_nav\"><div class=\"ipad_nav-ind\"></div><div class=\"ipad_nav-item is-active\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 7.5 8 3l5.5 4.5V13a.5.5 0 0 1-.5.5H9.5V10h-3v3.5H3a.5.5 0 0 1-.5-.5Z\"/></svg><span>Dashboard</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"8\" cy=\"8\" r=\"5.5\"/><path d=\"m10.2 5.8-1.3 3.1-3.1 1.3 1.3-3.1Z\"/></svg><span>Discovery</span></div><div class=\"ipad_nav-item\" data-target><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 4.2 6 2.5l4 1.7 4-1.7v9.3L10 13.5l-4-1.7-4 1.7Z\"/><path d=\"M6 2.5v9.3M10 4.2v9.3\"/></svg><span>MoneyMap</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5a5.5 5.5 0 0 1 5.5 5.5h-11A5.5 5.5 0 0 1 8 2.5Z\"/><path d=\"M8 8v4.5a1.2 1.2 0 0 1-2.4 0\"/></svg><span>Pensions</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 12.5 6 8.5l2.5 2L13.5 4.5\"/><path d=\"M10.5 4.5h3v3\"/></svg><span>Investments</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2 13 4v4c0 3-2.2 5.2-5 6-2.8-.8-5-3-5-6V4Z\"/></svg><span>Risk profile</span></div></div><div class=\"ipad_group\">Clients</div><div class=\"ipad_nav\"><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"6\" cy=\"5.5\" r=\"2.3\"/><path d=\"M2 13c.4-2.2 2-3.5 4-3.5s3.6 1.3 4 3.5\"/><path d=\"M10.5 3.5a2.2 2.2 0 0 1 0 4.2M12 9.8c1 .5 1.8 1.6 2 3.2\"/></svg><span>Client list</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"3.5\" width=\"11\" height=\"10\" rx=\"1.5\"/><path d=\"M2.5 6.5h11M5.5 2v3M10.5 2v3\"/></svg><span>Appointments</span></div><div class=\"ipad_nav-item\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 1.8h5l3 3v9.4H4Z\"/><path d=\"M9 1.8v3h3M6 8.5h4M6 11h4\"/></svg><span>Reports</span></div></div><div class=\"ipad_user\"><span class=\"ipad_avatar\">SW</span><div><div class=\"ipad_user-name\">Adviser</div><div class=\"ipad_user-role\">Skybound Wealth</div></div></div></aside><main class=\"ipad_main\"><div class=\"ipad_top\" data-rise><div class=\"ipad_search\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"7\" cy=\"7\" r=\"4.5\"/><path d=\"m10.5 10.5 3 3\"/></svg>Search clients, plans…</div><div class=\"ipad_top-right\"><span style=\"display:flex;align-items:center;gap:.6em\">Client view <span class=\"mmc_switch\"></span></span><span class=\"ipad_bell\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3Z\"/><path d=\"M6.5 14a1.6 1.6 0 0 0 3 0\"/></svg></span></div></div><div class=\"ipad_head\" data-rise><div><span class=\"ipad_tag\">MoneyMap</span><div class=\"ipad_title\">MoneyMap for life</div><div class=\"ipad_meta\"><b>Sample client</b><i>·</i>Age 50<i>·</i>Plan to 2070<i>·</i>Updated 16 minutes ago</div></div><div class=\"ipad_actions\"><span class=\"ipad_action\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 3v10M3 8h10\"/></svg>Add item</span><span class=\"ipad_action ipad_action--primary\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 2.5v7.5M5 7l3 3 3-3M3 13h10\"/></svg>Report</span></div></div><div class=\"ipad_stats\" data-rise><div class=\"ipad_stat\"><div class=\"ipad_stat-label\">Savings today</div><div class=\"ipad_stat-value\">$175,000</div></div><div class=\"ipad_stat ipad_stat--accent\"><div class=\"ipad_stat-label\">At retirement · 2041</div><div class=\"ipad_stat-value\">$1,496,789</div></div><div class=\"ipad_stat\"><div class=\"ipad_stat-label\">Still left in 2070</div><div class=\"ipad_stat-value\">$312,000</div></div></div><div class=\"ipad_chart\" data-rise><div class=\"ipad_chart-head\"><div class=\"mmc_tabs\"><span class=\"mmc_tab\">Money in &amp; out</span><span class=\"mmc_tab mmc_tab--active\">Net worth</span><span class=\"mmc_tab\">Net savings</span><span class=\"mmc_tab\">By year</span></div><div class=\"mmc_legend\"><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-accent-500)\"></span>Investments</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-light-600)\"></span>Cash</div><div class=\"mmc_legend-item\"><span class=\"mmc_legend-dot\" style=\"background:var(--sb-dark-800)\"></span>Pension</div></div></div><div class=\"ipad_chart-sub\"><div class=\"mmc_chart-title\">Net worth by year</div><div class=\"mmc_chips\"><span class=\"mmc_chip is-school\"><span class=\"mmc_dot\"></span>School fees 2027–40</span><span class=\"mmc_chip is-home\"><span class=\"mmc_dot\"></span>Home abroad 2030</span><span class=\"mmc_chip is-retire\"><span class=\"mmc_dot\"></span>Retire 2041</span></div></div><svg class=\"ipad_svg\" viewBox=\"0 0 960 468\" data-chart=\"ipad-networth-long-bare\"></svg></div></main><div class=\"ipad_dim\"></div><aside class=\"ipad_panel\"><div class=\"ipad_panel-head\"><div><div class=\"ipad_panel-title\">MoneyMap builder</div><div class=\"ipad_panel-sub\">Sample client · Plan to 2070</div></div><span class=\"ipad_close\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 4l8 8M12 4l-8 8\"/></svg></span></div><div class=\"mmc_tabs\"><span class=\"mmc_tab mmc_tab--active\">Events</span><span class=\"mmc_tab\">Assets</span><span class=\"mmc_tab\">Income</span><span class=\"mmc_tab\">Spending</span><span class=\"mmc_tab\">Withdrawals</span><span class=\"mmc_tab\">Saving</span></div><div class=\"ipad_views\"><div class=\"ipad_view ipad_view--events\"><div class=\"mmc_timeline\"><div class=\"mmc_tl-line\"></div><div class=\"mmc_event\"><span class=\"mmc_event-pin\" style=\"background:var(--sb-accent-300)\"><svg viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M8 2 1 5.5 8 9l5.5-2.75V10H15V5.5Zm-4 5.3V10c0 1.1 1.8 2.5 4 2.5s4-1.4 4-2.5V7.3L8 9.3Z\"/></svg></span><div class=\"mmc_event-body\"><div class=\"mmc_event-name\">School fees</div><div class=\"mmc_event-when\"><div class=\"mmc_event-age\">Age 51–64</div><div class=\"mmc_event-year\">2027–2040</div></div></div></div><div class=\"mmc_event\"><span class=\"mmc_event-pin\" style=\"background:var(--sb-light-800)\"><svg viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M8 1.8 1.5 7.2l.9 1.1 1.1-.9V14h4v-3.5h1V14h4V7.4l1.1.9.9-1.1Z\"/></svg></span><div class=\"mmc_event-body\"><div class=\"mmc_event-name\">Home abroad</div><div class=\"mmc_event-when\"><div class=\"mmc_event-age\">Age 54</div><div class=\"mmc_event-year\">2030</div></div></div></div><div class=\"mmc_event\"><span class=\"mmc_event-pin\" style=\"background:var(--sb-red)\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 13.5S2.5 10.3 2.5 6.4A2.9 2.9 0 0 1 8 5a2.9 2.9 0 0 1 5.5 1.4c0 3.9-5.5 7.1-5.5 7.1Z\"/></svg></span><div class=\"mmc_event-body\"><div class=\"mmc_event-name\">Wedding</div><div class=\"mmc_event-when\"><div class=\"mmc_event-age\">Age 56</div><div class=\"mmc_event-year\">2032</div></div></div></div><div class=\"mmc_event\"><span class=\"mmc_event-pin\" style=\"background:var(--sb-accent-800)\"><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 6 8 3l6.5 3L8 9Z\"/><path d=\"M4.5 7.6v3c1 1 2.2 1.4 3.5 1.4s2.5-.4 3.5-1.4v-3\"/></svg></span><div class=\"mmc_event-body\"><div class=\"mmc_event-name\">Children’s university</div><div class=\"mmc_event-when\"><div class=\"mmc_event-age\">Age 59–62</div><div class=\"mmc_event-year\">2035–2038</div></div></div></div><div class=\"mmc_event\"><span class=\"mmc_event-pin\" style=\"background:var(--sb-green)\"><svg viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M3.5 1.5h1v13h-1Zm1.5.5h8l-2 3 2 3H5Z\"/></svg></span><div class=\"mmc_event-body\"><div class=\"mmc_event-name\">Retirement</div><div class=\"mmc_event-when\"><div class=\"mmc_event-age\">Age 65</div><div class=\"mmc_event-year\">2041</div></div></div></div></div><div class=\"mmc_add\"><span class=\"mmc_btn mmc_btn--dark\"><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg>Add an event</span></div><div class=\"mmc_recs\"><div class=\"mmc_recs-title\"><svg viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M8 1l1.6 4.4L14 7l-4.4 1.6L8 13l-1.6-4.4L2 7l4.4-1.6Z\"/></svg> Suggested from the first meeting </div><div class=\"mmc_recs-list\"><div class=\"mmc_rec\"><div><div class=\"mmc_rec-name\">Rental income</div><div class=\"mmc_rec-value\">$2,500/mo</div></div><span class=\"mmc_rec-plus\"><svg class=\"mmc_plus\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg><svg class=\"mmc_tick\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"width:.8em;height:.8em\"><path d=\"m2.5 6.2 2.3 2.3 4.7-5\"/></svg><span class=\"mmc_added\">Added</span></span></div><div class=\"mmc_rec\"><div><div class=\"mmc_rec-name\">Other income</div><div class=\"mmc_rec-value\">$500/mo</div></div><span class=\"mmc_rec-plus\"><svg class=\"mmc_plus\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg><svg class=\"mmc_tick\" viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"width:.8em;height:.8em\"><path d=\"m2.5 6.2 2.3 2.3 4.7-5\"/></svg><span class=\"mmc_added\">Added</span></span></div></div></div></div><div class=\"ipad_view ipad_view--wd\"><div class=\"mmc_rows\"><div class=\"mmc_row\"><span class=\"mmc_row-icon\"><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg></span><div class=\"mmc_row-main\"><div class=\"mmc_row-name\">Pension drawdown</div><div class=\"mmc_row-sub\"><b>$4,000</b>/mo · from Pension</div></div><span class=\"mmc_row-tag is-retire\"><span class=\"mmc_dot\"></span>Retire 2041</span></div><div class=\"mmc_row\"><span class=\"mmc_row-icon\"><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M6 2v8M2 6h8\"/></svg></span><div class=\"mmc_row-main\"><div class=\"mmc_row-name\">Home deposit</div><div class=\"mmc_row-sub\"><b>$90,000</b> once · from Cash</div></div><span class=\"mmc_row-tag is-home\"><span class=\"mmc_dot\"></span>Home abroad 2030</span></div><div class=\"mmc_row mmc_row--open\"><span class=\"mmc_row-icon\" data-open-icon><svg viewBox=\"0 0 12 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M2 6h8\"/></svg></span><div class=\"mmc_row-main\"><div class=\"mmc_row-name\">Retirement income</div><div class=\"mmc_row-sub\"><b>$3,000</b>/mo · from Investments</div></div><span class=\"mmc_row-tag is-retire mmc_saved\"><span class=\"mmc_dot\"></span>Saved</span></div></div><div class=\"mmc_form\"><div class=\"mmc_form-grid\"><div><div class=\"mmc_field-label\">Name</div><div class=\"mmc_field\" data-f=\"name\"><span class=\"mmc_val\">Retirement income</span></div></div><div><div class=\"mmc_field-label\">Currency</div><div class=\"mmc_field\" data-f=\"cur\"><span class=\"mmc_val\">USD</span><svg viewBox=\"0 0 12 12\" fill=\"currentColor\"><path d=\"M2 4h8L6 9Z\"/></svg></div></div><div><div class=\"mmc_field-label\">Amount</div><div class=\"mmc_field\" data-f=\"amount\"><span class=\"mmc_val\">3,000</span></div></div><div><div class=\"mmc_field-label\">How often</div><div class=\"mmc_field\" data-f=\"often\"><span class=\"mmc_val\">Monthly</span><svg viewBox=\"0 0 12 12\" fill=\"currentColor\"><path d=\"M2 4h8L6 9Z\"/></svg></div></div><div><div class=\"mmc_field-label\">From age – to age</div><div class=\"mmc_field\" data-f=\"ages\"><span class=\"mmc_val\">65&nbsp;&nbsp;–&nbsp;&nbsp;90</span></div></div><div class=\"span-2\"><div class=\"mmc_field-label\">Take from account</div><div class=\"mmc_field\" data-f=\"account\"><span class=\"mmc_val\">Investments</span><svg viewBox=\"0 0 12 12\" fill=\"currentColor\"><path d=\"M2 4h8L6 9Z\"/></svg></div></div><div><div class=\"mmc_field-label\">Growth rate</div><div class=\"mmc_field\" data-f=\"growth\"><span class=\"mmc_val\">3%</span></div></div></div><div class=\"mmc_form-foot\"><div class=\"mmc_toggles\"><div class=\"mmc_toggle\"><span class=\"mmc_switch is-on\"></span>Adjust for inflation</div><div class=\"mmc_toggle\"><span class=\"mmc_switch\"></span>Link to an event</div></div><span class=\"mmc_btn mmc_btn--save\" data-save><span>Save</span></span></div></div></div></div></aside></div></div></div>"};
const LABELS = {"networth": "Example MoneyMap: net worth by year with goals for school fees, a home abroad and retirement. Illustrative figures.", "networth-line": "Example MoneyMap: net worth by year with goals for school fees, a home abroad and retirement. Illustrative figures.", "cashflow": "Example MoneyMap: money coming in and going out each year, before and after retirement. Illustrative figures.", "cashflow-line": "Example MoneyMap: money coming in and going out each year, before and after retirement. Illustrative figures.", "builder": "Example MoneyMap builder: setting up a monthly withdrawal from investments in retirement. Illustrative figures.", "events": "Example MoneyMap: a timeline of life events, with suggested income to add. Illustrative figures.", "report": "Example MoneyMap report: choose which sections to include, with a plain-English summary.", "ipad": "Example MoneyMap dashboard on an iPad: net worth by year with goals and key figures. Illustrative figures.", "ipad-bare": "Example MoneyMap dashboard on an iPad: net worth by year with goals and key figures. Illustrative figures.", "ipad-long": "Example MoneyMap dashboard on an iPad: net worth by year with goals and key figures. Illustrative figures.", "ipad-long-bare": "Example MoneyMap dashboard on an iPad: net worth by year with goals and key figures. Illustrative figures."};
/* =====================================================================
   MoneyMap cards – charts + animation
   No libraries. Each card has a Scene: a list of tweens on a clock.
   render(t) sets every element from the time alone, so any moment
   can be shown on its own, and the loop can restart cleanly.
   ===================================================================== */

/* ---------- Shared data (illustrative) ---------- */
const NS = "http://www.w3.org/2000/svg";
const COL = {
  teal: "#2b95a5", tealLight: "#49bcc5", lilac: "#b8aec4", purple: "#493462",
  green: "#4db591", red: "#b5436c", grid: "rgba(58,42,82,.09)", label: "#89789d",
};
const Y0 = 2026, Y1 = 2070, RETIRE = 2041, HOME = 2030;
const BAR_YEARS = 2;   // one bar every 2 years

function netWorthAt(yr) {
  let total;
  if (yr <= RETIRE) {
    const k = (yr - Y0) / (RETIRE - Y0);
    total = 175000 + (1496789 - 175000) * Math.pow(k, 1.6);
    if (yr >= HOME) total -= 90000 * Math.max(0, 1 - (yr - HOME) / 9);
  } else {
    const k = (yr - RETIRE) / (Y1 - RETIRE);
    total = 312000 + (1496789 - 312000) * Math.pow(1 - k, 1.25);
  }
  let pension = yr <= RETIRE ? 40000 + 560000 * Math.pow((yr - Y0) / (RETIRE - Y0), 1.3)
                             : 600000 * Math.max(0.25, 1 - (yr - RETIRE) / 34);
  pension = Math.min(pension, total * 0.55);
  const cash = Math.min(total - pension, 45000 + 35000 * Math.sin((yr - Y0) / 4) ** 2);
  const inv = Math.max(0, total - pension - cash);
  return { total, pension, cash, inv };
}

function cashAt(yr, homeCost = 60000) {
  const i = yr - Y0;
  if (yr < RETIRE) {
    const income = 150000 * Math.pow(1.02, i);
    let spend = 104000 * Math.pow(1.025, i);
    if (yr === HOME) spend += homeCost;
    return { income, withdraw: 0, spend, save: Math.max(0, Math.min(income - spend, 60000)) };
  }
  const k = yr - RETIRE;
  const income = 48000 * Math.pow(1.02, k);
  const spend = 98000 * Math.pow(1.02, k) * (1 - 0.006 * k);
  return { income, withdraw: Math.max(0, spend - income), spend, save: 0 };
}

/* ---------- Shared chart frame ---------- */
// slots: how many evenly spaced positions across the plot (bars or points)
function makeChart(svg, prefix, T, B, L = 0, yearsPerSlot = BAR_YEARS, R = 640) {
  const n = Math.floor((Y1 - Y0) / yearsPerSlot) + 1;
  const step = (R - L) / n;
  const api = {
    L, R, T, B, n, step, barW: step * 0.56, bars: [], pills: {},
    slotYear: (i) => Y0 + i * yearsPerSlot,
    xc: (yr) => L + step * ((yr - Y0) / yearsPerSlot) + step / 2,
    el(tag, attrs, parent = svg) {
      const e = document.createElementNS(NS, tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      parent.appendChild(e);
      return e;
    },
    text(str, attrs, parent) {
      const t = api.el("text", attrs, parent);
      t.textContent = str;
      return t;
    },
  };
  api.defs = api.el("defs", {});

  // Rounded panel: teal before retirement, lilac after. The split sits on the retirement year.
  const top = T - 22;
  api.panelTop = top;
  api.split = api.xc(RETIRE);
  const clip = api.el("clipPath", { id: prefix + "Panel" }, api.defs);
  api.el("rect", { x: L, y: top, width: R - L, height: B - top, rx: 14 }, clip);
  const bg = api.el("g", { "clip-path": `url(#${prefix}Panel)` });
  api.el("rect", { x: L, y: top, width: R - L, height: B - top, fill: "#f9f8fa" }, bg);
  api.zoneA = api.el("rect", { x: L, y: top, width: api.split - L, height: B - top, fill: "#49bcc5", "fill-opacity": ".09" }, bg);
  api.zoneB = api.el("rect", { x: api.split, y: top, width: R - api.split, height: B - top, fill: "#f3f1f5" }, bg);
  api.zoneAW = api.split - L;
  api.zoneBW = R - api.split;

  api.pill = (key, x, y, label, fill, w) => {
    const g = api.el("g", { transform: `translate(${x}, ${y})` });
    api.el("rect", { x: -w / 2, y: -10, width: w, height: 20, rx: 10, fill }, g);
    api.text(label, { x: 0, y: 4, "text-anchor": "middle", "font-size": 10, "font-weight": 600, fill: "#fff" }, g);
    g._x = x; g._y = y;
    api.pills[key] = g;
    return g;
  };

  api.xLabels = (yLine) => {
    [2026, 2030, 2035, 2041, 2050, 2060, 2070].forEach((yr) => {
      const anchor = yr === Y0 ? "start" : yr === Y1 ? "end" : "middle";
      const lx = yr === Y0 ? api.xc(yr) - api.barW / 2 : yr === Y1 ? api.xc(yr) + api.barW / 2 : api.xc(yr);
      api.text(yr, { x: lx, y: yLine, "text-anchor": anchor, "font-size": 10.5,
        fill: yr === RETIRE ? "#3a2a52" : COL.label, "font-weight": yr === RETIRE ? 600 : 400 });
    });
  };

  // A rounded bar, clipped to its final shape. Returns the group to animate.
  api.bar = (i, yTop, yBottom, round) => {
    const x0 = api.xc(api.slotYear(i)) - api.barW / 2;
    const id = `${prefix}Bar${i}`;
    const cp = api.el("clipPath", { id }, api.defs);
    const r = api.barW / 2;
    const h = round === "both" ? yBottom - yTop : yBottom - yTop + r;
    api.el("rect", { x: x0, y: yTop, width: api.barW, height: h, rx: r }, cp);
    const g = api.el("g", { "clip-path": `url(#${id})` });
    return { g, x0 };
  };
  api.seg = (parent, x0, y1, y2, fill) =>
    api.el("rect", { x: x0, y: Math.min(y1, y2), width: api.barW, height: Math.abs(y2 - y1) + 0.5, fill }, parent);

  return api;
}

/* ---------- Smooth line through points (monotone, no overshoot) ---------- */
function smoothPath(pts) {
  const n = pts.length;
  if (n < 2) return "";
  const dx = [], m = [], t = [];
  for (let i = 0; i < n - 1; i++) { dx[i] = pts[i + 1][0] - pts[i][0]; m[i] = (pts[i + 1][1] - pts[i][1]) / dx[i]; }
  t[0] = m[0]; t[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (m[i] === 0) { t[i] = 0; t[i + 1] = 0; continue; }
    const a = t[i] / m[i], b = t[i + 1] / m[i], h = a * a + b * b;
    if (h > 9) { const k = 3 / Math.sqrt(h); t[i] = k * a * m[i]; t[i + 1] = k * b * m[i]; }
  }
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3;
    d += ` C${pts[i][0] + h},${pts[i][1] + t[i] * h} ${pts[i + 1][0] - h},${pts[i + 1][1] - t[i + 1] * h} ${pts[i + 1][0]},${pts[i + 1][1]}`;
  }
  return d;
}
// Same curve, reversed, for closing areas
function smoothPathBack(pts) {
  return smoothPath(pts.slice().reverse()).replace(/^M/, "L");
}

/* ---------- Chart 1a: Net worth, bars ---------- */
function buildNetWorth(svg, o = {}) {
  const c = makeChart(svg, o.prefix || "nw", o.T || 34, o.B || 254, o.L || 0, o.years || BAR_YEARS, o.R || 640);
  const Y_MAX = 1.8e6;
  const y = (v) => c.B - (v / Y_MAX) * (c.B - c.T);
  c.y = y;

  for (let v = 500000; v <= 1500000; v += 500000) {
    c.el("line", { x1: c.L + 8, x2: c.R - 8, y1: y(v), y2: y(v), stroke: COL.grid });
    c.text("$" + (v >= 1e6 ? v / 1e6 + "M" : v / 1e3 + "k"), { x: c.L + 10, y: y(v) - 5, "font-size": 10, fill: COL.label });
  }

  for (let i = 0; i < c.n; i++) {
    const d = netWorthAt(c.slotYear(i));
    const b = c.bar(i, y(d.total), c.B, "top");
    let base = 0;
    [[d.pension, COL.purple], [d.cash, COL.lilac], [d.inv, COL.teal]].forEach(([v, fill]) => {
      c.seg(b.g, b.x0, y(base), y(base + v), fill);
      base += v;
    });
    c.bars.push(b.g);
  }

  c.lines = {};
  [["home", HOME, "Home abroad", "#89789d", 78], ["retire", RETIRE, "Retire", "#3a2a52", 50]].forEach(([key, yr, label, fill, w]) => {
    const x = c.xc(yr);
    c.lines[key] = c.el("line", { x1: x, x2: x, y1: c.T + 4, y2: y(netWorthAt(yr).total) - 6, stroke: fill, "stroke-width": 1.2, "stroke-dasharray": "3 3" });
    c.pill(key, x, c.T + 4, label, fill, w);
  });
  c.xLabels(c.B + 22);
  return c;
}

/* ---------- Chart 1b: Net worth, lines (stacked areas) ---------- */
function buildNetWorthLine(svg) {
  const c = makeChart(svg, "nwl", 34, 254, 0, 1);
  const Y_MAX = 1.8e6;
  const y = (v) => c.B - (v / Y_MAX) * (c.B - c.T);
  c.y = y;

  for (let v = 500000; v <= 1500000; v += 500000) {
    c.el("line", { x1: c.L + 8, x2: c.R - 8, y1: y(v), y2: y(v), stroke: COL.grid });
    c.text("$" + (v >= 1e6 ? v / 1e6 + "M" : v / 1e3 + "k"), { x: c.L + 10, y: y(v) - 5, "font-size": 10, fill: COL.label });
  }

  const years = [];
  for (let yr = Y0; yr <= Y1; yr++) years.push(yr);
  const data = years.map(netWorthAt);
  const pts = (fn) => years.map((yr, k) => [c.xc(yr), y(fn(data[k]))]);
  const pPension = pts((d) => d.pension);
  const pCash = pts((d) => d.pension + d.cash);
  const pTotal = pts((d) => d.total);
  const x0 = c.xc(Y0), x1 = c.xc(Y1);

  // Reveal everything left to right with one clip
  const rid = "nwlReveal";
  const cp = c.el("clipPath", { id: rid }, c.defs);
  c.reveal = c.el("rect", { x: x0 - 4, y: c.panelTop, width: 0, height: c.B - c.panelTop + 2 }, cp);
  c.revealW = x1 - x0 + 8;
  const g = c.el("g", { "clip-path": `url(#${rid})` });

  const area = (topPts, botPts, fill, op) =>
    c.el("path", { d: smoothPath(topPts) + " " + (botPts ? smoothPathBack(botPts) : `L${x1},${c.B} L${x0},${c.B}`) + " Z", fill, "fill-opacity": op }, g);
  area(pTotal, pCash, COL.teal, 0.22);
  area(pCash, pPension, COL.lilac, 0.45);
  area(pPension, null, COL.purple, 0.22);
  const line = (p, stroke, w) => c.el("path", { d: smoothPath(p), fill: "none", stroke, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  line(pPension, COL.purple, 2);
  line(pCash, COL.lilac, 1.5);
  line(pTotal, COL.teal, 3);

  // Leading dot that rides the top line
  c.dot = c.el("circle", { r: 5, fill: "#fff", stroke: COL.teal, "stroke-width": 2.5 });
  c.topAt = (x) => {                       // y on the total line at x
    const f = (x - x0) / (x1 - x0) * (years.length - 1);
    const k = Math.max(0, Math.min(years.length - 2, Math.floor(f)));
    const u = Math.min(1, Math.max(0, f - k));
    return pTotal[k][1] + (pTotal[k + 1][1] - pTotal[k][1]) * u;
  };
  c.x0 = x0; c.x1 = x1;

  c.lines = {};
  [["home", HOME, "Home abroad", "#89789d", 78], ["retire", RETIRE, "Retire", "#3a2a52", 50]].forEach(([key, yr, label, fill, w]) => {
    const x = c.xc(yr);
    c.lines[key] = c.el("line", { x1: x, x2: x, y1: c.T + 4, y2: y(netWorthAt(yr).total) - 8, stroke: fill, "stroke-width": 1.2, "stroke-dasharray": "3 3" });
    c.pill(key, x, c.T + 4, label, fill, w);
  });
  c.xLabels(c.B + 22);
  return c;
}

/* ---------- Chart 2a: Money in & out, bars ---------- */
function buildCashFlow(svg) {
  const c = makeChart(svg, "cf", 34, 266, 46);
  const MAX = 240000;
  const mid = (c.T + c.B) / 2 + 6;
  const half = (c.B - c.T) / 2 - 6;
  const y = (v) => mid - (v / MAX) * half;
  c.mid = mid;

  [-200000, -100000, 100000, 200000].forEach((v) => {
    c.el("line", { x1: c.L + 8, x2: c.R - 8, y1: y(v), y2: y(v), stroke: COL.grid });
  });
  [-200000, -100000, 0, 100000, 200000].forEach((v) => {
    const label = v === 0 ? "$0" : (v < 0 ? "−" : "+") + "$" + Math.abs(v) / 1000 + "k";
    c.text(label, { x: c.L - 8, y: y(v) + 3.5, "text-anchor": "end", "font-size": 10, fill: COL.label });
  });

  const hx = c.xc(HOME);
  c.flash = c.el("rect", { x: hx - c.step / 2, y: c.panelTop + 30, width: c.step, height: c.B - c.panelTop - 34, rx: c.step / 2, fill: "#89789d", "fill-opacity": 0 });
  c.el("line", { x1: c.L + 8, x2: c.R - 8, y1: mid, y2: mid, stroke: "rgba(58,42,82,.35)", "stroke-width": 1 });

  c.greens = [];
  for (let i = 0; i < c.n; i++) {
    const d = cashAt(c.slotYear(i));
    const up = d.income + d.withdraw;
    const down = d.spend + d.save;
    const b = c.bar(i, y(up), y(-down), "both");
    c.seg(b.g, b.x0, y(0), y(d.income), COL.purple);
    c.seg(b.g, b.x0, y(0), y(-d.spend), COL.red);
    c.seg(b.g, b.x0, y(-d.spend), y(-down), COL.tealLight);
    let green = null;
    if (d.withdraw > 0) {
      green = c.el("g", {}, b.g);
      c.seg(green, b.x0, y(d.income), y(up), COL.green);
      green._origin = y(d.income);
    }
    c.bars.push(b.g);
    c.greens.push(green);
  }

  c.pill("home", c.xc(HOME), c.T - 4, "Home abroad", "#89789d", 78);
  c.pill("retire", c.xc(RETIRE), c.T - 4, "Retire", "#3a2a52", 50);
  c.xLabels(c.B + 22);
  return c;
}

/* ---------- Chart 2b: Money in & out, lines ---------- */
function buildCashFlowLine(svg) {
  const c = makeChart(svg, "cfl", 34, 266, 46, 1);
  const MAX = 220000;
  const y = (v) => c.B - 6 - (v / MAX) * (c.B - c.T - 6);

  [50000, 100000, 150000, 200000].forEach((v) => {
    c.el("line", { x1: c.L + 8, x2: c.R - 8, y1: y(v), y2: y(v), stroke: COL.grid });
  });
  [0, 50000, 100000, 150000, 200000].forEach((v) => {
    c.text(v === 0 ? "$0" : "$" + v / 1000 + "k", { x: c.L - 8, y: y(v) + 3.5, "text-anchor": "end", "font-size": 10, fill: COL.label });
  });

  const years = [];
  for (let yr = Y0; yr <= Y1; yr++) years.push(yr);
  const data = years.map((yr) => cashAt(yr, 40000));
  const pIncome = years.map((yr, k) => [c.xc(yr), y(data[k].income)]);
  const pSpend = years.map((yr, k) => [c.xc(yr), y(data[k].spend)]);
  const x0 = c.xc(Y0), x1 = c.xc(Y1);

  const rid = "cflReveal";
  const cp = c.el("clipPath", { id: rid }, c.defs);
  c.reveal = c.el("rect", { x: x0 - 4, y: c.panelTop, width: 0, height: c.B - c.panelTop + 2 }, cp);
  c.revealW = x1 - x0 + 8;
  const g = c.el("g", { "clip-path": `url(#${rid})` });

  // Gap between the lines: teal (saving) before retirement, green (withdrawals) after
  const iBefore = years.indexOf(RETIRE - 1), iAfter = years.indexOf(RETIRE);
  const between = (a, b, fill) => c.el("path", {
    d: smoothPath(pIncome.slice(a, b + 1)) + " " + smoothPathBack(pSpend.slice(a, b + 1)) + " Z",
    fill, "fill-opacity": 0.28 }, g);
  between(0, iBefore, COL.tealLight);
  between(iAfter, years.length - 1, COL.green);

  // Income drops at retirement: draw it as two pieces joined by a short step
  const line = (d, stroke, w, dash) => c.el("path", { d, fill: "none", stroke, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": dash || "none" }, g);
  line(smoothPath(pSpend), COL.red, 2.5);
  line(smoothPath(pIncome.slice(0, iBefore + 1)), COL.purple, 3);
  line(`M${pIncome[iBefore][0]},${pIncome[iBefore][1]} L${pIncome[iAfter][0]},${pIncome[iAfter][1]}`, COL.purple, 1.5, "3 3");
  line(smoothPath(pIncome.slice(iAfter)), COL.purple, 3);

  c.dots = [
    { el: c.el("circle", { r: 4.5, fill: "#fff", stroke: COL.purple, "stroke-width": 2.5 }), pts: pIncome },
    { el: c.el("circle", { r: 4.5, fill: "#fff", stroke: COL.red, "stroke-width": 2.5 }), pts: pSpend },
  ];
  c.yAt = (pts, x) => {
    const f = (x - x0) / (x1 - x0) * (years.length - 1);
    const k = Math.max(0, Math.min(years.length - 2, Math.floor(f)));
    const u = Math.min(1, Math.max(0, f - k));
    return pts[k][1] + (pts[k + 1][1] - pts[k][1]) * u;
  };
  c.x0 = x0; c.x1 = x1;

  c.pill("home", c.xc(HOME), c.T - 4, "Home abroad", "#89789d", 78);
  c.pill("retire", c.xc(RETIRE), c.T - 4, "Retire", "#3a2a52", 50);
  c.xLabels(c.B + 22);
  return c;
}

/* =====================================================================
   Animation engine
   ===================================================================== */
const EASE = {
  linear: (p) => p,
  out: (p) => 1 - Math.pow(1 - p, 3),
  inOut: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
  back: (p) => { const c1 = 1.6, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); },
};

class Scene {
  constructor(card, duration, holdAt) {
    this.card = card;
    this.duration = duration;   // seconds per loop
    this.holdAt = holdAt;       // a moment where the card is fully built
    this.tweens = [];
  }
  // fn(easedProgress, rawProgress) is called whenever progress changes
  add(start, dur, fn, ease = "out") {
    this.tweens.push({ start, dur, fn, ease: EASE[ease], last: NaN });
    return this;
  }
  // fn(isOn) switches a state at a moment
  at(time, fn) {
    this.tweens.push({ start: time, dur: 0, fn: (p) => fn(p >= 1), ease: EASE.linear, last: NaN });
    return this;
  }
  render(t) {
    for (const w of this.tweens) {
      const p = w.dur > 0 ? Math.min(1, Math.max(0, (t - w.start) / w.dur)) : t >= w.start ? 1 : 0;
      if (p !== w.last) { w.last = p; w.fn(w.ease(p), p); }
    }
  }
}

/* ---------- Small helpers ---------- */
const fmtMoney = (v, sign) => (sign && v > 0 ? "+" : "") + "$" + Math.round(v).toLocaleString("en-US");

function rise(el, p, dist = 1) {          // fade + slide up, in em
  el.style.opacity = p;
  el.style.transform = `translateY(${(1 - p) * dist}em)`;
}
function pop(el, p) {                      // scale in from small
  el.style.opacity = Math.min(1, p * 1.5);
  el.style.transform = `scale(${0.6 + 0.4 * p})`;
}
function countUp(el, target, sign) {
  return (p) => { el.textContent = fmtMoney(target * p, sign); };
}
function growY(g, origin, p) {             // scale an SVG group about a y line
  const s = Math.max(0.001, p);
  g.setAttribute("transform", `translate(0 ${origin * (1 - s)}) scale(1 ${s})`);
}
function pillDrop(g, p) {
  g.setAttribute("opacity", Math.min(1, p * 1.4));
  g.setAttribute("transform", `translate(${g._x}, ${g._y - 10 * (1 - p)})`);
}

// Wrap the card's content so it can fade out and in without the card itself
function wrapContent(card) {
  const inner = document.createElement("div");
  inner.className = "mmc_inner";
  while (card.firstChild) inner.appendChild(card.firstChild);
  card.appendChild(inner);
  return inner;
}
function contentFade(scene, inner, fadeOutAt) {
  scene.add(0, scene.duration, (_, raw) => {
    const t = raw * scene.duration;
    let o = 1;
    if (t < 0.35) o = t / 0.35;
    else if (t > fadeOutAt) o = Math.max(0, 1 - (t - fadeOutAt) / 0.5);
    inner.style.opacity = o;
  }, "linear");
}

/* ---------- Tap dot ---------- */
// path: [[time, element or null, tap?], ...]. The dot glides between points
// and pulses on a tap. Positions are in em, so they hold at any size.
function addTapDot(scene, card, path) {
  const dot = document.createElement("div");
  dot.className = "mmc_tap";
  dot.innerHTML = '<div class="mmc_tap-ring"></div>';
  card.appendChild(dot);
  const ring = dot.firstChild;
  let pts = null, measuring = false;

  // Measure each target as it looks just before its own moment,
  // so slides and pops in progress elsewhere do not shift it.
  function measure() {
    measuring = true;
    const now = scene._t || 0;
    const r = card.getBoundingClientRect();
    const em = parseFloat(getComputedStyle(card).fontSize);
    pts = path.map(([time, el, tap]) => {
      scene.render(Math.max(0, time - 0.02));
      const b = el.getBoundingClientRect();
      return { time, tap, x: (b.left + b.width / 2 - r.left) / em, y: (b.top + b.height / 2 - r.top) / em };
    });
    scene.render(now);
    measuring = false;
  }
  scene.onLoopStart = measure;

  const first = path[0][0], last = path[path.length - 1][0];
  scene.add(0, scene.duration, (_, raw) => {
    if (measuring) return;
    if (!pts) { measure(); }
    const t = raw * scene.duration;
    // visibility
    let o = 0;
    if (t >= first - 0.3 && t <= last + 0.6) o = Math.min(1, (t - (first - 0.3)) / 0.3, (last + 0.6 - t) / 0.3);
    dot.style.opacity = o;
    // position
    let x = pts[0].x, y = pts[0].y;
    for (let k = 1; k < pts.length; k++) {
      const a = pts[k - 1], b = pts[k];
      if (t >= b.time) { x = b.x; y = b.y; continue; }
      if (t > a.time) {
        const moveStart = Math.max(a.time + (a.tap ? 0.25 : 0), b.time - 0.45);
        const p = EASE.inOut(Math.min(1, Math.max(0, (t - moveStart) / (b.time - moveStart))));
        x = a.x + (b.x - a.x) * p; y = a.y + (b.y - a.y) * p;
      }
      break;
    }
    // tap pulse
    let scale = 1, ringP = -1;
    for (const pt of pts) {
      if (!pt.tap) continue;
      const d = t - pt.time;
      if (d >= 0 && d < 0.5) { scale = 1 - 0.25 * Math.sin((d / 0.25) * Math.PI) * (d < 0.25); ringP = d / 0.5; }
    }
    dot.style.transform = `translate(${x}em, ${y}em) scale(${scale})`;
    ring.style.opacity = ringP >= 0 ? 0.8 * (1 - ringP) : 0;
    ring.style.transform = `scale(${1 + ringP * 1.2})`;
  }, "linear");
}

/* =====================================================================
   Scenes
   ===================================================================== */

/* ---------- Chart timing shared by cards 1 and 2 ---------- */
// The counters end at about 2.85s. Bars start growing from 0.9s and the last
// one lands at about 2.9s. Lines draw from 0.9s and finish at 2.85s.
const CH0 = 0.9;
const BAR_END = 2.4, LINE_END = 2.85;
const timeAt = (end) => (yr) => CH0 + (end - CH0) * (yr - Y0) / (Y1 - Y0);
const tAt = timeAt(BAR_END);
const tLine = timeAt(LINE_END);

function zoneFill(s, c, t = tAt, end = BAR_END) {
  s.add(CH0, t(RETIRE) - CH0, (p) => c.zoneA.setAttribute("width", c.zoneAW * p), "linear");
  s.add(t(RETIRE), end - t(RETIRE) + 0.15, (p) => c.zoneB.setAttribute("width", c.zoneBW * p), "linear");
}
function counters(s, root, values, start = 0.6) {
  root.querySelectorAll(".mmc_stat-value").forEach((el, k) =>
    s.add(start + k * 0.15, 1.95, countUp(el, values[k][0], values[k][1]), "out"));
}

/* ---------- 1a. Net worth, bars ---------- */
function sceneNetWorth(root) {
  const card = root.querySelector(".mmc_card");
  const c = buildNetWorth(root.querySelector('[data-chart="networth"]'));
  const s = new Scene(card, 8.6, 7.0);
  contentFade(s, wrapContent(card), 7.7);

  root.querySelectorAll(".mmc_chip").forEach((el, k) => s.add(0.3 + k * 0.15, 0.5, (p) => pop(el, p), "back"));
  counters(s, root, [[175000], [1496789], [312000]]);

  const barDur = 0.5;
  c.bars.forEach((g, i) => s.add(tAt(c.slotYear(i)), barDur, (p) => growY(g, c.B, p), "out"));
  zoneFill(s, c);
  [["home", HOME], ["retire", RETIRE]].forEach(([key, yr]) => {
    s.add(tAt(yr) + 0.3, 0.45, (p) => pillDrop(c.pills[key], p), "back");
    s.add(tAt(yr) + 0.4, 0.3, (p) => c.lines[key].setAttribute("opacity", p), "linear");
  });
  return s;
}

/* ---------- 1b. Net worth, lines ---------- */
function sceneNetWorthLine(root) {
  const card = root.querySelector(".mmc_card");
  const c = buildNetWorthLine(root.querySelector('[data-chart="networth-line"]'));
  const s = new Scene(card, 8.6, 7.0);
  contentFade(s, wrapContent(card), 7.7);

  root.querySelectorAll(".mmc_chip").forEach((el, k) => s.add(0.3 + k * 0.15, 0.5, (p) => pop(el, p), "back"));
  counters(s, root, [[175000], [1496789], [312000]]);

  s.add(CH0, LINE_END - CH0, (p) => {
    const w = c.revealW * p;
    c.reveal.setAttribute("width", w);
    const x = Math.min(c.x1, c.x0 + w - 4);
    c.dot.setAttribute("cx", x);
    c.dot.setAttribute("cy", c.topAt(x));
    c.dot.setAttribute("opacity", p > 0 ? 1 : 0);
  }, "linear");
  zoneFill(s, c, tLine, LINE_END);
  [["home", HOME], ["retire", RETIRE]].forEach(([key, yr]) => {
    s.add(tLine(yr) + 0.05, 0.45, (p) => pillDrop(c.pills[key], p), "back");
    s.add(tLine(yr) + 0.15, 0.3, (p) => c.lines[key].setAttribute("opacity", p), "linear");
  });
  return s;
}

/* ---------- 2a. Money in & out, bars ---------- */
function sceneCashFlow(root) {
  const card = root.querySelector(".mmc_card");
  const c = buildCashFlow(root.querySelector('[data-chart="cashflow"]'));
  const s = new Scene(card, 8.8, 7.2);
  contentFade(s, wrapContent(card), 7.9);
  cashCounters(s, root);

  c.bars.forEach((g, i) => s.add(tAt(c.slotYear(i)), 0.5, (p) => growY(g, c.mid, p), "out"));
  c.greens.forEach((g, i) => { if (g) s.add(tAt(c.slotYear(i)) + 0.3, 0.4, (p) => growY(g, g._origin, p), "out"); });
  zoneFill(s, c);

  s.add(tAt(HOME) + 0.25, 0.45, (p) => pillDrop(c.pills.home, p), "back");
  s.add(tAt(HOME) + 0.4, 0.8, (p) => c.flash.setAttribute("fill-opacity", 0.22 * Math.sin(p * Math.PI)), "linear");
  s.add(tAt(RETIRE) + 0.25, 0.45, (p) => pillDrop(c.pills.retire, p), "back");
  return s;
}

/* ---------- 2b. Money in & out, lines ---------- */
function sceneCashFlowLine(root) {
  const card = root.querySelector(".mmc_card");
  const c = buildCashFlowLine(root.querySelector('[data-chart="cashflow-line"]'));
  const s = new Scene(card, 8.8, 7.2);
  contentFade(s, wrapContent(card), 7.9);
  cashCounters(s, root);

  s.add(CH0, LINE_END - CH0, (p) => {
    const w = c.revealW * p;
    c.reveal.setAttribute("width", w);
    const x = Math.min(c.x1, c.x0 + w - 4);
    c.dots.forEach((d) => {
      d.el.setAttribute("cx", x);
      d.el.setAttribute("cy", c.yAt(d.pts, x));
      d.el.setAttribute("opacity", p > 0 ? 1 : 0);
    });
  }, "linear");
  zoneFill(s, c, tLine, LINE_END);
  s.add(tLine(HOME) + 0.05, 0.45, (p) => pillDrop(c.pills.home, p), "back");
  s.add(tLine(RETIRE) + 0.05, 0.45, (p) => pillDrop(c.pills.retire, p), "back");
  return s;
}

function cashCounters(s, root) {
  counters(s, root, [[150000], [104000], [46000, true]], 0.5);
  const good = root.querySelectorAll(".mmc_stat-value")[2];
  good.style.transformOrigin = "left center";
  s.at(2.75, (on) => { good.style.color = on ? "" : "var(--sb-dark-900)"; });
  s.add(2.75, 0.4, (p) => { good.style.transform = `scale(${1 + 0.08 * Math.sin(p * Math.PI)})`; }, "linear");
}

/* ---------- 3. Builder ---------- */
// The withdrawal form sequence. Used by card 3 and by the long iPad panel.
// off shifts every time. Returns the tap points for the dot.
function builderSequence(s, scope, off) {
  const rows = [...scope.querySelectorAll(".mmc_row")];
  rows.forEach((el, k) => s.add(off + 1.6 + k * 0.15, 0.5, (p) => rise(el, p), "out"));

  const open = rows[2];
  const openIconWrap = open.querySelector("[data-open-icon]");
  const openIcon = openIconWrap.querySelector("path");
  const form = scope.querySelector(".mmc_form");
  s.at(off + 2.6, (on) => {
    open.classList.toggle("mmc_row--open", on);
    openIcon.setAttribute("d", on ? "M2 6h8" : "M6 2v8M2 6h8");
  });
  s.add(off + 2.6, 0.5, (p) => {
    form.style.clipPath = `inset(0 0 ${(1 - p) * 100}% 0)`;
    form.style.opacity = Math.min(1, p * 2);
  }, "out");

  const f = (k) => scope.querySelector(`[data-f="${k}"]`);
  const val = (k) => f(k).querySelector(".mmc_val");
  const nameText = "Retirement income";
  s.at(off + 3.1, (on) => f("name").classList.toggle("is-focus", on));
  s.at(off + 4.0, (on) => { if (on) f("name").classList.remove("is-focus"); });
  s.add(off + 3.15, 0.8, (_, raw) => { val("name").textContent = nameText.slice(0, Math.round(raw * nameText.length)); }, "linear");
  [["cur", "USD", 4.1], ["often", "Monthly", 4.95], ["ages", "65  –  90", 5.15], ["account", "Investments", 5.35], ["growth", "3%", 5.55]]
    .forEach(([k, text, time]) => {
      const el = val(k);
      s.at(off + time, (on) => { el.textContent = on ? text : ""; });
      s.add(off + time, 0.25, (p) => { el.style.opacity = p; }, "out");
    });
  s.at(off + 4.25, (on) => f("amount").classList.toggle("is-focus", on));
  s.at(off + 4.85, (on) => { if (on) f("amount").classList.remove("is-focus"); });
  s.add(off + 4.3, 0.5, (p) => { val("amount").textContent = p > 0 ? Math.round(3000 * p).toLocaleString("en-US") : ""; }, "out");

  const sw = scope.querySelector(".mmc_switch");
  s.at(off + 6.2, (on) => sw.classList.toggle("is-on", on));

  const save = scope.querySelector("[data-save]");
  const saveLabel = save.querySelector("span");
  s.add(off + 7.1, 0.3, (p) => { save.style.transform = `scale(${1 - 0.06 * Math.sin(p * Math.PI)})`; }, "linear");
  s.at(off + 7.4, (on) => {
    save.classList.toggle("is-done", on);
    saveLabel.textContent = on ? "Saved ✓" : "Save";
  });
  const saved = scope.querySelector(".mmc_saved");
  s.at(off + 7.5, (on) => saved.classList.toggle("is-on", on));
  s.add(off + 7.5, 0.45, (p) => pop(saved, p), "back");

  return [
    [off + 2.6, openIconWrap, true],
    [off + 3.1, f("name"), true],
    [off + 6.2, sw, true],
    [off + 7.1, save, true],
  ];
}

// A white pill that slides between two tabs
function tabSlide(s, card, tabsEl, from, to, time) {
  const ind = document.createElement("div");
  ind.className = "mmc_tab-ind";
  tabsEl.prepend(ind);
  tabsEl.classList.add("is-anim");
  const em = () => parseFloat(getComputedStyle(card).fontSize);
  const box = (el) => ({ l: el.offsetLeft / em(), w: el.offsetWidth / em() });
  s.add(time, 0.5, (p) => {
    const a = box(from), b = box(to);
    ind.style.left = `${a.l + (b.l - a.l) * p}em`;
    ind.style.width = `${a.w + (b.w - a.w) * p}em`;
  }, "inOut");
  s.at(time + 0.25, (on) => {
    from.classList.toggle("mmc_tab--active", !on);
    to.classList.toggle("mmc_tab--active", on);
  });
}

function sceneBuilder(root) {
  const card = root.querySelector(".mmc_card");
  const s = new Scene(card, 11.6, 10.0);
  contentFade(s, wrapContent(card), 10.7);

  const tabs = [...root.querySelectorAll(".mmc_tab")];
  tabSlide(s, card, root.querySelector(".mmc_tabs"), tabs[0], tabs[4], 1.0);
  const taps = builderSequence(s, root, 0);

  addTapDot(s, card, [[0.6, tabs[4], false], [1.0, tabs[4], true], ...taps]);
  return s;
}

/* ---------- 4. Life events ---------- */
function sceneEvents(root) {
  const card = root.querySelector(".mmc_card");
  const s = new Scene(card, 9.4, 7.8);
  const inner = wrapContent(card);
  contentFade(s, inner, 8.5);

  const line = root.querySelector(".mmc_tl-line");
  s.add(0.4, 1.4, (p) => { line.style.transform = `scaleY(${p})`; }, "inOut");

  root.querySelectorAll(".mmc_event").forEach((ev, k) => {
    const pin = ev.querySelector(".mmc_event-pin");
    const body = ev.querySelector(".mmc_event-body");
    const t = 0.55 + k * 0.4;
    s.add(t, 0.45, (p) => pop(pin, p), "back");
    s.add(t + 0.1, 0.5, (p) => { body.style.opacity = p; body.style.transform = `translateX(${(1 - p) * 1.2}em)`; }, "out");
  });

  const add = root.querySelector(".mmc_add .mmc_btn");
  s.add(1.9, 0.4, (p) => { add.style.opacity = p; }, "out");
  s.add(2.3, 0.5, (p) => { add.style.transform = `scale(${1 + 0.07 * Math.sin(p * Math.PI)})`; }, "linear");

  const recs = root.querySelector(".mmc_recs");
  s.add(2.6, 0.6, (p) => rise(recs, p, 1.5), "out");

  const plus = root.querySelector(".mmc_rec-plus");
  s.at(3.8, (on) => plus.classList.toggle("is-added", on));
  s.add(3.8, 0.45, (p) => { plus.style.transform = `scale(${0.7 + 0.3 * p})`; }, "back");

  addTapDot(s, card, [
    [3.2, plus, false],
    [3.6, plus, true],
  ]);
  return s;
}

/* ---------- 5. Report ---------- */
function sceneReport(root) {
  const card = root.querySelector(".mmc_card");
  const s = new Scene(card, 9.4, 7.8);
  const inner = wrapContent(card);
  contentFade(s, inner, 8.5);

  const checks = [...root.querySelectorAll(".mmc_check")].slice(0, 2);
  const count = root.querySelector("[data-count]");
  const label = (n) => `PDF · ${n} section${n === 1 ? "" : "s"} selected`;
  const tickAt = [1.1, 1.9];
  checks.forEach((el, k) => {
    s.at(tickAt[k], (on) => el.classList.toggle("is-checked", on));
    const box = el.querySelector(".mmc_box");
    s.add(tickAt[k], 0.4, (p) => { box.style.transform = `scale(${1 + 0.25 * Math.sin(p * Math.PI)})`; }, "linear");
  });
  s.at(0, () => { count.textContent = label(0); });
  s.at(tickAt[0], (on) => { if (on) count.textContent = label(1); else count.textContent = label(0); });
  s.at(tickAt[1], (on) => { if (on) count.textContent = label(2); else if (s._t >= tickAt[0]) count.textContent = label(1); });

  const sum = root.querySelector(".mmc_summary");
  s.add(2.4, 1.4, (p) => {
    const edge = p * 120;
    const mask = `linear-gradient(to bottom, #000 ${edge - 20}%, transparent ${edge}%)`;
    sum.style.webkitMaskImage = mask; sum.style.maskImage = mask;
  }, "linear");

  const btn = root.querySelector("[data-download]");
  const bar = btn.querySelector(".mmc_progress");
  const text = btn.querySelector("[data-label]");
  s.add(4.5, 0.3, (p) => { btn.style.transform = `scale(${1 - 0.05 * Math.sin(p * Math.PI)})`; }, "linear");
  s.add(4.7, 1.4, (p) => { bar.style.width = `${p * 100}%`; }, "inOut");
  s.at(4.6, (on) => { text.textContent = on ? "Preparing…" : "Download report"; });
  s.at(6.15, (on) => {
    btn.classList.toggle("is-done", on);
    bar.style.visibility = on ? "hidden" : "";
    if (on) text.textContent = "Report ready ✓";
    else text.textContent = s._t >= 4.6 ? "Preparing…" : "Download report";
  });

  addTapDot(s, card, [
    [0.7, checks[0].querySelector(".mmc_box"), false],
    [1.1, checks[0].querySelector(".mmc_box"), true],
    [1.9, checks[1].querySelector(".mmc_box"), true],
    [4.5, btn, true],
  ]);
  return s;
}

/* ---------- 6. iPad dashboard ---------- */
function sceneIpad(root) {
  return ipadDashboard(root, 9.6, 8.0, 8.7).s;
}

// The dashboard part, shared by the short and long iPad versions
function ipadDashboard(root, duration, holdAt, fadeAt) {
  const screen = root.querySelector(".ipad_screen");
  const c = buildNetWorth(root.querySelector('[data-chart^="ipad-networth"]'),
    { prefix: root.dataset.mm, T: 40, B: 440, L: 0, years: 1, R: 960 });
  const s = new Scene(screen, duration, holdAt);
  contentFade(s, wrapContent(screen), fadeAt);

  // Sidebar slides in from the left
  const side = root.querySelector(".ipad_side");
  s.add(0.05, 0.5, (p) => { side.style.transform = `translateX(${(p - 1) * 100}%)`; }, "out");

  // As it lands, the active highlight slides from Dashboard to MoneyMap
  const items = [...root.querySelectorAll(".ipad_nav-item")];
  const from = items[0], to = root.querySelector(".ipad_nav-item[data-target]");
  const ind = root.querySelector(".ipad_nav-ind");
  const em = () => parseFloat(getComputedStyle(screen).fontSize);
  s.add(0.45, 0.4, (p) => {
    const a = from.offsetTop / em(), b = to.offsetTop / em();
    ind.style.transform = `translateY(${a + (b - a) * p}em)`;
  }, "inOut");
  s.at(1.25, (on) => {
    from.classList.toggle("is-active", !on);
    to.classList.toggle("is-active", on);
  });

  // Main panel builds in
  root.querySelectorAll("[data-rise]").forEach((el, k) => s.add(0.4 + k * 0.08, 0.5, (p) => rise(el, p, 1.2), "out"));
  root.querySelectorAll(".mmc_chip").forEach((el, k) => s.add(1.0 + k * 0.12, 0.45, (p) => pop(el, p), "back"));
  const stats = [175000, 1496789, 312000];
  root.querySelectorAll(".ipad_stat-value").forEach((el, k) => s.add(0.65 + k * 0.15, 1.95, countUp(el, stats[k]), "out"));

  // Chart: bars and tint, timed so the last bar lands as the counters finish
  const t0 = 0.95, t1 = 2.5;
  const t = (yr) => t0 + (t1 - t0) * (yr - Y0) / (Y1 - Y0);
  c.bars.forEach((g, i) => s.add(t(c.slotYear(i)), 0.5, (p) => growY(g, c.B, p), "out"));
  s.add(t0, t(RETIRE) - t0, (p) => c.zoneA.setAttribute("width", c.zoneAW * p), "linear");
  s.add(t(RETIRE), t1 - t(RETIRE) + 0.15, (p) => c.zoneB.setAttribute("width", c.zoneBW * p), "linear");
  [["home", HOME], ["retire", RETIRE]].forEach(([key, yr]) => {
    s.add(t(yr) + 0.3, 0.45, (p) => pillDrop(c.pills[key], p), "back");
    s.add(t(yr) + 0.4, 0.3, (p) => c.lines[key].setAttribute("opacity", p), "linear");
  });

  return { s, screen };
}


/* ---------- 6b. iPad long: dashboard, then the builder panel ---------- */
function sceneIpadLong(root) {
  const { s, screen } = ipadDashboard(root, 19.4, 17.8, 18.5);

  // "Add item" is pressed, the screen dims and the builder slides in
  const addBtn = root.querySelector(".ipad_action");
  s.add(4.0, 0.3, (p) => { addBtn.style.transform = `scale(${1 - 0.07 * Math.sin(p * Math.PI)})`; }, "linear");
  const dim = root.querySelector(".ipad_dim");
  const panel = root.querySelector(".ipad_panel");
  const OPEN = 4.25, CLOSE = 17.2;
  // One tween owns the panel and the dim, so opening and closing never clash
  s.add(0, s.duration, (_, raw) => {
    const t = raw * s.duration;
    let p = 0;
    if (t >= OPEN && t < OPEN + 0.65) p = EASE.out((t - OPEN) / 0.65);
    else if (t >= OPEN + 0.65 && t < CLOSE) p = 1;
    else if (t >= CLOSE && t < CLOSE + 0.5) p = 1 - EASE.inOut((t - CLOSE) / 0.5);
    panel.style.transform = `translateX(${(1 - p) * 100}%)`;
    dim.style.opacity = p;
  }, "linear");

  // Life events, as on card 4
  const evView = panel.querySelector(".ipad_view--events");
  const T = 4.9;
  const line = evView.querySelector(".mmc_tl-line");
  s.add(T, 1.9, (p) => { line.style.transform = `scaleY(${p})`; }, "inOut");
  evView.querySelectorAll(".mmc_event").forEach((ev, k) => {
    const pin = ev.querySelector(".mmc_event-pin");
    const body = ev.querySelector(".mmc_event-body");
    const t = T + 0.15 + k * 0.38;
    s.add(t, 0.45, (p) => pop(pin, p), "back");
    s.add(t + 0.1, 0.5, (p) => { body.style.opacity = p; body.style.transform = `translateX(${(1 - p) * 1.2}em)`; }, "out");
  });
  const add = evView.querySelector(".mmc_add .mmc_btn");
  s.add(T + 2.1, 0.4, (p) => { add.style.opacity = p; }, "out");
  s.add(T + 2.45, 0.5, (p) => { add.style.transform = `scale(${1 + 0.07 * Math.sin(p * Math.PI)})`; }, "linear");
  const recs = evView.querySelector(".mmc_recs");
  s.add(T + 2.6, 0.6, (p) => rise(recs, p, 1.5), "out");

  const plus = evView.querySelector(".mmc_rec-plus");
  s.add(T + 3.5, 0.25, (p) => { plus.style.transform = `scale(${1 - 0.2 * Math.sin(p * Math.PI)})`; }, "linear");
  s.at(T + 3.75, (on) => plus.classList.toggle("is-added", on));
  s.add(T + 3.75, 0.45, (p) => { if (p > 0) plus.style.transform = `scale(${0.7 + 0.3 * p})`; }, "back");

  // Switch to the Withdrawals tab
  const SW = 9.5;
  const tabsEl = panel.querySelector(".mmc_tabs");
  const tabs = [...tabsEl.querySelectorAll(".mmc_tab")];
  tabSlide(s, screen, tabsEl, tabs[0], tabs[4], SW);
  const wdView = panel.querySelector(".ipad_view--wd");
  s.add(SW + 0.15, 0.4, (p) => { evView.style.opacity = 1 - p; evView.style.transform = `translateX(${-1.5 * p}em)`; }, "inOut");
  s.add(SW + 0.35, 0.45, (p) => { wdView.style.opacity = p; wdView.style.transform = `translateX(${1.5 * (1 - p)}em)`; }, "out");

  // The withdrawal form sequence from card 3, starting just after the switch
  const taps = builderSequence(s, wdView, SW + 0.4 - 1.6);

  // Close the panel and go back to the dashboard
  const close = panel.querySelector(".ipad_close");
  s.add(CLOSE - 0.15, 0.3, (p) => { close.style.transform = `scale(${1 - 0.12 * Math.sin(p * Math.PI)})`; }, "linear");

  addTapDot(s, screen, [
    [3.55, addBtn, false],
    [4.0, addBtn, true],
    [T + 3.5, plus, true],
    [SW, tabs[4], true],
    ...taps,
    [CLOSE - 0.15, close, true],
  ]);
  return s;
}


/* =====================================================================
   <skybound-moneymap type="...">
   ===================================================================== */
const SCENES = {
  networth: sceneNetWorth, networthLine: sceneNetWorthLine,
  cashflow: sceneCashFlow, cashflowLine: sceneCashFlowLine,
  builder: sceneBuilder, events: sceneEvents, report: sceneReport,
  ipad: sceneIpad, ipadBare: sceneIpad, ipadLong: sceneIpadLong, ipadLongBare: sceneIpadLong,
};

let sheet = null;
function styles(shadow) {
  if ("adoptedStyleSheets" in Document.prototype && "replaceSync" in CSSStyleSheet.prototype) {
    if (!sheet) { sheet = new CSSStyleSheet(); sheet.replaceSync(CSS); }
    shadow.adoptedStyleSheets = [sheet];
  } else {
    const st = document.createElement("style");
    st.textContent = CSS;
    shadow.appendChild(st);
  }
}

class SkyboundMoneyMap extends HTMLElement {
  connectedCallback() {
    if (this._ready) { this._observe(); return; }
    const type = (this.getAttribute("type") || "networth").toLowerCase();
    if (!TEMPLATES[type]) {
      console.warn(`[skybound-moneymap] Unknown type "${type}". Use one of: ${Object.keys(TEMPLATES).join(", ")}`);
      return;
    }
    this._ready = true;
    if (!this.hasAttribute("role")) this.setAttribute("role", "img");
    if (!this.hasAttribute("aria-label")) this.setAttribute("aria-label", LABELS[type]);

    const shadow = this.attachShadow({ mode: "open" });
    styles(shadow);
    const wrap = document.createElement("div");
    wrap.innerHTML = TEMPLATES[type];
    const root = wrap.firstElementChild;
    shadow.appendChild(root);

    this._scene = SCENES[root.dataset.mm](root);
    this._t = 0;
    this._running = false;
    this._still = this.hasAttribute("static") || REDUCE.matches;
    this._draw(this._still ? this._scene.holdAt : 0);
    if (!this._still) this._observe();
  }

  disconnectedCallback() {
    this.pause();
    if (this._io) { this._io.disconnect(); this._io = null; }
  }

  _draw(t) { this._scene._t = t; this._scene.render(t); }

  _observe() {
    if (this._still || this._io) return;
    // Plays while on screen. When the card comes back after being hidden
    // (scrolled away, or in a tab or slider that hid it), it starts again
    // from the beginning, unless it has the "resume" attribute.
    this._io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          if (this._hidden && !this.hasAttribute("resume")) this.restart();
          this._hidden = false;
          this.play();
        } else {
          this._hidden = true;
          this.pause();
        }
      });
    }, { threshold: 0.25 });
    this._io.observe(this);
  }

  play() {
    if (this._running || this._still || !this._scene) return;
    this._running = true;
    let last = performance.now();
    const frame = (now) => {
      if (!this._running) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const before = this._t;
      this._t = (this._t + dt) % this._scene.duration;
      if (this._t < before && this._scene.onLoopStart) this._scene.onLoopStart();
      this._draw(this._t);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  pause() { this._running = false; }

  // Back to the first frame.
  restart() {
    if (!this._scene) return;
    this._t = 0;
    if (this._scene.onLoopStart) this._scene.onLoopStart();
    this._draw(0);
  }

  // Jump to a moment, in seconds. Handy for testing or for a fixed still.
  seek(t) { if (this._scene) { this._t = t; this._draw(t); } }

  get duration() { return this._scene ? this._scene.duration : 0; }
}

const REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!customElements.get("skybound-moneymap")) customElements.define("skybound-moneymap", SkyboundMoneyMap);
})();
