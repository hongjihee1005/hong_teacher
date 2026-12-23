"""3D판 방 자료 점검: 정답 = 따로 계산한 값, flow대로 하면 물건·장면이 모자라지 않고 탈출되는지"""
def check(R):
    ob = {o['id']: dict(o, sc=s['id']) for s in R['scenes'] for o in s['objs']}; inv, done, opened = [], set(), {'a'}
    for o in ob.values():
        if 'lock' in o:
            c, k = o['lock']['code'], o['lock']['chk'](); k = [str(v) for v in k] if isinstance(k, list) else str(k); assert c == k, (o['id'], c, k)
    for f in R['flow']:
        if '+' in f:
            a, b = f.split('+'); c = next(c for c in R['combine'] if (c['a'], c['b']) == (a, b)); inv.remove(a); inv.remove(b); inv.append(c['make']); continue
        o = ob[f]; assert o['sc'] in opened, f; assert all(q in done for q in o.get('req', [])), f; assert 'in' not in o or o['in'] in done, f
        if 'need' in o:
            assert o['need'] in inv, (f, inv)
            if not R['items'][o['need']].get('keep'): inv.remove(o['need'])
        inv += o.get('give', []); done.add(f)
        if o.get('go'): opened.add(o['go'])
    assert 'exit' in opened and set(ob) == set(R['flow']) - {f for f in R['flow'] if '+' in f}, set(ob) ^ set(R['flow'])
    return sum('lock' in o or 'need' in o for o in ob.values()), inv
