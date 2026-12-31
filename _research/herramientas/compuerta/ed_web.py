def ed(p, cambios):
    s = open(p, encoding='utf8', newline='').read()
    for c in cambios:
        n = c[2] if len(c) > 2 else 1
        assert s.count(c[0]) == n, (p, s.count(c[0]), c[0][:80])
    for c in cambios: s = s.replace(c[0], c[1])
    open(p, 'w', encoding='utf8', newline='').write(s); print('ok', p, len(cambios))
