"""Звук выпуска 039 — Калининград: подпись — орган собора (первый звук, ответ, «ПОДПИШИСЬ»); музыка — music_kaliningrad (детективная, орган + пиццикато).
Война 1944–45 и выселение — музыка приглушена, без выстрелов; сирена и далёкие разрывы. Одна концовка: после «отмотаем!» тишина."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: орган, глобус, призрак замка, «Калининград», следы и фонарь
        ('organ_sting', 0.0, -4), ('time_zoom', e('hk_zoom'), -6), ('whip_whoosh', e('hk_zoom', 0.5), -8), ('wind_gust', e('hk_land', -0.1), -10),
        ('shimmer', e('hk_gone'), -4), ('glass_tap_ring', e('hk_gone', 0.3), -8), ('stamp_thud', e('hk_city'), -8), ('lantern_whoosh', e('hk_trace'), -6), ('watch_click', e('hk_go'), -6), ('rewind', e('hk_go', 0.3), -10),
        # отмотка: семь мостов
        ('spin_whoosh', S0['tunnel'] + 0.05, -3), ('chain_clank', S0['tunnel'] + 0.3, -8), ('vortex_suck', S0['tunnel'] + 0.5, -8), ('dust_whoosh', S1['tunnel'] - 0.25, -6),
        # 1255: кладка, глава, табличка, всадник
        ('stone_saw', S0['castle'] - 0.1, -12), ('stamp_thud', S0['castle'] + 0.3, -8), ('hammer_stakes', e('cs_castle'), -8), ('chisel_strike', e('cs_castle', 0.3), -8), ('tiny_tuk', e('cs_name'), -6), ('horse_neigh', e('cs_king'), -10), ('drum_march', e('cs_king', 0.1), -16),
        # 1942: осколки янтаря, ящики, панели загораются, карта
        ('glass_tap_ring', S0['amber'] - 0.1, -6), ('boxcar_door_slide', e('am_naz'), -10), ('wood_bonk', e('am_naz', 0.4), -8), ('shimmer', e('am_room'), -4), ('bulbs_chain_on', e('am_room', 0.1), -8), ('paper_whoosh', e('am_ts'), -6),
        # 1944: зарево, глава, сирена, налёт, огонь, шпиль
        ('lantern_whoosh', S0['bombs'] - 0.1, -8), ('stamp_thud', S0['bombs'] + 0.3, -8), ('air_raid_siren', S0['bombs'] + 0.2, -16), ('cannon_boom', e('bb_bomb'), -8), ('collapse_rumble', e('bb_bomb', 0.2), -10), ('lantern_whoosh', e('bb_burn'), -4), ('collapse_rumble', e('bb_out'), -6),
        # 1945: пыль, далёкие разрывы, пролом, штамп
        ('dust_whoosh', S0['storm'] - 0.1, -8), ('cannon_boom', e('st_storm'), -12), ('rock_knock', e('st_none'), -6), ('stamp_thud', e('st_saw'), -2),
        # 1946: вагон, кисть, эшелон, счётчик
        ('boxcar_door_slide', S0['rename'] - 0.1, -8), ('brush_stroke', e('rn_old'), -4), ('brush_stroke', e('rn_new'), -4), ('train_steam_depart', e('rn_ger'), -8), ('metronome_tick', e('rn_out'), -8),
        # 1968: волна, глава, подвалы, подрыв, документ
        ('whip_whoosh', S0['blast'] - 0.1, -8), ('stamp_thud', S0['blast'] + 0.3, -8), ('cave_drip_loop', e('bl_cell'), -12), ('reactor_blast', e('bl_boom'), -6), ('collapse_rumble', e('bl_boom', 0.2), -6), ('paper_whoosh', e('bl_brezh'), -8), ('stamp_thud', e('bl_brezh', 0.2), -6),
        # ответ: бетон, фонарь, версии, отблеск, каток
        ('stone_saw', S0['answer'] - 0.1, -10), ('stamp_thud', S0['answer'] + 0.3, -8), ('lantern_whoosh', e('an_where'), -6), ('organ_sting', e('answer'), -6), ('shimmer', e('an_cell'), -6), ('tractor_engine', e('an_dom'), -12),
        # 2024: экскаватор, глаза робота, «ЗАКРЫТО», обрушение
        ('jackhammer', S0['today'] - 0.1, -14), ('concrete_crunch', S0['today'] + 0.4, -6), ('teleport_pop', e('td_robot'), -8), ('stamp_thud', e('td_closed'), -4), ('concrete_crunch', e('td_down'), -2), ('collapse_rumble', e('td_down', 0.15), -6),
        # кнопка: «ПОДПИШИСЬ» на «Пиши» (орган); после голоса — тишина
        ('whip_whoosh', S0['button'] - 0.2, -12), ('teleport_pop', e('bt_send'), -8), ('nav_ding', e('bt_send', 0.3), -8), ('teleport_pop', e('endcard'), -4), ('organ_sting', e('endcard', 0.05), -8),
    ]
    beds = [('gulls_river_loop', 0, S0['tunnel']), ('steppe_wind_loop', S0['tunnel'], S1['tunnel']), ('construction_loop', S0['castle'], S1['castle']), ('museum_night_loop', S0['amber'], S1['amber']),
            ('city_fire_loop', S0['bombs'], S1['bombs']), ('steppe_wind_loop', S0['storm'], S1['storm']), ('rail_station_night_loop', S0['rename'], S1['rename']), ('construction_loop', S0['blast'], S1['blast']),
            ('cave_drip_loop', S0['answer'], S1['answer']), ('construction_loop', S0['today'], S1['today']), ('gulls_river_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_kaliningrad', music_duck=[(S0['bombs'], S1['rename'], -6)])
