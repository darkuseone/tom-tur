"""Звук L03 «Корейская война» (16:9, ≈ 8 мин).
Музыка — пять своих 60-секундных тем: korea1 (каягым + чангу, мастерская) — хук, раздел, карты; korea2 (холодная война) — июнь, Ялу, окопы;
korea3 (море и снег) — Инчхон, корабль; korea4 (хэгым) — беженцы, братья, цена; korea5 (тёплая современная) — шов сегодня и финал.
Подпись выпуска: ножницы (scissors_snip) — «режут», швейная машинка и нить — шов ползёт, каягым — ответ. В трагических сценах нет ни «попов», ни ударов."""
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
    KIND = {'dive': [('vortex_suck', -0.2, -12), ('whip_whoosh', -0.05, -10)], 'tear': [('cloth_rip', -0.1, -9)], 'ink': [('ink_splat', -0.05, -9)], 'whip': [('whip_whoosh', -0.15, -9)], 'flash': [('shimmer', -0.1, -10)],
            'news': [('paper_whoosh', -0.15, -7), ('stamp_thud', 0.12, -10)], 'black': [('dust_whoosh', -0.1, -16)],
            'cut': [('scissors_snip', -0.25, -2), ('scissors_snip', 0.02, -5)], 'roll': [('silk_swish', -0.05, -4)], 'iron': [('radiator_hiss', -0.05, -9), ('silk_swish', 0.1, -9)], 'button': [('tiny_tuk', -0.05, -4), ('silk_swish', -0.1, -9)],
            'zip': [('zipper_big', -0.02, -4)], 'stitch': [('sewing_machine', -0.1, -8)]}
    for f in sorted(D.glob('w_*.js')):
        for n, k in re.findall(r'TRANS_IN\.(\w+) = (?:TR|KT)\.(\w+)', f.read_text()):
            for s, d, db in KIND[k]: sfx.append((s, S0[n] + d, db))
    at('mgm', ('switch_clunk', 0.45, -7), ('orchestra_hit', 0.1, -11))
    sc = (D / 'scenes.js').read_text(); blk = sc[sc.index('const CHAPTERS = '):]; blk = blk[:blk.index('};')]
    sad = ('seoul4', 'port')
    for n in re.findall(r"(\w+): \['(?:ГЛАВА|ИТОГ)", blk): sfx += [('haegeum_sting' if n in sad else 'janggu_roll', S0[n] + 0.25, -12 if n in sad else -8), ('silk_swish', S0[n] + 0.2, -10)]
    # ---------- хук, заставка, мастерская
    at('hook', ('gayageum_sting', 0.0, -5), ('scissors_snip', 0.05, 0)); ev('hk_cut', ('scissors_snip', 0, 2), ('cloth_rip', 0.35, -4)); ev('hk_two', ('whip_whoosh', -0.1, -9), ('paper_whoosh', 0.2, -10)); ev('hk_line', ('tank_burst', 0, -14), ('yarn_pull', 0.3, -5)); ev('hk_world', ('cloth_rip', -0.05, -9), ('drum_march', 0.3, -12)); ev('hk_where', ('whip_whoosh', 0, -10), ('yarn_pull', 0.3, -4)); ev('hk_same', ('sewing_machine', -0.3, -6), ('janggu_roll', 0, -6))
    ev('st_globe', ('time_zoom', 0, -6)); ev('st_logo', ('taiko_hit', 0, -4), ('gayageum_sting', 0.1, -5)); ev('st_zoom', ('whip_whoosh', 0, -8), ('vortex_suck', 0.2, -12))
    at('shop', ('sewing_machine', 0.3, -8), ('reception_bell', 1.2, -14)); ev('sh_silk', ('silk_swish', 0, -4)); ev('sh_gap', ('cloth_rip', 0, -8), ('gayageum_sting', 0.3, -8)); ev('sh_bro', ('shimmer', 0, -12), ('birdies_tweet', 0.2, -10)); ev('sh_home', ('tiny_tuk', 0, -10)); ev('sh_watch', ('watch_click', 0, -4), ('clockwork_gears', 0.3, -14))
    ev('uw_spin', ('rewind', 0, -6), ('silk_swish', 0.1, -8)); ev('uw_flash', ('shimmer', -0.05, -8))
    # ---------- глава 1
    at('tokyo45', ('marching_boots', 0.4, -14), ('birdies_tweet', 1.6, -16)); ev('to_map', ('cloth_rip', -0.05, -10)); ev('to_snap', ('rope_creak', -0.25, -8), ('yarn_pull', 0, -1), ('wood_bonk', 0.1, -12)); ev('to_red', ('drum_march', 0, -10), ('silk_swish', 0.1, -8)); ev('to_oki', ('chain_clank', 0, -14), ('tiny_tuk', 0.9, -6))
    at('pentagon', ('typewriter', 0.4, -14)); ev('pe_two', ('whip_whoosh', -0.05, -10)); ev('pe_quote', ('tiny_tuk', 0.2, -8)); ev('pe_map', ('scroll_unroll', -0.05, -7)); ev('pe_look', ('glass_tap_ring', 0, -10)); ev('pe_line', ('wood_bonk', -0.05, -8), ('pencil_scribble', 0.1, 0)); ev('pe_38', ('stamp_thud', 0, -3), ('janggu_roll', 0.05, -10))
    at('agree', ('silk_swish', 0.2, -8), ('sewing_machine', 0.5, -10)); ev('ag_n', ('tiny_tuk', 0, -6)); ev('ag_call', ('rotary_dial', 0, -8), ('alarm_buzz', 0.7, -18), ('phone_ping', 1.3, -12)); ev('ag_kor', ('wood_bonk', 0.2, -10), ('haegeum_sting', 0.3, -10)); ev('ag_old', ('paper_whoosh', 0.1, -7)); ev('ag_rj', ('teleport_pop', 0, -10)); ev('ag_dunno', ('spring_boing', 0, -13))
    at('village', ('cow_moo', 0.5, -10)); ev('vi_cut', ('scissors_snip', 0, -3), ('scissors_snip', 0.5, -3), ('cloth_rip', 0.3, -6), ('wood_bonk', 0.75, -6)); ev('vi_say', ('ref_whistle', 0, -16)); ev('vi_mkt', ('coins_pouch', 0.1, -9)); ev('vi_bar', ('chain_clank', 0, -8), ('wooden_bar_drop', 0.4, -7)); ev('vi_shot', ('musket_volley', 0.35, -7), ('musket_volley', 0.95, -13))
    # ---------- глава 2
    at('kim45', ('crowd_cheer', 0.2, -9), ('trumpet_sting', 0.4, -12)); ev('ki_kim', ('curtain_rings', -0.05, -4)); ev('ki_33', ('tiny_tuk', 0, -5), ('gayageum_sting', 0.1, -9)); ev('ki_push', ('camera_shutter', 0.1, -10), ('crowd_cheer', 0.5, -7), ('spring_boing', 0.35, -14))
    at('rhee45', ('jumbo_landing', -0.05, -10), ('car_lock_beep', 2.6, -30)); ev('rh_kim', ('hall_applause', 0, -14)); ev('rh_70', ('whip_whoosh', -0.05, -10), ('receipt_print', 0.5, -7)); ev('rh_plane', ('jet_flyby', 0, -14), ('cloth_rip', -0.05, -11))
    at('two48', ('silk_swish', 0.1, -7)); ev('tw_s', ('gavel_bang', 0, -7)); ev('tw_n', ('gavel_bang', 0, -7)); ev('tw_all', ('rope_creak', 0, -3), ('cloth_rip', 0.7, -10), ('rope_creak', 0.9, -6))
    at('house', ('wind_gust', 0.2, -14)); ev('ho_old', ('felt_steps', 0.5, -10), ('yarn_pull', 0.6, -6)); ev('ho_yng', ('gate_creak', 0, -14)); ev('ho_gap', ('haegeum_sting', 0, -8), ('yarn_pull', 0.2, -5))
    at('kreml', ('clock_tick_heavy', 0.4, -12), ('gas_ignite', 1.3, -16)); ev('kr_no', ('wood_bonk', 0, -8)); ev('kr_ok', ('score_flip', 0, -4)); ev('kr_stamp', ('stamp_thud', 0, 0), ('weight_slam', 0, -12)); ev('kr_mao', ('cloth_rip', -0.05, -11), ('silk_swish', 0.4, -8))
    # ---------- главы 3–4
    at('june25', ('crane_call', 0.3, -18)); ev('ju_t', ('clock_tick_heavy', 0, -8)); ev('ju_go', ('tank_burst', 0.2, -14), ('marching_boots', 0.2, -10)); ev('ju_100', ('metal_sign_clank', 0.1, -8), ('chain_clank', 0, -8)); ev('ju_0', ('wood_bonk', 0, -6)); ev('ju_seo', ('cloth_rip', -0.05, -10)); ev('ju_4', ('church_bell_toll', 0, -12), ('tiny_tuk', 0.1, -4)); ev('ju_rip', ('cloth_rip', 0, 0), ('sewing_machine', 0.3, -6))
    at('un', ('gavel_bang', 0.4, -6), ('gavel_bang', 0.75, -8)); ev('un_veto', ('stamp_thud', 0, -2)); ev('un_chair', ('wood_bonk', 0.05, -10), ('teleport_pop', 1.1, -12), ('spring_boing', 1.5, -16)); ev('un_boy', ('palace_gate_slam', 0, -14)); ev('un_vote', ('whip_whoosh', -0.05, -13), ('poof_cloth', 0.15, -8)); ev('un_16', ('gavel_bang', 0, -4), ('hall_applause', 0.2, -12))
    at('pusan', ('yarn_pull', 0.3, -5), ('sewing_machine', 0.6, -7), ('drum_march', 1.0, -12)); ev('pu_ten', ('tiny_tuk', 0, -5), ('janggu_roll', 0.05, -10)); ev('pu_sea', ('cloth_rip', -0.05, -11), ('ferry_horn', 0.2, -14))
    at('staff', ('gas_ignite', 0.6, -14)); ev('st_poke', ('whip_whoosh', -0.05, -10), ('wood_bonk', 0.28, -3)); ev('st_name', ('tiny_tuk', 0, -4), ('gayageum_sting', 0.1, -7)); ev('st_bad', ('gulp_swallow', 0.1, -3), ('table_crash', 0.5, -14))
    at('mud', ('ferry_horn', 0.3, -13), ('water_gush', 0.5, -12)); ev('mu_9', ('taiko_hit', 0, -6)); ev('mu_stuck', ('water_gush', 0, -8), ('mud_squelch', 0.9, -2), ('mud_squelch', 1.6, -5))
    at('beacon', ('oars_row', 0.3, -10)); ev('be_hide', ('tiny_tuk', 0, -8)); ev('be_lit', ('gas_ignite', -0.05, -5), ('bulbs_chain_on', 0.05, -10), ('ferry_horn', 0.9, -12))
    at('landing', ('dive_splash', 0.2, -10), ('ref_whistle', 0.6, -14)); ev('la_ok', ('medal_fanfare', 0, -8), ('crowd_cheer', 0.1, -9)); ev('la_cut', ('scissors_snip', 0, 0), ('cloth_rip', 0.2, -8)); ev('la_back', ('sewing_machine', 0, -4), ('yarn_pull', 0.2, -4)); ev('la_stop', ('metal_sign_clank', 0.2, -11), ('birdies_tweet', 0.4, -14)); ev('la_step', ('felt_steps', 0.7, -6), ('piano_sting', 0.6, -11))
    # ---------- глава 5
    at('north', ('drum_march', 0.2, -12), ('sewing_machine', 0.6, -9)); ev('no_pyo', ('tiny_tuk', 0, -5)); ev('no_yal', ('water_gush', 0, -14), ('tiny_tuk', 0.05, -6)); ev('no_wake', ('cloth_rip', -0.05, -10), ('jumbo_landing', 0.2, -18)); ev('no_ask', ('tiny_tuk', 0, -9)); ev('no_ans', ('goblet_clink', 0, -8))
    at('yalu', ('felt_steps', 0.4, -8), ('felt_steps', 1.8, -8)); ev('ya_day', ('shimmer', -0.05, -14), ('tiny_tuk', 0.5, -12)); ev('ya_see', ('erhu_sting', 0, -9), ('rummage', 0.4, -8)); ev('ya_num', ('taiko_hit', 0, -2), ('gong_hit', 0.05, -10))
    at('chosin', ('wind_gust', 0.2, -8)); ev('ch_30', ('shiver_brr', 0, -3)); ev('ch_radio', ('radio_static', 0, -3), ('radio_static', 2.6, -8)); ev('ch_name', ('radio_static', -0.1, -8), ('tiny_tuk', 0.1, -7)); ev('ch_drop', ('biplane_dive', -0.1, -16), ('sail_flap', 0.2, -8), ('tarp_snow', 0.95, -5)); ev('ch_candy', ('crate_pry_open', -0.1, -7), ('lottery_balls', 0.15, -7)); ev('ch_argue', ('stamp_thud', 0, -2)); ev('ch_patch', ('jaw_chomp', 0.1, -5), ('jaw_chomp', 0.5, -7), ('mud_squelch', 0.95, -8), ('mud_squelch', 1.5, -8), ('mud_squelch', 2.05, -8), ('mud_squelch', 2.6, -8))
    at('flight', ('cloth_rip', 0.2, -5), ('sewing_machine', 0.4, -9), ('wind_gust', 1.0, -8)); ev('fl_ppl', ('haegeum_sting', 0.1, -7), ('cow_moo', 1.4, -18))
    # ---------- глава 6
    at('port', ('steam_whistle', 0.6, -14), ('ferry_horn', 2.6, -12)); ev('po_ship', ('ferry_horn', 0, -7), ('chain_clank', 0.6, -13)); ev('po_12', ('metal_sign_clank', 0, -5), ('taiko_hit', 0.05, -10))
    at('hold', ('wind_gust', 0.2, -10)); ev('hd_all', ('reception_bell', 0, -9), ('crowd_cheer', 0.3, -15)); ev('hd_num', ('hooves_ramp', 0, -12), ('taiko_hit', 1.45, -6)); ev('hd_in', ('palace_gate_slam', 0, -13), ('rope_creak', 0.6, -8))
    at('babies', ('gulls_river_loop', 0.2, -14), ('shimmer', 0.3, -12)); ev('bb_plus', ('baby_coo', 0.2, -6)); ev('bb_kim', ('baby_coo', 0.3, -6), ('teleport_pop', 0.6, -13), ('teleport_pop', 1.4, -13), ('baby_coo', 2.2, -11)); ev('bb_mon', ('church_bell_toll', 0, -11), ('shimmer', -0.05, -14)); ev('bb_helm', ('rope_creak', 0, -11)); ev('bb_rem', ('gayageum_sting', 0, -9))
    # ---------- глава 7
    ev('s4_jan', ('cloth_rip', 0, -5), ('tiny_tuk', 0.2, -6)); ev('s4_mar', ('sewing_machine', 0, -6), ('tiny_tuk', 0.2, -6)); ev('s4_x4', ('cloth_rip', 0, -2), ('church_bell_toll', 0.1, -13))
    at('pass', ('felt_steps', 0.3, -7), ('wind_gust', 0.6, -10)); ev('pa_run', ('stamp_thud', 0.6, -8), ('felt_steps', 0.2, -8)); ev('pa_see', ('shimmer', -0.05, -10), ('haegeum_sting', 0.15, -5)); ev('pa_bro', ('yarn_pull', 0, -4))
    at('statue', ('felt_steps', 0.2, -8), ('dust_whoosh', 0.4, -12)); ev('sa_hug', ('poof_cloth', 0.2, -5)); ev('sa_wr', ('whip_whoosh', -0.05, -13), ('brush_stroke', 0.3, -6)); ev('sa_br', ('gong_hit', 0, -11)); ev('sa_crack', ('stone_saw', 0, -14), ('egg_crack', 0.1, -4))
    # ---------- глава 8
    at('mac', ('wood_bonk', 0.4, -10)); ev('mc_34', ('chess_clack', 0, -4), ('chess_clack', 0.4, -5), ('chess_clack', 0.8, -5), ('taiko_hit', 1.2, -8)); ev('mc_fire', ('brush_stroke', 0.5, -5)); ev('mc_stamp', ('stamp_thud', 0, 1), ('weight_slam', 0, -11))
    at('mig', ('jet_flyby', 0.1, -7), ('jet_flyby', 2.0, -12)); ev('mi_fly', ('silk_swish', 0, -12)); ev('mi_cab', ('switch_clunk', 0, -9), ('radio_static', 0.3, -6)); ev('mi_list', ('paper_whoosh', 0, -6)); ev('mi_no', ('jet_flyby', 0.7, -10), ('radio_static', 1.0, -3), ('paper_whoosh', 1.2, -8))
    at('talks', ('gate_creak', 0.3, -12)); ev('ta_chair', ('hacksaw_metal', 0, -8), ('jack_ratchet', 0.6, -7)); ev('ta_flag', ('sail_flap', 0, -4), ('sail_flap', 0.6, -6)); ev('ta_nam', ('whip_whoosh', -0.05, -13)); ev('ta_joy', ('tiny_tuk', 0, -10)); ev('ta_hush', ('fly_buzz', 0, 2), ('metronome_tick', 0.1, -4), ('metronome_tick', 1.4, -4)); ev('ta_211', ('tiny_tuk', 0, -5))
    at('trench', ('collapse_rumble', 0.3, -13), ('cannon_boom', 1.2, -16)); ev('tr_two', ('cloth_rip', -0.05, -10), ('sewing_machine', 0.3, -8)); ev('tr_half', ('tiny_tuk', 0, -8))
    at('price', ('gas_ignite', 0.2, -17)); ev('pr_3', ('church_bell_toll', 0, -8)); ev('pr_civ', ('haegeum_sting', 0, -10)); ev('pr_map', ('fire_flare', 0, -9), ('dust_whoosh', 0.2, -8)); ev('pr_34', ('church_bell_toll', 0, -10))
    # ---------- главы 9–10, финал
    at('sign', ('camera_shutter', 0.6, -9), ('camera_shutter', 1.6, -12)); ev('si_pen', ('brush_stroke', 0, -4), ('brush_stroke', 0.7, -6)); ev('si_12', ('whip_whoosh', -0.4, -12), ('clock_tick_heavy', 0, -4), ('clock_tick_heavy', 0.6, -6), ('clock_tick_heavy', 1.2, -6)); ev('si_mute', ('wind_gust', 0, -16))
    at('line', ('sewing_machine', 0.4, -8)); ev('li_not', ('tiny_tuk', 0, -8)); ev('li_dn', ('silk_swish', 0, -5)); ev('li_up', ('silk_swish', 0, -5)); ev('li_kae', ('tiny_tuk', 0, -4), ('whip_whoosh', 0, -14)); ev('li_flip', ('poof_cloth', 0, -3), ('spring_boing', 0.15, -14)); ev('li_so', ('taiko_hit', 0.1, -7), ('taiko_hit', 1.3, -7)); ev('li_tape', ('pencil_scribble', 0, -5), ('gayageum_sting', 0.3, -6)); ev('li_doc', ('whip_whoosh', -0.05, -12), ('score_flip', 0.2, -8)); ev('li_none', ('stamp_thud', 0, -6))
    at('dmz', ('crane_call', 0.4, -8)); ev('dm_crane', ('crane_call', 0, -5)); ev('dm_bear', ('camel_grunt', 0, -12)); ev('dm_res', ('cloth_rip', -0.05, -14), ('gayageum_sting', 0.2, -7), ('birdies_tweet', 0.3, -10))
    at('flags', ('sail_flap', 1.4, -10)); ev('fg_100', ('jack_ratchet', -0.3, -5), ('sail_flap', 0.4, -6)); ev('fg_n', ('jack_ratchet', 0, -4), ('jack_ratchet', 0.7, -4)); ev('fg_160', ('sail_flap', 0, -4), ('taiko_hit', 0, -5)); ev('fg_adult', ('hay_thud', 0.1, -1), ('spring_boing', 0.15, -12))
    at('tv83', ('switch_clunk', 0.4, -8), ('bulbs_chain_on', 0.6, -12)); ev('tv_138', ('receipt_print', 0, -8), ('tiny_tuk', 1.1, -6)); ev('tv_find', ('whip_whoosh', -0.05, -13), ('paper_whoosh', 0.2, -10)); ev('tv_met', ('haegeum_sting', 0, -8), ('yarn_pull', 0.3, -5)); ev('tv_10', ('hall_applause', 0, -7))
    at('cows', ('convoy_trucks', 0.0, -9), ('cow_moo', 0.6, -4), ('cow_moo', 1.9, -8)); ev('co_boy', ('cloth_rip', -0.05, -11), ('felt_steps', 0.2, -5), ('coins_pouch', 0.6, -7)); ev('co_back', ('cow_moo', 0.1, -3), ('whip_whoosh', -0.05, -12)); ev('co_1001', ('tiny_tuk', 0, -4), ('cow_moo', 0.6, -2), ('medal_ring', 0.5, -9))
    at('step', ('ferry_horn', 0.2, -11)); ev('sp_two', ('shimmer', 0, -9), ('yarn_pull', 1.4, -7)); ev('sp_18', ('cloth_rip', -0.05, -11), ('camera_shutter', 0.4, -9)); ev('sp_go', ('felt_steps', 0.1, -6)); ev('sp_there', ('tiny_tuk', 0.45, -5)); ev('sp_back', ('tiny_tuk', 0.45, -5)); ev('sp_one', ('gayageum_sting', 0, -4), ('camera_shutter', 0.3, -10))
    ev('answer', ('silk_swish', 0, -7)); ev('an_cut', ('scissors_snip', 0, -1), ('scissors_snip', 0.5, -3)); ev('an_pay', ('rope_creak', 0, -4), ('stamp_thud', 0.4, -7)); ev('an_nogo', ('rope_creak', 0, -5)); ev('an_thr', ('whip_whoosh', -0.05, -12), ('yarn_pull', 0.2, -3)); ev('an_pin', ('pin_push', 0.3, 2), ('gayageum_sting', 0.4, -5))
    ev('mg_beam', ('switch_clunk', 0, -5), ('switch_clunk', 0.2, -7), ('bulbs_chain_on', 0.1, -9)); ev('mg_comment', ('tiny_tuk', 0, -7)); ev('mg_sub', ('teleport_pop', 0, -5)); ev('mg_click', ('watch_click', 0, -2)); ev('mg_bell', ('reception_bell', 0, -6)); ev('mg_globe', ('teleport_pop', 0, -9)); ev('mg_course', ('teleport_pop', 0, -6), ('silk_swish', 0, -9)); ev('mg_roar', ('cat_meow', 0, 0), ('big_cat_roar', 0, -10))
    for k, n, db in (('ho_old', 'gate_creak', -13), ('la_step', 'felt_steps', -9), ('mc_fire', 'paper_whoosh', -9), ('mi_no', 'radio_static', -9), ('sp_there', 'felt_steps', -9), ('mg_iris', 'silk_swish', -12)): ev(k, (n, 0, db))
    # ---------- атмосферы
    B = {'hook': 'museum_night_loop', 'sting': 'steppe_wind_loop', 'shop': 'museum_day_loop', 'unwind': 'steppe_wind_loop', 'tokyo45': 'old_square_loop', 'pentagon': 'bunker_hum_loop', 'agree': 'bunker_hum_loop', 'village': 'polesie_birds_loop', 'kim45': 'court_murmur_loop', 'rhee45': 'steppe_wind_loop',
         'two48': 'museum_night_loop', 'house': 'crickets_loop', 'kreml': 'oven_fire_loop', 'june25': 'tank_rumble_loop', 'un': 'court_murmur_loop', 'pusan': 'sea_waves_loop', 'staff': 'bunker_hum_loop', 'mud': 'canal_lap_loop', 'beacon': 'night_sea_boat_loop', 'landing': 'sea_waves_loop',
         'north': 'steppe_wind_loop', 'yalu': 'blizzard_loop', 'chosin': 'blizzard_loop', 'flight': 'blizzard_loop', 'port': 'port_night_loop', 'hold': 'ship_hold_loop', 'babies': 'sea_waves_loop', 'seoul4': 'front_far_loop', 'pass': 'front_far_loop', 'statue': 'steppe_wind_loop',
         'mac': 'cold_hall_loop', 'mig': 'steppe_wind_loop', 'talks': 'crickets_loop', 'trench': 'front_far_loop', 'price': 'oven_fire_loop', 'sign': 'cold_hall_loop', 'line': 'museum_night_loop', 'dmz': 'polesie_birds_loop', 'flags': 'steppe_wind_loop', 'tv83': 'court_murmur_loop',
         'cows': 'highway_loop', 'step': 'sea_waves_loop', 'answer': 'museum_day_loop', 'mgm': 'projector_loop'}
    beds = [(b, S0[n], S1[n]) for n, b in B.items()]
    beds += [('city_fire_loop', e('pr_map'), S1['price']), ('campfire_loop', S0['chosin'], e('ch_radio')), ('gulls_river_loop', S0['mud'], S1['mud']), ('campfire_loop', S0['trench'], e('tr_two'))]
    music = [('music_korea1', 0, S0['kim45']), ('music_korea1', S0['kim45'], S0['house']), ('music_korea4', S0['house'], S0['kreml']), ('music_korea2', S0['kreml'], S0['staff']), ('music_korea3', S0['staff'], e('la_stop')), ('music_korea1', e('la_stop'), S0['yalu']), ('music_korea2', S0['yalu'], S0['flight']),
             ('music_korea4', S0['flight'], S0['port']), ('music_korea3', S0['port'], S0['babies']), ('music_korea5', S0['babies'], S0['seoul4']), ('music_korea2', S0['seoul4'], S0['pass']), ('music_korea4', S0['pass'], S0['mac']), ('music_korea2', S0['mac'], S0['talks']), ('music_korea1', S0['talks'], e('ta_hush')),
             ('music_korea2', S0['trench'], S0['price']), ('music_korea4', S0['price'], S0['sign']), ('music_korea1', S0['sign'], S0['dmz']), ('music_korea5', S0['dmz'], S0['answer']), ('music_korea4', S0['answer'], S0['mgm']), ('music_korea1', S0['mgm'], DUR)]
    music_duck = [(S0['price'], S1['price'], -4), (e('pa_see'), S1['pass'], -2)]
    return {'sfx': sfx, 'beds': beds, 'music': music, 'music_duck': music_duck}
