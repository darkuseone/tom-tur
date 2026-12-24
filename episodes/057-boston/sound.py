"""Звук выпуска 057 — Бостон. Подпись — рэгтайм на старом пианино и бульканье густого сиропа.
Музыка — music_boston, приглушена, когда лопается бак, и почти выключена в сцене спасателей. После «отмотаем!» ничего не звучит."""


def sound(T):
    E, S0, S1, DUR = T.EV, T.S0, T.S1, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: наезд, волна, сироп на оладьи, подозреваемые
        ('time_zoom', 0.0, -7), ('teleport_pop', e('hk_street'), -10), ('water_gush', e('hk_wave'), -4), ('collapse_rumble', e('hk_big'), -6), ('dive_splash', e('hk_not'), -9), ('syrup_glug', e('hk_syr', -0.1), 3), ('ragtime_sting', e('hk_syr', 0.1), -7), ('score_flip', e('hk_who'), -6), ('score_flip', e('hk_who', 0.2), -6), ('score_flip', e('hk_who', 0.4), -6), ('piano_sting', e('hk_did'), -11), ('watch_click', e('hk_watch', -0.05), -4),
        # воронка из сиропа
        ('syrup_glug', S0['tunnel'] - 0.2, 4), ('spin_whoosh', S0['tunnel'] + 0.03, -3), ('rewind', S0['tunnel'] + 0.3, -12), ('vortex_suck', S0['tunnel'] + 0.5, -8),
        # 1773
        ('dive_splash', S0['chai'] - 0.12, -1), ('wood_bonk', e('ch_bad'), -7), ('dive_splash', e('ch_bad', 0.3), -5), ('ship_bell', e('ch_night'), -10), ('dive_splash', e('ch_i'), -5), ('crowd_cheer', e('ch_harb'), -9), ('dive_splash', e('ch_harb', 0.15), -3), ('score_flip', e('ch_n'), -5), ('dive_splash', e('ch_n', 0.3), -5), ('goblet_clink', e('ch_tea'), -8), ('ragtime_sting', e('ch_tea', 0.1), -11),
        # 1915
        ('steel_frame', S0['bak'] - 0.15, 0), ('ferry_horn', e('bk_harb'), -14), ('rivets_steel', e('bk_build'), -3), ('jack_ratchet', e('bk_build', 0.5), -8), ('stamp_thud', e('bk_5'), -4), ('score_flip', e('bk_5', 0.15), -7), ('syrup_glug', e('bk_fill'), 3), ('syrup_glug', e('bk_pat'), 2), ('goblet_clink', e('bk_syr'), -11), ('syrup_glug', e('bk_syr', 0.1), 0),
        # 1916
        ('jack_ratchet', S0['banki'] - 0.15, -3), ('rivets_pop', e('bn_leak'), -5), ('syrup_glug', e('bn_flow'), 4), ('stamp_thud', e('bn_flow', 0.1), -5), ('teleport_pop', e('bn_not'), -10), ('felt_steps', e('bn_come'), -4), ('goblet_clink', e('bn_jar'), -5), ('goblet_clink', e('bn_jar', 0.2), -7), ('crowd_cheer', e('bn_jar', 0.1), -13), ('syrup_glug', e('bn_me'), 4), ('ragtime_sting', e('bn_me2'), -8), ('dog_bark', e('bn_not', 0.4), -14),
        # 1919
        ('paper_whoosh', S0['volna'] - 0.12, 0), ('wind_gust', e('vo_jan'), -6), ('rivets_pop', e('vo_tank', -0.5), -1), ('bell_crack', e('vo_tank'), -4), ('tank_burst', e('vo_burst', -0.05), 1), ('collapse_rumble', e('vo_burst', 0.2), -4), ('horse_neigh', e('vo_run'), -9), ('score_flip', e('vo_2'), -5), ('water_gush', e('vo_2', 0.1), -6), ('ref_whistle', e('vo_no'), -11), ('whip_whoosh', e('vo_ch'), -5),
        # спасатели
        ('syrup_glug', S0['spas'] - 0.25, 5), ('church_bell_toll', e('sp_21'), -4), ('church_bell_toll', e('sp_ppl', 0.05), -9), ('freeze_crackle', e('sp_cold'), -5), ('syrup_glug', e('sp_thick'), 1), ('rope_creak', e('sp_resc'), -4), ('mud_squelch', e('sp_waist'), -3),
        # суд
        ('gavel_bang', S0['sud'] - 0.12, 1), ('wood_bonk', e('su_own'), -9), ('fire_flare', e('su_bomb'), -9), ('stamp_thud', e('su_bomb', 0.1), -5), ('crowd_cheer', e('su_an'), -12), ('gavel_bang', e('su_court'), -2), ('gavel_bang', e('su_court', 0.33), -4), ('paper_whoosh', e('su_yrs'), -5), ('typewriter', e('su_yrs', 0.2), -9), ('score_flip', e('su_n'), -5), ('stamp_thud', e('su_n', 0.7), -4),
        # ответ
        ('paint_roller', S0['answer'] - 0.15, 8), ('camera_shutter', e('an_who'), -6), ('stamp_thud', e('answer'), -1), ('medal_fanfare', e('answer', 0.1), -10), ('teleport_pop', e('an_own'), -7), ('camera_shutter', e('an_own', 0.2), -8), ('syrup_glug', e('an_knew'), 1), ('rivets_pop', e('an_leak'), -6), ('syrup_glug', e('an_leak', 0.1), 3), ('paint_roller', e('an_paint'), 8), ('paint_roller', e('an_paint', 0.7), 7), ('paint_roller', e('an_br'), 7), ('score_flip', e('an_br'), -8), ('wallpaper_rip', e('an_hid', -0.05), -5), ('syrup_glug', e('an_hid', 0.15), 4), ('ragtime_sting', e('an_hid', 0.2), -8),
        # гавань и жара
        ('fire_hose_spray', S0['zapah'] - 0.15, -2), ('fire_hose_spray', e('za_harb', 0.3), -6), ('ferry_horn', e('za_br'), -13), ('score_flip', e('za_br', 0.1), -7), ('fish_swoosh', e('za_sum'), -9), ('lantern_whoosh', e('za_str'), -5), ('crickets_loop', e('za_heat'), -14), ('teleport_pop', e('za_heat'), -9), ('sniff_ahh', e('za_smell', 0.2), -4), ('score_flip', e('za_dec'), -6), ('score_flip', e('za_dec', 0.35), -7), ('score_flip', e('za_dec', 0.7), -7), ('car_lock_beep', e('za_dec', 1.0), -18),
        # кухня
        ('silk_swish', S0['button'] - 0.12, 0), ('phone_ping', e('bt_send'), -10), ('pipe_leak', e('bt_same', -0.3), 2), ('paint_roller', e('bt_paint'), 8), ('teleport_pop', e('bt_paint', 0.1), -9), ('plug_pop', e('bt_pop'), -3), ('pipe_leak', e('bt_pop', 0.05), 5), ('cat_meow', e('bt_pop', 0.1), -12), ('shimmer', e('portal'), -20), ('teleport_pop', e('wm_card'), -13), ('whip_whoosh', e('endcard', 0.02), -12), ('teleport_pop', e('endcard', 0.08), -7), ('ragtime_sting', e('bt_wink', -0.05), -15),
    ]
    beds = [('street_1770_loop', 0, S0['tunnel']), ('syrup_wave_loop', E['hk_wave'], S0['tunnel']), ('underwater_loop', S0['tunnel'], S1['tunnel']), ('port_night_loop', S0['chai'], S1['chai']), ('construction_loop', S0['bak'], S1['bak']), ('gulls_river_loop', S0['bak'], S1['bak']), ('street_1770_loop', S0['banki'], S1['banki']),
            ('winter_street_loop', S0['volna'], S1['volna']), ('syrup_wave_loop', E['vo_burst'], S1['volna']), ('steppe_wind_loop', S0['spas'], S1['spas']), ('court_murmur_loop', S0['sud'], S1['sud']), ('old_square_loop', S0['answer'], S1['answer']), ('gulls_river_loop', S0['zapah'], S1['zapah']), ('city_loop', E['za_str'], S1['zapah']), ('polesie_birds_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_boston', music_duck=[(E['vo_burst'], S1['volna'], -6), (S0['spas'], S1['spas'], -14)])
