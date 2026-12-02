"""Звук выпуска 037 — Венеция: подпись — мандолина (первый звук глобуса, ответ, «ПОДПИШИСЬ»); музыка — music_venezia (барокко + мандолина).
Чума — музыка приглушена, без натурализма. Одна концовка: после «отмотаем!» тишина."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: мандолина, глобус, «Сибирская?» — штамп бирки, стук по пали, нырок, часы
        ('mandolin_sting', 0.0, -4), ('time_zoom', e('hk_zoom'), -6), ('whip_whoosh', e('hk_zoom', 0.5), -8), ('wind_gust', e('hk_land', -0.1), -10),
        ('stamp_thud', e('hk_sib'), -6), ('wood_bonk', e('hk_hold'), -4), ('wood_bonk', e('hk_hold', 0.18), -6), ('dive_splash', e('hk_dive', 0.1), -4), ('bubbles_burst', e('hk_dive', 0.4), -8), ('tiny_tuk', e('hk_check'), -6), ('watch_click', e('hk_go'), -6), ('rewind', e('hk_go', 0.3), -10),
        # отмотка: водоворот лагуны
        ('spin_whoosh', S0['tunnel'] + 0.05, -3), ('vortex_suck', S0['tunnel'] + 0.3, -6), ('bubbles_burst', S0['tunnel'] + 0.8, -6), ('dive_splash', S1['tunnel'] - 0.2, -6),
        # под водой: глава, лес свай, счётчик, муть
        ('bubbles_burst', S0['dive'] + 0.05, -6), ('stamp_thud', S0['dive'] + 0.3, -8), ('shimmer', e('dv_forest'), -8), ('pencil_scribble', e('dv_upside'), -8), ('metronome_tick', e('dv_mil'), -8), ('tiny_tuk', e('dv_mil', 0.6), -6), ('dust_whoosh', e('dv_mud'), -8),
        # 452: брызги, киянка, лодки, всадники
        ('dive_splash', S0['refuge'] - 0.1, -8), ('wood_bonk', e('rf_hit'), -2), ('hammer_stakes', e('rf_hit', 0.1), -8), ('rope_creak', e('rf_boats'), -10), ('cloth_rip', e('rf_hide'), -14), ('horses_gallop', e('rf_hun'), -10), ('war_horn', e('rf_hun', 0.1), -14),
        # 1271: парус, монеты на весы, юноша, карта
        ('sail_flap', S0['polo'] - 0.1, -6), ('stamp_thud', S0['polo'] + 0.3, -8), ('coins_pouch', e('pl_emp'), -2), ('goblet_clink', e('pl_emp', 0.2), -8), ('tiny_tuk', e('pl_marco'), -6), ('paper_whoosh', e('pl_map'), -6), ('camel_grunt', e('pl_china', -0.3), -14), ('nav_ding', e('pl_china'), -8),
        # 1574: стружка, конвейер, король, часы обеда, спуск на воду
        ('dust_whoosh', S0['arsenal'] - 0.1, -8), ('chisel_strike', S0['arsenal'] + 0.3, -8), ('rope_creak', e('ar_conv'), -6), ('medal_fanfare', e('ar_king'), -14), ('clock_tick_heavy', e('ar_gal'), -8), ('hammer_stakes', e('ar_gal', 0.3), -10), ('goblet_clink', e('ar_lunch', -0.2), -6), ('dive_splash', e('ar_lunch'), -4),
        # 1630: дым, лодка доктора, «1 из 3», свеча, колокол Салюте, счётчик свай
        ('dust_whoosh', S0['plague'] - 0.1, -10), ('rope_creak', e('pq_plague'), -10), ('tiny_tuk', e('pq_third'), -6), ('lantern_whoosh', e('pq_mem'), -6), ('church_bell_toll', e('pq_church'), -8), ('shimmer', e('pq_church', 0.1), -10), ('metronome_tick', e('pq_piles'), -8),
        # 1966: волна, глава, прыжок на стол, рейка
        ('sea_waves_loop', S0['flood'] - 0.1, -10), ('stamp_thud', S0['flood'] + 0.3, -8), ('dive_splash', e('fl_sea'), -2), ('table_crash', e('fl_guest', 0.3), -8), ('bubbles_burst', e('fl_rise'), -8), ('metronome_tick', e('fl_two'), -6), ('police_whistle', e('fl_two', 0.2), -16),
        # ответ: бревно, стук по срезу, «Альпийская» — мандолина, плоты, карта, Сибирь перечёркнута
        ('whip_whoosh', S0['forest'] - 0.1, -6), ('stamp_thud', S0['forest'] + 0.3, -8), ('rock_knock', e('fo_whose'), -4), ('rock_knock', e('fo_whose', 0.15), -6), ('mandolin_sting', e('answer'), -4), ('gavel_bang', e('answer', 0.1), -8),
        ('axe_chop', e('fo_raft'), -10), ('paper_whoosh', e('fo_oak', -0.2), -6), ('pencil_scribble', e('fo_oak', 0.4), -8), ('stamp_thud', e('fo_sib'), -2),
        # сегодня: мозаика, плиты, цветок
        ('glass_tap_ring', S0['today'] - 0.1, -8), ('ferry_horn', S0['today'] + 0.3, -16), ('tiny_tuk', e('td_dia'), -6), ('tiny_tuk', e('td_str'), -6), ('piano_sting', e('td_bro'), -10),
        # кнопка: «ПОДПИШИСЬ» на «Пиши» (мандолина); после голоса — тишина
        ('whip_whoosh', S0['button'] - 0.2, -12), ('teleport_pop', e('bt_send'), -8), ('nav_ding', e('bt_send', 0.3), -8), ('teleport_pop', e('endcard'), -4), ('mandolin_sting', e('endcard', 0.05), -8),
    ]
    beds = [('canal_lap_loop', 0, S0['tunnel']), ('underwater_ve_loop', S0['tunnel'], S1['tunnel']), ('underwater_ve_loop', S0['dive'], S1['dive']),
            ('campfire_loop', S0['refuge'], S1['refuge']), ('gulls_river_loop', S0['refuge'], S1['refuge']), ('bazaar_loop', S0['polo'], S1['polo']), ('construction_loop', S0['arsenal'], S1['arsenal']),
            ('campfire_loop', S0['plague'], S1['plague']), ('canal_lap_loop', S0['plague'], S1['plague']), ('storm_rain_loop', S0['flood'], S1['flood']), ('gulls_river_loop', S0['forest'], S1['forest']),
            ('canal_lap_loop', S0['today'], S1['today']), ('polesie_birds_loop', S0['today'], S1['today']), ('canal_lap_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_venezia', music_duck=[(S0['plague'], S1['plague'], -6)])
