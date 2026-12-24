"""Звук выпуска 056 — Новосибирск. Подпись — треск скорлупы (яйцо у Тома) и баян; ящики заколачивают и вскрывают.
Музыка — music_novosib, приглушена в пожар и на перроне 1941-го. После «отмотаем!» ничего не звучит."""


def sound(T):
    E, S0, S1, DUR = T.EV, T.S0, T.S1, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: наезд, скорлупа вместо купола, ящики
        ('time_zoom', 0.0, -7), ('teleport_pop', e('hk_roof'), -9), ('metal_sign_clank', e('hk_thin'), -9), ('egg_crack', e('hk_egg'), 2), ('bayan_sting', e('hk_egg', 0.05), -10), ('egg_crack', e('hk_under'), 1), ('crate_pry_open', e('hk_hid'), 0), ('shimmer', e('hk_tre'), -7), ('piano_sting', e('hk_guess'), -11), ('watch_click', e('hk_watch', -0.05), -4),
        # отмотка по рельсам
        ('egg_crack', S0['tunnel'] - 0.15, 4), ('spin_whoosh', S0['tunnel'] + 0.03, -3), ('rewind', S0['tunnel'] + 0.3, -12), ('train_rush', S0['tunnel'] + 0.2, -8),
        # 1893
        ('wind_gust', S0['les'] - 0.15, 0), ('axe_chop', e('le_les', -0.6), -8), ('axe_chop', e('le_les'), -6), ('steam_whistle', e('le_train'), -9), ('rivets_steel', e('le_most'), -5), ('hammer_stakes', e('le_most', 0.3), -8), ('gulp_swallow', e('le_ob'), -10), ('train_steam_depart', e('le_rab', -0.3), -6), ('crowd_cheer', e('le_rab', 0.2), -12),
        # 1909
        ('wooden_bar_drop', S0['pozhar'] - 0.12, 0), ('wood_bonk', e('po_wood'), -6), ('alarm_bell_fast', e('po_so'), -5), ('fire_flare', e('po_year', 0.1), -2), ('fire_flare', e('po_burn'), 0), ('fire_hose_spray', e('po_burn', 0.4), -7), ('score_flip', e('po_n', -0.4), -6), ('collapse_rumble', e('po_n'), -6), ('stamp_thud', e('po_n', 0.35), -6),
        # два берега
        ('dive_splash', S0['bereg'] - 0.15, 0), ('clock_tick_heavy', e('be_left'), -4), ('score_flip', e('be_hour'), -6), ('clock_tick_heavy', e('be_right'), -4), ('ferry_horn', e('be_right', 0.2), -17), ('oars_row', e('be_swim', -0.05), 0), ('dive_splash', e('be_swim', 0.35), -9), ('shimmer', e('be_young'), -8), ('bayan_sting', e('be_young', 0.05), -11),
        # купол
        ('scroll_unroll', S0['kupol'] - 0.12, 0), ('brick_trowel', e('ku_build'), -5), ('horse_neigh', e('ku_tea', -0.6), -10), ('rope_creak', e('ku_tea'), -5), ('jack_ratchet', e('ku_60', -0.1), -7), ('stamp_thud', e('ku_60', 0.2), -5), ('scroll_unroll', e('ku_thick'), -5), ('concrete_crunch', e('ku_thick', 0.2), -8), ('teleport_pop', e('ku_paw'), -5), ('wood_bonk', e('ku_paw', 0.1), -8),
        # яйцо
        ('poof_cloth', S0['yayco'] - 0.12, 2), ('jack_ratchet', e('ya_blow'), -6), ('spring_boing', e('ya_size', -0.1), -6), ('scroll_unroll', e('ya_shell'), -6), ('egg_crack', e('ya_shell', 0.25), 1), ('stamp_thud', e('ya_x3'), -3), ('bayan_sting', e('ya_x3', 0.08), -10), ('camera_shutter', e('ya_x3', 0.5), -8), ('felt_steps', e('ya_tip'), -6), ('felt_steps', e('ya_toe'), -8), ('goblet_clink', e('ya_toe', 0.25), -13),
        # 1941
        ('palace_gate_slam', S0['poezd'] - 0.12, -2), ('piano_sting', e('pz_no'), -9), ('air_raid_siren', e('pz_war'), -9), ('score_flip', e('pz_41'), -6), ('steam_whistle', e('pz_train', -0.3), -7), ('train_steam_depart', e('pz_train', 0.1), -4), ('boxcar_door_slide', e('pz_box', -0.2), -4), ('wood_bonk', e('pz_box', 0.2), -5),
        # караул
        ('crate_nails', S0['dozor'] - 0.3, 1), ('shiver_brr', e('dz_5', 0.1), -6), ('freeze_crackle', e('dz_5'), -5), ('lantern_whoosh', e('dz_me'), -7), ('wood_bonk', e('dz_box'), -7), ('felt_steps', e('dz_boots'), -3), ('teleport_pop', e('dz_guess', 0.05), -8), ('teleport_pop', e('dz_guess', 0.25), -7), ('teleport_pop', e('dz_guess', 0.45), -6), ('crate_pry_open', e('dz_in', -0.1), -4),
        # ответ
        ('paper_whoosh', S0['answer'] - 0.1, 0), ('crate_pry_open', e('an_was', -0.1), 3), ('wood_bonk', e('an_was', 0.35), -4), ('medal_fanfare', e('answer'), -6), ('bayan_sting', e('answer', 0.05), -7), ('egg_crack', e('answer', 0.3), -2), ('stamp_thud', e('an_rep'), -4), ('stamp_thud', e('an_sur'), -4), ('stamp_thud', e('an_vas'), -4), ('stamp_thud', e('an_vas', 0.2), -6), ('score_flip', e('an_n'), -5), ('hall_applause', e('an_n', 0.1), -7),
        # 1945
        ('silk_swish', S0['teatr'] - 0.15, 1), ('score_flip', e('te_3'), -6), ('fireworks', e('te_win'), -4), ('crowd_cheer', e('te_win', 0.1), -9), ('orchestra_hit', e('te_tea'), -11), ('gate_creak', e('te_open', -0.1), -5), ('egg_crack', e('te_open', 0.1), 3), ('chick_peep', e('te_open', 0.3), -3), ('fireworks_far', e('te_open', 0.2), -6),
        # ложа с медведями
        ('sleigh_bells', S0['button'] - 0.1, -3), ('phone_ping', e('bt_send'), -10), ('chick_peep', e('bt_sib'), -9), ('big_cat_roar', e('bt_bear', -0.15), -15), ('teleport_pop', e('bt_bear'), -6), ('hall_applause', e('bt_bear', 0.15), -6), ('shimmer', e('portal'), -20), ('teleport_pop', e('wm_card'), -13), ('whip_whoosh', e('endcard', 0.02), -12), ('teleport_pop', e('endcard', 0.08), -7), ('bayan_sting', e('bt_wink', -0.05), -16),
    ]
    beds = [('winter_street_loop', 0, S0['tunnel']), ('steppe_wind_loop', S0['tunnel'], S1['tunnel']), ('forest_loop', S0['les'], S1['les']), ('city_fire_loop', S0['pozhar'], S1['pozhar']), ('gulls_river_loop', S0['bereg'], S1['bereg']), ('construction_loop', S0['kupol'], S1['kupol']), ('polesie_birds_loop', S0['yayco'], S1['yayco']),
            ('storm_rain_loop', S0['poezd'], E['pz_41']), ('rail_station_night_loop', S0['poezd'], S1['poezd']), ('cold_hall_loop', S0['dozor'], S1['dozor']), ('museum_day_loop', S0['answer'], S1['answer']), ('night_city_loop', S0['teatr'], S1['teatr']), ('concert_hall_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_novosib', music_duck=[(E['po_year'], S1['pozhar'], -6), (S0['poezd'], S1['poezd'], -7)])
