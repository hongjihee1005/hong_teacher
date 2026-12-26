"""수학 마술의 그림(2026-12-26): 마술 도구 여덟 가지(한 그림은 가운데 0,0 둘레 200×180)와 봉인된 편지"""
def T(x,y,s,z=22,c='#33302b',a='middle',w=700,f='',r=0,e=''): return f'<text x="{x}" y="{y}" font-size="{z}" fill="{c}" text-anchor="{a}" font-weight="{w}"'+(f' transform="rotate({r} {x} {y})"' if r else '')+f'>{s}</text>'
def R(x,y,w,h,r,c,e=''): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}" {e}/>'
I='#3B3A42'
# 도구 그림: 가운데 (0,0), 대략 200x170
def env(c,d,p='#FFFDF6'): return R(-52,-86,104,110,5,'#fff',f'stroke="{d}" stroke-width="2"')+T(0,-34,'1089',36,I,w=900)+f'<path d="M-90 -30H90V76H-90Z" fill="{p}"/><path d="M-90 -30L0 34L90 -30V76H-90Z" fill="{c}"/><path d="M-90 76L-18 18M90 76L18 18" stroke="{d}" stroke-width="3" fill="none"/><path d="M-90 -30L0 34L90 -30" stroke="{d}" stroke-width="3" fill="none"/>'
def ncards(c,d):
    s=''
    for k,(r,n) in enumerate([(-26,'1'),(-13,'2'),(0,'4'),(13,'8'),(26,'16')]): s+=f'<g transform="translate(0 96) rotate({r})">'+R(-34,-180,68,96,8,'#fff' if k%2 else c,f'stroke="{d}" stroke-width="2.5"')+T(-17,-150,n,24,I if k%2 else '#fff',w=900)+'</g>'
    return s
def three(c,d): return ''.join(R(x,y,58,58,9,'#fff',f'stroke="{d}" stroke-width="4"') for x,y in [(-92,-4),(-24,-4)])+''.join(f'<circle cx="{64+(k%2)*26}" cy="{-2+(k//2)*26}" r="10" fill="{c}"/>' for k in range(6) if k<6)+T(-2,-34,'= 3',50,d,w=900)
def cal(c,d):
    s=R(-88,-76,176,156,10,'#fff',f'stroke="{d}" stroke-width="3"')+R(-88,-76,176,34,10,c)+R(-60,-88,8,24,4,d)+R(52,-88,8,24,4,d)
    for i in range(4):
        for j in range(7):
            n=i*7+j+1; on=1<=j<=3 and 0<=i<=2
            if on: s+=R(-80+j*23,-38+i*28,22,26,3,c,'opacity=".35"')
            s+=T(-69+j*23,-19+i*28,str(n),13,I,w=700)
    return s
def mag(c,d): return T(-52,14,'4',64,I,w=900)+T(62,14,'2',64,I,w=900)+f'<circle cx="4" cy="-8" r="46" fill="{c}" opacity=".28"/><circle cx="4" cy="-8" r="46" fill="none" stroke="{d}" stroke-width="9"/><path d="M38 28L78 72" stroke="{d}" stroke-width="16" stroke-linecap="round"/>'+T(4,14,'?',60,d,w=900)
def die(x,y,n,c='#fff',d=I,s=54):
    P={1:[(0,0)],2:[(-1,-1),(1,1)],3:[(-1,-1),(0,0),(1,1)],4:[(-1,-1),(1,1),(-1,1),(1,-1)],5:[(-1,-1),(1,1),(-1,1),(1,-1),(0,0)],6:[(-1,-1),(1,1),(-1,1),(1,-1),(-1,0),(1,0)]}[n]
    return R(x-s/2,y-s/2,s,s,10,c,f'stroke="{d}" stroke-width="3"')+''.join(f'<circle cx="{x+a*14}" cy="{y+b*14}" r="5.5" fill="{d}"/>' for a,b in P)
def dice(c,d): return ''.join(f'<path d="M-30 {y}L-12 {y-18}H48L30 {y}Z" fill="{c if y==-50 else "#eee"}" stroke="{I}" stroke-width="3" stroke-linejoin="round"/><path d="M30 {y}L48 {y-18}V{y+22}L30 {y+40}Z" fill="#ddd" stroke="{I}" stroke-width="3" stroke-linejoin="round"/>'+f'<rect x="-30" y="{y}" width="60" height="42" fill="#fff" stroke="{I}" stroke-width="3"/>'+f'<circle cx="0" cy="{y+21}" r="5.5" fill="{I}"/><circle cx="-16" cy="{y+11}" r="5" fill="{I}"/><circle cx="16" cy="{y+31}" r="5" fill="{I}"/>' for y in (34,-8,-50))
def bolt(c,d): return f'<path d="M14 -88L-46 10H-6L-20 84L50 -20H8Z" fill="{c}" stroke="{d}" stroke-width="4" stroke-linejoin="round"/>'+T(-74,-30,'×',40,I,w=900)+T(74,60,'11',52,I,w=900)
def ball(c,d): 
    s=f'<path d="M-50 60H50L62 86H-62Z" fill="{d}"/><circle cy="-6" r="74" fill="{c}" opacity=".5"/><circle cy="-6" r="74" fill="none" stroke="{d}" stroke-width="4"/>'
    for i in range(4):
        for j in range(4): s+=R(-43+j*22,-48+i*22,20,20,3,'#fff' if (i*2+1)%5!=j else d)
    return s+'<path d="M-54 -34Q-44 -58 -20 -66" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>'
TR=dict(n1089=env,cards=ncards,three=three,calendar=cal,nine=mag,dicetower=dice,eleven=bolt,predict=ball)
# 편지마다 색: (옅은 색, 진한 색 — 흰 종이에 글자로 써도 읽힘)
C=dict(n1089=('#E0907C','#A8503C'),cards=('#7FA3D1','#3F68A0'),three=('#8DBB8A','#457A45'),calendar=('#B49AD0','#7452A0'),nine=('#E3B45C','#8C680C'),dicetower=('#77BBB0','#2C7A6E'),eleven=('#EBA96B','#A55C14'),predict=('#D79ABA','#9A4A74'))
def letter(i,k):
    """메뉴의 편지 하나(300×270, 가운데 0,0): 봉한 모습(.sl)과 연 모습(.op)을 함께 그려 두고 화면에서 고름"""
    c,d=C[i]
    fr=f'<path d="M-140 -16L0 62L140 -16V112H-140Z" fill="#FFF9EE"/><path d="M-140 -16L0 62L140 -16V112H-140Z" fill="{c}55"/><path d="M-140 112L-16 53M140 112L16 53M-140 -16L0 62L140 -16" stroke="{c}" stroke-width="2.4" fill="none"/>'
    op='<g class="op">'+f'<path d="M-140 -16L0 -96L140 -16Z" fill="{c}"/>'+R(-118,-134,236,196,5,'#FFFEFA','stroke="#E6DCCB"')+f'<g transform="translate(0 -48) scale(.8)">{TR[i](c,d)}</g>'+fr+'</g>'
    sl='<g class="sl">'+R(-140,-82,280,194,5,'#FFF9EE')+R(-140,-82,280,194,5,c+'55')+f'<path d="M-140 112L-20 12M140 112L20 12" stroke="{c}" stroke-width="2.4"/><path d="M-140 -80L0 40L140 -80Z" fill="#FFFBF2"/><path d="M-140 -80L0 40L140 -80Z" fill="{c}77"/><path d="M-140 -80L0 40L140 -80" stroke="{c}" stroke-width="2.4" fill="none"/><circle cy="30" r="35" fill="{d}"/><circle cy="30" r="27" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.5"/>'+T(0,43,str(k+1),36,'#fff',w=800)+'</g>'
    return op+sl
