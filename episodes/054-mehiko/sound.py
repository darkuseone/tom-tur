"""Звук выпуска 054 — Мехико. Подпись — раковина-горн (вход к ацтекам, находка храма, ответ) и вода в банке: бульк на каждом изменении уровня.
Музыка — music_mexico, приглушена в осаду и потоп. После «отмотаем!» ничего не звучит."""


def sound(T):
    E, S0, S1, DUR = T.EV, T.S0, T.S1, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: наезд, дома оседают, воды нет, люк
        ('time_zoom', 0.0, -7), ('collapse_rumble', e('hk_sink', 0.1), -6), ('rope_creak', e('hk_sink', 0.6), -7), ('police_whistle', e('hk_dry'), -8), ('wind_gust', e('hk_dry', 0.2), -12), ('piano_sting', e('hk_q'), -10), ('gate_creak', e('hk_look'), -5), ('stamp_thud', e('hk_open'), -3), ('bubbles_burst', e('hk_open', 0.15), -3), ('shimmer', e('hk_open', 0.2), -8), ('watch_click', e('hk_watch', -0.05), -4),
        # провал сквозь пол
        ('gate_creak', S0['tunnel'] - 0.15, -4), ('spin_whoosh', S0['tunnel'] + 0.03, -3), ('rewind', S0['tunnel'] + 0.3, -12), ('brick_trowel', S0['tunnel'] + 0.55, -10), ('dive_splash', S1['tunnel'] - 0.1, -1),
        # 1519
        ('bubbles_burst', S0['lake'] + 0.1, -6), ('conch_shell', e('lk_was'), -1), ('dive_splash', e('lk_was', 0.7), -9), ('crowd_cheer', e('lk_azt'), -13), ('dive_splash', e('lk_wat', 0.1), -7), ('shimmer', e('lk_wat', 0.1), -10), ('rope_creak', e('lk_boat'), -8), ('bubbles_burst', e('lk_boat', 0.5), -9), ('mariachi_sting', e('lk_ven'), -5), ('teleport_pop', e('lk_ven', 0.05), -8),
        # 1521
        ('sail_flap', S0['siege'] - 0.2, 0), ('war_horn', e('sg_sp', -0.1), -7), ('drum_march', e('sg_siege', -0.2), -5), ('fire_flare', e('sg_siege', 0.1), -11), ('collapse_rumble', e('sg_down'), 0), ('brick_trowel', e('sg_cat'), -4), ('silk_swish', e('sg_cat', 0.2), -9), ('church_bell_toll', e('sg_own'), -5), ('stamp_thud', e('sg_mark'), -1), ('teleport_pop', e('sg_mark', 0.1), -9),
        # 1629
        ('piano_sting', e('fl_no'), -11), ('dive_splash', e('fl_in'), 0), ('vortex_suck', e('fl_in', 0.25), -9), ('church_bell_toll', e('fl_in', 0.7), -12), ('cloth_rip', e('fl_5', -0.25), -7), ('cloth_rip', e('fl_5', 0.08), -8), ('stamp_thud', e('fl_5', 0.55), -5), ('chain_clank', e('fl_dec'), -3), ('plug_pop', e('fl_dry'), 1), ('bubbles_burst', e('fl_dry', 0.3), -8),
        # 1948
        ('sponge_squeeze', S0['sponge'] - 0.15, -2), ('wind_gust', e('sp_gone'), -9), ('mud_squelch', e('sp_clay'), -5), ('teleport_pop', e('sp_sp'), -6), ('sponge_squeeze', e('sp_sp', 0.1), -6), ('switch_clunk', e('sp_pump', -0.05), -3), ('drill_thump', e('sp_pump', 0.1), -10), ('water_gush', e('sp_wat'), -9), ('sponge_squeeze', e('sp_sq'), 1), ('rope_creak', e('sp_sq', 0.3), -6),
        # Ангел
        ('silk_swish', S0['angel'] - 0.15, -1), ('mariachi_sting', S0['angel'] + 0.15, -4), ('shimmer', e('an_ang'), -7), ('pile_driver', e('an_pile', -0.05), -4), ('collapse_rumble', e('an_down'), -4), ('brick_trowel', e('an_add'), -5), ('marching_boots', e('an_add', 0.4), -9), ('trumpet_sting', e('an_step'), -10), ('crowd_cheer', e('an_step', 0.1), -13),
        # 1978
        ('paper_whoosh', S0['cable'] - 0.15, 0), ('church_bell_toll', e('cb_mem'), -9), ('shovel_dig', e('cb_dig'), -1), ('shovel_dig', e('cb_dig', 0.9), -4), ('rope_creak', e('cb_cab'), -8), ('sword_clash', e('cb_hit'), -1), ('gong_hit', e('cb_hit', 0.08), -9), ('organ_sting', e('cb_st'), -8), ('collapse_rumble', e('cb_un'), -4), ('conch_shell', e('cb_tem', -0.05), 0), ('shimmer', e('cb_tem', 0.1), -7),
        # ответ
        ('straw_slurp', S0['answer'] - 0.15, -4), ('dive_splash', e('an_in'), -8), ('bubbles_burst', e('an_self'), -7), ('straw_slurp', e('answer', -0.35), 1), ('medal_fanfare', e('answer', 0.2), -10), ('fireworks', e('answer', 0.25), -10), ('stamp_thud', e('an_50'), -4), ('conch_shell', e('an_yr'), -10),
        # соседи
        ('bubbles_burst', S0['button'] - 0.12, 0), ('phone_ping', e('bt_send'), -10), ('ceiling_leak', e('bt_fl'), 1), ('teleport_pop', e('bt_nei', 0.05), -6), ('shimmer', e('portal'), -20), ('teleport_pop', e('wm_card'), -13), ('whip_whoosh', e('endcard', 0.02), -12), ('teleport_pop', e('endcard', 0.08), -7), ('mariachi_sting', e('bt_wink', -0.05), -15),
    ]
    sfx += [('water_gush', S0['flood'] - 0.15, -3), ('brick_trowel', e('sg_down', 0.5), -6), ('gate_creak', e('an_down', 0.2), -9)]
    beds = [('city_loop', 0, S0['tunnel']), ('underwater_ve_loop', S0['tunnel'], S1['tunnel']), ('canoe_market_loop', S0['lake'], S1['lake']), ('polesie_birds_loop', S0['lake'], S1['lake']), ('city_fire_loop', S0['siege'], E['sg_cat'] + 0.4), ('construction_loop', E['sg_cat'], S1['siege']), ('canal_lap_loop', S0['siege'], S1['siege']),
            ('storm_rain_loop', S0['flood'], S1['flood']), ('canal_lap_loop', S0['flood'], S1['flood']), ('city_loop', S0['sponge'], S1['sponge']), ('cave_drip_loop', S0['sponge'], S1['sponge']), ('city_loop', S0['angel'], S1['angel']), ('night_city_loop', S0['cable'], S1['cable']), ('crickets_loop', S0['cable'], S1['cable']),
            ('city_loop', S0['answer'], S1['answer']), ('cave_drip_loop', S0['button'], DUR), ('night_city_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_mexico', music_duck=[(S0['siege'], E['sg_cat'], -8), (S0['flood'], E['fl_dec'], -6)])
