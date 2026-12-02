"""Звук выпуска 038 — Лас-Вегас: подпись — приглушённая труба (первый звук, ответ, «ПОДПИШИСЬ»); музыка — music_vegas (лаунж-свинг 50-х).
Атомные взрывы — гул и вспышка без «взрыва ужасов», музыка приглушена. Одна концовка: после «отмотаем!» тишина."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: труба, глобус, гангстер-картонка, стук, вспышка бомбы, часы
        ('trumpet_sting', 0.0, -4), ('time_zoom', e('hk_zoom'), -6), ('whip_whoosh', e('hk_zoom', 0.5), -8), ('wind_gust', e('hk_land', -0.1), -10),
        ('stamp_thud', e('hk_mafia'), -6), ('wood_bonk', e('hk_check'), -4), ('wood_bonk', e('hk_check', 0.18), -6), ('reactor_blast', e('hk_bomb', 0.05), -6), ('collapse_rumble', e('hk_bomb', 0.2), -10), ('watch_click', e('hk_go'), -6), ('rewind', e('hk_go', 0.3), -10),
        # отмотка: рулетка
        ('spin_whoosh', S0['tunnel'] + 0.05, -3), ('dice_roll', S0['tunnel'] + 0.3, -2), ('vortex_suck', S0['tunnel'] + 0.5, -8), ('dust_whoosh', S1['tunnel'] - 0.25, -6),
        # 1829: песок, глава, брызги, мулы, табличка
        ('dust_whoosh', S0['meadows'] - 0.05, -8), ('stamp_thud', S0['meadows'] + 0.3, -8), ('dive_splash', e('md_oasis'), -8), ('horse_neigh', e('md_span'), -12), ('camel_grunt', e('md_span', 0.4), -16), ('tiny_tuk', e('md_name'), -6), ('wind_gust', e('md_mead'), -12),
        # 1855: стены, календарь, ворота, фургоны
        ('wood_bonk', S0['fort'] - 0.1, -6), ('hammer_stakes', e('ft_fort'), -8), ('paper_whoosh', e('ft_two'), -6), ('gate_creak', e('ft_left'), -6), ('horses_gallop', e('ft_left', 0.3), -14), ('tiny_tuk', e('ft_utah'), -6),
        # 1905: пар, паровоз, молоток, лоты
        ('train_steam_depart', S0['rail'] - 0.15, -8), ('steam_whistle', e('rl_train'), -8), ('gavel_bang', e('rl_year'), -4), ('crowd_cheer', e('rl_sold'), -14), ('tiny_tuk', e('rl_sold', 0.2), -8), ('stamp_thud', e('rl_days'), -6),
        # 1931: бетон, глава, штамп закона, кости, плотина
        ('stone_saw', S0['dam'] - 0.1, -12), ('stamp_thud', S0['dam'] + 0.3, -8), ('stamp_thud', e('dm_law'), -4), ('bulbs_chain_on', e('dm_law', 0.1), -8), ('dice_roll', e('dm_dice'), 0), ('jackhammer', e('dm_dam'), -14), ('metronome_tick', e('dm_hoover'), -8),
        # 1946: карты, кадиллак, неон, деньги
        ('paper_whoosh', S0['flamingo'] - 0.1, -8), ('car_lock_beep', e('fm_gang'), -12), ('tiny_tuk', e('fm_name'), -6), ('arc_buzz', e('fm_flam'), -8), ('bulbs_chain_on', e('fm_flam', 0.1), -8), ('coins_pouch', e('fm_six'), -4), ('slot_jackpot', e('fm_six', 0.2), -10),
        # 1951: вспышка, глава, карта, взрыв, счётчик, бокалы
        ('shimmer', S0['atomic'] - 0.1, -10), ('stamp_thud', S0['atomic'] + 0.3, -8), ('paper_whoosh', e('at_near'), -8), ('reactor_blast', e('at_boom'), -4), ('collapse_rumble', e('at_boom', 0.3), -8), ('metronome_tick', e('at_100'), -8), ('goblet_clink', e('at_roof'), -4), ('crowd_cheer', e('at_roof', 0.1), -14),
        # ответ: рычаг, барабаны, джекпот, гангстер опоздал
        ('whip_whoosh', S0['answer'] - 0.1, -8), ('stamp_thud', S0['answer'] + 0.3, -8), ('switch_clunk', e('an_pull'), -4), ('trumpet_sting', e('answer'), -6), ('tiny_tuk', e('an_rail'), -4), ('tiny_tuk', e('an_dam'), -4), ('tiny_tuk', e('an_law'), -4), ('slot_jackpot', e('an_law', 0.2), -4), ('piano_sting', e('an_ready'), -10),
        # сегодня: неон, граница, знак
        ('neon_off', S0['today'] - 0.1, -12), ('whip_whoosh', e('td_strip'), -10), ('pencil_scribble', e('td_not'), -6), ('stamp_thud', e('td_par'), -4), ('paper_whoosh', e('td_par', 0.2), -10),
        # кнопка: «ПОДПИШИСЬ» на «Пиши» (труба); после голоса — тишина
        ('whip_whoosh', S0['button'] - 0.2, -12), ('teleport_pop', e('bt_send'), -8), ('nav_ding', e('bt_send', 0.3), -8), ('teleport_pop', e('endcard'), -4), ('trumpet_sting', e('endcard', 0.05), -8),
    ]
    beds = [('night_city_loop', 0, S0['tunnel']), ('casino_floor_loop', S0['tunnel'], S1['tunnel']), ('steppe_wind_loop', S0['meadows'], S1['meadows']), ('steppe_wind_loop', S0['fort'], S1['fort']), ('crickets_loop', S0['fort'], S1['fort']),
            ('construction_loop', S0['rail'], S1['rail']), ('night_city_loop', S0['dam'], S1['dam']), ('construction_loop', S0['dam'], S1['dam']), ('beach_pool_loop', S0['flamingo'], S1['flamingo']), ('steppe_wind_loop', S0['atomic'], S1['atomic']),
            ('casino_floor_loop', S0['answer'], S1['answer']), ('highway_loop', S0['today'], S1['today']), ('night_city_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_vegas', music_duck=[(S0['atomic'], S1['atomic'], -5)])
