"""Звук выпуска 048 — Новые Анены: подпись — молдавский най (первый звук и «Пиши»), цимбалы — на вопросах
(«шахматы на гербе?», «так при чём шахматы?», «твоего города?»), скрипка-лэутар — на раскрытиях («ни при чём», «клетки — песчинки»,
«Старые Анены»). Сквозной звук — щит-улика: стук шахматной фигуры + «тук» на каждой клетке 1/7…7/7.
Музыка — music_anenii (най, цимбалы, скрипка, аккордеон). Тяжёлая эпоха (1944, плацдарм) — музыка приглушена.
Одна концовка: после «отмотаем!» ничего не звучит."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    clue = lambda k, d=0.0: [('chess_clack', e(k, d), -4), ('tiny_tuk', e(k, d + 0.12), -8)]
    sfx = [
        # хук: най, наезд глобуса на Молдову, карта, щит встаёт, булавки, лупа, фигуры падают, штамп «НИ ПРИ ЧЁМ», нырок, часы
        ('nai_sting', 0.0, -6), ('time_zoom', 0.1, -8), ('paper_whoosh', 0.85, -8), ('chess_clack', e('hk_shield'), -4), ('cimbalom_sting', e('hk_shield', 0.3), -10),
        ('teleport_pop', e('hk_pin'), -8), ('tiny_tuk', e('hk_pin', 0.2), -10), ('glass_tap_ring', e('hk_lens'), -10), ('whip_whoosh', e('hk_lens', -0.1), -12),
        ('chess_clack', e('hk_no'), -6), ('chess_clack', e('hk_no', 0.18), -8), ('wood_bonk', e('hk_no', 0.35), -12), ('lautar_violin_sting', e('hk_no', 0.05), -10),
        ('stamp_thud', e('hk_stamp'), -4), ('whip_whoosh', e('hk_dive', -0.1), -10), ('watch_click', e('hk_watch', -0.15), -6), ('glass_tap_ring', e('hk_watch', 0.1), -12),
        # отмотка: шахматный колодец крутится назад, годы летят, конь прыгает в камеру, вспышка
        ('spin_whoosh', S0['tunnel'] + 0.05, -3), ('rewind', S0['tunnel'] + 0.3, -14), ('clockwork_gears', S0['tunnel'] + 0.2, -14),
        ('vortex_suck', S0['tunnel'] + 0.7, -10), ('horse_neigh', S1['tunnel'] - 0.5, -12), ('shimmer', S1['tunnel'] - 0.2, -8),
        # 1709: карта, календарь, бой без крови (пушки в дыму), флаг падает, носилки, карета едет к Бендерам, османы, улика 1/7
        ('paper_whoosh', S0['poltava'] + 0.05, -10), ('tiny_tuk', e('pl_cal'), -8), ('cannon_boom', e('pl_battle', 0.1), -14), ('cannon_boom', e('pl_battle', 0.5), -16),
        ('cloth_rip', e('pl_flag'), -12), ('marching_boots', e('pl_king', -0.1), -14), ('horses_gallop', e('pl_run'), -14), ('pencil_scribble', e('pl_run', 0.1), -10),
        ('teleport_pop', e('pl_here'), -8), *clue('pl_here', 0.1),
        # 1709–1713: конь-переход, закат в лагере, календарь листается, табличка, указатель «20 км», улика 2/7
        ('whip_whoosh', S0['varnita'] - 0.15, -10), ('chess_clack', S0['varnita'] + 0.05, -6), ('paper_whoosh', e('vr_cal'), -10), ('paper_whoosh', e('vr_cal', 0.4), -14),
        ('wood_bonk', e('vr_name'), -10), ('metal_sign_clank', e('vr_km'), -12), ('teleport_pop', e('vr_here'), -10), *clue('vr_here', 0.1),
        # 1713: доска наклоняется, ночь, «калабалик», штурм за окном, легенда, ферзь ходит, пуля сбивает коня, улика 3/7
        ('table_crash', S0['kalabalik'] - 0.1, -12), ('tiny_tuk', e('kb_word'), -8), ('war_horn', e('kb_storm', -0.1), -16), ('musket_volley', e('kb_storm', 0.3), -18),
        ('gate_creak', e('kb_king'), -14), ('scroll_unroll', e('kb_legend'), -8), ('chess_clack', e('kb_chess'), -4), ('chess_clack', e('kb_chess', 0.5), -8),
        ('whip_whoosh', e('kb_bullet', -0.08), -10), ('wood_bonk', e('kb_bullet'), -6), *clue('kb_bullet', 0.3),
        # 1889: ладья едет, лето, портрет Карла перечёркнут, календарь +176, телега приезжает, дома встают, улика 4/7
        ('stone_saw', S0['colony'] - 0.15, -14), ('chess_clack', S0['colony'] + 0.05, -6), ('tiny_tuk', e('cl_card'), -8), ('pencil_scribble', e('cl_cross'), -6),
        ('paper_whoosh', e('cl_cross', 0.4), -12), ('paper_whoosh', e('cl_cal'), -10), ('stamp_thud', e('cl_cal', 0.4), -10), ('cart_cobbles', e('cl_come', -0.2), -12),
        ('horse_neigh', e('cl_come', 0.3), -16), ('hammer_stakes', e('cl_build'), -10), ('brick_trowel', e('cl_build', 0.5), -12), ('teleport_pop', e('cl_land'), -10), *clue('cl_land', 0.1),
        # 1940: доска складывается, осенний ветер, календарь, договор, два штампа, телеги уезжают, ставни, счётчик 120, улика 5/7
        ('wood_bonk', S0['exodus'] - 0.1, -8), ('wind_gust', S0['exodus'] + 0.1, -10), ('tiny_tuk', e('ex_cal'), -8), ('paper_whoosh', e('ex_doc'), -8),
        ('stamp_thud', e('ex_st1'), -6), ('stamp_thud', e('ex_st2'), -6), ('cart_cobbles', e('ex_go'), -10), ('dog_bark', e('ex_go', 0.8), -18),
        ('wooden_bar_drop', e('ex_num', -0.1), -10), ('hammer_stakes', e('ex_num', 0.25), -12), ('metronome_tick', e('ex_num', 0.1), -12), *clue('ex_end', 0.1),
        # 1944: рулон карты разворачивается, календарь, стрелки через Днестр, «20 км», плацдарм темнеет, счётчик, мемориал, улика 6/7
        ('scroll_unroll', S0['serpeni'] - 0.1, -6), ('tiny_tuk', e('sp_cal'), -8), ('pencil_scribble', e('sp_river'), -8), ('rope_creak', e('sp_river', 0.3), -14),
        ('teleport_pop', e('sp_near'), -10), ('drum_march', e('sp_dead'), -16), ('metronome_tick', e('sp_num', 0.2), -12), ('church_bell_toll', e('sp_mem'), -12),
        ('fire_flare', e('sp_mem', 0.3), -16), *clue('sp_end', 0.4),
        # 1929–2026: ирис-переход, колокол кирхи, «ВЫЖИЛА», кинолента проезжает, проектор, вечерняя толпа, рольставня, касса, улика 7/7
        ('camera_shutter', S0['kino'] - 0.05, -8), ('church_bell_toll', e('kn_kirche', 0.1), -14), ('stamp_thud', e('kn_survive', 0.15), -8),
        ('spin_whoosh', e('kn_kino', -0.15), -12), ('switch_clunk', e('kn_kino', 0.1), -10), ('bulbs_chain_on', e('kn_kino', 0.2), -10), ('crowd_cheer', e('kn_now', -0.2), -20), ('tiny_tuk', e('kn_now'), -10),
        ('blinds_drop', e('kn_shop', -0.25), -6), ('car_lock_beep', e('kn_shop', 0.3), -16), ('reception_bell', e('kn_shop', 0.5), -14), *clue('kn_end', 0.05),
        # ответ: рольставня, «так при чём шахматы?», король падает, лупа, клетки сыплются песком, словарь, «ГЕРБ 2005», сплит, «рядом», 1926, переименование
        ('blinds_drop', S0['answer'] - 0.12, -8), ('cimbalom_sting', e('an_q', -0.05), -8), ('chess_clack', e('an_q', 0.1), -6), ('wood_bonk', e('an_q', 0.5), -12),
        ('glass_tap_ring', e('an_lens'), -10), ('lautar_violin_sting', e('answer', 0.05), -8), ('sand_pour', e('an_sand'), -4), ('sand_pour', e('an_sand', 0.9), -10),
        ('paper_whoosh', e('an_word'), -10), ('stamp_thud', e('an_sandE'), -6), ('cloth_rip', e('an_split', -0.05), -6), ('tiny_tuk', e('an_near'), -8),
        ('teleport_pop', e('an_old'), -10), ('paper_whoosh', e('an_1926'), -10), ('tiny_tuk', e('an_1926', 0.3), -8),
        ('pencil_scribble', e('an_rename'), -6), ('stamp_thud', e('an_rename', 0.25), -6), ('lautar_violin_sting', e('an_rename', 0.3), -10),
        # кнопка: кадр осыпается песком, сегодняшние Анены, пустые щиты «?», ПОДПИШИСЬ + най
        ('sand_pour', S0['button'] - 0.1, -8), ('wind_gust', S0['button'] + 0.2, -16), ('cimbalom_sting', e('bt_you', -0.05), -10), ('teleport_pop', e('bt_you', 0.1), -10),
        ('tiny_tuk', e('bt_you', 0.25), -10), ('shimmer', e('portal'), -16),
        ('whip_whoosh', e('endcard', 0.02), -10), ('teleport_pop', e('endcard'), -4), ('nai_sting', e('endcard', 0.05), -6),
    ]
    beds = [('old_square_loop', 0, S0['tunnel']), ('steppe_wind_loop', 0, 0.9), ('museum_night_loop', S0['tunnel'], S1['tunnel']),
            ('museum_day_loop', S0['poltava'], S1['poltava']), ('steppe_wind_loop', S0['poltava'], S1['poltava']),
            ('campfire_loop', S0['varnita'], S1['varnita']), ('steppe_wind_loop', S0['varnita'], S1['varnita']),
            ('museum_night_loop', S0['kalabalik'], S1['kalabalik']), ('city_fire_loop', S0['kalabalik'], S1['kalabalik']),
            ('bush_morning_loop', S0['colony'], S1['colony']), ('polesie_birds_loop', S0['colony'], S1['colony']), ('construction_loop', E['cl_build'], S1['colony']),
            ('steppe_wind_loop', S0['exodus'], S1['exodus']), ('old_square_loop', S0['exodus'], S1['exodus']),
            ('bunker_hum_loop', S0['serpeni'], S1['serpeni']), ('occupation_night_loop', S0['serpeni'], S1['serpeni']),
            ('old_square_loop', S0['kino'], S1['kino']), ('bush_morning_loop', S0['kino'], E['kn_kino']), ('projector_loop', E['kn_kino'], E['kn_shop']),
            ('crickets_loop', E['kn_kino'], E['kn_shop']), ('city_loop', E['kn_shop'], S1['kino']),
            ('museum_day_loop', S0['answer'], S1['answer']), ('bush_morning_loop', E['an_split'], S1['answer']),
            ('city_loop', S0['button'], DUR), ('polesie_birds_loop', S0['button'], E['endcard'])]
    return dict(sfx=sfx, beds=beds, music='music_anenii', music_duck=[(S0['serpeni'], S1['serpeni'], -6)])
