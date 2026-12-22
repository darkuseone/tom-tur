"""Звук выпуска 049 — Сочи: подпись — комариный писк (первый звук, форт, «заселились», пикирует в палату), табло — щелчок цифр + свисток судьи.
Музыка — music_sochi (курортный ретро-джаз: вибрафон, укулеле, кларнет). Тяжёлые эпохи (1864 исход, 1941 госпиталь) — музыка приглушена, шуток в звуке нет.
Одна концовка: после «отмотаем!» ничего не звучит."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    goal = lambda k: [('score_flip', e(k, -0.05), -4), ('score_flip', e(k, 0.14), -8)]
    sfx = [
        # хук: писк, глобус, набережная, стук по бронзе, комаров сдувает, тень самолёта, «розыск», часы
        ('moz_whine', 0.0, -8), ('time_zoom', 0.1, -8), ('wind_gust', 0.8, -10), ('glass_tap_ring', e('hk_mon', 0.1), -8), ('glass_tap_ring', e('hk_mon', 0.4), -10),
        ('whip_whoosh', e('hk_save'), -10), ('moz_whine', e('hk_save', 0.1), -12), ('tiny_tuk', e('hk_know'), -10), ('biplane_dive', e('hk_plane', -0.3), -12),
        ('stamp_thud', e('hk_acc'), -4), ('watch_click', e('hk_watch', -0.15), -6), ('glass_tap_ring', e('hk_watch', 0.1), -12),
        # отмотка: море захлёстывает, водоворот, стая, брызги
        ('dive_splash', S0['tunnel'] - 0.12, -4), ('spin_whoosh', S0['tunnel'] + 0.05, -4), ('rewind', S0['tunnel'] + 0.3, -14), ('vortex_suck', S0['tunnel'] + 0.5, -8), ('bubbles_burst', S1['tunnel'] - 0.4, -6),
        # 1838: вода стекает, киянка по колу, пуля, комар пикирует, носилки, 1:0
        ('dive_splash', S0['fort'] - 0.05, -12), ('wood_bonk', e('ft_hit1'), -4), ('hammer_stakes', e('ft_hit1', 0.1), -14), ('wood_bonk', e('ft_hit2'), -4), ('whip_whoosh', e('ft_bullet', -0.12), -8), ('wood_bonk', e('ft_bullet'), -8),
        ('moz_whine', e('ft_moz', -0.1), -4), ('table_crash', e('ft_down'), -14), *goal('ft_score'),
        # 1864: туман, листок календаря, карта, корабли, пустой берег
        ('wind_gust', S0['exile'] - 0.15, -10), ('paper_whoosh', e('ex_cal'), -12), ('church_bell_toll', e('ex_cal', 0.5), -16), ('scroll_unroll', e('ex_map', -0.05), -8), ('rope_creak', e('ex_sea'), -10), ('wind_gust', e('ex_back'), -10), ('moz_whine', e('ex_fog'), -18),
        # 1909: маркиза, ножницы, «ура», ставни волной, комары в окнах, чемодан, 2:0
        ('cloth_rip', S0['riviera'] - 0.1, -12), ('poof_cloth', S0['riviera'] + 0.05, -8), ('scissors_snip', e('rv_cut', -0.05), 0), ('crowd_cheer', e('rv_cut', 0.1), -14), ('blinds_drop', e('rv_cnt'), -10), ('metronome_tick', e('rv_cnt', 0.3), -12), ('reception_bell', e('rv_cntE'), -8),
        ('moz_whine', e('rv_moz'), -5), ('teleport_pop', e('rv_moz', 0.1), -10), ('reception_bell', e('rv_bag', 0.2), -10), ('wood_bonk', e('rv_bag', 0.5), -12), *goal('rv_score'),
        # 1920: комар в объектив, лампа, койки, счётчик, градусник лопается, 3:0
        ('moz_whine', S0['ward'] - 0.25, -3), ('switch_clunk', S0['ward'] + 0.1, -12), ('tiny_tuk', e('wd_beds'), -6), ('metronome_tick', e('wd_more', 0.05), -8), ('stamp_thud', e('wd_num', 0.25), -8), ('ice_shatter', e('wd_therm'), -10), *goal('wd_score'),
        # 1925: полог, телефон, карта, банка с крыльями, счётчик 153, нырок, хрум, замена
        ('poof_cloth', S0['fish'] - 0.05, -8), ('rotary_dial', S0['fish'] + 0.1, -4), ('whip_whoosh', e('fs_map', -0.05), -10), ('teleport_pop', e('fs_spec'), -8), ('metronome_tick', e('fs_num'), -8), ('tiny_tuk', e('fs_numE'), -6),
        ('dive_splash', e('fs_dive'), -4), ('fish_chomp', e('fs_eat'), -2), ('fish_chomp', e('fs_eat', 0.2), -5), ('fish_chomp', e('fs_eat2'), -2), ('bubbles_burst', e('fs_eat2', 0.1), -10), ('ref_whistle', e('fs_score', -0.05), -14), *goal('fs_score'),
        # 1941: маскировка, шезлонги, полотно падает, грузовики, счётчик
        ('poof_cloth', S0['hospital'] - 0.08, -8), ('convoy_trucks', S0['hospital'] + 0.2, -12), ('rope_creak', e('hs_kur'), -14), ('poof_cloth', e('hs_flag', 0.05), -5), ('stamp_thud', e('hs_flag', 0.3), -10), ('metronome_tick', e('hs_num'), -10), ('stamp_thud', e('hs_num', 0.75), -10), ('church_bell_toll', e('hs_end'), -14),
        # 1946–1956: облако, «сообщник?», биплан, ДДТ, комары падают, календарь, ноль, финальный свисток, ведомость, штамп, набережная, глаз
        ('wind_gust', S0['answer'] - 0.1, -8), ('teleport_pop', e('an_who'), -8), ('biplane_dive', e('an_plane', -0.1), -2), ('wind_gust', e('answer', -0.05), -6), ('stamp_thud', e('answer'), -6), ('moz_whine', e('answer', 0.25), -10),
        ('paper_whoosh', e('an_cal'), -8), ('paper_whoosh', e('an_cal', 0.3), -12), ('reception_bell', e('an_zero'), -8), *goal('an_score'), ('ref_whistle', e('an_score', 0.25), -12), ('crowd_cheer', e('an_score', 0.3), -14),
        ('paper_whoosh', e('an_list'), -8), ('pencil_scribble', e('an_list', 0.2), -8), ('stamp_thud', e('an_stamp'), -2), ('spin_whoosh', e('an_mon', -0.05), -10), ('poof_cloth', e('an_mon', 0.1), -8), ('shimmer', e('an_eye'), -5),
        # 2014: зрачок, болото вскипает, стадион встаёт, прожекторы, салют, снег, термометр, счётчик, брезент
        ('whip_whoosh', S0['games'] - 0.1, -8), ('bubbles_burst', e('gm_rise'), -6), ('stone_saw', e('gm_rise', 0.1), -12), ('switch_clunk', e('gm_light', -0.05), -6), ('crowd_cheer', e('gm_light'), -10), ('fireworks_far', e('gm_light', 0.05), -8),
        ('wind_gust', e('gm_snow', -0.05), -8), ('tiny_tuk', e('gm_warm'), -6), ('metronome_tick', e('gm_num'), -10), ('stamp_thud', e('gm_num', 0.9), -12), ('tarp_snow', e('gm_cover', -0.05), -2),
        # кнопка: снежок, вечерняя набережная, компания с матрасами, табличка курса («поп»), ПОДПИШИСЬ, рыбка подмигивает
        ('ice_slide', S0['button'] - 0.1, -10), ('poof_cloth', S0['button'], -8), ('watch_click', e('bt_send'), -12), ('shimmer', e('portal'), -18), ('teleport_pop', e('wm_card'), -13), ('crowd_cheer', e('bt_summer'), -18),
        ('whip_whoosh', e('endcard', 0.02), -10), ('teleport_pop', e('endcard'), -4), ('glass_tap_ring', e('bt_wink', 0.1), -10),
    ]
    beds = [('sea_waves_loop', 0, S0['tunnel']), ('city_loop', 0.9, S0['tunnel']), ('underwater_ve_loop', S0['tunnel'], S1['tunnel']),
            ('moz_swarm_loop', S0['fort'], S1['fort']), ('construction_loop', S0['fort'], E['ft_moz']), ('sea_waves_loop', S0['exile'], S1['exile']), ('steppe_wind_loop', S0['exile'], S1['exile']),
            ('old_square_loop', S0['riviera'], S1['riviera']), ('sea_waves_loop', S0['riviera'], S1['riviera']), ('moz_swarm_loop', S0['ward'], S1['ward']),
            ('museum_day_loop', S0['fish'], S1['fish']), ('underwater_ve_loop', E['fs_dive'], S1['fish']), ('storm_rain_loop', S0['hospital'], S1['hospital']),
            ('moz_swarm_loop', S0['answer'], E['answer'] + 0.6), ('bush_morning_loop', S0['answer'], S1['answer']), ('sea_waves_loop', E['an_mon'], S1['answer']),
            ('night_city_loop', S0['games'], S1['games']), ('steppe_wind_loop', E['gm_snow'], S1['games']), ('sea_waves_loop', S0['button'], DUR), ('old_square_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_sochi', music_duck=[(S0['exile'], S1['exile'], -9), (S0['ward'], S1['ward'], -4), (S0['hospital'], S1['hospital'], -9)])
