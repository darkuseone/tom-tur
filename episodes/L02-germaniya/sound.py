"""Звук L02 «Гитлеровская Германия» (16:9, ≈ 10 мин).
Музыка — пять своих 60-секундных тем: germ1 (нуар-расследование: контрабас, вибрафон, тиканье) — хук, карты и булавки; germ2 (кабаре, свинг
с кривизной) — кабаре и «витрина»; germ3 (ползущая тревога) — поджог, закон, Рейн, Мюнхен, пакт; germ5 (военный триллер, валторны) — пивная, Запад,
1941–1945; germ4 (виолончель и фортепиано) — вся глава «Цена», ноябрь 1938-го и 27 миллионов.
Подпись выпуска: булавка в пробку (pin_push) + натянутая нить (yarn_pull) — на каждой развилке. В трагических сценах нет ни «попов», ни ударов:
только ветер, снег, шаги, пишущая машинка и один колокол."""
import re
from pathlib import Path
D = Path(__file__).resolve().parent


def sound(T):
    E, S0, DUR = T.EV, T.S0, T.DUR; S1 = {n: (v if v > S0[n] else DUR) for n, v in T.S1.items()}
    e = lambda k, d=0.0: E[k] + d
    sfx = []
    def ev(k, *snd):
        for n, d, db in snd: sfx.append((n, e(k, d), db))
    def at(n, *snd):
        for s, d, db in snd: sfx.append((s, S0[n] + d, db))
    # ---------- переходы: по типу из w_*.js
    KIND = {'curtain': [('cloth_rip', -0.15, -14), ('curtain_rings', -0.12, -6)], 'dive': [('vortex_suck', -0.2, -12), ('whip_whoosh', -0.05, -10)], 'tear': [('cloth_rip', -0.1, -9)], 'ink': [('ink_splat', -0.05, -8)],
            'whip': [('whip_whoosh', -0.15, -9)], 'flash': [('shimmer', -0.1, -10)], 'blinds': [('blinds_drop', -0.12, -8)], 'news': [('paper_whoosh', -0.15, -7), ('stamp_thud', 0.12, -10)], 'black': [('dust_whoosh', -0.1, -16)]}
    for f in sorted(D.glob('w_*.js')):
        for n, k in re.findall(r'TRANS_IN\.(\w+) = TR\.(\w+)', f.read_text()):
            for s, d, db in KIND[k]: sfx.append((s, S0[n] + d, db))
    at('ruins', ('whip_whoosh', -0.1, -12)) ; at('mgm', ('camera_shutter', -0.05, -10), ('switch_clunk', 0.1, -10))
    # ---------- главы и булавки
    sc = (D / 'scenes.js').read_text(); blk = sc[sc.index('const CHAPTERS = '):]; blk = blk[:blk.index('};')]
    for n in re.findall(r"(\w+): \['(?:ГЛАВА|ИТОГ)", blk):
        q = n in ('border',); sfx += [('church_bell_toll' if q else 'orchestra_hit', S0[n] + 0.25, -14 if q else -13)] + ([] if q else [('paper_whoosh', S0[n] + 0.2, -14)])
    for k in ('p1_pin', 'p2_pin', 'p3_pin', 'ng_pin', 'rh_pin', 'pl_pin', 'bl_pin', 'ge_pin', 'of_pin'): ev(k, ('pin_push', 0.12, 2), ('weight_slam', 0.13, -18), ('yarn_pull', 0.45, -5))
    for k in ('rh_map', 'pl_map', 'bl_map', 'ge_map'): ev(k, ('scroll_unroll', -0.1, -10))
    # ---------- хук, заставка, кабинет
    sfx.append(('organ_sting', 0.0, -14)); ev('hk_cross', ('pencil_scribble', 0, -6)); ev('hk_stamp', ('stamp_thud', 0, -3), ('hall_applause', 0.3, -12)); ev('hk_taut', ('yarn_pull', 0, -2), ('rope_creak', 0.1, -12)); ev('hk_corner', ('whip_whoosh', 0, -10), ('orchestra_hit', 0.1, -12)); ev('hk_squeak', ('tiny_tuk', 0, -12))
    ev('ru_off', ('switch_clunk', 0, -8), ('switch_clunk', 0.6, -10), ('switch_clunk', 1.2, -10)); ev('ru_last', ('neon_off', 0, -8))
    ev('st_globe', ('time_zoom', 0, -6)); ev('st_logo', ('taiko_hit', 0, -4), ('shimmer', 0.1, -10)); ev('st_zoom', ('whip_whoosh', 0, -8), ('vortex_suck', 0.2, -12), ('weight_slam', 0.9, -10))
    ev('of_tom', ('teleport_pop', 0, -10), ('cat_meow', 0.25, -16)); ev('of_bach', ('piano_sting', 0, -12)); ev('of_goethe', ('score_flip', 0, -10)); ev('of_wire', ('yarn_pull', 0, -4)); ev('of_q', ('tiny_tuk', 0, -8)); ev('of_you', ('paper_whoosh', 0, -10)); ev('of_watch', ('watch_click', 0, -5), ('glass_tap_ring', 0.1, -12))
    ev('uw_spin', ('rewind', 0, -6), ('clockwork_gears', 0.1, -12)); ev('uw_flash', ('shimmer', -0.05, -8))
    # ---------- глава 1
    ev('br_que', ('coins_pouch', 0, -10)); ev('br_map', ('scroll_unroll', 0, -8)); ev('br_press', ('receipt_print', 0, -4), ('receipt_print', 1.4, -6)); ev('br_shop', ('reception_bell', 0, -12)); ev('br_163', ('tiny_tuk', 0, -6)); ev('br_price', ('metronome_tick', 0, -6), ('slot_jackpot', 0.1, -16), ('stamp_thud', 1.1, -8))
    ev('ba_title', ('projector_loop', 0, -14), ('ragtime_sting', 0.1, -10)); ev('ba_leave', ('tiny_tuk', 0, -10)); ev('ba_steal', ('whip_whoosh', 0, -9), ('spring_boing', 0.15, -14)); ev('ba_dump', ('coins_pouch', 0, -5), ('paper_whoosh', 0.1, -8)); ev('ba_room', ('camera_shutter', 0, -8)); ev('ba_lost', ('coins_pouch', 0, -14)); ev('ba_shadow', ('wind_gust', 0, -12))
    ev('pu_jump', ('table_crash', 0, -10)); ev('pu_shot', ('musket_volley', 0, -5), ('ceiling_leak', 0.5, -10), ('dust_whoosh', 0.3, -12)); ev('pu_name', ('orchestra_hit', 0, -14)); ev('pu_street', ('marching_boots', 0, -10)); ev('pu_four', ('church_bell_toll', 0, -12)); ev('pu_bench', ('gate_creak', 0, -14))
    ev('co_five', ('gavel_bang', 0, -5)); ev('co_look', ('tiny_tuk', 0, -10)); ev('co_law', ('scroll_unroll', 0, -8)); ev('co_send', ('train_steam_depart', 0, -12)); ev('co_judge', ('snore', 0, -16)); ev('co_no', ('gavel_bang', 0, -5), ('stamp_thud', 0.1, -10)); ev('co_cal', ('palace_gate_slam', 0, -10), ('paper_whoosh', 0.2, -10)); ev('p1_home', ('tiny_tuk', 0, -8))
    # ---------- глава 2
    ev('ca_empty', ('wind_gust', 0, -10), ('chick_peep', 0.3, -18)); ev('ca_jazz', ('trumpet_sting', 0, -10), ('hall_applause', 0.2, -10)); ev('ca_grid', ('paper_whoosh', 0, -8), ('pencil_scribble', 0.5, -8)); ev('ca_close', ('stamp_thud', 0.38, -4), ('weight_slam', 0.05, -14))
    ev('cr_fall', ('glacier_groan', 0, -10), ('collapse_rumble', 0.1, -8), ('crowd_cheer', 0.1, -14)); ev('cr_usa', ('paper_whoosh', 0.1, -8), ('coins_pouch', 0.4, -10)); ev('cr_plant', ('steam_whistle', 0, -14), ('neon_off', 0.6, -8)); ev('cr_six', ('metronome_tick', -1.2, -8), ('weight_slam', 0, -12))
    ev('ch_37', ('metronome_tick', -0.6, -8), ('tiny_tuk', 0, -6)); ev('ch_half', ('pencil_scribble', 0, -6), ('stamp_thud', 0.35, -10)); ev('ch_aut', ('whip_whoosh', -0.05, -10)); ev('ch_minus', ('radiator_hiss', 0, -6)); ev('ch_out', ('jelly_wobble', 0, -12))
    ev('sa_papen', ('goblet_clink', 0, -10)); ev('sa_nobody', ('wood_bonk', 0, -12)); ev('sa_crowd', ('whip_whoosh', -0.05, -12), ('drum_march', 0.1, -14)); ev('sa_plan', ('paper_whoosh', 0, -10)); ev('sa_dep', ('tiny_tuk', 0, -8)); ev('sa_three', ('pencil_scribble', 0, -6), ('tiny_tuk', 0.2, -8)); ev('sa_old', ('whip_whoosh', -0.05, -12)); ev('sa_sign', ('pencil_scribble', 0, -3), ('orchestra_hit', 0.5, -12))
    ev('pp_hire', ('yarn_pull', 0, -4)); ev('pp_turn', ('organ_sting', 0, -10), ('rope_creak', 0.1, -10)); ev('pp_lift', ('yarn_pull', 0, 0), ('man_fall_yell', 0.1, -20)); ev('p2_no', ('pencil_scribble', 0, -5))
    # ---------- глава 3
    ev('fi_cal', ('paper_whoosh', 0, -10), ('paper_whoosh', 0.6, -10), ('paper_whoosh', 1.2, -10), ('paper_whoosh', 1.8, -10)); ev('fi_burn', ('fire_flare', 0, -4), ('alarm_bell_fast', 0.2, -12), ('fire_hose_spray', 0.5, -10)); ev('fi_man', ('whip_whoosh', -0.05, -12), ('chain_clank', 0.3, -12)); ev('fi_alone', ('tiny_tuk', 0, -10)); ev('fi_news', ('paper_whoosh', 0, -6), ('receipt_print', 0.1, -10)); ev('fi_plot', ('orchestra_hit', 0, -10), ('stamp_thud', 0, -8))
    for k in ('de_a', 'de_b', 'de_c'): ev(k, ('stamp_thud', 0, -2))
    ev('de_all', ('weight_slam', 0, -12)); ev('de_tmp', ('metal_sign_clank', 0, -10)); ev('de_12', ('clockwork_gears', 0, -8), ('gate_creak', 0.4, -12))
    ev('op_vote', ('whip_whoosh', -0.05, -12)); ev('op_guard', ('marching_boots', 0, -8)); ev('op_you', ('cloth_rip', -0.08, -12)); ev('op_one', ('gate_creak', 0, -16), ('switch_clunk', 0.35, -8)); ev('op_wels', ('tiny_tuk', 0, -12)); ev('op_honor', ('church_bell_toll', 0, -14)); ev('op_94', ('coins_pouch', 0.1, -10)); ev('op_444', ('coins_pouch', 0, -6), ('weight_slam', 0.5, -6))
    ev('p3_52', ('metronome_tick', 0, -6), ('pencil_scribble', 0.2, -10)); ev('oa_army', ('marching_boots', 0, -8)); ev('oa_x1', ('pencil_scribble', 0, -5)); ev('oa_x2', ('pencil_scribble', 0, -5)); ev('oa_him', ('orchestra_hit', 0, -9)); ev('oa_knot', ('rope_creak', 0, -8), ('yarn_pull', 0.5, -5))
    # ---------- глава 4
    ev('sh_cur', ('curtain_rings', 0, 0), ('shimmer', 0.3, -8)); ev('sh_come', ('tiny_tuk', 0, -8)); ev('sh_road', ('cloth_rip', -0.08, -12), ('shovel_dig', 0.3, -8), ('shovel_dig', 1.5, -10)); ev('sh_not', ('wood_bonk', 0, -12)); ev('sh_koeln', ('whip_whoosh', -0.05, -10), ('car30_start', 0.3, -12)); ev('sh_cut', ('scissors_snip', 0.05, -2), ('crowd_cheer', 0.3, -12), ('medal_fanfare', 0.2, -16)); ev('sh_future', ('tiny_tuk', 0, -8))
    ev('cr2_book', ('score_flip', 0, -6), ('stamp_thud', 0.4, -14), ('stamp_thud', 0.9, -14), ('stamp_thud', 1.5, -14), ('stamp_thud', 2.2, -14), ('stamp_thud', 3.0, -14)); ev('cr2_keys', ('keys_jingle', 0, -5)); ev('cr2_n', ('metronome_tick', 0, -8), ('crowd_cheer', 0.2, -16)); ev('cr2_q', ('tiny_tuk', 0, -8)); ev('cr2_zero', ('wood_bonk', 0, -5), ('neon_off', 0.05, -12)); ev('cr2_war', ('rivets_steel', 0.1, -10), ('switch_clunk', 0, -10))
    ev('bk_in', ('gate_creak', 0, -9)); ev('bk_debt', ('weight_slam', 0.1, -8), ('score_flip', 0.2, -8)); ev('bk_arm', ('chain_clank', 0, -8)); ev('bk_photo', ('camera_shutter', 0, -14)); ev('bk_cross', ('wind_gust', 0, -12)); ev('bk_law', ('paper_whoosh', 0, -10)); ev('bk_off', ('pencil_scribble', 0, -8))
    ev('ng_glass', ('windows_shatter', 0, -5), ('windows_shatter', 0.9, -11)); ev('ng_syn', ('fire_flare', 0, -9), ('church_bell_toll', 0.4, -14)); ev('ng_fire', ('fire_flare', 0.1, -14)); ev('ng_only', ('fire_hose_spray', 0, -9)); ev('ng_cur', ('curtain_rings', 0, -2), ('curtain_rings', 0.4, -5), ('curtain_rings', 0.8, -8)); ev('ng_you', ('church_bell_toll', 0, -18))
    # ---------- глава 5
    ev('rh_open', ('scroll_unroll', 0, -4)); ev('rh_in', ('marching_boots', 0, -8), ('whip_whoosh', 0, -14)); ev('rh_no', ('stamp_thud', 0, -10)); ev('rh_bridge', ('whip_whoosh', -0.05, -10), ('marching_boots', 0.2, -8), ('marching_boots', 3.0, -8)); ev('rh_three', ('tiny_tuk', 0, -8)); ev('rh_order', ('paper_whoosh', 0, -8)); ev('rh_back', ('stamp_thud', 0.05, -4)); ev('rh_fr', ('whip_whoosh', -0.05, -12), ('goblet_clink', 0.6, -12)); ev('rh_48', ('clock_tick_heavy', 0, -5), ('felt_steps', 0.2, -8), ('felt_steps', 1.6, -8))
    ev('gr_ok', ('rope_creak', 0, -8), ('tiny_tuk', 0.05, -8)); ev('gr_aut', ('car30_start', 0.2, -10)); ev('gr_3', ('tiny_tuk', 3.4, -9)); sfx.append(('stamp_thud', e('gr_aut', 1.95), -7)); ev('gr_sud', ('pencil_scribble', 0, -5))
    ev('mu_cut', ('chisel_strike', 0.2, -8), ('weight_slam', 0.3, -12)); ev('mu_hot', ('whip_whoosh', -0.05, -12), ('gate_creak', 0.1, -14)); ev('mu_wait', ('clock_tick_heavy', 0, -8)); ev('ai_paper', ('paper_whoosh', 0, -8), ('camera_shutter', 0.3, -8), ('hall_applause', 0.4, -8)); ev('ai_11', ('sand_pour', 0, -4), ('metronome_tick', 0.1, -10))
    ev('pl_group', ('felt_steps', 0, -10)); ev('pl_plan', ('scroll_unroll', 0, -7), ('pencil_scribble', 0.2, -7)); ev('pl_arrest', ('pencil_scribble', 0, -6), ('stamp_thud', 0.25, -5)); ev('pl_call', ('phone_ring_old', -0.1, -7)); ev('pl_burn', ('paper_whoosh', 0, -8), ('fire_flare', 0.8, -9)); ev('pl_him', ('tiny_tuk', -0.9, -10), ('organ_sting', 0, -14))
    # ---------- глава 6
    ev('pa_sign', ('pencil_scribble', 0, -3)); ev('pa_secret', ('paper_whoosh', 0, -8), ('stamp_thud', 0.6, -6)); ev('pa_map', ('cloth_rip', -0.08, -12)); ev('pa_cut', ('pencil_scribble', 0, -3), ('cloth_rip', 0.3, -12)); ev('pa_50', ('clockwork_gears', 0.1, -10))
    ev('se_att', ('air_raid_siren', 0, -10), ('cannon_boom', 0.2, -10)); ev('se_radio', ('radio_tune', 0, -5)); ev('se_war', ('orchestra_hit', -1.2, -14)); ev('se_east', ('cloth_rip', -0.08, -12), ('marching_boots', 0.4, -10)); ev('se_ww2', ('stamp_thud', 0.05, 0), ('taiko_hit', 0.05, -4), ('collapse_rumble', 0.1, -9))
    ev('p2b_col', ('plug_pop', 0, -8)); ev('p2b_tick', ('clock_tick_heavy', -0.1, -4)); ev('p2b_els', ('switch_clunk', 0, -10), ('chisel_strike', 1.0, -10)); ev('p2b_30', ('metronome_tick', 0, -10), ('chisel_strike', 0.3, -7), ('chisel_strike', 1.2, -8), ('chisel_strike', 2.1, -7)); ev('p2b_dig', ('chisel_strike', 0.2, -6), ('chisel_strike', 1.2, -8)); ev('p2b_alone', ('wind_gust', 0, -16))
    ev('bl_boom', ('cannon_boom', 0, 0), ('reactor_blast', 0, -4), ('collapse_rumble', 0.3, -5)); ev('bl_left', ('rewind', -0.1, -10)); ev('bl_car', ('car30_start', -0.3, -4)); ev('bl_13', ('clock_tick_heavy', 0, -4), ('yarn_pull', 0.2, -4)); ev('bl_eight', ('candle_lit', 0, -2), ('church_bell_toll', 0.2, -12)); ev('bl_dachau', ('palace_gate_slam', 0, -9))
    for k in ('we_dnk', 'we_nor', 'we_nld', 'we_bel', 'we_fra'): ev(k, ('weight_slam', 0, -10), ('whip_whoosh', -0.15, -16))
    ev('we_six', ('stamp_thud', 0, -6)); ev('we_gb', ('air_raid_siren', 0, -14), ('ship_bell', 0.2, -12)); ev('we_east', ('cloth_rip', -0.08, -12), ('war_horn', 0.2, -10))
    # ---------- глава 7: без «игрушечных» звуков
    ev('bo_map', ('paper_whoosh', 0, -14), ('marching_boots', 0.1, -10)); ev('bo_n', ('war_horn', 0, -16)); ev('bo_win', ('wind_gust', 0, -8)); at('border', ('biplane_dive', 0.6, -18), ('cannon_boom', 1.4, -18))
    ev('wa_land', ('wind_gust', 0, -10)); ev('wa_kill', ('church_bell_toll', 0, -12)); ev('wa_pow', ('wind_gust', 0, -12)); ev('wa_three', ('church_bell_toll', 0, -10)); at('war', ('fire_burn_through', 0.8, -18))
    ev('ra_place', ('wind_gust', 0, -10)); ev('ra_n', ('church_bell_toll', 0, -8)); ev('ra_rep', ('typewriter', 0, -10)); ev('ra_doc', ('pencil_scribble', 0, -12)); at('ravine', ('felt_steps', 0.5, -14))
    ev('vi_table', ('gate_creak', 0, -16)); ev('vi_90', ('clock_tick_heavy', 0, -8)); ev('vi_11', ('paper_whoosh', 0, -12)); ev('vi_how', ('typewriter', 0, -12)); at('villa', ('car30_start', 0.3, -18), ('wind_gust', 0.2, -14))
    ev('cs_23', ('church_bell_toll', 0, -10)); ev('cs_also', ('church_bell_toll', 0, -13)); ev('cs_camp', ('wind_gust', 0, -8)); ev('cs_mil', ('church_bell_toll', 0, -10)); at('cases', ('wind_gust', 0.2, -14)); at('candle', ('candle_lit', 0.3, 0), ('wind_gust', 0.4, -20), ('wood_bonk', 3.2, -20))
    # ---------- глава 8
    ev('ea_msk', ('kremlin_chimes', 0, -14)); ev('ea_push', ('tractor_engine', 0, -10), ('crowd_cheer', 0.1, -12), ('cannon_boom', 0.4, -12)); ev('ea_stal', ('whip_whoosh', -0.05, -12), ('collapse_rumble', 0.2, -12)); ev('ea_whole', ('marching_boots', 0, -12))
    ev('sk_go', ('whip_whoosh', 0, -10))
    for k in ('sk_a', 'sk_b', 'sk_c', 'sk_d'): ev(k, ('metal_sign_clank', 0, -14), ('tiny_tuk', 0, -5))
    ev('sk_n', ('dive_splash', 0, -12), ('ship_bell', 0.1, -12)); ev('sk_all', ('trumpet_sting', 0, -14))
    ev('la_put', ('weight_slam', 0.3, -14), ('felt_steps', -1.2, -8)); ev('la_move', ('whip_whoosh', -0.05, -12), ('rope_creak', 0.1, -14), ('weight_slam', 0.7, -14)); ev('la_boom', ('cannon_boom', 0, 0), ('reactor_blast', 0, -5), ('collapse_rumble', 0.3, -7)); ev('la_alive', ('wood_bonk', 0, -12)); ev('la_leg', ('pencil_scribble', 0, -5), ('wood_bonk', 0.5, -5))
    ev('ge_no', ('silk_swish', 0, -8)); ev('ge_oath', ('tiny_tuk', 0, -6)); ev('ge_7', ('palace_gate_slam', 0, -7), ('metronome_tick', 0.1, -10), ('chain_clank', 0.6, -12))
    ev('bu_500', ('pencil_scribble', 0, -8), ('cannon_boom', 0.2, -14)); ev('bu_off', ('neon_off', 0, -4)); ev('bu_1000', ('concrete_crunch', 0, -10)); ev('bu_12', ('pencil_scribble', -0.4, -6), ('stamp_thud', 0, -4), ('weight_slam', 0, -8)); at('bunker', ('cannon_boom', 0.8, -14), ('felt_steps', 1.0, -12))
    ev('vc_n', ('church_bell_toll', 0, -7)); ev('vc_more', ('church_bell_toll', 0, -12)); at('victory', ('fire_burn_through', 0.2, -16))
    # ---------- итог
    for i in range(6): ev(f'bd_{i}', ('camera_shutter', 0, -8), ('pin_push', 0.12, 0), ('paper_whoosh', 0.5, -14), *([('yarn_pull', 0.3, -7)] if i else []))
    ev('ro_step', ('felt_steps', 0, -8), ('felt_steps', -1.2, -8)); ev('ro_each', ('whip_whoosh', -0.05, -10)); ev('ro_next', ('tiny_tuk', -0.9, -8), ('tiny_tuk', -0.6, -8), ('tiny_tuk', -0.3, -8), ('tiny_tuk', 0, -6)); ev('ro_cost', ('rewind', -0.05, -14), ('weight_slam', 0.4, -12), ('weight_slam', 0.8, -9)); ev('ro_dear', ('weight_slam', 0, -5), ('collapse_rumble', 0.1, -14))
    ev('ti_one', ('receipt_print', 0, -6), ('steam_whistle', 0.3, -16)); ev('ti_45', ('candle_lit', 0, -2)); ev('ti_mil', ('church_bell_toll', 0, -8)); at('ticket', ('train_steam_depart', 0.2, -12))
    ev('mg_ring', ('yarn_pull', 0.3, -4)); ev('mg_pins', *[('pin_push', i * 0.16, -2) for i in range(8)]); ev('mg_comment', ('phone_ping', 0, -10)); ev('mg_sub', ('teleport_pop', 0, -4)); ev('mg_click', ('tiny_tuk', 0, -6)); ev('mg_bell', ('reception_bell', 0, -8)); ev('mg_globe', ('time_zoom', 0, -12)); ev('mg_roar', ('cat_meow', 0, -5)); ev('mg_iris', ('camera_shutter', 0, -10))
    sfx = [(n, t, db) for n, t, db in sfx if 0 <= t < DUR]
    # ---------- атмосферы
    B = {'hook': 'concert_hall_loop', 'ruins': 'steppe_wind_loop', 'sting': 'steppe_wind_loop', 'office': 'museum_night_loop', 'unwind': 'steppe_wind_loop', 'bread': 'old_square_loop', 'basket': 'projector_loop', 'pub': 'beerhall_loop', 'court': 'court_murmur_loop', 'pin1': 'museum_night_loop',
         'cabaret': 'feast_loop', 'crash': 'crowd_march_loop', 'chart': 'concert_hall_loop', 'salon': 'museum_night_loop', 'puppet': 'concert_hall_loop', 'pin2': 'museum_night_loop', 'fire': 'city_fire_loop', 'decree': 'cold_hall_loop', 'opera': 'court_murmur_loop', 'pin3': 'museum_night_loop', 'oath': 'cold_hall_loop',
         'shop': 'night_city_loop', 'car': 'keys_square_loop', 'back': 'bunker_hum_loop', 'night': 'city_fire_loop', 'rhine': 'steppe_wind_loop', 'grow': 'polesie_birds_loop', 'munich': 'cold_hall_loop', 'airport': 'crowd_march_loop', 'plot': 'occupation_night_loop',
         'pact': 'cold_hall_loop', 'sept': 'bunker_hum_loop', 'pub2': 'beerhall_loop', 'blast': 'occupation_night_loop', 'west': 'sea_waves_loop', 'border': 'steppe_wind_loop', 'war': 'blizzard_loop', 'ravine': 'steppe_wind_loop', 'villa': 'winter_street_loop', 'cases': 'steppe_wind_loop', 'candle': 'cold_hall_loop',
         'east': 'blizzard_loop', 'shrink': 'bunker_hum_loop', 'lair': 'forest_loop', 'generals': 'cold_hall_loop', 'bunker': 'city_fire_loop', 'victory': 'steppe_wind_loop', 'board': 'museum_night_loop', 'road': 'steppe_wind_loop', 'ticket': 'rail_station_night_loop', 'mgm': 'projector_loop'}
    beds = [(b, S0[n], S1[n]) for n, b in B.items()]
    beds += [('bomb_tick_loop', e('p2b_col'), e('bl_boom')), ('tank_factory_loop', e('cr2_war'), S1['car']), ('construction_loop', e('sh_road'), e('sh_koeln')), ('storm_rain_loop', e('cr_plant'), S1['crash']), ('oven_fire_loop', e('pl_call'), e('pl_map')), ('torch_crowd_loop', e('sa_crowd'), e('sa_plan')),
             ('bomb_tick_loop', e('la_put'), e('la_boom')), ('tank_rumble_loop', S0['border'], S1['border']), ('tank_rumble_loop', S0['east'], e('ea_stal')), ('city_fire_loop', e('ti_45'), S1['ticket']), ('night_sea_boat_loop', e('rh_bridge'), e('rh_fr')), ('bomber_drone_loop', e('we_gb'), e('we_east'))]
    music = [('music_germ1', 0, S0['cabaret']), ('music_germ2', S0['cabaret'], S0['crash']), ('music_germ1', S0['crash'], S0['fire']), ('music_germ3', S0['fire'], S0['shop']), ('music_germ2', S0['shop'], S0['back']), ('music_germ3', S0['back'], S0['night']),
             ('music_germ4', S0['night'], S0['rhine']), ('music_germ3', S0['rhine'], S0['pub2']), ('music_germ5', S0['pub2'], S0['border']), ('music_germ4', S0['border'], S0['east']), ('music_germ5', S0['east'], S0['victory']), ('music_germ4', S0['victory'], S0['board']), ('music_germ1', S0['board'], e('ti_45')), ('music_germ4', e('ti_45'), S0['mgm']), ('music_germ1', S0['mgm'], DUR)]
    music_duck = [(e('bl_boom', -0.1), e('bl_left'), -8), (e('la_boom', -0.1), S1['lair'], -5), (e('ra_n', -0.2), S1['ravine'], -3), (S0['candle'], S1['candle'], -4), (e('bu_off'), e('bu_1000'), -5), (e('cr2_zero', -0.2), e('cr2_war'), -6), (e('ng_you', -0.4), S1['night'], -4)]
    return {'sfx': sfx, 'beds': beds, 'music': music, 'music_duck': music_duck}
