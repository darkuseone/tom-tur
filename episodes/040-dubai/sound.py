"""Звук выпуска 040 — Дубай: подпись — канун (первый звук, ответ, «ПОДПИШИСЬ»); музыка — music_dubai (уд, канун, дарбука, синт).
Одна концовка: после «отмотаем!» тишина."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: канун, глобус, шторка 1968, табло, призрак вышки, часы
        ('qanun_sting', 0.0, -4), ('time_zoom', e('hk_zoom'), -6), ('whip_whoosh', e('hk_zoom', 0.5), -8), ('wind_gust', e('hk_land', -0.1), -10),
        ('paper_whoosh', e('hk_59'), -6), ('metronome_tick', e('hk_68'), -6), ('stamp_thud', e('hk_oil'), -6), ('watch_click', e('hk_go'), -6), ('rewind', e('hk_go', 0.3), -10),
        # отмотка: песочные часы
        ('spin_whoosh', S0['tunnel'] + 0.05, -3), ('dust_whoosh', S0['tunnel'] + 0.3, -4), ('vortex_suck', S0['tunnel'] + 0.6, -10), ('dust_whoosh', S1['tunnel'] - 0.25, -6),
        # 1833: песок, глава, лодки, имя, шкала
        ('dust_whoosh', S0['clan'] - 0.05, -8), ('stamp_thud', S0['clan'] + 0.3, -8), ('rope_creak', e('cl_land'), -8), ('dive_splash', e('cl_land', 0.4), -12), ('tiny_tuk', e('cl_name'), -6), ('metronome_tick', e('cl_rule'), -8),
        # 1900: волна, раковина, плашки, акваланг
        ('dive_splash', S0['pearl'] - 0.1, -6), ('bubbles_burst', S0['pearl'] + 0.2, -8), ('shimmer', e('pr_pearl'), -4), ('tiny_tuk', e('pr_sum'), -6), ('rope_creak', e('pr_mon'), -10), ('stamp_thud', e('pr_scuba'), -4),
        # 1930: жемчужины, врезка, дождь жемчуга, крах
        ('glass_tap_ring', S0['crash'] - 0.1, -8), ('paper_whoosh', e('cr_jp'), -6), ('coins_pouch', e('cr_grow'), -6), ('glass_tap_ring', e('cr_grow', 0.3), -10), ('collapse_rumble', e('cr_fall'), -8), ('wood_bonk', e('cr_fall', 0.2), -6),
        # 1959: ил, глава, займ, землечерпалка, пароход
        ('dust_whoosh', S0['creek'] - 0.1, -8), ('stamp_thud', S0['creek'] + 0.3, -8), ('stamp_thud', e('ck_loan'), -4), ('shovel_dig', e('ck_deep'), -6), ('chain_clank', e('ck_deep', 0.2), -8), ('ferry_horn', e('ck_ship'), -8),
        # 1966: нефть, календарь, бур, фонтан
        ('magma_bubble_loop', S0['oil'] - 0.1, -12), ('paper_whoosh', e('oi_only'), -6), ('jackhammer', e('oi_bottom'), -10), ('oil_gush', e('oi_sea'), -4),
        # 2010: салют, глава, табло, деньги
        ('fireworks', S0['burj'] - 0.1, -10), ('stamp_thud', S0['burj'] + 0.3, -8), ('switch_clunk', e('bj_name'), -6), ('paper_whoosh', e('bj_ngh'), -8), ('fireworks', e('bj_save'), -4), ('crowd_cheer', e('bj_save', 0.1), -10), ('coins_pouch', e('bj_money'), -6),
        # ответ: контейнер, глава, бочка, диаграмма, кран, гудок
        ('whip_whoosh', S0['answer'] - 0.1, -8), ('stamp_thud', S0['answer'] + 0.3, -8), ('wood_bonk', e('an_oil'), -8), ('qanun_sting', e('answer'), -6), ('gavel_bang', e('answer', 0.1), -10), ('chain_clank', e('an_trade'), -8), ('ferry_horn', e('an_port'), -6),
        # сегодня: стекло, метро, счётчик, фигурки
        ('glass_tap_ring', S0['today'] - 0.1, -8), ('train_steam_depart', S0['today'] + 0.2, -16), ('metronome_tick', e('td_mil'), -6), ('tiny_tuk', e('td_nine'), -6), ('tiny_tuk', e('td_nine', 0.2), -8), ('nav_ding', e('td_come'), -8),
        # кнопка: «ПОДПИШИСЬ» на «Пиши» (канун); после голоса — тишина
        ('whip_whoosh', S0['button'] - 0.2, -12), ('teleport_pop', e('bt_send'), -8), ('nav_ding', e('bt_send', 0.3), -8), ('teleport_pop', e('endcard'), -4), ('qanun_sting', e('endcard', 0.05), -8),
    ]
    beds = [('canal_lap_loop', 0, S0['tunnel']), ('steppe_wind_loop', S0['tunnel'], S1['tunnel']), ('sea_waves_loop', S0['clan'], S1['clan']), ('underwater_ve_loop', S0['pearl'], S1['pearl']),
            ('bazaar_loop', S0['crash'], S1['crash']), ('construction_loop', S0['creek'], S1['creek']), ('sea_waves_loop', S0['oil'], S1['oil']), ('crowd_singing_loop', S0['burj'], S1['burj']),
            ('construction_loop', S0['answer'], S1['answer']), ('highway_loop', S0['today'], S1['today']), ('canal_lap_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_dubai', music_duck=[(S0['crash'], S1['crash'], -5)])
