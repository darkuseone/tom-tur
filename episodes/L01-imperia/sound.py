"""Звук L01 «Российская империя за 7 минут» (16:9, ≈ 7 мин).
Музыка — три своих трека по эпохам (один 20-секундный луп на 7 минут надоедает): imperia3 (тревожный, 1917) — хук и
заставка, imperia1 (ироничный XVIII век: клавесин, пиццикато, балалайка) — Пётр и Екатерина, imperia2 (XIX век: малый
барабан, валторны) — 1812…1881, снова imperia3 — 1891…1917 и итог, imperia1 — финал-круг.
Сквозной звук — тарелка-империя: каждая «Трещина N» = треск фарфора + низкий удар; в итоге тарелка разлетается (porcelain_shatter).
Плашки ФАКТ / СЛУХ / ЛЕГЕНДА / ОЦЕНКИ — штамп; карточки глав — оркестровый удар. Гэги: бум о фанерный дом и корона
на голову — «бонк» + птички; удар током — треск дуги. Финал-круг: проектор, «Подписывайся», колокольчик, рёв кота."""
import json, re
from pathlib import Path

D = Path(__file__).resolve().parent


def _wt():                                                   # WT как в scenes.js: начало субтитра-фрагмента со словом
    caps = json.loads(re.search(r'const CAPS=(.*);', (D / 'data.js').read_text()).group(1))
    VO = json.load(open(D / 'times.json'))['start']
    nrm = lambda x: re.sub(r'[^а-яёa-z0-9-]', '', x.lower())
    def WT(k, w):
        for c in caps:
            if c['key'] == k and any(nrm(x) == nrm(w) for x in c['words']): return c['t0']
        return VO[k]
    return WT


def sound(T):
    E, S0, DUR = T.EV, T.S0, T.DUR; S1 = {n: (v if v > S0[n] else DUR) for n, v in T.S1.items()}
    WT = _wt(); sc = (D / 'scenes.js').read_text()
    e = lambda k, d=0.0: E[k] + d
    sfx = []
    def ev(k, *snd):                                          # событие картинки → звуки (имя, сдвиг, дБ)
        for n, d, db in snd: sfx.append((n, e(k, d), db))
    # ---------- сквозные: трещины, штампы, главы
    blk = lambda name: sc[sc.index(f'const {name} = '):sc.index('];', sc.index(f'const {name} = ')) + 2]
    for k, w in re.findall(r"WT\('(\w+)', '([^']+)'\)", blk('CRACKS')): t = WT(k, w); sfx += [('porcelain_crack', t, -2), ('weight_slam', t + 0.05, -14)]
    for k, w in re.findall(r"WT\('(\w+)', '([^']+)'\)", blk('STAMPS')): sfx.append(('stamp_thud', WT(k, w) + 0.05, -6))
    for n in re.findall(r"(\w+): \['(?:ГЛАВА|ИТОГ)", blk('CHAPTERS').replace('];', '')): sfx += [('orchestra_hit', S0[n] + 0.25, -12), ('paper_whoosh', S0[n] + 0.2, -14)]
    # ---------- переходы (звук за 0,1–0,2 с до склейки + приземление)
    TRN = {'pskov': [('whip_whoosh', -0.15, -10)], 'intro': [('paper_whoosh', -0.1, -10)], 'sweden': [('shimmer', -0.1, -10), ('weight_slam', 0.05, -12)],
           'neva': [('whip_whoosh', -0.2, -10), ('dive_splash', 0.05, -12)], 'poltava': [('whip_whoosh', -0.15, -10)], 'beard': [('cloth_rip', -0.1, -8)],
           'deathbed': [('ink_splat', -0.05, -8)], 'guards': [('whip_whoosh', -0.15, -10)], 'cats': [('scroll_unroll', -0.1, -8)], 'bayonets': [('shimmer', -0.1, -10), ('sword_clash', 0.05, -12)],
           'cath': [('cloth_rip', -0.1, -8)], 'partition': [('scroll_unroll', -0.1, -8)], 'potemkin': [('whip_whoosh', -0.15, -10)], 'pugachev': [('cloth_rip', -0.1, -8)],
           'march1812': [('cloth_rip', -0.1, -8)], 'moscow': [('whip_whoosh', -0.2, -10), ('fire_flare', 0.05, -10)], 'retreat': [('whip_whoosh', -0.2, -10), ('wind_gust', 0.05, -12)],
           'decemb': [('shimmer', -0.1, -10)], 'caucasus': [('whip_whoosh', -0.15, -10)], 'alaska': [('cloth_rip', -0.1, -8)], 'peak': [('scroll_unroll', -0.1, -8)],
           'crimea': [('cloth_rip', -0.1, -8)], 'sevast': [('whip_whoosh', -0.2, -10), ('dive_splash', 0.05, -12)], 'manifest': [('cloth_rip', -0.1, -8)], 'bomb': [('ink_splat', -0.05, -8)],
           'transsib': [('whip_whoosh', -0.15, -10)], 'census': [('whip_whoosh', -0.15, -10)], 'tsushima': [('whip_whoosh', -0.2, -10), ('dive_splash', 0.05, -12)],
           'bloody': [('shimmer', -0.1, -10), ('wind_gust', 0.05, -12)], 'duma': [('cloth_rip', -0.1, -8)], 'ww1': [('shimmer', -0.1, -10), ('war_horn', 0.1, -16)],
           'stavka': [('whip_whoosh', -0.15, -10)], 'bread': [('whip_whoosh', -0.2, -10), ('wind_gust', 0.05, -12)], 'days8': [('ink_splat', -0.05, -8)],
           'vagon2': [('boxcar_door_slide', -0.15, -8)], 'finale': [('shimmer', -0.1, -10)], 'mgm': [('camera_shutter', -0.05, -10)]}
    for n, L in TRN.items():
        for s, d, db in L: sfx.append((s, S0[n] + d, db))
    # ---------- хук, заставка, Псков, вступление, отмотка
    sfx.append(('gusli_sting', 0.0, -10))
    ev('hk_pen', ('pencil_scribble', 0, -6)); ev('hk_pull', ('whip_whoosh', 0, -12)); ev('hk_suha', ('shimmer', 0, -10)); ev('hk_net', ('weight_slam', 0, -6), ('orchestra_hit', 0.02, -12))
    ev('hk_200', ('metronome_tick', 0, -8)); ev('hk_crack', ('porcelain_crack', 0, -2), ('collapse_rumble', 0.05, -10)); ev('hk_8', ('stamp_thud', 0, -6))
    ev('st_globe', ('time_zoom', 0, -6)); ev('st_logo', ('taiko_hit', 0, -4), ('shimmer', 0.1, -10)); ev('st_zoom', ('whip_whoosh', 0, -8), ('vortex_suck', 0.2, -12), ('weight_slam', 1.1, -8))
    ev('pk_sign', ('metal_sign_clank', 0, -12)); ev('pk_paper', ('paper_whoosh', 0, -8)); ev('pk_back', ('whip_whoosh', 0, -14)); ev('pk_brother', ('tiny_tuk', 0, -8))
    ev('pk_300', ('metronome_tick', 0, -8)); ev('pk_none', ('wood_bonk', 0, -10))
    ev('in_how', ('tiny_tuk', 0, -8)); ev('in_tom', ('teleport_pop', 0, -8), ('cat_meow', 0.2, -16)); ev('in_emp', ('orchestra_hit', 0, -14)); ev('in_war', ('cannon_boom', 0, -16))
    ev('in_frame', ('paper_whoosh', 0, -10)); ev('in_fact', ('stamp_thud', 0, -8)); ev('in_rumor', ('stamp_thud', 0, -8)); ev('in_plate', ('glass_tap_ring', 0, -8))
    ev('in_crack', ('porcelain_crack', 0, -4)); ev('in_split', ('cloth_rip', 0, -8)); ev('in_watch', ('watch_click', 0, -6), ('glass_tap_ring', 0.1, -12))
    ev('uw_spin', ('spin_whoosh', 0.02, -3), ('rewind', 0.3, -12), ('clockwork_gears', 0.2, -14)); ev('uw_flash', ('shimmer', 0, -8), ('portal_open', 0.02, -10))
    # ---------- Пётр
    ev('sw_r', ('tiny_tuk', 0, -8)); ev('sw_port', ('ship_bell', 0, -14)); ev('sw_swe', ('drum_march', 0, -14)); ev('sw_war', ('cannon_boom', 0, -14)); ev('sw_narva', ('pencil_scribble', 0, -10)); ev('sw_lose', ('wood_bonk', 0, -10))
    ev('nv_found', ('hammer_stakes', 0, -8)); ev('nv_spb', ('metal_sign_clank', 0, -10), ('teleport_pop', 0.05, -12)); ev('nv_bones', ('wind_gust', 0, -12)); ev('nv_100', ('metronome_tick', 0, -10))
    ev('nv_rumor', ('pencil_scribble', 0, -10)); ev('nv_fact', ('pencil_scribble', 0, -10)); ev('nv_none', ('tiny_tuk', 0, -10))
    ev('pl_bang', ('cannon_boom', 0, -10)); ev('pl_swe', ('musket_volley', 0, -16)); ev('pl_nyst', ('scroll_unroll', 0, -8)); ev('pl_balt', ('paper_whoosh', 0, -10)); ev('pl_tit', ('medal_fanfare', 0, -10))
    ev('pl_1721', ('stamp_thud', 0, -8)); ev('pl_birth', ('orchestra_hit', 0, -10), ('kremlin_chimes', 0.1, -16))
    ev('bd_shave', ('scissors_snip', 0, -6)); ev('bd_want', ('tiny_tuk', 0, -10)); ev('bd_tax', ('coins_pouch', 0, -8)); ev('bd_cats', ('cat_meow', 0, -12)); ev('bd_snip', ('scissors_snip', 0, -4)); ev('bd_ok', ('tiny_tuk', 0, -10))
    ev('db_crack', ('porcelain_crack', 0, -6)); ev('db_die', ('lantern_whoosh', 0, -12)); ev('db_heir', ('tiny_tuk', 0, -10)); ev('db_leg', ('scroll_unroll', 0, -10)); ev('db_write', ('pencil_scribble', 0, -6))
    ev('db_stop', ('wood_bonk', 0, -12)); ev('db_throne', ('palace_gate_slam', 0, -14))
    sfx += [('clock_tick_heavy', S0['deathbed'] + 0.4, -16), ('clock_tick_heavy', S0['deathbed'] + 4.4, -16)]
    # ---------- XVIII век
    ev('gd_era', ('drum_march', 0, -12)); ev('gd_37', ('metronome_tick', 0, -8)); ev('gd_six', ('tiny_tuk', 0, -8)); ev('gd_law', ('pencil_scribble', 0, -8)); ev('gd_guard', ('wood_bonk', 0, -4), ('birdies_tweet', 0.15, -10))
    ev('ct_dau', ('silk_swish', 0, -10)); ev('ct_ukaz', ('scroll_unroll', 0, -8)); ev('ct_sup', ('tiny_tuk', 0, -10)); ev('ct_kazan', ('cart_cobbles', 0, -10), ('horse_neigh', 0.3, -16)); ev('ct_30', ('cat_meow', 0, -8))
    ev('ct_mice', ('whip_whoosh', 0, -14), ('cat_meow', 0.15, -14)); ev('ct_court', ('tiny_tuk', 0, -10)); ev('ct_herm', ('camera_shutter', 0, -10)); ev('ct_leg', ('tiny_tuk', 0, -10)); ev('ct_pretty', ('shimmer', 0, -12))
    ev('by_crack', ('porcelain_crack', 0, -6)); ev('by_rules', ('wood_bonk', 0, -8)); ev('by_bayo', ('sword_clash', 0, -8), ('drum_march', 0.1, -16))
    ev('ca_coup', ('crowd_cheer', 0, -14)); ev('ca_cath', ('horse_neigh', 0, -12), ('trumpet_sting', 0.1, -10)); ev('ca_ger', ('tiny_tuk', 0, -10)); ev('ca_wife', ('stamp_thud', 0, -10)); ev('ca_over', ('wood_bonk', 0, -10))
    ev('pt_south', ('whip_whoosh', 0, -12)); ev('pt_war', ('cannon_boom', 0, -16)); ev('pt_man', ('tiny_tuk', 0, -10)); ev('pt_crim', ('paper_whoosh', 0, -8)); ev('pt_west', ('whip_whoosh', 0, -12))
    ev('pt_p1', ('cloth_rip', 0, -10)); ev('pt_p2', ('cloth_rip', 0, -10)); ev('pt_3x', ('cloth_rip', 0, -8)); ev('pt_gone', ('ink_splat', 0, -8))
    ev('pt_q', ('tiny_tuk', 0, -10)); ev('pt_road', ('sail_flap', 0, -10)); ev('pt_fake', ('wood_bonk', 0, -12)); ev('pt_rumor', ('tiny_tuk', 0, -10)); ev('pt_eyes', ('tiny_tuk', 0, -10))
    ev('pt_bonk', ('wood_bonk', 0, -2), ('birdies_tweet', 0.15, -8)); ev('pt_auth', ('pencil_scribble', 0, -10)); ev('pt_never', ('stamp_thud', 0, -8)); ev('pt_you', ('teleport_pop', 0, -10)); ev('pt_comm', ('phone_ping', 0, -10))
    ev('pg_fact', ('tiny_tuk', 0, -10)); ev('pg_name', ('tiny_tuk', 0, -10)); ev('pg_peter', ('stamp_thud', 0, -10)); ev('pg_free', ('crowd_cheer', 0, -16)); ev('pg_war', ('war_horn', 0, -14))
    ev('pg_exec', ('church_bell_toll', 0, -14)); ev('pg_crack', ('porcelain_crack', 0, -6)); ev('pg_90', ('metronome_tick', 0, -8))
    # ---------- XIX век
    ev('m_neman', ('whip_whoosh', 0, -12)); ev('m_army', ('marching_boots', 0, -10)); ev('m_600', ('metronome_tick', 0, -8)); ev('m_bor', ('cannon_boom', 0, -12)); ev('m_70', ('tiny_tuk', 0, -10))
    ev('ms_nap', ('horse_neigh', 0, -14)); ev('ms_mos', ('tiny_tuk', 0, -10)); ev('ms_fire', ('fire_flare', 0, -6)); ev('ms_ash', ('wind_gust', 0, -12))
    ev('r_frost', ('freeze_crackle', 0, -8)); ev('r_hunger', ('tiny_tuk', 0, -10)); ev('r_cos', ('horses_gallop', 0, -12)); ev('r_120', ('metronome_tick', 0, -8))
    ev('dc_glory', ('fireworks', 0, -10)); ev('dc_13', ('paper_whoosh', 0, -10)); ev('dc_sq', ('drum_march', 0, -14)); ev('dc_refuse', ('cloth_rip', 0, -8)); ev('dc_tsar', ('tiny_tuk', 0, -10))
    ev('dc_crush', ('cannon_boom', 0, -8), ('cannon_boom', 0.6, -10)); ev('dc_day', ('clock_tick_heavy', 0, -10)); ev('dc_crack', ('porcelain_crack', 0, -6)); ev('dc_war', ('tiny_tuk', 0, -10))
    ev('dc_spoil', ('rewind', 0, -12)); ev('dc_bread', ('tiny_tuk', 0, -10)); ev('dc_100', ('metronome_tick', 0, -8))
    ev('c_war', ('war_horn', 0, -14)); ev('c_fin', ('paper_whoosh', 0, -10)); ev('c_dark', ('wind_gust', 0, -12)); ev('c_exile', ('cart_cobbles', 0, -14)); ev('c_otto', ('tiny_tuk', 0, -10))
    ev('c_est', ('tiny_tuk', 0, -10)); ev('c_range', ('whip_whoosh', 0, -12)); ev('c_fact', ('stamp_thud', 0, -10)); ev('c_asia', ('paper_whoosh', 0, -10))
    ev('al_sell', ('coins_pouch', 0, -8)); ev('al_ak', ('tiny_tuk', 0, -10)); ev('al_7', ('receipt_print', 0, -10)); ev('al_cent', ('token_clink', 0, -10)); ev('al_sofa', ('wood_bonk', 0, -12))
    ev('al_you', ('teleport_pop', 0, -10)); ev('al_comm', ('phone_ping', 0, -10))
    ev('pk_area', ('shimmer', 0, -10)); ev('pk_six', ('tiny_tuk', 0, -10)); ev('pk_cost', ('coins_pouch', 0, -10))
    ev('cr_otto', ('whip_whoosh', 0, -12)); ev('cr_brit', ('ship_bell', 0, -12)); ev('cr_fra', ('drum_march', 0, -14))
    ev('sv_siege', ('cannon_boom', 0, -8)); ev('sv_fall', ('collapse_rumble', 0, -12)); ev('sv_treaty', ('scroll_unroll', 0, -8)); ev('sv_fleet', ('pencil_scribble', 0, -6))
    ev('mf_lag', ('steam_whistle', 0, -12)); ev('mf_alex', ('tiny_tuk', 0, -10)); ev('mf_90', ('metronome_tick', 0, -8)); ev('mf_61', ('pencil_scribble', 0, -6)); ev('mf_abol', ('church_bell_toll', 0, -10))
    ev('mf_23', ('metronome_tick', 0, -8)); ev('mf_catch', ('wood_bonk', 0, -12)); ev('mf_buy', ('receipt_print', 0, -6)); ev('mf_49', ('paper_whoosh', 0, -6))
    ev('bm_81', ('tiny_tuk', 0, -10)); ev('bm_kill', ('horses_gallop', 0, -14)); ev('bm_bomb', ('cannon_boom', 0, -4), ('collapse_rumble', 0.1, -12)); ev('bm_son', ('tiny_tuk', 0, -10))
    ev('bm_roll', ('scroll_unroll', 0, -6), ('dust_whoosh', 0.2, -12)); ev('bm_crack', ('porcelain_crack', 0, -6)); ev('bm_late', ('tiny_tuk', 0, -10)); ev('bm_free', ('chain_clank', 0, -8)); ev('bm_debt', ('weight_slam', 0, -8))
    # ---------- 1891–1917
    ev('ts_rail', ('train_rush', 0, -12)); ev('ts_km', ('metronome_tick', 0, -8)); ev('ts_ocean', ('ship_bell', 0, -12))
    ev('cs_97', ('tiny_tuk', 0, -10)); ev('cs_125', ('metronome_tick', 0, -8), ('typewriter', 0.1, -14)); ev('cs_zap', ('arc_buzz', 0, -4), ('shiver_brr', 0.3, -12)); ev('cs_read', ('tiny_tuk', 0.1, -10))
    ev('cs_5', ('tiny_tuk', 0, -10)); ev('cs_9', ('tiny_tuk', 0, -10)); ev('cs_vil', ('sheep_baa', 0, -16))
    ev('tu_war', ('war_horn', 0, -14)); ev('tu_sq', ('ship_bell', 0, -12)); ev('tu_7', ('tiny_tuk', 0, -10)); ev('tu_half', ('metronome_tick', 0, -8)); ev('tu_bang', ('cannon_boom', 0, -8)); ev('tu_sakh', ('paper_whoosh', 0, -10))
    ev('bl_icon', ('church_bell_toll', 0, -16)); ev('bl_pet', ('paper_whoosh', 0, -10)); ev('bl_zim', ('tiny_tuk', 0, -8)); ev('bl_ask', ('tiny_tuk', 0, -12))
    ev('bl_fire', ('musket_volley', 0.08, -12), ('musket_volley', 0.95, -16)); ev('bl_130', ('metronome_tick', 0, -10)); ev('bl_more', ('tiny_tuk', 0, -10)); ev('bl_red', ('church_bell_toll', 0, -10))
    ev('dm_rev', ('orchestra_hit', 0, -12)); ev('dm_prom', ('scroll_unroll', 0, -6)); ev('dm_free', ('pencil_scribble', 0, -10)); ev('dm_duma', ('hall_applause', 0, -12)); ev('dm_last', ('weight_slam', 0, -8))
    ev('dm_self', ('tiny_tuk', 0, -10)); ev('dm_crack', ('ice_shatter', 0.1, -14)); ev('dm_faith', ('tiny_tuk', 0, -12)); ev('dm_tsar', ('wood_bonk', 0, -14))
    ev('w_war', ('war_horn', 0, -12), ('cannon_boom', 0.2, -16)); ev('w_15', ('marching_boots', 0, -12)); ev('w_dead', ('church_bell_toll', 0, -14)); ev('w_range', ('tiny_tuk', 0, -10))
    ev('sk_def', ('pencil_scribble', 0, -10)); ev('sk_nik', ('tiny_tuk', 0, -10)); ev('sk_cmd', ('trumpet_sting', 0, -12)); ev('sk_go', ('train_steam_depart', 0, -8)); ev('sk_st', ('steam_whistle', 0, -12))
    ev('sk_cap', ('gate_creak', 0, -10)); ev('sk_emp', ('tiny_tuk', 0, -10)); ev('sk_rum', ('tiny_tuk', 0.1, -12)); ev('sk_ras', ('organ_sting', 0, -12))
    ev('br_feb', ('paper_whoosh', 0, -10), ('sleigh_bells', 0.2, -16)); ev('br_bread', ('tiny_tuk', 0, -8)); ev('br_have', ('tiny_tuk', 0, -8)); ev('br_cant', ('weight_slam', 0, -10)); ev('br_cap', ('tiny_tuk', 0, -12))
    ev('br_rum', ('tiny_tuk', 0, -10)); ev('br_card', ('tiny_tuk', 0, -8)); ev('br_q', ('wind_gust', 0, -12)); ev('br_8', ('tiny_tuk', 0.1, -12))
    ev('d8_23', ('paper_whoosh', 0, -10)); ev('d8_w', ('crowd_cheer', 0, -16)); ev('d8_fac', ('gate_creak', 0, -8), ('steam_whistle', 0.1, -12)); ev('d8_27', ('paper_whoosh', 0, -10), ('tiny_tuk', 0.1, -8))
    ev('d8_sol', ('marching_boots', 0, -12)); ev('d8_ref', ('wood_bonk', 0, -10), ('wood_bonk', 0.18, -12)); ev('d8_join', ('crowd_cheer', 0, -10)); ev('d8_gen', ('telegraph_key', 0, -6))
    ev('d8_adv', ('stamp_thud', 0, -8)); ev('d8_abd', ('telegraph_key', 0, -10), ('stamp_thud', 0.1, -8))
    ev('v2_pen', ('pencil_scribble', 0, -6)); ev('v2_nod', ('tiny_tuk', 0, -10))
    # ---------- итог: тарелка разлетается; 9 жизней кота
    ev('fn_q', ('glass_tap_ring', 0, -10)); ev('fn_plot', ('tiny_tuk', 0, -10), ('pencil_scribble', 0.3, -8)); ev('fn_enemy', ('tiny_tuk', 0, -10), ('pencil_scribble', 0.3, -8)); ev('fn_war', ('cannon_boom', 0, -16), ('tiny_tuk', 0.05, -8))
    ev('fn_bread', ('tiny_tuk', 0, -6)); ev('fn_ref', ('tiny_tuk', 0, -6)); ev('fn_bay', ('sword_clash', 0, -12)); ev('fn_refuse', ('tiny_tuk', 0, -10)); ev('fn_all', ('shimmer', 0, -8), ('orchestra_hit', 0.02, -12))
    ev('fn_8', ('porcelain_shatter', 0, -2), ('collapse_rumble', 0.05, -12)); ev('fn_cat', ('cat_meow', 0, -8)); ev('fn_9', ('teleport_pop', 0, -12), ('teleport_pop', 0.3, -14))
    ev('fn_emp', ('tiny_tuk', 0, -8)); ev('fn_one', ('porcelain_crack', 0, -6), ('wood_bonk', 0.4, -10))
    # ---------- финал-круг: проектор, комментарий, «Подписывайся», колокольчик, глобус, рёв кота, ирис
    ev('mg_ring', ('switch_clunk', 0, -10)); ev('mg_comment', ('phone_ping', 0, -10)); ev('endcard', ('teleport_pop', 0, -4)); ev('mg_click', ('tiny_tuk', 0, -6)); ev('mg_bell', ('reception_bell', 0, -8))
    ev('mg_globe', ('time_zoom', 0, -10)); ev('mg_roar', ('big_cat_roar', 0, -4)); ev('mg_iris', ('camera_shutter', 0, -10))
    sfx = [(n, t, db) for n, t, db in sfx if 0 <= t < DUR]
    beds = [('rail_station_night_loop', 0, S0['sting']), ('steppe_wind_loop', S0['sting'], S1['sting']), ('rail_station_night_loop', S0['pskov'], S1['intro']),
            ('steppe_wind_loop', S0['unwind'], S1['unwind']), ('sea_waves_loop', S0['sweden'], S1['sweden']), ('gulls_river_loop', S0['neva'], S1['neva']), ('masons_loop', S0['neva'], e('nv_bones')),
            ('steppe_wind_loop', S0['poltava'], S1['poltava']), ('street_1770_loop', S0['beard'], S1['beard']), ('museum_night_loop', S0['deathbed'], S1['deathbed']),
            ('palace_court_loop', S0['guards'], S1['guards']), ('feast_loop', S0['cats'], S1['cats']), ('palace_court_loop', S0['bayonets'], S1['cath']),
            ('museum_day_loop', S0['partition'], S1['partition']), ('gulls_river_loop', S0['potemkin'], S1['potemkin']), ('campfire_loop', S0['pugachev'], S1['pugachev']),
            ('steppe_wind_loop', S0['pugachev'], S1['pugachev']), ('museum_day_loop', S0['march1812'], S1['march1812']), ('city_fire_loop', S0['moscow'], S1['moscow']),
            ('blizzard_loop', S0['retreat'], S1['retreat']), ('old_square_loop', S0['decemb'], S1['decemb']), ('steppe_wind_loop', S0['caucasus'], S1['caucasus']),
            ('sea_waves_loop', S0['alaska'], S1['alaska']), ('gulls_river_loop', S0['alaska'], S1['alaska']), ('museum_day_loop', S0['peak'], S1['peak']),
            ('sea_waves_loop', S0['crimea'], S1['sevast']), ('city_fire_loop', S0['sevast'], S1['sevast']), ('museum_day_loop', S0['manifest'], S1['manifest']),
            ('canal_lap_loop', S0['bomb'], S1['bomb']), ('steppe_wind_loop', S0['transsib'], S1['transsib']), ('polesie_birds_loop', S0['census'], S1['census']),
            ('sea_waves_loop', S0['tsushima'], S1['tsushima']), ('steppe_wind_loop', S0['bloody'], S1['bloody']), ('crowd_march_loop', S0['bloody'], e('bl_fire', 0.3)),
            ('concert_hall_loop', S0['duma'], S1['duma']), ('city_loop', S0['duma'], e('dm_prom')), ('oven_fire_loop', e('dm_crack', -0.3), S1['duma']),
            ('bunker_hum_loop', S0['ww1'], S1['ww1']), ('rail_station_night_loop', S0['stavka'], S1['stavka']), ('museum_night_loop', e('sk_cap', -0.15), S1['stavka']),
            ('blizzard_loop', S0['bread'], S1['bread']), ('crowd_march_loop', T.LS('k6') - 0.05, S1['bread']), ('crowd_march_loop', S0['days8'], e('d8_gen')),
            ('steppe_wind_loop', S0['days8'], S1['days8']), ('rail_station_night_loop', S0['vagon2'], S1['vagon2']), ('museum_night_loop', S0['finale'], S1['finale']),
            ('projector_loop', S0['mgm'], DUR)]
    music = [('music_imperia3', 0, S0['sweden']), ('music_imperia1', S0['sweden'], S0['decemb']), ('music_imperia2', S0['decemb'], S0['transsib']),
             ('music_imperia3', S0['transsib'], S0['mgm']), ('music_imperia1', S0['mgm'], DUR)]
    music_duck = [(S0['deathbed'], S1['deathbed'], -4), (e('bl_fire'), S1['bloody'], -6), (e('w_dead', -0.3), S1['ww1'], -5), (S0['retreat'], S1['retreat'], -3), (e('fn_8', -0.2), e('fn_8', 1.5), -4)]
    return {'sfx': sfx, 'beds': beds, 'music': music, 'music_duck': music_duck}
