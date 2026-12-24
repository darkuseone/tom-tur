"""Звук выпуска 053 — Чикаго. Подпись — щелчок перекидного табло (score_flip + гонг ринга) и трещотка домкратов.
Музыка — music_chicago, приглушена в холеру и пожар. После «отмотаем!» ничего не звучит."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    score = lambda t: [('score_flip', t, -2), ('ship_bell', t + 0.15, -9)]
    sfx = [
        # хук: глобус на домкрате, отель, постояльцы, табло, болото хватает, часы
        ('time_zoom', 0.0, -7), ('jack_ratchet', 0.02, -5), ('jack_ratchet', e('hk_jack', 0.35), -4), ('rope_creak', e('hk_jack', 0.7), -8), ('goblet_clink', e('hk_gst'), -6), ('crowd_cheer', e('hk_gst', 0.05), -14), ('sword_clash', e('hk_war'), -10), ('metal_sign_clank', e('hk_nat'), -6), ('score_flip', e('hk_nat', 0.1), -8),
        ('mud_squelch', e('hk_who'), -3), ('watch_click', e('hk_watch', -0.05), -4),
        # отмотка: резьба винта
        ('jack_ratchet', S0['tunnel'] - 0.12, 0), ('spin_whoosh', S0['tunnel'] + 0.05, -4), ('rewind', S0['tunnel'] + 0.3, -12), ('brick_trowel', S0['tunnel'] + 0.6, -10), ('ship_bell', S1['tunnel'] - 0.15, -10),
        # 1850: грязь, мужик, помочь, лошадь
        ('mud_squelch', S0['swamp'] - 0.12, 0), ('rope_creak', e('sw_bog'), -6), ('mud_squelch', e('sw_man'), -4), *score(e('sw_mud')), ('teleport_pop', e('sw_help'), -7), ('teleport_pop', e('sw_no'), -7), ('horse_neigh', e('sw_hrs', -0.02), -2), ('bubbles_burst', e('sw_hrs', 0.1), -10), ('horse_neigh', e('sw_hrs', 0.55), -12),
        # 1854: холера
        ('vortex_suck', S0['cholera'] - 0.15, -5), ('bubbles_burst', e('ch_hol'), -5), ('bell_crack', e('ch_wat'), -12), ('church_bell_toll', e('ch_16', -0.05), -5), ('fire_flare', e('ch_16', 0.2), -14), *score(e('ch_16', 0.1)), ('metal_sign_clank', e('ch_pipe'), -6), ('marching_boots', e('ch_pipe', 0.1), -12), ('shovel_dig', e('ch_dig'), -2), ('water_gush', e('ch_up', -0.03), 0),
        # 1860: чертёж, труба, поднимаем, 6000
        ('scroll_unroll', S0['jacks'] - 0.15, -2), ('pencil_scribble', e('jk_eng'), -7), ('metal_sign_clank', e('jk_low'), -6), ('water_gush', e('jk_low', 0.2), -12), ('alarm_buzz', e('jk_low', 0.28), -14), ('police_whistle', e('jk_up', -0.05), -8), ('jack_ratchet', e('jk_up', 0.1), 0), ('rope_creak', e('jk_up', 0.5), -6), *score(e('jk_city')), ('crowd_cheer', e('jk_city', 0.1), -8),
        ('jack_ratchet', e('jk_six', -0.4), -4), ('slot_jackpot', e('jk_six'), -14), ('stamp_thud', e('jk_all'), -6),
        # 1861: колпак, дни, +142, едят, храп, чай
        ('gong_hit', S0['hotel'] - 0.1, -12), ('silk_swish', S0['hotel'], -8), ('cloth_rip', e('ht_day'), -8), ('jack_ratchet', e('ht_grow'), -8), ('cloth_rip', e('ht_grow', 0.4), -10), ('reception_bell', e('ht_142'), -4), ('goblet_clink', e('ht_eat'), -4), ('gulp_swallow', e('ht_eat', 0.25), -8), ('snore', e('ht_slp'), 0), ('goblet_clink', e('ht_tea'), -7), ('shimmer', e('ht_not'), -8),
        # 1871: пожар, треть, пепел, прочь?, небоскрёбы
        ('fire_flare', S0['fire'] - 0.15, 0), ('alarm_bell_fast', S0['fire'] + 0.4, -10), ('fire_burn_through', e('fr_fire'), -4), *score(e('fr_fire', 0.2)), ('steam_whistle', e('fr_fire', 0.5), -14), ('stamp_thud', e('fr_third'), -5), ('collapse_rumble', e('fr_third', 0.2), -6), ('wind_gust', e('fr_ash'), -5), ('gate_creak', e('fr_go'), -7), ('trumpet_sting', e('fr_no'), -7), ('steel_frame', e('fr_grow', -0.05), 0), ('rivets_steel', e('fr_grow', 0.6), -6), *score(e('fr_sky', 0.15)), ('crowd_cheer', e('fr_sky', 0.1), -8),
        # 1900: карта, грязь, стакан, рубильник, плотина, обратно
        ('dive_splash', S0['river'] - 0.15, -3), ('piano_sting', e('rv_bad'), -10), ('mud_squelch', e('rv_dirt'), -6), ('bubbles_burst', e('rv_lake'), -6), ('gulp_swallow', e('rv_drink'), -3), ('switch_clunk', e('rv_turn', 0.05), 0), ('dam_break', e('rv_turn', 0.2), 0), *score(e('rv_back', 0.1)), ('ferry_horn', e('rv_back', 0.25), -12), ('shimmer', e('rv_back', 0.3), -10),
        # ответ: табло, победа, река зелёная
        ('score_flip', S0['answer'] - 0.12, 0), ('score_flip', S0['answer'] + 0.02, -5), ('organ_sting', e('an_board'), -8), *score(e('answer')), ('fireworks', e('answer', 0.1), -7), ('crowd_cheer', e('answer', 0.05), -4), ('medal_fanfare', e('answer', 0.2), -10), ('ferry_horn', e('an_arg'), -14), ('fountain_burst', e('an_dye'), -4), ('shimmer', e('an_dye', 0.2), -8),
        # ремонт
        ('wallpaper_rip', S0['button'] - 0.12, 0), ('phone_ping', e('bt_send'), -10), ('wallpaper_rip', e('bt_rem'), -2), ('drill_thump', e('bt_rem', 0.4), -12), ('stamp_thud', e('bt_3'), -6), ('teleport_pop', e('bt_3', 0.25), -7), ('shimmer', e('portal'), -20), ('teleport_pop', e('wm_card'), -13), ('whip_whoosh', e('endcard', 0.02), -12), ('teleport_pop', e('endcard', 0.08), -7), ('trumpet_sting', e('bt_wink', -0.05), -16),
    ]
    beds = [('construction_loop', 0, S0['tunnel']), ('bunker_hum_loop', S0['tunnel'], S1['tunnel']), ('saloon_street_loop', S0['swamp'], S1['swamp']), ('polesie_birds_loop', S0['swamp'], S1['swamp']), ('crickets_loop', S0['cholera'], S1['cholera']), ('steppe_wind_loop', S0['cholera'], S1['cholera']),
            ('construction_loop', S0['jacks'], S1['jacks']), ('feast_loop', S0['hotel'], S1['hotel']), ('city_fire_loop', S0['fire'], E['fr_ash'] + 0.4), ('steppe_wind_loop', S0['fire'], S1['fire']), ('gulls_river_loop', S0['river'], S1['river']),
            ('city_loop', S0['answer'], S1['answer']), ('metro_loop', S0['answer'], S1['answer']), ('night_city_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_chicago', music_duck=[(S0['cholera'], E['ch_pipe'], -8), (S0['fire'], E['fr_no'], -8)])
