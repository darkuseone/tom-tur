"""Звук выпуска 055 — Прага. Подпись — цимбалы (каждая табличка «ОКНО №») и крик падающего чиновника; в 1989-м всё забирают себе ключи.
Музыка — music_praga, приглушена в войну и в танки. После «отмотаем!» ничего не звучит."""


def sound(T):
    E, S0, S1, DUR = T.EV, T.S0, T.S1, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: наезд, ставни, три полёта в сено, корона
        ('time_zoom', 0.0, -7), ('teleport_pop', e('hk_city'), -9), ('shutters_open', 0.75, -5), ('man_fall_yell', 0.85, -8), ('cimbalom_sting', e('hk_tri', -0.05), -9), ('hay_thud', 1.47, -5), ('man_fall_yell', e('hk_thr'), -9), ('hay_thud', e('hk_thr', 0.62), -5), ('man_fall_yell', e('hk_win', 0.1), -8), ('hay_thud', e('hk_win', 0.72), -4), ('shimmer', e('hk_tit'), -7), ('piano_sting', e('hk_guess'), -11), ('watch_click', e('hk_watch', -0.05), -4),
        # падение мимо окон
        ('wind_gust', S0['tunnel'] - 0.15, -2), ('spin_whoosh', S0['tunnel'] + 0.03, -3), ('rewind', S0['tunnel'] + 0.3, -12), ('man_fall_yell', S0['tunnel'] + 0.25, -13), ('shutters_open', S0['tunnel'] + 0.8, -10),
        # 1419
        ('shutters_open', S0['hus'] - 0.12, 0), ('church_bell_toll', e('hu_hall'), -10), ('gate_creak', e('hu_win'), -9), ('whip_whoosh', e('hu_stone'), -4), ('rock_knock', e('hu_hit'), 1), ('crowd_cheer', e('hu_council'), -12), ('man_fall_yell', e('hu_throw', -0.1), -5), ('man_fall_yell', e('hu_throw', 0.35), -8), ('paper_whoosh', e('hu_throw'), -7), ('cimbalom_sting', e('hu_throw', 0.1), -8),
        # 1483
        ('clockwork_gears', S0['rat'] - 0.15, -1), ('westminster_chime', S0['rat'] + 0.2, -16), ('score_flip', e('ra_yrs'), -5), ('shutters_open', e('ra_again', -0.05), -6), ('man_fall_yell', e('ra_again', 0.05), -6), ('cimbalom_sting', e('ra_again', 0.1), -9), ('felt_steps', e('ra_walk'), -7), ('poof_cloth', e('ra_pod', -0.2), -2), ('teleport_pop', e('ra_pod'), -8),
        # 1618
        ('silk_swish', S0['zam'] - 0.15, 1), ('poof_cloth', e('za_not'), -6), ('marching_boots', e('za_prot', -0.1), -5), ('table_crash', e('za_prot', 0.2), -10), ('man_fall_yell', e('za_out', 0.1), -4), ('cimbalom_sting', e('za_out', 0.05), -9), ('stamp_thud', e('za_two'), -4), ('man_fall_yell', e('za_two', 0.28), -6), ('trumpet_sting', e('za_emp'), -13), ('man_fall_yell', e('za_scr', 0.1), -3), ('pencil_scribble', e('za_scr'), -6), ('whip_whoosh', e('za_scr', 0.3), -8),
        # ров
        ('wind_gust', S0['kucha'] - 0.15, 0), ('mud_squelch', S0['kucha'] + 0.5, -3), ('mud_squelch', S0['kucha'] + 0.78, -4), ('mud_squelch', S0['kucha'] + 1.06, -2), ('jack_ratchet', e('ku_m', -0.2), -6), ('stamp_thud', e('ku_m', 0.25), -4), ('crowd_cheer', e('ku_live'), -9), ('teleport_pop', e('ku_live', 0.12), -9), ('silk_swish', e('ku_say'), -8), ('angel_choir', e('ku_ang', -1.2), -3), ('shimmer', e('ku_ang'), -10), ('mud_squelch', e('ku_oth'), -2), ('dragonfly_buzz', e('ku_heap'), -3), ('mud_squelch', e('ku_fly'), -4),
        # война
        ('pillow_burst', S0['voina'] - 0.12, 2), ('piano_sting', e('vo_no'), -8), ('shutters_open', e('vo_win'), -8), ('fire_flare', e('vo_war', -0.2), -2), ('war_horn', e('vo_war'), -8), ('score_flip', e('vo_30'), -7), ('drum_march', e('vo_30', 0.1), -7), ('church_bell_toll', e('vo_dead'), -2),
        # 1968
        ('metal_sign_clank', S0['tank'] - 0.12, -1), ('chain_clank', e('ta_tank'), -5), ('rope_creak', e('ta_ppl'), -6), ('jack_ratchet', e('ta_off'), -8), ('metal_sign_clank', e('ta_off', 0.3), -3), ('metal_sign_clank', e('ta_tab', 0.1), -5), ('paper_whoosh', e('ta_tab'), -9), ('metal_sign_clank', e('ta_lost'), -4), ('trumpet_sting', e('ta_lost', 0.15), -10),
        # 1989
        ('safe_wheel_spin', S0['kluch'] - 0.15, -2), ('crowd_cheer', e('kl_sq'), -9), ('keys_jingle', e('kl_ring'), 0), ('keys_jingle', e('kl_key', 0.2), -3), ('stamp_thud', e('kl_home'), -5), ('crowd_cheer', e('kl_home', 0.15), -8), ('shutters_open', e('kl_go', 0.1), -5), ('gate_creak', e('kl_go', -0.05), -5), ('felt_steps', e('kl_go', 0.5), -7), ('boxcar_door_slide', e('kl_door', 0.1), -9), ('teleport_pop', e('kl_door'), -6),
        # титул
        ('gate_creak', S0['answer'] - 0.15, 0), ('piano_sting', e('an_who'), -11), ('goblet_clink', e('an_emp'), -7), ('shimmer', e('an_tit'), -7), ('scroll_unroll', e('an_name'), -2), ('medal_fanfare', e('an_name', 0.1), -9), ('pencil_scribble', e('an_mean'), -7), ('stamp_thud', e('answer'), -2), ('crowd_cheer', e('answer', 0.15), -9), ('cimbalom_sting', e('answer', 0.1), -6),
        # крыши
        ('scroll_unroll', S0['button'] - 0.12, 0), ('phone_ping', e('bt_send'), -10), ('spring_boing', e('bt_fall'), -5), ('man_fall_yell', e('bt_fall', 0.05), -14), ('poof_cloth', e('bt_up', -0.05), 1), ('spring_boing', e('bt_up'), -4), ('crowd_cheer', e('bt_high'), -11), ('poof_cloth', e('endcard', 0.15), -5), ('shimmer', e('portal'), -20), ('teleport_pop', e('wm_card'), -13), ('whip_whoosh', e('endcard', 0.02), -12), ('teleport_pop', e('endcard', 0.08), -7), ('cimbalom_sting', e('bt_wink', -0.05), -15),
    ]
    beds = [('old_square_loop', 0, S0['tunnel']), ('steppe_wind_loop', S0['tunnel'], S1['tunnel']), ('torch_crowd_loop', S0['hus'], S1['hus']), ('old_square_loop', S0['rat'], S1['rat']), ('campfire_loop', S0['zam'], S1['zam']), ('polesie_birds_loop', S0['kucha'], S1['kucha']), ('city_fire_loop', S0['voina'], S1['voina']), ('steppe_wind_loop', S0['voina'], S1['voina']),
            ('tank_rumble_loop', S0['tank'], S1['tank']), ('night_city_loop', S0['kluch'], S1['kluch']), ('keys_square_loop', E['kl_ring'], E['kl_go'] + 0.4), ('palace_court_loop', S0['answer'], S1['answer']), ('city_loop', S0['button'], DUR), ('polesie_birds_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_praga', music_duck=[(S0['voina'], S1['voina'], -8), (S0['tank'], E['ta_tab'], -5)])
