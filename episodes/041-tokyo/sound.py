"""Звук выпуска 041 — Токио: подпись — кото (первый звук, ответ, «ПОДПИШИСЬ»), удары — тайко; музыка — music_tokyo (сити-поп + кото + тайко).
Одна концовка: после «отмотаем!» тишина."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: кото, глобус, пунктир Киото→Эдо, три штампа, пепел, башни растут, часы
        ('koto_sting', 0.0, -4), ('time_zoom', e('hk_zoom'), -6), ('whip_whoosh', e('hk_zoom', 0.5), -8), ('wind_gust', e('hk_land', -0.1), -10),
        ('stamp_thud', e('hk_three'), -6), ('stamp_thud', e('hk_three', 0.15), -8), ('stamp_thud', e('hk_three', 0.3), -8), ('fire_flare', e('hk_ash'), -6),
        ('shimmer', e('hk_rise'), -8), ('watch_click', e('hk_go'), -6), ('rewind', e('hk_go', 0.3), -10),
        # отмотка: бумажный зонт
        ('spin_whoosh', S0['tunnel'] + 0.05, -3), ('paper_whoosh', S0['tunnel'] + 0.3, -4), ('vortex_suck', S0['tunnel'] + 0.6, -10), ('paper_whoosh', S1['tunnel'] - 0.25, -6),
        # 1603–1721: деревня, сёгуны, миллион
        ('gulls_river_loop', S0['edo'] - 0.05, -14), ('rope_creak', e('ed_vil'), -8), ('taiko_hit', e('ed_sho'), -6), ('horse_neigh', e('ed_sho', 0.4), -12), ('metronome_tick', e('ed_mil'), -6), ('tiny_tuk', e('ed_mil', 0.4), -8),
        # 1657: удар 1, карта, башня
        ('fire_flare', S0['fire'] - 0.1, -6), ('taiko_hit', e('fr_hit'), -3), ('stamp_thud', e('fr_hit', 0.05), -8), ('paper_whoosh', e('fr_half'), -6), ('collapse_rumble', e('fr_tower'), -6), ('wood_bonk', e('fr_tower', 0.3), -8),
        # 1868: процессия, гонг, вывеска
        ('wind_gust', S0['capital'] - 0.1, -10), ('horses_gallop', e('cp_emp', -0.4), -14), ('gong_hit', e('cp_emp'), -8), ('switch_clunk', e('cp_tokyo'), -6), ('paper_whoosh', e('cp_east'), -8),
        # 1923: удар 2, часы 11:58, толчок, пожары, табло
        ('clock_tick_heavy', S0['quake'] + 0.1, -8), ('taiko_hit', e('qk_hit'), -3), ('stamp_thud', e('qk_hit', 0.05), -8), ('collapse_rumble', e('qk_eq'), -2), ('bell_crack', e('qk_eq', 0.3), -10), ('wood_bonk', e('qk_eq', 0.8), -8),
        ('fire_flare', e('qk_fire'), -6), ('metronome_tick', e('qk_dead'), -6),
        # 1945: сирена, удар 3, ночь, карта
        ('air_raid_siren', S0['bombs'] - 0.1, -14), ('taiko_hit', e('bm_hit'), -3), ('stamp_thud', e('bm_hit', 0.05), -8), ('fire_flare', e('bm_night'), -4), ('collapse_rumble', e('bm_night', 0.4), -12), ('paper_whoosh', e('bm_east'), -6),
        # 1964: ответ, шкала, синкансэн, толпа
        ('whip_whoosh', S0['answer'] - 0.1, -8), ('tiny_tuk', e('an_how'), -8), ('koto_sting', e('answer'), -6), ('stamp_thud', e('answer', 0.1), -10), ('metronome_tick', e('an_fast'), -6), ('train_rush', e('an_train', -0.6), -4), ('crowd_cheer', e('an_train', 0.3), -12),
        # 2026: смотровая, счётчик, пьедестал ООН
        ('glass_tap_ring', S0['today'] - 0.1, -8), ('camera_shutter', S0['today'] + 0.6, -10), ('metronome_tick', e('td_33'), -6), ('stamp_thud', e('td_un'), -8), ('tiny_tuk', e('td_jak'), -6), ('nav_ding', e('td_jak', 0.2), -8),
        # кнопка: «ПОДПИШИСЬ» на «Пиши» (кото); после голоса — тишина
        ('whip_whoosh', S0['button'] - 0.2, -12), ('teleport_pop', e('bt_send'), -8), ('nav_ding', e('bt_send', 0.3), -8), ('teleport_pop', e('endcard'), -4), ('koto_sting', e('endcard', 0.05), -8),
    ]
    beds = [('night_city_loop', 0, S0['tunnel']), ('steppe_wind_loop', S0['tunnel'], S1['tunnel']), ('street_1770_loop', S0['edo'], S1['edo']), ('city_fire_loop', S0['fire'], S1['fire']),
            ('crowd_singing_loop', S0['capital'], S1['capital']), ('city_loop', S0['quake'], S1['quake']), ('city_fire_loop', e('qk_fire'), S1['quake']), ('city_fire_loop', S0['bombs'], S1['bombs']),
            ('city_loop', S0['answer'], S1['answer']), ('highway_loop', S0['today'], S1['today']), ('night_city_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tokyo', music_duck=[(S0['quake'], S1['bombs'], -5)])
