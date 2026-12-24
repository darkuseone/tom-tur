"""Звук выпуска 052 — Якутск. Подпись — варган (хомус): первый звук, вопросы и раскрытия; шаги домов в валенках; кирка по льду.
Музыка — music_yakutsk. После «отмотаем!» ничего не звучит."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    lvl = lambda t: [('teleport_pop', t, -9), ('tiny_tuk', t + 0.12, -8)]
    sfx = [
        # хук: глобус, дом приседает на ножках, комментарий, метка, побежали, часы
        ('time_zoom', 0.0, -7), ('vargan_sting', 0.05, -5), ('spring_boing', e('hk_leg'), -7), ('felt_steps', e('hk_leg', 0.05), -5), ('phone_ping', e('hk_ask'), -8), ('teleport_pop', e('hk_ask', 0.05), -10),
        ('stamp_thud', e('hk_yak'), -9), ('felt_steps', e('hk_run'), -2), ('spring_boing', e('hk_run', 0.5), -10), ('watch_click', e('hk_watch', -0.05), -4),
        # отмотка: лёд лопнул звездой
        ('ice_shatter', S0['tunnel'] - 0.12, -3), ('spin_whoosh', S0['tunnel'] + 0.05, -4), ('rewind', S0['tunnel'] + 0.3, -12), ('freeze_crackle', S0['tunnel'] + 0.5, -10), ('vargan_sting', S1['tunnel'] - 0.2, -8),
        # острог 1643
        ('freeze_crackle', S0['ostrog'] - 0.15, -6), ('dog_bark', S0['ostrog'] + 0.6, -16), ('hammer_stakes', e('os_fort'), -8), ('furnace_door', e('os_oven', -0.05), -5), ('oven_fire_loop', e('os_oven', 0.2), -16), ('mud_squelch', e('os_melt'), -4), ('cave_drip_loop', e('os_melt', 0.1), -16),
        ('rope_creak', e('os_tilt', -0.05), -3), ('collapse_rumble', e('os_tilt', 0.1), -14), *lvl(e('os_tilt', 0.05)), ('vargan_sting', e('os_ok'), -9),
        # колодец 1828
        ('dust_whoosh', S0['well'] - 0.15, -4), ('shovel_dig', S0['well'] + 0.1, -6), ('coins_pouch', e('wl_man'), -7), ('shovel_dig', e('wl_dig'), -4), ('shovel_dig', e('wl_dig', 0.45), -6), ('ice_pick', e('wl_pick'), -6), ('ice_pick', e('wl_hard'), -4), ('freeze_crackle', e('wl_hard', 0.1), -10), ('ice_pick', e('wl_st'), 0), ('metal_sign_clank', e('wl_st', 0.03), -8),
        # шахта 1837
        ('wind_gust', S0['shaft'] - 0.2, -4), ('rope_creak', S0['shaft'] + 0.2, -6), ('score_flip', e('sh_yr'), -6), ('score_flip', e('sh_yr', 0.45), -9), ('stamp_thud', e('sh_116'), -5), ('metronome_tick', e('sh_116', 0.2), -10), ('escalator_rise', e('sh_sky', -0.1), -8), ('boomerang_whir', e('sh_dn', -0.05), -8), ('spin_whoosh', e('sh_dn'), -8),
        ('wood_bonk', e('sh_no'), -3), ('vargan_sting', e('sh_no', 0.1), -5),
        # мороз 1891
        ('blinds_drop', S0['frost'] - 0.15, -12), ('shimmer', S0['frost'] + 0.1, -10), ('shiver_brr', e('fr_cold'), -4), ('freeze_crackle', e('fr_64', -0.05), -3), ('stamp_thud', e('fr_64'), -7), ('goblet_clink', e('fr_must'), -8), ('glass_tap_ring', e('fr_ring'), -3), ('glass_tap_ring', e('fr_ring', 0.25), -6), ('vargan_sting', e('fr_no'), -7), ('teleport_pop', e('fr_fr'), -7), ('poof_cloth', e('fr_fr', 0.05), -10),
        # электростанция 1937
        ('furnace_door', S0['station'] - 0.15, -2), ('switch_clunk', e('st_pow'), -5), ('arc_buzz', e('st_pow', 0.05), -12), ('radiator_hiss', e('st_hot'), -6), ('chain_clank', e('st_put', -0.1), -5), ('weight_slam', e('st_put', 0.35), -7), ('fryer_sizzle', e('st_ice'), -6), *lvl(e('st_ice', 0.1)), ('mud_squelch', e('st_mush'), 0), ('steam_whistle', e('st_mush', 0.15), -14),
        # ответ: сваи, мороз под полом, замёрзло, держит
        ('pile_driver', S0['answer'] - 0.12, -1), ('pile_driver', e('an_up', -0.05), -4), ('teleport_pop', e('an_up'), -8), ('wind_gust', e('an_wind', -0.05), -2), ('freeze_crackle', e('an_froz', -0.05), -3), ('vargan_sting', e('answer'), -3), ('medal_fanfare', e('answer', 0.05), -14), ('stamp_thud', e('an_hold'), -6), *lvl(e('an_hold', 0.05)),
        # мамонт
        ('ice_shatter', S0['mammoth'] - 0.12, -4), ('elephants', e('mm_mam', -0.05), -9), ('stamp_thud', e('mm_ten'), -7), ('ice_pick', e('mm_ten', 0.4), -12), ('teleport_pop', e('mm_me'), -10), ('fridge_door', e('mm_me', 0.05), 0), ('moz_whine', e('mm_sos', 0.1), -14), ('table_crash', e('mm_sos'), -14), ('piano_sting', e('mm_no'), -8), ('ink_splat', e('mm_no', 0.05), -10),
        # кнопка
        ('fridge_door', S0['button'] - 0.12, 0), ('phone_ping', e('bt_send'), -9), ('shiver_brr', e('bt_five'), -5), ('teleport_pop', e('bt_five', 0.03), -10), ('shimmer', e('portal'), -20), ('teleport_pop', e('wm_card'), -13), ('whip_whoosh', e('endcard', 0.02), -12), ('teleport_pop', e('endcard', 0.08), -7), ('vargan_sting', e('bt_wink', -0.1), -12), ('spring_boing', e('bt_wink'), -12),
    ]
    beds = [('winter_street_loop', 0, S0['tunnel']), ('blizzard_loop', S0['tunnel'], S1['tunnel']), ('campfire_loop', S0['ostrog'], S1['ostrog']), ('steppe_wind_loop', S0['ostrog'], S1['ostrog']), ('street_1770_loop', S0['well'], S1['well']),
            ('cave_drip_loop', S0['shaft'], S1['shaft']), ('blizzard_loop', S0['frost'], S1['frost']), ('construction_loop', S0['station'], S1['station']), ('oven_fire_loop', S0['station'], S1['station']), ('winter_street_loop', S0['answer'], S1['answer']),
            ('cave_drip_loop', S0['mammoth'], S1['mammoth']), ('winter_street_loop', S0['button'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_yakutsk', music_duck=[])
