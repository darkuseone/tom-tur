"""Звук выпуска 045 — Каир: подпись — египетский аргуль (первый звук и «Пиши»), най — на вопросах, канун/уд — на раскрытиях;
сквозной звук — песок (буря, сыплется, засыпает). Музыка — music_cairo (уд, най, канун, дарбука + лёгкий бит). Одна концовка: после «отмотаем!» тишина."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: аргуль, наезд глобуса (Тулон → Египет), Гиза, круг на носу, пушка «реконструкция», часы, табло 4500, лупа и следы долота
        ('arghul_sting', 0.0, -6), ('time_zoom', 0.1, -8), ('whip_whoosh', e('hk_land', -0.3), -8), ('teleport_pop', e('hk_land'), -10),
        ('camel_grunt', e('hk_land', 0.9), -16), ('tiny_tuk', e('hk_nose'), -6), ('pencil_scribble', e('hk_nose', 0.1), -10),
        ('cannon_boom', e('hk_nap', 0.1), -14), ('pencil_scribble', e('hk_nap', 0.35), -10), ('watch_click', e('hk_wind'), -6),
        ('metronome_tick', e('hk_45', -0.3), -10), ('stamp_thud', e('hk_45'), -8), ('shimmer', e('hk_found'), -10), ('chisel_strike', e('hk_found', 0.2), -10),
        ('ney_sting', e('hk_who', -0.1), -10), ('watch_click', e('hk_go', -0.1), -6),
        # отмотка: оборот, песчаный вихрь, перемотка, выход — вспышка солнца
        ('spin_whoosh', S0['tunnel'] + 0.05, -3), ('sand_pour', S0['tunnel'] + 0.2, -6), ('rewind', S0['tunnel'] + 0.3, -14),
        ('vortex_suck', S0['tunnel'] + 0.7, -10), ('shimmer', S1['tunnel'] - 0.3, -8),
        # ≈2500 до н. э.: песчаная завеса оседает, долота, откол глыбы, шкала 20 м, мерка к носу, «НОС ≈ 1 М»
        ('sand_pour', S0['carve'] - 0.1, -8), ('chisel_strike', S0['carve'] + 0.3, -10), ('chisel_strike', e('cv_cut'), -6), ('chisel_strike', e('cv_cut', 0.25), -10),
        ('boulder_drop', e('cv_rock'), -6), ('dust_whoosh', e('cv_rock', 0.15), -8), ('tiny_tuk', e('cv_20'), -6), ('whip_whoosh', e('cv_up', -0.1), -10),
        ('rope_creak', e('cv_up', 0.2), -14), ('whip_whoosh', e('cv_nose', -0.15), -8), ('wood_bonk', e('cv_nose', 0.2), -10), ('stamp_thud', e('cv_m'), -8),
        # ≈1400 до н. э.: прошлое тонет в песке, ветер, песок по шею, принц просыпается, копают, стела, корона
        ('sand_pour', S0['sand'] - 0.1, -4), ('wind_gust', e('sd_sand'), -6), ('sand_pour', e('sd_sand', 0.3), -10), ('tiny_tuk', e('sd_neck'), -6),
        ('horse_neigh', e('sd_prince'), -14), ('shovel_dig', e('sd_dig'), -6), ('shovel_dig', e('sd_dig', 0.45), -10), ('sand_pour', e('sd_dig', 0.6), -12),
        ('stone_saw', e('sd_write', -0.2), -14), ('chisel_strike', e('sd_write'), -6), ('oud_gliss', e('sd_phar', -0.1), -8), ('stamp_thud', e('sd_phar', 0.25), -8),
        # 969: волна Нила смывает стелу, табличка, карта «ЗА НИЛОМ», кол и колокольчики, ворон, «аль-Кахира», Марс
        ('dive_splash', S0['qahira'] - 0.1, -6), ('stamp_thud', e('qh_969'), -8), ('paper_whoosh', e('qh_nile'), -8), ('tiny_tuk', e('qh_nile', 0.3), -8),
        ('hammer_stakes', e('qh_lay'), -6), ('sleigh_bells', e('qh_lay', 0.15), -16), ('whip_whoosh', e('qh_lay', 0.4), -12),
        ('ney_sting', e('qh_cairo', -0.1), -10), ('shimmer', e('qh_vic'), -8),
        # 1176: стена из блоков, Саладин, стены растут, перелёт к пирамидам, лом сбивает блок, дуга «малые пирамиды → Цитадель»
        ('boulder_drop', S0['citadel'] - 0.1, -8), ('wood_bonk', S0['citadel'] + 0.2, -12), ('horse_neigh', e('ct_sal'), -14), ('brick_trowel', e('ct_build'), -8),
        ('rock_knock', e('ct_build', 0.35), -10), ('whip_whoosh', e('ct_dis'), -6), ('chain_clank', e('ct_stone', -0.15), -12), ('rock_knock', e('ct_stone'), -4),
        ('boulder_drop', e('ct_stone', 0.35), -8), ('pencil_scribble', e('ct_small'), -8), ('stamp_thud', e('ct_small', 0.3), -8), ('tiny_tuk', e('ct_giza'), -8),
        # 1798: вспышка пушки, табличка, Наполеон на коне, барабан, пирамиды, «Сорок веков…», лупа на носу
        ('cannon_boom', S0['napoleon'] - 0.05, -4), ('musket_volley', S0['napoleon'] + 0.4, -18), ('stamp_thud', e('np_year'), -8), ('marching_boots', e('np_year', 0.3), -14),
        ('horse_neigh', e('np_nap'), -10), ('drum_march', e('np_nap', 0.2), -12), ('trumpet_sting', e('np_pyr'), -10), ('paper_whoosh', e('np_40'), -8),
        ('ney_sting', e('np_look', -0.1), -10), ('pencil_scribble', e('np_look', 0.1), -10), ('tiny_tuk', e('np_you'), -8),
        # 1737: клякса сепии, датчанин с мольбертом, рисунок проявляется, «НОСА НЕТ», шкала 61 год, «АЛИБИ»
        ('ink_splat', S0['norden'] - 0.1, -6), ('camel_grunt', S0['norden'] + 0.8, -16), ('brush_stroke', e('nd_art'), -8), ('pencil_scribble', e('nd_draw'), -6),
        ('brush_stroke', e('nd_draw', 0.4), -10), ('pencil_scribble', e('nd_nose'), -8), ('stamp_thud', e('nd_nose', 0.2), -8),
        ('metronome_tick', e('nd_60', -0.3), -10), ('tiny_tuk', e('nd_60'), -6), ('stamp_thud', e('nd_nap'), -4), ('oud_gliss', e('nd_nap', 0.1), -10),
        # 1378: камень трескается, летопись, вопрос, шейх отбивает нос (ответ), нос падает в песок, крестьяне с дарами
        ('concrete_crunch', S0['answer'] - 0.1, -6), ('boulder_drop', S0['answer'] + 0.15, -12), ('scroll_unroll', e('an_chron'), -6),
        ('ney_sting', e('an_nose', -0.1), -8), ('qanun_sting', e('answer', -0.05), -6), ('chisel_strike', e('answer'), -2), ('chisel_strike', e('answer', 0.2), -6),
        ('concrete_crunch', e('answer', 0.25), -8), ('boulder_drop', e('answer', 0.55), -8), ('dust_whoosh', e('answer', 0.6), -12),
        ('chisel_strike', e('an_angry'), -8), ('darbuka_roll', e('an_farm', -0.1), -12), ('tiny_tuk', e('an_farm', 0.2), -10), ('shimmer', e('an_pray'), -10),
        # 2026: диафрагма камеры, вечерний Каир, счётчик 25,6 млн, взгляд Сфинкса на вывески, картошка фри
        ('camera_shutter', S0['today'] - 0.1, -6), ('car_lock_beep', S0['today'] + 0.5, -16), ('whip_whoosh', e('td_today'), -10),
        ('metronome_tick', e('td_25', -0.3), -8), ('tiny_tuk', e('td_25'), -6), ('stamp_thud', e('td_25', 0.4), -10), ('ferry_horn', e('td_sph', -0.3), -20),
        ('shimmer', e('td_sph'), -8), ('bulbs_chain_on', e('td_sph', 0.3), -12), ('fryer_sizzle', e('td_ff', -0.4), -4), ('tiny_tuk', e('td_ff'), -8),
        # кнопка: рубильник — город гаснет, лазерное шоу, папка «ДЕЛО» складывается в самолётик и улетает, проекция «НЕ ОН!», ПОДПИШИСЬ + аргуль
        ('switch_clunk', S0['button'] - 0.1, -4), ('neon_off', S0['button'], -12), ('bulbs_chain_on', S0['button'] + 0.25, -10),
        ('paper_whoosh', e('bt_send', 0.55), -8), ('whip_whoosh', e('bt_send', 0.85), -6), ('stamp_thud', e('bt_nap'), -6), ('crowd_cheer', e('bt_nap', 0.2), -18),
        ('teleport_pop', e('endcard'), -4), ('arghul_sting', e('endcard', 0.05), -6),
    ]
    beds = [('steppe_wind_loop', 0, S0['tunnel']), ('bazaar_loop', E['hk_land'], S0['tunnel']), ('sandstorm_loop', S0['tunnel'], S1['tunnel']),
            ('masons_loop', S0['carve'], S1['carve']), ('steppe_wind_loop', S0['carve'], S1['carve']),
            ('sandstorm_loop', S0['sand'], S1['sand']),
            ('campfire_loop', S0['qahira'], S1['qahira']), ('crickets_loop', S0['qahira'], S1['qahira']),
            ('masons_loop', S0['citadel'], S1['citadel']), ('steppe_wind_loop', S0['citadel'], S1['citadel']),
            ('steppe_wind_loop', S0['napoleon'], S1['napoleon']), ('campfire_loop', S0['napoleon'], S1['napoleon']),
            ('steppe_wind_loop', S0['norden'], S1['norden']),
            ('gulls_river_loop', S0['answer'], S1['answer']), ('steppe_wind_loop', S0['answer'], S1['answer']),
            ('cairo_street_loop', S0['today'], S1['today']),
            ('night_city_loop', S0['button'], DUR), ('projector_loop', S0['button'] + 0.3, E['endcard'])]
    return dict(sfx=sfx, beds=beds, music='music_cairo')
