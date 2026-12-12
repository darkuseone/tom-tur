"""Звук выпуска 042 — Самара: подпись — баян (первый звук, ответ, «ПОДПИШИСЬ»), сквозной звук — штурвал гермодвери;
музыка — music_samara (баян + балалайка + лёгкий бит, холодок секретности). Одна концовка: после «отмотаем!» тишина."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    MAP0, MAP1 = E['an_mos'] - 0.12, E['an_no'] - 0.1
    sfx = [
        # хук: баян, глобус, комментарий, клеть вниз, счётчик глубины, кабинет, штамп «НИ РАЗУ», штурвал
        ('bayan_sting', 0.0, -4), ('time_zoom', e('hk_zoom'), -6), ('whip_whoosh', e('hk_zoom', 0.5), -8), ('wind_gust', e('hk_land', -0.1), -10), ('paper_whoosh', e('hk_land', 0.15), -8),
        ('cage_drop', e('hk_dive', -0.1), -4), ('metronome_tick', e('hk_37'), -6), ('tiny_tuk', e('hk_metr'), -6), ('safe_door_slam', e('hk_arrive'), -8),
        ('tiny_tuk', e('hk_stalin'), -8), ('stamp_thud', e('hk_razu'), -4), ('dust_whoosh', e('hk_razu', 0.1), -12), ('safe_wheel_spin', e('hk_go'), -6),
        # отмотка: Том проворачивает штурвал, полный оборот, дверь распахивается в свет Волги
        ('spin_whoosh', S0['tunnel'] + 0.05, -3), ('safe_wheel_spin', S0['tunnel'] + 0.1, -6), ('vortex_suck', S0['tunnel'] + 0.6, -10), ('safe_door_slam', S1['tunnel'] - 0.3, -8),
        # 1586: волжская волна, крепость, брёвна, струги, ногайцы
        ('dive_splash', S0['fort'] - 0.15, -8), ('hammer_stakes', S0['fort'] + 0.4, -12), ('axe_chop', e('ft_log'), -6), ('wood_bonk', e('ft_log', 0.25), -8),
        ('wind_gust', e('ft_volga'), -10), ('horses_gallop', e('ft_nomad', -0.3), -10), ('horse_neigh', e('ft_nomad', 0.4), -12),
        # 1670: выстрел пищали, флотилия, крепость сдаётся, Разин
        ('cannon_boom', S0['razin'] - 0.1, -6), ('tiny_tuk', e('rz_not'), -8), ('musket_volley', e('rz_take', -0.2), -10), ('cannon_boom', e('rz_take'), -6),
        ('crowd_cheer', e('rz_take', 0.3), -12), ('whip_whoosh', e('rz_razin', -0.1), -8), ('crowd_cheer', e('rz_razin', 0.2), -14),
        # 1881: пивная пена, пароходы, мешок хлеба, вывеска Вакано, кружка
        ('beer_pour', S0['beer'] - 0.2, -6), ('steam_whistle', S0['beer'] + 0.6, -16), ('stamp_thud', e('br_bread'), -6), ('wood_bonk', e('br_bread', 0.2), -10),
        ('paper_whoosh', e('br_vak'), -8), ('tiny_tuk', e('br_vak', 0.15), -8), ('teleport_pop', e('br_vien'), -6), ('goblet_clink', e('br_beer'), -6), ('beer_pour', e('br_beer', 0.2), -10),
        # 1935: жестяная табличка, буквы снимают, вывеска «КУЙБЫШЕВ» падает, «Жигулёвское»
        ('metal_sign_clank', S0['rename'] - 0.1, -6), ('whip_whoosh', S0['rename'] + 0.05, -10), ('metal_sign_clank', e('rn_all'), -8), ('metal_sign_clank', e('rn_all', 0.35), -10),
        ('stamp_thud', e('rn_city'), -4), ('metal_sign_clank', e('rn_city', 0.08), -6), ('tiny_tuk', e('rn_beer'), -8), ('teleport_pop', e('rn_zhig'), -6), ('goblet_clink', e('rn_zhig', 0.2), -10),
        # 1941: паровозный пар, карта фронта, маршрут, поезд, правительство
        ('train_steam_depart', S0['evac'] - 0.2, -6), ('air_raid_siren', e('ev_mos', -0.2), -14), ('stamp_thud', e('ev_mos'), -8), ('paper_whoosh', e('ev_kuy'), -8), ('tiny_tuk', e('ev_kuy', 0.2), -6),
        ('steam_whistle', e('ev_train'), -8), ('boxcar_door_slide', e('ev_gov'), -8), ('typewriter', e('ev_gov', 0.4), -14),
        # 1942: звуковая волна из рупора, занавес, Седьмая, премьера, овация
        ('radio_tune', S0['symph'] - 0.2, -10), ('silk_swish', e('sy_bolsh'), -8), ('orchestra_hit', e('sy_7'), -4), ('paper_whoosh', e('sy_shost'), -8), ('tiny_tuk', e('sy_shost', 0.1), -8),
        ('hall_applause', e('sy_kuy'), -4), ('stamp_thud', e('sy_kuy', 0.05), -10),
        # 1942: провал вниз, обком, лопаты, счётчик −37 м, дно
        ('dust_whoosh', S0['dig'] - 0.1, -6), ('wind_gust', e('dg_obkom'), -12), ('tiny_tuk', e('dg_obkom', 0.2), -8), ('shovel_dig', e('dg_dig'), -4), ('jackhammer', e('dg_dig', 0.5), -14),
        ('metronome_tick', e('dg_37'), -6), ('cage_drop', e('dg_down', -0.6), -10), ('stamp_thud', e('dg_down'), -6), ('safe_door_slam', e('dg_down', 0.25), -10),
        # ответ: гермодверь, карта контрнаступления, штампы, свет гаснет
        ('safe_wheel_spin', S0['answer'] - 0.2, -6), ('safe_door_slam', S0['answer'] + 0.4, -8), ('bayan_sting', e('answer'), -6), ('stamp_thud', e('answer', 0.1), -6),
        ('paper_whoosh', MAP0, -8), ('whip_whoosh', e('an_mos', 0.2), -10), ('stamp_thud', e('an_no'), -4), ('safe_wheel_spin', MAP1 + 0.3, -8), ('switch_clunk', e('an_need'), -6),
        # 2026: ракетный дым, павильон, Гагарин, «Союз», проспект
        ('rocket_ignite', S0['today'] - 0.2, -6), ('tiny_tuk', e('td_stage'), -8), ('shimmer', e('td_gag'), -8), ('stamp_thud', e('td_here'), -8), ('rocket_ignite', e('td_soyuz', -0.1), -12),
        ('whip_whoosh', e('td_soyuz'), -10), ('camera_shutter', e('td_prosp'), -10),
        # кнопка: гермодверь уводит в музей, «отправить», вспышки, «ПОДПИШИСЬ» на «Пиши» (баян); после голоса — тишина
        ('safe_wheel_spin', S0['button'] - 0.2, -8), ('teleport_pop', e('bt_send'), -8), ('nav_ding', e('bt_send', 0.3), -8), ('camera_shutter', e('bt_bunk'), -10),
        ('teleport_pop', e('endcard'), -4), ('bayan_sting', e('endcard', 0.05), -8),
    ]
    beds = [('bunker_hum_loop', 0, S0['tunnel']), ('city_loop', E['hk_land'], E['hk_dive']), ('steppe_wind_loop', S0['tunnel'], S1['tunnel']),
            ('gulls_river_loop', S0['fort'], S1['fort']), ('steppe_wind_loop', E['ft_nomad'] - 0.4, S1['fort']),
            ('heavy_water_loop', S0['razin'], S1['razin']), ('gulls_river_loop', S0['razin'], S1['razin']),
            ('street_1770_loop', S0['beer'], S1['beer']), ('gulls_river_loop', S0['beer'], S1['beer']),
            ('construction_loop', S0['rename'], S1['rename']),
            ('rail_station_night_loop', S0['evac'], S1['evac']), ('occupation_night_loop', S0['evac'], E['ev_train']),
            ('concert_hall_loop', S0['symph'], S1['symph']),
            ('bunker_hum_loop', S0['dig'], S1['dig']), ('hutong_night_loop', S0['dig'], E['dg_dig'] + 0.6),
            ('museum_night_loop', S0['answer'], S1['answer']), ('bunker_hum_loop', S0['answer'], S1['answer']),
            ('city_loop', S0['today'], S1['today']), ('museum_day_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_samara', music_duck=[(S0['evac'], S1['dig'], -5)])
