"""Звук выпуска 047 — Ереван: подпись — дудук (первый звук и «Пиши»), канон — на вопросах («надолго ли», «так старше ли?»),
дхол — на раскрытиях (подпись царя, «2750», «по документам»). Сквозной звук — «чек»: резец по камню + принтер чека
(хук, Эребуни, землетрясение, ответ). Музыка — music_yerevan (дудук, зурна, дхол, канон). Тяжёлая эпоха (1679) — музыка приглушена.
Одна концовка: после «отмотаем!» ничего не звучит."""


def sound(T):
    E, S0, S1, LS, DUR = T.EV, T.S0, T.S1, T.LS, T.DUR
    e = lambda k, d=0.0: E[k] + d
    kings = [('tiny_tuk', e('an_kings', i * 0.13), -10) for i in range(7)]
    sfx = [
        # хук: дудук, наезд глобуса на Рим, бумажная карта, календарь 753, пунктир и кораблик, булавка Ереван, крепость, сплит, камень-чек
        ('duduk_sting', 0.0, -6), ('time_zoom', 0.1, -8), ('paper_whoosh', 0.85, -8), ('teleport_pop', e('hk_rome'), -8), ('tiny_tuk', e('hk_rome', 0.2), -8),
        ('pencil_scribble', e('hk_fly'), -8), ('sail_flap', e('hk_fly', 0.3), -16), ('whip_whoosh', e('hk_yer', -0.2), -10), ('stamp_thud', e('hk_yer'), -8),
        ('shimmer', e('hk_yer', 0.3), -12), ('cloth_rip', e('hk_check', -0.05), -8), ('metronome_tick', e('hk_check', 0.15), -10),
        ('chisel_strike', e('hk_stone'), -6), ('rock_knock', e('hk_stone', 0.15), -10), ('receipt_print', e('hk_stone', 0.3), -10),
        ('whip_whoosh', e('hk_dive', -0.1), -10), ('watch_click', e('hk_watch', -0.15), -6), ('glass_tap_ring', e('hk_watch', 0.1), -10),
        # отмотка: каменные кольца с клинописью крутятся назад, годы летят, резец врезается, вспышка
        ('spin_whoosh', S0['tunnel'] + 0.05, -3), ('stone_saw', S0['tunnel'] + 0.2, -16), ('rewind', S0['tunnel'] + 0.3, -14),
        ('vortex_suck', S0['tunnel'] + 0.7, -10), ('chisel_strike', S1['tunnel'] - 0.45, -6), ('shimmer', S1['tunnel'] - 0.25, -8),
        # 782 до н. э.: рассвет, волы с повозкой, царь, журавль опускает блок, резец, надписи золотеют, перевод, чек из камня
        ('wind_gust', S0['erebuni'] - 0.1, -8), ('cart_cobbles', S0['erebuni'] + 0.3, -16), ('tiny_tuk', e('eb_year'), -8),
        ('war_horn', e('eb_king', -0.1), -16), ('rope_creak', e('eb_build', -0.2), -10), ('wood_bonk', e('eb_build', 0.4), -8),
        ('whip_whoosh', e('eb_carve', -0.1), -12), ('chisel_strike', e('eb_carve', 0.2), -6), ('chisel_strike', e('eb_carve', 0.55), -10),
        ('shimmer', e('eb_ya'), -8), ('dhol_roll', e('eb_ya', 0.05), -8), ('paper_whoosh', e('eb_built'), -10),
        ('receipt_print', e('eb_check'), -4), ('stamp_thud', e('eb_check', 0.45), -10),
        # 1513–1737: свиток-карта, Персия и Османы тянут канат, Армения перекрашивается, счётчик ×14, зум, «ЧЕЙ ГОРОД?» зачёркнуто
        ('scroll_unroll', S0['tug'] - 0.1, -6), ('war_horn', e('tg_per', -0.1), -12), ('drum_march', e('tg_osm'), -12), ('rope_creak', e('tg_osm', 0.3), -8),
        ('metronome_tick', e('tg_14', -0.3), -10), ('tiny_tuk', e('tg_14'), -6), ('stamp_thud', e('tg_14', 0.5), -8),
        ('whip_whoosh', e('tg_zoom'), -10), ('pencil_scribble', e('tg_who'), -6), ('qanun_sting', e('tg_long', -0.05), -8), ('teleport_pop', e('tg_long', 0.1), -10),
        # 1679: трещина-переход, птицы взлетают, армия входит, удар землетрясения, город осыпается, чек «ГОРОД СНЕСЁН»
        ('tectonic_split', S0['quake'] - 0.1, -8), ('sail_flap', e('qk_birds'), -14), ('marching_boots', e('qk_army', -0.2), -10), ('war_horn', e('qk_army', 0.2), -16),
        ('collapse_rumble', e('qk_hit', -0.05), -2), ('concrete_crunch', e('qk_hit', 0.25), -6), ('boulder_drop', e('qk_hit', 0.6), -10),
        ('dust_whoosh', e('qk_hit', 0.9), -12), ('receipt_print', S1['quake'] - 0.9, -10),
        # 1921: пыль оседает, овцы, карандаш ведёт границу по Араксу, столбы, Арарат отъезжает, штамп «ТУРЦИЯ»
        ('dust_whoosh', S0['ararat'] - 0.1, -10), ('sheep_baa', S0['ararat'] + 0.4, -12), ('pencil_scribble', e('ar_line'), -4),
        ('wood_bonk', e('ar_line', 0.4), -12), ('wood_bonk', e('ar_line', 0.8), -14), ('glacier_groan', e('ar_move', -0.1), -12), ('whip_whoosh', e('ar_move'), -10),
        ('stamp_thud', e('ar_tur'), -2), ('qanun_sting', e('ar_tur', 0.2), -12),
        # 1924: калька уезжает, Таманян чертит кольцо, макеты из розового туфа растут, счётчик жителей 0 → 150 000
        ('paper_whoosh', S0['tamanyan'] - 0.1, -8), ('pencil_scribble', e('tm_draw'), -6), ('pencil_scribble', e('tm_new'), -8),
        ('brick_trowel', e('tm_tuff', -0.1), -10), ('teleport_pop', e('tm_tuff'), -6), ('shimmer', e('tm_tuff', 0.2), -10),
        ('metronome_tick', e('tm_150', -0.3), -10), ('tiny_tuk', e('tm_150'), -6), ('stamp_thud', e('tm_150', 0.45), -8),
        # 1968: круг-рябь, праздник «2750», транспарант, струи включаются волной и бьют на «фонтанов!»
        ('dive_splash', S0['fountains'] - 0.1, -12), ('crowd_cheer', e('fn_68', 0.2), -16), ('stamp_thud', e('fn_2750'), -8), ('dhol_roll', e('fn_2750', 0.05), -8),
        ('metronome_tick', e('fn_same'), -10), ('fountain_burst', e('fn_all', -0.1), -4), ('crowd_cheer', e('fn_all', 0.3), -12),
        # ответ: страница переворачивается, «так старше ли?», полёт к Риму, семь царей встают, «7 × 35», сплит, камень светится, чек, «+29»
        ('paper_whoosh', S0['answer'] - 0.1, -8), ('qanun_sting', e('an_q'), -8), ('whip_whoosh', e('an_rome', -0.1), -10),
        *kings, ('metronome_tick', e('an_35'), -10), ('stamp_thud', e('an_35', 0.3), -8),
        ('cloth_rip', e('an_yer'), -8), ('shimmer', e('an_sign'), -8), ('glass_tap_ring', e('an_sign', 0.1), -12),
        ('receipt_print', e('an_tsar'), -6), ('dhol_roll', e('answer', -0.05), -6), ('stamp_thud', e('an_29'), -2), ('trumpet_sting', e('an_29', 0.15), -14),
        # кнопка: звёздный разрыв, вечер на Каскаде, Том смотрит в камеру; ПОДПИШИСЬ + дудук
        ('portal_open', S0['button'] - 0.1, -10), ('tiny_tuk', e('bt_you'), -10), ('shimmer', e('portal'), -14),
        ('whip_whoosh', e('endcard', 0.02), -10), ('teleport_pop', e('endcard'), -4), ('duduk_sting', e('endcard', 0.05), -6),
    ]
    beds = [('museum_day_loop', 0, S0['tunnel']), ('steppe_wind_loop', 0, 0.9), ('cave_drip_loop', S0['tunnel'], S1['tunnel']),
            ('steppe_wind_loop', S0['erebuni'], S1['erebuni']), ('masons_loop', S0['erebuni'], S1['erebuni']), ('campfire_loop', S0['erebuni'], S1['erebuni']),
            ('museum_day_loop', S0['tug'], S1['tug']), ('steppe_wind_loop', S0['tug'], S1['tug']),
            ('bazaar_loop', S0['quake'], S1['quake']), ('sandstorm_loop', E['qk_hit'], S1['quake']),
            ('bush_morning_loop', S0['ararat'], S1['ararat']), ('canal_lap_loop', S0['ararat'], S1['ararat']),
            ('museum_day_loop', S0['tamanyan'], S1['tamanyan']), ('construction_loop', S0['tamanyan'], S1['tamanyan']),
            ('old_square_loop', S0['fountains'], S1['fountains']), ('heavy_water_loop', S0['fountains'], S1['fountains']),
            ('museum_day_loop', S0['answer'], S1['answer']),
            ('city_loop', S0['button'], DUR), ('heavy_water_loop', S0['button'], E['endcard'])]
    return dict(sfx=sfx, beds=beds, music='music_yerevan', music_duck=[(S0['quake'], S1['quake'], -4)])
