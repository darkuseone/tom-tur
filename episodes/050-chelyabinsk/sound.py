"""Звук выпуска 050 — Челябинск. Подпись — наковальня/сталь (удар по металлу на каждом делении прибора «СУРОВОСТЬ»), кульминация — взрыв болида и пружина весов.
Музыка — music_chelyabinsk; приглушена в 1957-м и в цехе 1941-го. После «отмотаем!» ничего не звучит."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    g = lambda t: [('metal_sign_clank', t, -10), ('nav_ding', t + 0.25, -16)]
    sfx = [
        # хук: глобус, болид, взрыв, машины едут, вопрос, часы
        ('time_zoom', 0.0, -6), ('whip_whoosh', e('hk_boom', -0.25), -6), ('meteor_blast', e('hk_boom', 0.3), -1), ('camera_shutter', e('hk_met', 0.1), -10), ('car_lock_beep', e('hk_go'), -10),
        ('goblet_clink', e('hk_far'), -14), ('metal_sign_clank', e('hk_why'), -10), ('watch_click', e('hk_watch', -0.1), -4), ('glass_tap_ring', e('hk_watch', 0.1), -14),
        # отмотка: прокатный стан
        ('fire_flare', S0['tunnel'] - 0.12, -6), ('spin_whoosh', S0['tunnel'] + 0.05, -4), ('rewind', S0['tunnel'] + 0.3, -12), ('molten_pour', S0['tunnel'] + 0.5, -12), ('weight_slam', S1['tunnel'] - 0.15, -8),
        # школа: звонок, парты, стёкла, 44 / 0 царапин
        ('reception_bell', S0['school'] + 0.15, -8), ('wood_bonk', e('sc_down'), -5), ('table_crash', e('sc_down', 0.15), -14), ('meteor_blast', e('sc_boom', -0.45), -10), ('windows_shatter', e('sc_boom'), -1),
        ('ice_shatter', e('sc_boom', 0.35), -8), ('shimmer', e('sc_ok'), -16), ('stamp_thud', e('sc_num'), -5), *g(e('sc_ok', 0.1)),
        # 1957: глухой взрыв, карта, счётчик Гейгера, газета, сияние, штамп
        ('wind_gust', S0['sky'] - 0.15, -8), ('dog_bark', S0['sky'] + 0.9, -16), ('typewriter', e('sk_57'), -10), ('reactor_blast', e('sk_boom'), -1), ('scroll_unroll', e('sk_nuc', -0.05), -8), ('geiger_crackle', e('sk_nuc', 0.1), -8),
        ('paper_whoosh', e('sk_paper', -0.05), -4), ('shimmer', e('sk_pol'), -10), ('stamp_thud', e('sk_89'), -2), *g(e('sk_boom', 0.5)),
        # Танкоград: ящики, станок, молот, счётчик, башня
        ('paper_whoosh', S0['tank'] - 0.15, -6), ('fire_flare', S0['tank'] + 0.05, -8), ('boxcar_door_slide', e('tk_box', -0.1), -8), ('table_crash', e('tk_box', 0.4), -10), ('steam_whistle', e('tk_len'), -14),
        ('drill_thump', e('tk_lathe'), -6), ('arc_buzz', e('tk_lathe', 0.3), -12), ('chisel_strike', e('tk_kids', -0.1), -6), ('chisel_strike', e('tk_kids', 0.45), -7), ('metronome_tick', e('tk_num'), -8), ('rivets_steel', e('tk_num', 0.25), -10),
        ('weight_slam', e('tk_end'), -6), *g(e('tk_end', 0.15)),
        # тракторный: ворота, трактор, кран, башня — бум
        ('gate_creak', S0['tractor'] - 0.15, -4), ('crowd_cheer', S0['tractor'] + 0.2, -16), ('trumpet_sting', e('tr_built'), -10), ('tractor_engine', e('tr_tr', -0.3), -4), ('chain_clank', e('tr_nu'), -8), ('rope_creak', e('tr_nu', 0.5), -10),
        ('whip_whoosh', e('tr_tur', 0.1), -10), ('weight_slam', e('tr_step'), -1), ('metal_sign_clank', e('tr_step', 0.08), -4), ('birdies_tweet', e('tr_step', 0.3), -14),
        # 1736: частокол, острог, караван, герб
        ('hammer_stakes', S0['fort'] - 0.2, -5), ('horse_neigh', S0['fort'] + 0.7, -14), ('gate_creak', e('ft_fort'), -10), ('camel_grunt', e('ft_car'), -5), ('sleigh_bells', e('ft_car', 0.3), -14),
        ('sword_clash', e('ft_gerb'), -8), ('medal_fanfare', e('ft_gerb', 0.1), -10), ('camel_grunt', e('ft_cam'), -2), *g(e('ft_cam', 0.2)),
        # ответ: щит, 300, три жетона, камешек, пельмень
        ('sword_clash', S0['answer'] - 0.1, -8), ('metronome_tick', e('an_300'), -10), ('weight_slam', e('an_g1'), -8), ('hammer_stakes', e('an_g1', 0.05), -14), ('weight_slam', e('an_g2'), -7), ('chisel_strike', e('an_g2', 0.1), -5), ('weight_slam', e('an_g3'), -6),
        ('whip_whoosh', e('an_rock', -0.25), -8), ('boulder_drop', e('an_rock'), -6), ('medal_fanfare', e('answer'), -12), ('gulp_swallow', e('answer', 0.4), -10),
        # Чебаркуль: валун, лебёдка, весы, пружина, штамп
        ('boulder_roll', S0['museum'] - 0.3, -4), ('chain_clank', e('ms_up'), -8), ('dive_splash', e('ms_up', 0.2), -5), ('gulls_river_loop', e('ms_lake'), -20), ('boulder_drop', e('ms_put', 0.05), -4), ('metronome_tick', e('ms_put', 0.3), -10),
        ('spring_boing', e('ms_br'), 0), ('table_crash', e('ms_br', 0.05), -8), ('token_clink', e('ms_scale'), -12), ('stamp_thud', e('ms_loc'), 0), *g(e('ms_loc', 0.1)),
        # финал: позёмка, вечерняя улица, верблюд ожил, табличка курса, ПОДПИШИСЬ
        ('wind_gust', S0['button'] - 0.15, -6), ('tiny_tuk', e('bt_send'), -10), ('shimmer', e('portal'), -18), ('teleport_pop', e('wm_card'), -13), ('camel_grunt', e('bt_ch'), -6),
        ('whip_whoosh', e('endcard', 0.02), -10), ('teleport_pop', e('endcard'), -4), ('glass_tap_ring', e('bt_wink', 0.1), -12),
    ]
    beds = [('winter_street_loop', 0, S0['tunnel']), ('forge_loop', S0['tunnel'], S1['tunnel']), ('museum_day_loop', S0['school'], S1['school']), ('steppe_wind_loop', E['sc_boom'], S1['school']),
            ('crickets_loop', S0['sky'], S1['sky']), ('tank_factory_loop', S0['tank'], S1['tank']), ('bush_morning_loop', S0['tractor'], S1['tractor']), ('construction_loop', S0['tractor'], S1['tractor']),
            ('steppe_wind_loop', S0['fort'], S1['fort']), ('winter_street_loop', S0['answer'], S1['answer']), ('canal_lap_loop', S0['museum'], S1['museum']), ('old_square_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_chelyabinsk', music_duck=[(S0['sky'], S1['sky'], -6), (S0['tank'], S1['tank'], -4)])
