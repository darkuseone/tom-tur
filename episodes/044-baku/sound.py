"""Звук выпуска 044 — Баку: подпись — азербайджанский тар (первый звук и «Пиши»), кяманча — на вопросах, канун — на раскрытии ответа;
сквозной звук — вспышка газа «вумп». Музыка — music_baku (тар, кяманча, балабан, гавал + лёгкий бит). Одна концовка: после «отмотаем!» тишина."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: тар, наезд глобуса, бульвар, медаль, динамит с фитилём, перечёркнут, ломтик-крона, огонь на башнях
        ('tar_sting', 0.0, -6), ('time_zoom', e('hk_zoom'), -6), ('whip_whoosh', e('hk_zoom', 0.5), -8), ('teleport_pop', e('hk_land'), -10),
        ('shimmer', e('hk_nob'), -8), ('fire_flare', e('hk_dyn'), -14), ('stamp_thud', e('hk_found'), -8), ('kamancha_sting', e('hookEnd', -0.2), -10),
        ('tiny_tuk', e('hk_8'), -6), ('coins_pouch', e('hk_krona'), -8), ('whip_whoosh', e('hk_baku'), -8), ('gas_ignite', e('hk_baku', 0.3), -4),
        ('bulbs_chain_on', e('hk_baku', 0.4), -10), ('watch_click', e('hk_go', -0.1), -6),
        # отмотка: оборот, перемотка, засасывает в огонь
        ('spin_whoosh', S0['tunnel'] + 0.05, -3), ('rewind', S0['tunnel'] + 0.3, -14), ('vortex_suck', S0['tunnel'] + 0.6, -10), ('fire_flare', S1['tunnel'] - 0.2, -10),
        # 1700-е: земля трескается огнём, газ горит, камень — струя огня, паломники, верблюды
        ('tectonic_split', S0['fire'] - 0.1, -10), ('fire_flare', S0['fire'] + 0.15, -12), ('camel_grunt', S0['fire'] + 0.9, -14),
        ('gas_ignite', e('fr_burn'), -6), ('radiator_hiss', e('fr_gas'), -10), ('rock_knock', e('fr_stone'), -6), ('gas_ignite', e('fr_stone', 0.2), -6),
        ('ney_sting', e('fr_pray'), -12), ('shimmer', e('fr_pray', 0.2), -12), ('stamp_thud', e('fr_age'), -8),
        # 1846: нефть заливает кадр, колодцы, конь крутит ворот, ударный бур, фонтан, табло «США 1859» зачёркнуто
        ('bubbles_burst', S0['well'] - 0.1, -8), ('horse_neigh', S0['well'] + 0.6, -16), ('rope_creak', S0['well'] + 1.2, -12),
        ('oil_gush', e('wl_oil'), -16), ('stamp_thud', e('wl_46'), -8), ('drill_thump', e('wl_drill'), -2), ('chain_clank', e('wl_drill', 0.15), -12),
        ('oil_gush', e('wl_first', 0.2), -6), ('stamp_thud', e('wl_usa'), -6), ('pencil_scribble', e('wl_usa', 0.25), -8),
        # 1870-е: ковёр раскатывается, Роберт Нобель, орех, приклады, деньги, «КУПЛЕНО»
        ('silk_swish', S0['nobel'] - 0.15, -6), ('wood_bonk', S0['nobel'] + 0.2, -10), ('cart_cobbles', e('nb_rob', -0.2), -12), ('tiny_tuk', e('nb_rob'), -8),
        ('whip_whoosh', e('nb_go'), -10), ('rock_knock', e('nb_nut'), -8), ('wood_bonk', e('nb_stock'), -8), ('coins_pouch', e('nb_buy'), -6),
        ('paper_whoosh', e('nb_buy', 0.2), -10), ('pencil_scribble', e('nb_plant', -0.2), -10), ('stamp_thud', e('nb_plant'), -4),
        # 1901: доски-ставни падают, бур, фонтан нефти, толпа, фотограф, полпланеты
        ('wooden_bar_drop', S0['boom'] - 0.1, -6), ('table_crash', S0['boom'] + 0.1, -14), ('drill_thump', e('bm_901'), -4),
        ('oil_gush', e('bm_baku'), -4), ('crowd_cheer', e('bm_baku', 0.3), -14), ('tiny_tuk', e('bm_half'), -6), ('camera_shutter', e('bm_half', 0.3), -10),
        ('stamp_thud', e('bm_planet'), -6), ('shimmer', e('bm_planet', 0.1), -10),
        # 1941: затемнение, сирена, вентиль, табло, танкер уходит, карта, стрелка к нефти, «ДАЛЬШЕ НЕ ПРОШЛИ»
        ('switch_clunk', S0['war'] - 0.1, -6), ('air_raid_siren', S0['war'] + 0.2, -14), ('stamp_thud', e('wr_40'), -10), ('safe_wheel_spin', e('wr_baku'), -8),
        ('metronome_tick', e('wr_70'), -6), ('tiny_tuk', e('wr_70', 0.6), -8), ('ferry_horn', e('wr_ussr', -0.2), -6), ('paper_whoosh', e('wr_hit'), -6),
        ('drum_march', e('wr_hit', 0.2), -12), ('convoy_trucks', e('wr_rush'), -14), ('stamp_thud', e('wr_stop'), -4), ('pencil_scribble', e('wr_stop', 0.1), -8),
        # 1949: каспийская волна, нефть в море, эстакада, сваебой, дома на сваях, под воду
        ('dive_splash', S0['rocks'] - 0.1, -6), ('ship_bell', e('rk_49'), -12), ('oil_gush', e('rk_found'), -6), ('gulls_river_loop', e('rk_sea'), -12),
        ('hammer_stakes', e('rk_build'), -6), ('rivets_steel', e('rk_build', 0.3), -10), ('brick_trowel', e('rk_city'), -10), ('stamp_thud', e('rk_city', 0.2), -12),
        ('fish_swoosh', e('rk_piles', -0.1), -8), ('hammer_stakes', e('rk_piles', 0.2), -12),
        # 1895: клякса чернил, камин, вопрос, Альфред, акция, перо, 12 %, фонд, печать «НЕФТЬ БАКУ»
        ('ink_splat', S0['answer'] - 0.1, -6), ('clock_tick_heavy', S0['answer'] + 0.3, -14), ('kamancha_sting', e('an_q', -0.1), -6),
        ('tiny_tuk', e('an_alf'), -8), ('stamp_thud', e('an_share'), -6), ('pencil_scribble', e('an_bro'), -8), ('qanun_sting', e('answer', -0.05), -6),
        ('tiny_tuk', e('answer', 0.2), -8), ('coins_pouch', e('an_fund'), -8), ('stamp_thud', e('an_here'), -2),
        # 2026: LED-пиксели, огонь в лапе, летит к башням, фасады вспыхивают, счётчик огней
        ('bulbs_chain_on', S0['today'] - 0.1, -8), ('gas_ignite', e('td_fire'), -6), ('whip_whoosh', e('td_sky'), -8), ('bulbs_chain_on', e('td_tow'), -4),
        ('fire_flare', e('td_tow', 0.1), -10), ('metronome_tick', e('td_10k', -0.4), -8), ('tiny_tuk', e('td_10k'), -6), ('shimmer', e('td_lights'), -8), ('crowd_cheer', e('td_lights', 0.2), -18),
        # кнопка: огонь прожигает кадр, армуду звякнул, чат, медаль, динамит перечёркнут, «ОТПРАВИТЬ», ковёр-самолёт, «ПОДПИШИСЬ» + тар
        ('fire_burn_through', S0['button'] - 0.1, -8), ('glass_tap_ring', S0['button'] + 0.4, -14), ('teleport_pop', e('bt_send', 0.05), -8), ('nav_ding', e('bt_send', 0.3), -8),
        ('tiny_tuk', e('bt_think'), -10), ('shimmer', e('bt_nob'), -10), ('fire_flare', e('bt_dyn', -0.1), -14), ('stamp_thud', e('bt_dyn', 0.25), -8),
        ('silk_swish', e('endcard', -0.35), -6), ('paper_whoosh', e('endcard', -0.1), -8), ('teleport_pop', e('endcard'), -4), ('tar_sting', e('endcard', 0.05), -6),
    ]
    beds = [('night_city_loop', 0, S0['tunnel']), ('sea_waves_loop', E['hk_land'], S0['tunnel']), ('steppe_wind_loop', S0['tunnel'], S1['tunnel']),
            ('campfire_loop', S0['fire'], S1['fire']), ('steppe_wind_loop', S0['fire'], S1['fire']),
            ('oilfield_loop', S0['well'], S1['well']), ('sea_waves_loop', S0['well'], S1['well']),
            ('bazaar_loop', S0['nobel'], S1['nobel']), ('oilfield_loop', S0['nobel'], S1['nobel']),
            ('oilfield_loop', S0['boom'], S1['boom']), ('storm_rain_loop', E['bm_baku'], S1['boom']),
            ('port_night_loop', S0['war'], S1['war']), ('occupation_night_loop', S0['war'], S1['war']),
            ('sea_waves_loop', S0['rocks'], S1['rocks']), ('construction_loop', E['rk_build'] - 0.2, S1['rocks']),
            ('campfire_loop', S0['answer'], S1['answer']), ('museum_day_loop', S0['answer'], S1['answer']),
            ('night_city_loop', S0['today'], S1['today']), ('sea_waves_loop', S0['today'], S1['today']),
            ('night_city_loop', S0['button'], DUR), ('sea_waves_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_baku', music_duck=[(S0['war'], S1['war'], -5)])
