"""Звук выпуска 043 — Лондон: подпись — Вестминстерский перезвон (первый звук и вход в кнопку), сквозной звук — «БОМ» треснутого Биг-Бена;
музыка — music_london (пиццикато, челеста, приглушённая медь, тиканье, лёгкий бит). Одна концовка: после «отмотаем!» тишина."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: перезвон, наезд глобуса, туман, Том лезет наверх, колокол, трещина, БОМ
        ('westminster_chime', 0.0, -6), ('time_zoom', e('hk_zoom'), -6), ('whip_whoosh', e('hk_zoom', 0.5), -8), ('wind_gust', e('hk_land', -0.1), -10),
        ('metal_sign_clank', e('hk_tower'), -8), ('tiny_tuk', e('hk_tower', 0.2), -8), ('rope_creak', e('hk_up'), -10), ('clockwork_gears', e('hk_up', 0.6), -10),
        ('tiny_tuk', e('hk_bell'), -6), ('bell_crack', e('hk_crack'), -6), ('bigben_bong', e('hk_bom'), -2), ('watch_click', e('hk_go', -0.1), -6),
        # отмотка: полный оборот, шестерни, туман засасывает
        ('spin_whoosh', S0['tunnel'] + 0.05, -3), ('clockwork_gears', S0['tunnel'] + 0.1, -8), ('vortex_suck', S0['tunnel'] + 0.6, -10), ('rewind', S0['tunnel'] + 0.3, -14),
        # 47 г.: римская труба, сваи моста, Темза, стройка, Лондиниум
        ('roman_cornu', S0['rome'] - 0.1, -6), ('dive_splash', S0['rome'] + 0.05, -14), ('hammer_stakes', e('rm_most', -0.1), -6), ('wood_bonk', e('rm_most', 0.3), -10),
        ('dive_splash', e('rm_temza'), -10), ('brick_trowel', e('rm_grow'), -8), ('chisel_strike', e('rm_grow', 0.4), -10), ('stamp_thud', e('rm_lond'), -8), ('crowd_cheer', e('rm_lond', 0.2), -16),
        # 60 г.: огонь снизу, боевой рог, колесница, дома рушатся, пепел, раскоп
        ('fire_flare', S0['boudica'] - 0.15, -4), ('war_horn', e('bd_queen', -0.2), -6), ('horses_gallop', e('bd_queen'), -8), ('fire_burn_through', e('bd_burn'), -6),
        ('table_crash', e('bd_burn', 0.4), -8), ('stamp_thud', e('bd_burn', 0.2), -10), ('dust_whoosh', e('bd_ash', -0.15), -4), ('shovel_dig', e('bd_earth', -0.2), -6), ('brush_dust', e('bd_earth', 0.3), -6),
        # 1070-е: каменная стена, норманнский рог, конь, леса, кран, Саксы прячутся
        ('boulder_drop', S0['tower'] - 0.1, -6), ('war_horn', S0['tower'] + 0.3, -10), ('horse_neigh', e('tw_will'), -8), ('marching_boots', e('tw_will', 0.3), -12),
        ('rope_creak', e('tw_build', -0.3), -8), ('chisel_strike', e('tw_build'), -6), ('hammer_stakes', e('tw_build', 0.5), -12), ('stamp_thud', e('tw_build', 0.2), -10),
        ('whip_whoosh', e('tw_watch'), -10), ('tiny_tuk', e('tw_watch', 0.15), -8), ('gate_creak', e('tw_lond'), -12),
        # 1666: дверца печи, пекарня, искра, набат, счётчик домов, обрушения
        ('gate_creak', S0['fire'] - 0.2, -8), ('fire_flare', S0['fire'] + 0.1, -12), ('tiny_tuk', e('fr_600'), -8), ('wood_bonk', e('fr_bake'), -8), ('cat_meow', e('fr_bake', 0.5), -16),
        ('fire_flare', e('fr_lane'), -6), ('fire_burn_through', e('fr_burn', -0.12), -4), ('alarm_bell_fast', e('fr_burn', 0.2), -8),
        ('metronome_tick', e('fr_13'), -6), ('stamp_thud', e('fr_13', 0.6), -8), ('table_crash', e('fr_houses'), -6), ('collapse_rumble', e('fr_houses', 0.2), -12),
        # 1859: косой дождь, пароход, кэб, толпа, циферблат, БОМ, весы
        ('wind_gust', S0['bell'] - 0.2, -8), ('ferry_horn', S0['bell'] + 0.4, -14), ('cart_cobbles', e('bl_parl', -0.3), -10), ('crowd_cheer', e('bl_parl'), -12),
        ('clockwork_gears', e('bl_bom', -0.5), -8), ('bigben_bong', e('bl_bom', 0.05), -2), ('weight_slam', e('bl_14'), -6), ('tiny_tuk', e('bl_14', 0.3), -8), ('stamp_thud', e('bl_t'), -8),
        # 1859–1863: эхо колокола, трещина, табличка «НЕ ЗВОНИТЬ», пар, первый поезд
        ('glass_tap_ring', S0['metro'] - 0.15, -10), ('bell_crack', e('mt_crack'), -4), ('stamp_thud', e('mt_crack', 0.3), -8), ('silk_swish', e('mt_silent'), -8),
        ('metal_sign_clank', e('mt_silent', 0.25), -8), ('radiator_hiss', e('mt_under', -0.35), -6), ('dust_whoosh', e('mt_under', -0.3), -10),
        ('train_steam_depart', e('mt_first', -0.5), -4), ('steam_whistle', e('mt_first', 0.2), -8), ('stamp_thud', e('mt_metro'), -8),
        # 1940–41: сирена, бомбардировщики, зенитки, календарь ночей, вспышка, пожар, шланги, БОМ
        ('air_raid_siren', S0['blitz'] - 0.2, -6), ('cannon_boom', e('bz_bomb'), -6), ('collapse_rumble', e('bz_bomb', 0.15), -10), ('metronome_tick', e('bz_57'), -6),
        ('tiny_tuk', e('bz_row'), -8), ('fire_flare', e('bz_parl', -0.2), -4), ('collapse_rumble', e('bz_parl'), -8), ('fire_burn_through', e('bz_burn'), -8),
        ('fire_hose_spray', e('bz_burn', 0.3), -8), ('police_whistle', e('bz_burn', 0.6), -16), ('bigben_bong', e('bz_bom'), -2),
        # ответ: шестерни, тигель перечёркнут, колокол поворачивают, молот увозят, БОМ с трещиной
        ('clockwork_gears', S0['answer'] - 0.2, -6), ('stamp_thud', e('an_melt'), -6), ('rope_creak', e('answer'), -6), ('clockwork_gears', e('answer', 0.3), -10),
        ('cart_cobbles', e('an_ham'), -8), ('weight_slam', e('an_ham', 0.4), -10), ('bigben_bong', e('an_ring'), -2), ('shimmer', e('an_crack'), -8), ('tiny_tuk', e('an_crack', 0.1), -8),
        # 2026: автобус, чайки, табличка «ELIZABETH TOWER», рентген башни, колокол, туристы
        ('whip_whoosh', S0['today'] - 0.15, -6), ('ferry_horn', S0['today'] + 0.4, -18), ('metal_sign_clank', e('td_2012'), -6), ('stamp_thud', e('td_eliz'), -8),
        ('shimmer', e('td_bb'), -8), ('bigben_bong', e('td_bell'), -4), ('camera_shutter', e('td_bell', 0.4), -10),
        # кнопка: стрелки уводят в ночь, перезвон-подпись, «отправить», «ПОДПИШИСЬ» на «Пиши»; после голоса — тишина
        ('watch_click', S0['button'] - 0.2, -8), ('westminster_chime', S0['button'] - 0.05, -10), ('teleport_pop', e('bt_send'), -8), ('nav_ding', e('bt_send', 0.3), -8),
        ('tiny_tuk', e('bt_name'), -8), ('teleport_pop', e('endcard'), -4), ('watch_click', e('endcard', 0.1), -8),
    ]
    beds = [('city_loop', 0, S0['tunnel']), ('steppe_wind_loop', E['hk_up'], S0['tunnel']), ('steppe_wind_loop', S0['tunnel'], S1['tunnel']),
            ('gulls_river_loop', S0['rome'], S1['rome']), ('masons_loop', S0['rome'], S1['rome']),
            ('city_fire_loop', S0['boudica'], S1['boudica']), ('construction_loop', E['bd_ash'] + 0.3, S1['boudica']),
            ('masons_loop', S0['tower'], S1['tower']), ('gulls_river_loop', S0['tower'], S1['tower']),
            ('oven_fire_loop', S0['fire'], S1['fire']), ('city_fire_loop', E['fr_burn'] - 0.12, S1['fire']),
            ('street_1770_loop', S0['bell'], S1['bell']), ('storm_rain_loop', S0['bell'], E['bl_parl'] - 0.5),
            ('steppe_wind_loop', S0['metro'], S1['metro']), ('rail_station_night_loop', E['mt_under'] - 0.3, S1['metro']),
            ('occupation_night_loop', S0['blitz'], S1['blitz']), ('bomber_drone_loop', S0['blitz'], E['bz_parl']), ('city_fire_loop', E['bz_parl'] - 0.2, S1['blitz']),
            ('steppe_wind_loop', S0['answer'], S1['answer']), ('gulls_river_loop', S0['answer'], S1['answer']),
            ('city_loop', S0['today'], S1['today']), ('gulls_river_loop', S0['today'], S1['today']), ('port_night_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_london', music_duck=[(S0['boudica'], S1['boudica'], -5), (S0['blitz'], S1['blitz'], -5)])
