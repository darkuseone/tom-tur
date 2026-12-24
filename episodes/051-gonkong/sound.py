"""Звук выпуска 051 — Гонконг. Подпись — гучжэн/гонг и щелчок счётчика жильцов; кульминация — лайнер над крышей и чугунный шар.
Музыка — music_hongkong, приглушена в эпоху войны. После «отмотаем!» ничего не звучит."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    cnt = lambda t: [('metal_sign_clank', t, -12), ('metronome_tick', t + 0.15, -10)]
    sfx = [
        # хук: глобус, фасад, счётчик, спор, вывеска, часы
        ('time_zoom', 0.0, -6), ('guzheng_gliss', 0.85, -6), *cnt(e('hk_num')), ('nav_ding', e('hk_ppl'), -12), ('whip_whoosh', e('hk_no', -0.1), -8), ('teleport_pop', e('hk_no'), -6), ('teleport_pop', e('hk_no', 0.12), -8),
        ('arc_buzz', e('hk_no', 0.35), -10), ('gong_hit', e('hk_how'), -10), ('watch_click', e('hk_watch', -0.05), -4),
        # отмотка: провал сквозь этажи
        ('collapse_rumble', S0['tunnel'] - 0.12, -6), ('spin_whoosh', S0['tunnel'] + 0.05, -4), ('rewind', S0['tunnel'] + 0.3, -12), ('cage_drop', S0['tunnel'] + 0.4, -10), ('gong_hit', S1['tunnel'] - 0.15, -8),
        # 1847: ворота, гарнизон, чиновник, труба, англичанин
        ('palace_gate_slam', S0['fort'] - 0.1, -6), ('guzheng_gliss', S0['fort'] + 0.5, -12), *cnt(e('ft_fort')), ('cannon_boom', e('ft_fort', 0.4), -14), ('silk_swish', e('ft_off'), -10), ('sail_flap', e('ft_off', 0.3), -14),
        ('score_flip', e('ft_spy'), -4), ('goblet_clink', e('ft_eng'), -6), ('ship_bell', e('ft_eng', 0.3), -14),
        # 1898: карта, аренда, крепость, ворота выбиты, 150, делёж
        ('scroll_unroll', S0['lease'] - 0.12, -3), ('ink_splat', e('ls_rent'), -6), ('stamp_thud', e('ls_99'), -4), ('teleport_pop', e('ls_keep'), -6), ('stamp_thud', e('ls_self'), -8),
        ('table_crash', e('ls_in'), -2), ('marching_boots', e('ls_in', 0.15), -5), *cnt(e('ls_went')), ('chisel_strike', e('ls_div'), -10), ('rope_creak', e('ls_div', 0.1), -6),
        # 1941–45: блоки, сирена, стена, камни, самолёт
        ('boulder_drop', S0['war'] - 0.12, -3), ('air_raid_siren', S0['war'] + 0.2, -16), ('marching_boots', e('wr_jp'), -10), ('collapse_rumble', e('wr_dis'), -6), ('rock_knock', e('wr_st'), -4), ('biplane_dive', e('wr_st', 0.2), -10), ('switch_clunk', e('wr_air'), -6),
        # 1947: узлы, лачуги, свисток, протест, стройка
        ('poof_cloth', S0['squat'] - 0.12, -5), ('hammer_stakes', S0['squat'] + 0.6, -10), *cnt(e('sq_ref', 0.2)), ('police_whistle', e('sq_out'), -3), ('table_crash', e('sq_out', 0.25), -8), ('gong_hit', e('sq_prot'), -5), ('crowd_cheer', e('sq_prot', 0.1), -16),
        ('hammer_stakes', e('sq_not'), -5), ('brick_trowel', e('sq_not', 0.4), -8), ('hammer_stakes', e('sq_build'), -4), ('rivets_steel', e('sq_build', 0.4), -10),
        # 1950–74: штора, ноль, зуб, бормашина, лицензия, мафия, облавы
        ('roller_shutter', S0['mafia'] - 0.2, -3), ('stamp_thud', e('mf_no'), -6), ('stamp_thud', e('mf_tax'), -6), ('shiver_brr', e('mf_tooth'), -8), ('dental_drill', e('mf_drill'), -1), ('metal_sign_clank', e('mf_lic'), -6),
        ('switch_clunk', e('mf_maf'), -6), ('erhu_sting', e('mf_maf', 0.05), -4), ('brush_dust', e('mf_maf', 0.4), -8), ('siren_curfew', e('mf_raid'), -14), ('stamp_thud', e('mf_raid', 0.05), -4),
        # крыша: подъём, небо, 14, нельзя, лайнер
        ('escalator_rise', S0['roof'] - 0.2, -4), ('wind_gust', S0['roof'] + 0.3, -8), ('shimmer', e('rf_sky'), -12), *cnt(S0['roof'] + 0.5), ('metronome_tick', e('rf_14'), -6), ('stamp_thud', e('rf_no'), -5), ('jumbo_landing', e('rf_jet', -0.9), 0), ('wind_gust', e('rf_jet', 0.05), -6), ('poof_cloth', e('rf_jet', 0.5), -6), ('dog_bark', e('rf_boom', 0.5), -16),
        # разрез дома: спор, жизнь, ответ
        ('jet_flyby', S0['answer'] - 0.3, -10), ('erhu_sting', e('an_two'), -10), ('cloth_rip', e('an_arg'), -8), ('teleport_pop', e('an_arg', 0.05), -8), ('bulbs_chain_on', e('an_ppl'), -5), ('fryer_sizzle', e('an_ppl', 0.2), -14), ('guzheng_gliss', e('answer'), -5), ('nav_ding', e('answer', 0.1), -10),
        # снос и парк
        ('paper_whoosh', S0['park'] - 0.15, -5), ('stamp_thud', S0['park'] + 0.02, -4), ('teleport_pop', e('pk_deal'), -10), ('wrecking_ball', e('pk_down', -0.05), 0), ('collapse_rumble', e('pk_down', 0.2), -6), *cnt(e('pk_down', 0.1)), ('birdies_tweet', e('pk_park'), -10), ('guzheng_gliss', e('pk_quiet'), -8),
        # комната: занавеска, ключ, неделя, самолёт, табличка, ПОДПИШИСЬ
        ('dice_roll', S0['button'] - 0.15, -6), ('coins_pouch', e('bt_key'), -10), ('gong_hit', e('bt_week'), -14), ('jumbo_landing', e('bt_week', 0.0), -14), ('shimmer', e('portal'), -20), ('teleport_pop', e('wm_card'), -13), ('whip_whoosh', e('endcard', 0.02), -10), ('teleport_pop', e('endcard'), -4), ('nav_ding', e('bt_wink', 0.1), -14),
    ]
    beds = [('kowloon_alley_loop', 0, S0['tunnel']), ('bunker_hum_loop', S0['tunnel'], S1['tunnel']), ('sea_waves_loop', S0['fort'], S1['fort']), ('sea_waves_loop', S0['lease'], S1['lease']), ('steppe_wind_loop', E['ls_in'], S1['lease']),
            ('storm_rain_loop', S0['war'], S1['war']), ('construction_loop', S0['squat'], S1['squat']), ('kowloon_alley_loop', S0['mafia'], S1['mafia']), ('cave_drip_loop', S0['mafia'], S1['mafia']), ('night_city_loop', S0['roof'], S1['roof']),
            ('kowloon_alley_loop', S0['answer'], S1['answer']), ('bush_morning_loop', S0['park'], S1['park']), ('kowloon_alley_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_hongkong', music_duck=[(S0['war'], S1['war'], -9)])
