#!/usr/bin/env python3
# lire_swf.py — lecture d'un SWF de Mathenpoche : code ActionScript, textes, dessins.
# Copyright (C) 2026. Licence GNU GPL version 3 ou ultérieure. Outil d'étude, rien n'est modifié.
"""Usage : python3 -I outils/lire_swf.py 6N1s1ex1 [code|textes|dessins|tout] [--aide] [--brut]
Le code affiché est celui du programme publié : sans doublon ni ancienne version,
contrairement au texte extrait des .fla (code-extrait/), qui garde en revanche les commentaires.
L'habillage commun (formats de texte, préchargement, appréciation…) est masqué ; --brut le montre.
--aide lit l'animation d'aide (…_an.swf)."""
import os, re, struct, sys, zlib
ICI = os.path.dirname(os.path.abspath(__file__))
ORIGINAUX = os.path.join(ICI, '..', '..', 'originaux')
NIVEAUX = {'6': '6eme', '5': '5eme', '4': '4eme', '3': '3eme', '2': '2nde'}

def chemin(ident, aide):
    if not re.match(r'^\d[A-Z]\d+s\d+ex\d+$', ident): sys.exit('identifiant inattendu : ' + ident)
    niveau = NIVEAUX.get(ident[0])
    if not niveau: sys.exit('niveau inconnu : ' + ident)
    fin = ident[1:] + ('_an' if aide else '') + '.swf'
    c, s, e = re.match(r'^\d[A-Z](\d+)s(\d+)ex(\d+)$', ident).groups()
    place = os.path.join('chap' + c, 'serie' + s, 'exo' + e)
    trouves = [os.path.join(racine, n) for racine, _, noms in os.walk(os.path.join(ORIGINAUX, niveau + '-swf', niveau, 'pages'))
               for n in noms if n.lower() == fin.lower()]
    # Quelques fichiers sont rangés deux fois : celui du bon dossier d'abord.
    trouves.sort(key=lambda f: (not os.path.dirname(f).endswith(place), f))
    if trouves: return trouves[0]
    sys.exit('SWF introuvable : ' + fin)

class Bits:
    def __init__(s, d, p=0): s.d = d; s.p = p * 8
    def u(s, n):
        v = 0
        for _ in range(n):
            v = v * 2 + ((s.d[s.p >> 3] >> (7 - (s.p & 7))) & 1); s.p += 1
        return v
    def s(s, n):
        if not n: return 0
        v = s.u(n); return v - (1 << n) if v >> (n - 1) else v
    def octet(s): s.p = (s.p + 7) & ~7; return s.p >> 3
def rect(b):
    b.octet(); n = b.u(5); r = [b.s(n) / 20 for _ in range(4)]; b.octet(); return r
def matrice(b):
    b.octet(); a = d = 1; r0 = r1 = 0
    if b.u(1): n = b.u(5); a = b.s(n) / 65536; d = b.s(n) / 65536
    if b.u(1): n = b.u(5); r0 = b.s(n) / 65536; r1 = b.s(n) / 65536
    n = b.u(5); x = b.s(n) / 20; y = b.s(n) / 20; b.octet()
    return [round(v, 3) for v in (a, r0, r1, d, x, y)]
def texte(o):
    try: return o.decode('utf-8')
    except UnicodeDecodeError: return o.decode('cp1252', 'replace')
def chaine(d, p):
    f = d.index(b'\0', p); return texte(d[p:f]), f + 1
def nombre(x): return str(int(x)) if x == x and abs(x) < 1e15 and x == int(x) else repr(x)

# ---------- Décompilation (ActionScript 1) ----------
BIN = {0x0A: '+', 0x0B: '-', 0x0C: '*', 0x0D: '/', 0x0E: '==', 0x0F: '<', 0x10: '&&', 0x11: '||', 0x13: '==', 0x21: '+', 0x29: '<',
       0x3F: '%', 0x47: '+', 0x48: '<', 0x49: '==', 0x60: '&', 0x61: '|', 0x62: '^', 0x63: '<<', 0x64: '>>', 0x66: '===', 0x67: '>', 0x68: '>'}
UN = {0x14: 'length(%s)', 0x18: 'int(%s)', 0x30: 'random(%s)', 0x32: 'ord(%s)', 0x33: 'chr(%s)', 0x44: 'typeof(%s)', 0x4A: 'Number(%s)', 0x4B: 'String(%s)'}
PROP = ['_x', '_y', '_xscale', '_yscale', '_currentframe', '_totalframes', '_alpha', '_visible', '_width', '_height', '_rotation', '_target', '_framesloaded', '_name']
def nu(v): return v[1:-1] if len(v) > 1 and v[0] == '"' and v[-1] == '"' and re.match(r'^[\w.:/$]+$', v[1:-1]) else None
def membre(o, m):
    n = nu(m); return o + '.' + n if n and not n[0].isdigit() and '.' not in n else o + '[' + m + ']'
def var(v): return nu(v) or 'eval(' + v + ')'
class X(str):   # expression avec la priorité de son dernier opérateur
    p = 9
def expr(v, p): x = X(v); x.p = p; return x
RANG = {'||': 1, '&&': 2, '|': 3, '^': 3, '&': 3, '==': 4, '!=': 4, '===': 4, '<': 5, '>': 5, '<=': 5, '>=': 5, '<<': 6, '>>': 6, '+': 7, '-': 7, '*': 8, '/': 8, '%': 8}
def par(v, p=9): return '(' + v + ')' if getattr(v, 'p', 9) < p else v
def bino(x, op, y): return expr(par(x, RANG[op]) + ' ' + op + ' ' + par(y, RANG[op] + 1), RANG[op])
CONTRAIRE = {'<': '>=', '>': '<=', '==': '!=', '!=': '==', '>=': '<', '<=': '>'}
def prop(i): return PROP[int(i)] if i.isdigit() and int(i) < 14 else i
def lit(x): return '"' + x.replace('"', '\\"').replace('\r', '\\r').replace('\n', '\\n') + '"'
def nie(c):
    if c == 'false': return 'true'
    if c.startswith('!(') and c.endswith(')') and ferme(c): return expr(c[2:-1], getattr(c, 'dedans', 1))
    if getattr(c, 'p', 9) in (4, 5):   # une seule comparaison au premier niveau : on la retourne
        n = 0; chaine_ouverte = False
        for i, x in enumerate(c):
            if x == '"' and c[i-1:i] != '\\': chaine_ouverte = not chaine_ouverte
            if chaine_ouverte: continue
            n += (x in '([') - (x in ')]')
            if n == 0 and x == ' ':
                m = re.match(r' (<=|>=|==|!=|<|>) ', c[i:])
                if m: return expr(c[:i] + ' ' + CONTRAIRE[m.group(1)] + ' ' + c[i + len(m.group(0)):], c.p)
    r = X('!(' + c + ')'); r.dedans = getattr(c, 'p', 9); return r
def ferme(c):   # la parenthèse ouverte en 1 se ferme-t-elle à la fin ?
    n = 0
    for i, x in enumerate(c[1:], 1):
        n += (x == '(') - (x == ')')
        if n == 0: return i == len(c) - 1
    return False

class Code:
    def __init__(s, d): s.d = d; s.pool = []; s.reg = {}
    def instr(s, p):
        o = s.d[p]
        if o < 0x80: return o, p + 1, p + 1
        l = struct.unpack_from('<H', s.d, p + 1)[0]; return o, p + 3, p + 3 + l
    def bloc(s, p, fin, pile, boucle=None):
        out = []; d = s.d
        sort = out.append
        def tire(): return pile.pop() if pile else 'undefined'
        def args():
            n = tire(); return ', '.join([tire() for _ in range(int(n) if n.isdigit() else 0)])
        while p < fin:
            debut = p; o, a, q = s.instr(p); p = q
            if o == 0: break
            if o == 0x88:
                n = struct.unpack_from('<H', d, a)[0]; a += 2; s.pool = []
                for _ in range(n): t, a = chaine(d, a); s.pool.append(t)
            elif o == 0x96:
                while a < q:
                    t = d[a]; a += 1
                    if t == 0: x, a = chaine(d, a); pile.append(lit(x))
                    elif t == 1: pile.append(nombre(round(struct.unpack_from('<f', d, a)[0], 6))); a += 4
                    elif t == 2: pile.append('null')
                    elif t == 3: pile.append('undefined')
                    elif t == 4: pile.append(s.reg.get(d[a], 'r%d' % d[a])); a += 1
                    elif t == 5: pile.append('true' if d[a] else 'false'); a += 1
                    elif t == 6: pile.append(nombre(struct.unpack('<d', d[a+4:a+8] + d[a:a+4])[0])); a += 8
                    elif t == 7: pile.append(str(struct.unpack_from('<i', d, a)[0])); a += 4
                    elif t == 8: pile.append(lit(s.pool[d[a]])); a += 1
                    elif t == 9: pile.append(lit(s.pool[struct.unpack_from('<H', d, a)[0]])); a += 2
            elif o in BIN: y = tire(); x = tire(); pile.append(bino(x, BIN[o], y))
            elif o == 0x54: y = tire(); pile.append(expr(par(tire(), 5) + ' instanceof ' + par(y, 6), 5))
            elif o in (0x46, 0x55):   # for…in : énumération, puis boucle « nom suivant ; null ? fin »
                objet = var(tire()) if o == 0x46 else tire()
                o1, a1, q1 = s.instr(q); o2, a2, q2 = s.instr(q1); o3, a3, q3 = s.instr(q2); o4, a4, q4 = s.instr(q3)
                if (o1, o2, o3, o4) != (0x87, 0x96, 0x49, 0x9D): sort('// for…in non reconnu : ' + objet); continue
                t = q4 + struct.unpack_from('<h', d, a4)[0]; k = q4; saut = t
                while k < t:   # le dernier saut ramène au nom suivant
                    oo, aa, qq = s.instr(k)
                    if oo in (0x9B, 0x8E): qq += struct.unpack_from('<H', d, qq - 2)[0]
                    if qq >= t and oo == 0x99: saut = k
                    k = qq
                avant = s.reg.get(d[a1]); s.reg[d[a1]] = 'nom'
                corps = s.bloc(q4, saut, [], (q, t))
                if avant is None: s.reg.pop(d[a1], None)
                else: s.reg[d[a1]] = avant
                m = re.match(r'^(var )?([\w.]+) = nom$', corps[0]) if corps else None
                sort('for (%s in %s) {' % ((m.group(1) or '') + m.group(2) if m else 'nom', objet))
                out += ['\t' + x for x in (corps[1:] if m else corps)]; sort('}'); p = t
            elif o == 0x12: pile.append(nie(tire()))
            elif o in (0x50, 0x51): pile.append(bino(tire(), '+' if o == 0x50 else '-', '1'))
            elif o in UN: pile.append(UN[o] % tire())
            elif o == 0x15: n = tire(); i = tire(); pile.append('substring(%s, %s, %s)' % (tire(), i, n))
            elif o == 0x17:
                x = tire()
                if '(' in x and not x.startswith('('): sort(x)
            elif o == 0x1C: pile.append(var(tire()))
            elif o == 0x1D: v = tire(); sort(var(tire()) + ' = ' + v)
            elif o == 0x3C: v = tire(); sort('var ' + var(tire()) + ' = ' + v)
            elif o == 0x41: sort('var ' + var(tire()))
            elif o == 0x22: i = tire(); t = tire(); pile.append((nu(t) or t) + '.' + prop(i))
            elif o == 0x23: v = tire(); i = tire(); t = tire(); sort((nu(t) or t) + '.' + prop(i) + ' = ' + v)
            elif o == 0x4E: m = tire(); pile.append(membre(tire(), m))
            elif o == 0x4F: v = tire(); m = tire(); sort(membre(tire(), m) + ' = ' + v)
            elif o in (0x3D, 0x40): f = var(tire()); pile.append(('new ' if o == 0x40 else '') + f + '(' + args() + ')')
            elif o in (0x52, 0x53):
                m = tire(); ob = tire()
                pile.append(('new ' if o == 0x53 else '') + (membre(ob, m) if m not in ('undefined', '""') else ob) + '(' + args() + ')')
            elif o == 0x42: pile.append('[' + args() + ']')
            elif o == 0x43:
                n = int(tire()); x = []
                for _ in range(n): v = tire(); x.append(tire() + ': ' + v)
                pile.append('{' + ', '.join(x) + '}')
            elif o == 0x4C: x = tire(); pile += [x, x]
            elif o == 0x4D: x = tire(); y = tire(); pile += [x, y]
            elif o == 0x87:
                r = s.reg.get(d[a], 'r%d' % d[a]); sort(r + ' = ' + tire()); pile.append(r)
            elif o == 0x3E: sort('return ' + tire())
            elif o == 0x3A: m = tire(); pile.append('delete ' + membre(tire(), m))
            elif o == 0x3B: pile.append('delete ' + var(tire()))
            elif o == 0x34: pile.append('getTimer()')
            elif o == 0x07: sort('stop()')
            elif o == 0x06: sort('play()')
            elif o == 0x04: sort('nextFrame()')
            elif o == 0x05: sort('prevFrame()')
            elif o == 0x81: sort('gotoFrame(%d)' % (struct.unpack_from('<H', d, a)[0] + 1))
            elif o == 0x8C: sort('gotoLabel("%s")' % chaine(d, a)[0])
            elif o == 0x9F: sort('%s(%s)' % ('gotoAndPlay' if d[a] & 1 else 'gotoAndStop', tire()))
            elif o == 0x8B: sort('// cible : "%s"' % chaine(d, a)[0])
            elif o == 0x20: sort('// cible : ' + tire())
            elif o == 0x27:
                t = tire(); l = tire(); c = tire()
                if c not in ('0', 'false'):
                    for _ in range(4): tire()
                sort('startDrag(%s, %s)' % (nu(t) or t, l))
            elif o == 0x28: sort('stopDrag()')
            elif o == 0x24: pr = tire(); c = tire(); sort('duplicateMovieClip(%s, %s, %s)' % (tire(), c, pr))
            elif o == 0x25: sort('removeMovieClip(%s)' % tire())
            elif o == 0x26: tire()
            elif o == 0x9A: c = tire(); sort('getURL(%s, %s)' % (tire(), c))
            elif o in (0x83, 0x8A, 0x8D): pass
            elif o in (0x9B, 0x8E):
                nom, a = chaine(d, a); n = struct.unpack_from('<H', d, a)[0]; a += 2
                if o == 0x8E: a += 3
                noms = []
                for _ in range(n):
                    if o == 0x8E: a += 1
                    t, a = chaine(d, a); noms.append(t)
                l = struct.unpack_from('<H', d, a)[0]
                corps = s.bloc(q, q + l, []); p = q + l
                tete = 'function %s(%s) {' % (nom, ', '.join(noms))
                if nom: sort(tete); out += ['\t' + x for x in corps]; sort('}')
                else: pile.append('\n'.join([tete] + ['\t' + x for x in corps] + ['}']))
            elif o == 0x99:
                t = q + struct.unpack_from('<h', d, a)[0]
                if boucle and t >= boucle[1]: sort('break')
                elif boucle and t <= boucle[0]: sort('continue')
                else: sort('// saut')
            elif o == 0x9D:
                c = tire(); t = q + struct.unpack_from('<h', d, a)[0]
                if t <= debut: sort('// tant que (' + c + '), recommencer'); continue
                if q < fin and d[q] == 0x17 and t <= fin:   # && ou || : la valeur testée était dupliquée
                    tire(); sous = []; extra = s.bloc(q + 1, t, sous); droite = sous[-1] if sous else '?'
                    et = d[debut - 1] == 0x12   # la copie testée était inversée : c'est un « et »
                    pile.append(bino(nie(c), '&&', droite) if et else bino(c, '||', droite))
                    out += extra; p = t; continue
                if t > fin: sort('if (' + c + ') break'); continue
                k = q; dernier = None   # dernier saut du bloc : boucle (en arrière) ou sinon (en avant)
                while k < t:
                    oo, aa, qq = s.instr(k)
                    if oo in (0x9B, 0x8E): qq += struct.unpack_from('<H', d, qq - 2)[0]
                    if qq >= t: dernier = (oo, aa, qq, k)
                    k = qq
                if dernier and dernier[0] == 0x99:
                    but = dernier[2] + struct.unpack_from('<h', d, dernier[1])[0]
                    if but <= debut:
                        sort('while (' + nie(c) + ') {'); out += ['\t' + x for x in s.bloc(q, dernier[3], [], (but, t))]; sort('}'); p = t; continue
                    if t < but <= fin:
                        n = len(pile)
                        sort('if (' + nie(c) + ') {'); out += ['\t' + x for x in s.bloc(q, dernier[3], pile, boucle)]
                        v = pile.pop() if len(pile) > n else None
                        autre = s.bloc(t, but, pile, boucle)
                        if v is not None and len(pile) > n: out.pop(); pile.append('(' + nie(c) + ' ? ' + v + ' : ' + pile.pop() + ')')
                        elif autre and autre[0].startswith('if (') and all(x[0] in '\t}' for x in autre[1:]) and not any(x == '}' for x in autre[1:-1]):
                            sort('} else ' + autre[0]); out += autre[1:]
                        else: sort('} else {'); out += ['\t' + x for x in autre]; sort('}')
                        p = but; continue
                sort('if (' + nie(c) + ') {'); out += ['\t' + x for x in s.bloc(q, t, pile, boucle)]; sort('}'); p = t
            elif o == 0x94:
                l = struct.unpack_from('<H', d, a)[0]; sort('with (' + tire() + ') {'); out += ['\t' + x for x in s.bloc(q, q + l, [])]; sort('}'); p = q + l
            else: sort('// opération 0x%02x' % o)
        plat = []
        for x in out: plat += x.split('\n')
        return plat
BRUIT = re.compile(r'format_\w+\.|TextFormat\(|Selection\.|_focusrect|tabIndex|\.type = |occupe = |[tT]ext[cC]olor = |aide_charge|^\s*// cible|bytes_|commphp|^\s*(var )?(neleve|nbessais|texte) = |secondes|affiche_(score|numquestions) = |^\s*play\(\)$|flagg5')
PASSE = re.compile(r'^function (charge_aide|message|appreciation|avance)\(')
def allege(lignes):   # retire l'habillage commun à tous les exercices (--brut le garde)
    o = []; saute = False
    for l in lignes:
        if PASSE.match(l): saute = True
        if not saute and (l.endswith('{') or l.strip().startswith('}') or not BRUIT.search(l)): o.append(l)
        if saute and l == '}': saute = False
    while True:   # blocs vidés
        n = [l for i, l in enumerate(o) if not (l.strip() == '}' and i and re.match(r'^\s*(if|while|with) ?\(.*\{$', o[i-1]) and o[i-1].count('\t') == l.count('\t'))
             and not (re.match(r'^\s*(if|while|with) ?\(.*\{$', l) and i + 1 < len(o) and o[i+1] == '\t' * l.count('\t') + '}')]
        if len(n) == len(o): return o
        o = n
def decompile(d):
    try:
        l = Code(d).bloc(0, len(d), [])
        return '\n'.join(l if '--brut' in sys.argv else allege(l))
    except Exception as e: return '// décompilation impossible : %r' % e

# ---------- Dessins ----------
def forme(c, version):
    b = Bits(c, 2); bornes = rect(b); p = b.octet(); col = 4 if version >= 3 else 3; fonds = []; traits = []
    def styles(p):
        n = c[p]; p += 1
        if n == 255: n = struct.unpack_from('<H', c, p)[0]; p += 2
        for _ in range(n):
            t = c[p]; p += 1
            if t == 0: fonds.append('#' + c[p:p+3].hex()); p += col
            elif t in (0x10, 0x12): q = Bits(c, p); matrice(q); p = q.octet(); k = c[p] & 15; p += 1 + k * (1 + col); fonds.append('dégradé')
            else: q = Bits(c, p + 2); matrice(q); p = q.octet(); fonds.append('image')
        n = c[p]; p += 1
        if n == 255: n = struct.unpack_from('<H', c, p)[0]; p += 2
        for _ in range(n): traits.append('%g:#%s' % (struct.unpack_from('<H', c, p)[0] / 20, c[p+2:p+5].hex())); p += 2 + col
        return p
    b = Bits(c, styles(p)); fb = b.u(4); lb = b.u(4); x = y = 0; o = []
    while True:
        if b.u(1):
            if b.u(1):
                n = b.u(4) + 2
                if b.u(1): dx = b.s(n); dy = b.s(n)
                elif b.u(1): dx = 0; dy = b.s(n)
                else: dx = b.s(n); dy = 0
                x += dx; y += dy; o.append('L%.1f,%.1f' % (x / 20, y / 20))
            else:
                n = b.u(4) + 2; cx = x + b.s(n); cy = y + b.s(n); x = cx + b.s(n); y = cy + b.s(n)
                o.append('Q%.1f,%.1f %.1f,%.1f' % (cx / 20, cy / 20, x / 20, y / 20))
        else:
            f = b.u(5)
            if not f: break
            if f & 1: n = b.u(5); x = b.s(n); y = b.s(n); o.append('M%.1f,%.1f' % (x / 20, y / 20))
            if f & 2: b.u(fb)
            if f & 4: b.u(fb)
            if f & 8: b.u(lb)
            if f & 16: p = styles(b.octet()); b = Bits(c, p); fb = b.u(4); lb = b.u(4)
    return bornes, fonds, traits, ' '.join(o[:160]) + (' … (%d segments)' % len(o) if len(o) > 160 else '')

COMMUN = re.compile(r'FUIComponent|registerSkinElement|FRadioButton|FCheckBox|FPushButton|FLabel|FStyleFormat|FScroll|FComboBox|FSelectable|FListItem|FSelectList')
def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args: sys.exit(__doc__)
    mode = args[1] if len(args) > 1 else 'code'
    dess = mode in ('dessins', 'tout'); cod = mode in ('code', 'tout'); txt = mode in ('textes', 'tout')
    f = args[0] if args[0].endswith('.swf') else chemin(args[0], '--aide' in sys.argv)
    d = open(f, 'rb').read()
    if d[:3] == b'CWS': d = d[:8] + zlib.decompress(d[8:])
    b = Bits(d, 8); print('//', os.path.relpath(f), 'scène', rect(b)); polices = {}; vus = {}
    def code(ou, c):
        t = decompile(c)
        if not t.strip() or COMMUN.search(t): return
        if t in vus: print('// %s : même code que %s' % (ou, vus[t])); return
        vus[t] = ou; print('\n// ===== %s\n%s' % (ou, t))
    def u16(o, p): return struct.unpack_from('<H', o, p)[0]
    def balises(p, fin, ou, marge):
        img = 1
        while p < fin:
            h = u16(d, p); p += 2; c = h >> 6; l = h & 63
            if l == 63: l = struct.unpack_from('<I', d, p)[0]; p += 4
            o = d[p:p+l]; deb = p; p += l
            try:
                if c == 0: break
                elif c == 1: img += 1
                elif c == 12 and cod: code('%s, image %d' % (ou, img), o)
                elif c == 59 and cod: code('%s, initialisation' % ou, o[2:])
                elif c == 43 and (dess or cod): print(marge + '// étiquette « %s » : %s, image %d' % (chaine(o, 0)[0], ou, img))
                elif c == 39:
                    if dess: print(marge + 'CLIP %d (%d images)' % (u16(o, 0), u16(o, 2)))
                    balises(deb + 4, deb + l, 'clip %d' % u16(o, 0), marge + '  ')
                elif c == 34 and cod and u16(o, 3):
                    q = u16(o, 3) + 3
                    while True:
                        t = u16(o, q); code('bouton %d (condition %#x)' % (u16(o, 0), u16(o, q + 2)), o[q+4:q+t if t else len(o)])
                        if not t: break
                        q += t
                elif c in (2, 22, 32) and dess:
                    x = forme(o, {2: 1, 22: 2, 32: 3}[c])
                    print('%sFORME %d bornes=%s fonds=%s traits=%s\n%s  %s' % (marge, u16(o, 0), x[0], x[1], x[2], marge, x[3]))
                elif c in (48, 75):
                    fl = o[2]; q = 5 + o[4]; n = u16(o, q); q += 2
                    if n:
                        co = struct.unpack_from('<I' if fl & 8 else '<H', o, q + n * (4 if fl & 8 else 2))[0] + q
                        polices[u16(o, 0)] = [chr(v) for v in struct.unpack_from('<%dH' % n, o, co)] if fl & 4 else [bytes([v]).decode('cp1252', 'replace') for v in o[co:co+n]]
                elif c in (13, 62):
                    nl = o[2]; r = o[4 + nl + (c == 62):]
                    polices[u16(o, 0)] = [chr(v) for v in struct.unpack('<%dH' % (len(r) // 2), r[:len(r) // 2 * 2])] if o[3 + nl] & 1 else [bytes([v]).decode('cp1252', 'replace') for v in r]
                elif c in (11, 33) and (txt or dess):
                    q = Bits(o, 2); rect(q); matrice(q); k = q.octet(); gb, ab = o[k], o[k+1]; k += 2; po = []; t = []
                    while o[k]:
                        if o[k] & 0x80:
                            fl = o[k]; k += 1
                            if fl & 8: po = polices.get(u16(o, k), []); k += 2
                            if fl & 4: k += 4 if c == 33 else 3
                            if fl & 1: k += 2
                            if fl & 2: k += 2
                            if fl & 8: k += 2
                        n = o[k]; k += 1; q = Bits(o, k); ligne = ''
                        for _ in range(n): g = q.u(gb); q.s(ab); ligne += po[g] if g < len(po) else '?'
                        k = q.octet(); t.append(ligne)
                    print(marge + 'TEXTE %d : %s' % (u16(o, 0), ' | '.join(t)))
                elif c == 37 and (txt or dess):
                    q = Bits(o, 2); rect(q); k = q.octet(); fl = struct.unpack_from('>H', o, k)[0]; k += 2
                    k += (4 if fl & 0x0100 else 0) + (4 if fl & 0x0400 else 0) + (2 if fl & 0x0200 else 0) + (9 if fl & 0x0020 else 0)
                    v, k = chaine(o, k); t = chaine(o, k)[0] if fl & 0x8000 else ''
                    print(marge + 'CHAMP %d variable=%s texte=%r' % (u16(o, 0), v, re.sub(r'<[^>]+>', '', t)))
                elif c in (26, 70):
                    fl = o[0]; q = 3 if c == 26 else 4; info = ['~' if fl & 1 else '+', 'prof.%d' % u16(o, q - 2)]; nom = ''
                    if fl & 2: info.append('id%d' % u16(o, q)); q += 2
                    if fl & 4: w = Bits(o, q); info.append(str(matrice(w))); q = w.octet()
                    if fl & 8:
                        w = Bits(o, q); ad = w.u(1); mu = w.u(1); n = w.u(4)
                        for _ in range(4 * (ad + mu)): w.s(n)
                        q = w.octet()
                    if fl & 16: q += 2
                    if fl & 32: nom, q = chaine(o, q); info.append('« %s »' % nom)
                    if fl & 64: q += 2
                    if dess: print(marge + 'image %d %s' % (img, ' '.join(info)))
                    if fl & 128 and cod:
                        g = d[3] >= 6; q += 6 if g else 4
                        while q < len(o):
                            ev = struct.unpack_from('<I' if g else '<H', o, q)[0]; q += 4 if g else 2
                            if not ev: break
                            t = struct.unpack_from('<I', o, q)[0]; q += 4
                            code('%s « %s », évènement %#x' % (ou, nom, ev), o[q + (1 if g and ev & 0x20000 else 0):q+t]); q += t
                elif c == 28 and dess: print(marge + 'image %d - prof.%d' % (img, u16(o, 0)))
            except Exception as e: print(marge + '// balise %d illisible : %r' % (c, e))
    balises(b.octet() + 4, len(d), 'scène', '')
main()
