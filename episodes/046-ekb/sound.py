"""Звук выпуска 046 — Екатеринбург: подпись — гусли (первый звук и «Пиши»), курай (Урал) — на вопросах, баян — на раскрытиях;
сквозной звук — вода плотины (шум Плотинки в хуке, 1723, сегодня, кнопка). Музыка — music_ekb (балалайка, гусли, лёгкий бит).
Тяжёлые эпохи (Ипатьевский дом, снос) — музыка приглушена. Одна концовка: после «отмотаем!» ничего не звучит."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: гусли, наезд глобуса, зимняя Плотинка, «МИМО!», таймлайн 1723 → 1729, «+6 лет», рама с «?», малахитовая шкатулка
        ('gusli_sting', 0.0, -6), ('time_zoom', 0.1, -8), ('whip_whoosh', e('hk_land', -0.3), -8), ('teleport_pop', e('hk_land'), -10),
        ('dive_splash', e('hk_land', 0.3), -22), ('pencil_scribble', e('hk_miss'), -6), ('stamp_thud', e('hk_miss', 0.25), -6),
        ('tiny_tuk', e('hk_check'), -8), ('paper_whoosh', e('hk_born', -0.15), -8), ('metronome_tick', e('hk_born', 0.2), -10),
        ('tiny_tuk', e('hk_born', 0.9), -6), ('stamp_thud', e('hk_six'), -6), ('shimmer', e('hk_city'), -12),
        ('kurai_sting', e('hk_who', -0.1), -8), ('watch_click', e('hk_go', -0.25), -6), ('glass_tap_ring', e('hk_go', 0.05), -8), ('shimmer', e('hk_go', 0.15), -8),
        # отмотка: оборот, малахитовый вихрь, перемотка, выход
        ('spin_whoosh', S0['tunnel'] + 0.05, -3), ('shimmer', S0['tunnel'] + 0.2, -8), ('rewind', S0['tunnel'] + 0.3, -14),
        ('vortex_suck', S0['tunnel'] + 0.7, -10), ('glass_tap_ring', S1['tunnel'] - 0.3, -10),
        # ≈10 000 до н. э.: туман рассеивается, плашка, топор и тесло по лиственнице, идол, «пирамиды», «ВДВОЕ!»
        ('wind_gust', S0['idol'] - 0.1, -6), ('dust_whoosh', S0['idol'] + 0.1, -10), ('stamp_thud', e('id_12', 0.1), -8),
        ('axe_chop', S0['idol'] + 1.2, -14), ('axe_chop', e('id_carve'), -6), ('chisel_strike', e('id_carve', 0.3), -10),
        ('bayan_sting', e('id_idol', -0.05), -8), ('tiny_tuk', e('id_pyr'), -6), ('tiny_tuk', e('id_pyr', 0.25), -8), ('stamp_thud', e('id_old'), -6),
        # 1723: искры, сваебой, плашка, затворы перекрывают Исеть, рычаг, вода поднимается, первое железо
        ('fire_flare', S0['dam'] - 0.1, -8), ('hammer_stakes', e('dm_dam'), -6), ('stamp_thud', e('dm_1723'), -8), ('rope_creak', e('dm_block', -0.2), -10),
        ('wood_bonk', e('dm_block'), -4), ('gate_creak', e('dm_block', 0.1), -10), ('molten_pour', e('dm_iron'), -8), ('stamp_thud', e('dm_iron', 0.3), -8),
        ('dive_splash', e('dm_iset'), -14), ('drill_thump', S0['dam'] + 0.8, -16),
        # 1918: тёмная вода, извозчик, собака, окна подвала гаснут, колокол на дате — без выстрелов
        ('dive_splash', S0['ipatiev'] - 0.1, -10), ('cart_cobbles', S0['ipatiev'] + 0.4, -14), ('dog_bark', S0['ipatiev'] + 1.0, -22),
        ('tiny_tuk', e('ip_cellar'), -10), ('wood_bonk', e('ip_house'), -18), ('switch_clunk', e('ip_shoot'), -6), ('collapse_rumble', e('ip_shoot', 0.05), -18),
        ('church_bell_toll', e('ip_tsar', -0.1), -12), ('wind_gust', e('ip_fam'), -16),
        # 1924–1941: пар, табличка вокзала меняется на «СВЕРДЛОВСК», поезд, «СЕКРЕТНО», брезент сползает — Эрмитаж
        ('steam_whistle', S0['hermitage'] - 0.1, -10), ('radiator_hiss', S0['hermitage'] + 0.1, -12), ('metal_sign_clank', e('hm_sv'), -6), ('stamp_thud', e('hm_sv', 0.2), -8),
        ('train_steam_depart', e('hm_41', -0.2), -8), ('boxcar_door_slide', e('hm_41', 0.6), -10), ('stamp_thud', e('hm_secret'), -6),
        ('silk_swish', e('hm_herm', -0.1), -6), ('bayan_sting', e('hm_herm', 0.05), -8), ('shimmer', e('hm_herm', 0.2), -10),
        # 1960: флаг-волна, карта и маршрут U-2, пролёт, площадь 1 Мая, пуск С-75, разрыв в небе, парашют, плашка, «ПРЯМО В ПРАЗДНИК»
        ('sail_flap', S0['u2'] - 0.1, -8), ('paper_whoosh', S0['u2'] + 0.1, -10), ('pencil_scribble', e('u2_may', 0.3), -8), ('jet_flyby', e('u2_may', 0.6), -10),
        ('whip_whoosh', e('u2_over', -0.15), -8), ('drum_march', e('u2_over', 0.1), -12), ('crowd_cheer', e('u2_over', 0.3), -16),
        ('rocket_ignite', e('u2_hit', -0.2), -8), ('cannon_boom', e('u2_boom'), -8), ('sail_flap', e('u2_boom', 0.6), -14),
        ('stamp_thud', e('u2_spy'), -8), ('stamp_thud', e('u2_fest'), -6), ('trumpet_sting', e('u2_fest', 0.2), -12),
        # 1977: ковш, табличка, мотор экскаватора, стена рушится, бумага Политбюро и штамп «СНЕСТИ», плашка Ельцина
        ('whip_whoosh', S0['demolish'] - 0.15, -6), ('concrete_crunch', S0['demolish'] + 0.05, -8), ('stamp_thud', e('de_77'), -8),
        ('tractor_engine', S0['demolish'] + 0.4, -12), ('tiny_tuk', e('de_house'), -10), ('concrete_crunch', e('de_demol'), -4), ('collapse_rumble', e('de_demol', 0.2), -8),
        ('typewriter', e('de_order', -0.2), -12), ('stamp_thud', e('de_order', 0.3), -4), ('tiny_tuk', e('de_yel'), -8), ('paper_whoosh', e('de_yel', 0.1), -12),
        # 1991: полосы-листопад, буквы СВЕРДЛОВСК падают, ЕКАТЕРИНБУРГ, мольберт въезжает, ткань сорвана — Екатерина I, Пётр, служанка Марта
        ('paper_whoosh', S0['answer'] - 0.1, -8), ('metal_sign_clank', e('an_91'), -6), ('metal_sign_clank', e('an_91', 0.3), -10),
        ('teleport_pop', e('an_name'), -6), ('stamp_thud', e('an_name', 0.2), -8), ('whip_whoosh', e('an_cath', -0.6), -10), ('cloth_rip', e('an_cath'), -6),
        ('bayan_sting', e('answer', -0.05), -4), ('shimmer', e('answer', 0.15), -8), ('tiny_tuk', e('an_peter'), -6),
        ('silk_swish', e('an_maid'), -6), ('brush_whitewash', e('an_maid', 0.2), -14), ('stamp_thud', e('an_marta'), -8),
        # 2026: малахитовые плитки, дрон опускается к Плотинке, счётчик 1,55 млн, плотина 1723 проступает, «ТО ЖЕ МЕСТО»
        ('glass_tap_ring', S0['today'] - 0.1, -8), ('tiny_tuk', S0['today'] + 0.15, -12), ('whip_whoosh', e('td_now'), -10),
        ('metronome_tick', e('td_mln', -0.3), -8), ('tiny_tuk', e('td_mln'), -6), ('stamp_thud', e('td_mln', 0.6), -10),
        ('shimmer', e('td_plot'), -8), ('wood_bonk', e('td_plot', 0.15), -14), ('stamp_thud', e('td_same'), -8),
        # кнопка: метель, телефон, сообщение друга, Том печатает, «II» зачёркнуто, ответ ушёл, у прохожего звякнуло; ПОДПИШИСЬ + гусли
        ('wind_gust', S0['button'] - 0.1, -6), ('teleport_pop', e('bt_send', -0.1), -10), ('phone_ping', e('bt_send', 0.1), -4),
        ('knitting_click', e('bt_who', -0.1), -10), ('pencil_scribble', e('bt_two'), -6), ('whip_whoosh', e('bt_two', 0.12), -12),
        ('phone_ping', e('bt_two', 0.45), -6), ('whip_whoosh', e('endcard', 0.02), -10), ('teleport_pop', e('endcard'), -4), ('gusli_sting', e('endcard', 0.05), -6),
    ]
    beds = [('steppe_wind_loop', 0, S0['tunnel']), ('night_city_loop', E['hk_land'], S0['tunnel']), ('heavy_water_loop', E['hk_land'], S0['tunnel']),
            ('cave_drip_loop', S0['tunnel'], S1['tunnel']),
            ('forest_loop', S0['idol'], S1['idol']), ('campfire_loop', S0['idol'], S1['idol']),
            ('heavy_water_loop', S0['dam'], S1['dam']), ('forge_loop', S0['dam'], S1['dam']),
            ('crickets_loop', S0['ipatiev'], S1['ipatiev']), ('occupation_night_loop', S0['ipatiev'], S1['ipatiev']),
            ('rail_station_night_loop', S0['hermitage'], S1['hermitage']),
            ('steppe_wind_loop', S0['u2'], S1['u2']), ('crowd_singing_loop', E['u2_over'], S1['u2']),
            ('construction_loop', S0['demolish'], S1['demolish']), ('night_city_loop', S0['demolish'], S1['demolish']),
            ('old_square_loop', S0['answer'], S1['answer']), ('steppe_wind_loop', S0['answer'], S1['answer']),
            ('city_loop', S0['today'], S1['today']), ('gulls_river_loop', S0['today'], S1['today']),
            ('night_city_loop', S0['button'], DUR), ('heavy_water_loop', S0['button'], E['endcard'])]
    return dict(sfx=sfx, beds=beds, music='music_ekb', music_duck=[(S0['ipatiev'], S1['ipatiev'], -6), (S0['demolish'], S1['demolish'], -3)])
