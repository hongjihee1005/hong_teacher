import re
P={}
for l in open('parts.txt',encoding='utf-8',errors='replace'):
    a=l.rstrip('\n').split('\t')
    if len(a)>1: P[a[0]]=a[1]
have=set(open('have.txt').read().split()); H={k:P[k] for k in have if k in P}
def f(rx,no=None): return sorted(k for k,v in H.items() if re.search(rx,v) and not(no and re.search(no,v)))
G={}
G['skin']=f('^skin$')
G['cere']=f(r'gyrus|gyri|occipital lobe|parietal lobule|insula',)
G['cbl']=f('^cerebellum$'); G['stem']=f(r'^(pons|medulla oblongata|midbrain.*)$')
G['trach']=f('^(trachea|bronchus)$'); G['thy']=f('thyroid cartilage')
G['eso']=f('^esophagus$')
for a,b in [('lur','upper lobe of right lung'),('lmr','middle lobe of lung'),('llr','lower lobe of right lung'),('lul','upper lobe of left lung'),('lll','lower lobe of left lung')]: G[a]=f('^'+b)
G['heart']=f('^wall of heart$'); G['cora']=f('coronary artery'); G['corv']=f('cardiac vein|coronary sinus|posterior veins of left')
G['aorta']=f('aorta$'); G['pa']=f('^pulmonary artery$'); G['pv']=f('^pulmonary vein$'); G['svc']=f('^superior vena cava$')
G['art']=f(r'brachiocephalic artery|common carotid|subclavian artery|iliac artery|renal artery|celiac|hepatic artery|gastric artery|splenic artery|mesenteric artery')
G['vein']=f(r'brachiocephalic vein|jugular|subclavian vein|iliac vein|renal vein|inferior vena cava|mesenteric vein|splenic vein')
G['liver']=f('^liver$'); G['gb']=f('^gallbladder$'); G['sto']=f('^stomach$'); G['spl']=f('^spleen$'); G['panc']=f('^pancreas')
G['duo']=f('^duodenum$'); G['jej']=f('^jejunum$'); G['ile']=f('^ileum$'); G['col']=f('^colon|^rectum$|^appendix$'); G['tae']=f('taenia')
G['kid']=f(' kidney$'); G['adr']=f('adrenal'); G['ure']=f(' ureter$'); G['bla']=f('urinary bladder')
G['marm']=f(r'deltoid|biceps brachii|triceps brachii|brachialis|brachioradialis|coracobrachialis|pronator teres|(extensor|flexor) (carpi|digitorum|digiti minimi$|pollicis longus)|palmaris longus|anconeus|abductor pollicis longus|extensor pollicis',r'foot|hallucis|brevis of|digitorum (brevis|longus)$')
G['mleg']=f(r'rectus femoris|vastus (lateralis|medialis)|sartorius|adductor (longus|magnus)|gracilis|pectineus|tensor fasciae|iliotibial|biceps femoris|semitend|semimem')
G['mtor']=f(r'pectoralis major|(left|right) rectus abdominis|external oblique|serratus anterior|trapezius|sternocleidomastoid|linea alba|latissimus dorsi|sternohyoid')
G['mface']=f(r'masseter|temporalis|orbicularis|zygomaticus|frontalis|buccinator|levator labii|depressor (anguli|labii)|mentalis|nasalis|epicranius|occipitalis|procerus|temporoparietalis|platysma')
G['skull']=f(r'(frontal|parietal|temporal|occipital|sphenoid|nasal|zygomatic|palatine|lacrimal) ?bone|^sphenoid|ethmoid|maxilla$|mandible|vomer|nasal concha')
G['teeth']=f('tooth$')
G['spine']=f(r'vertebra$|^atlas$|^axis$|sacrum',r'disk'); G['disk']=f('intervertebral disk')
G['ribs']=f(r' rib$'); G['cart']=f(r'costal cartilage|nasal cartilages'); G['ster']=f('manubrium|body of sternum|xiphoid|clavicle$|scapula$')
G['hip']=f('hip bone'); G['bone_l']=f(r'humerus|radius$|ulna$|femur$|tibia$|fibula$|patella$|metacarpal|index finger|little finger|middle finger|ring finger|thumb$|capitate|hamate|lunate|pisiform|scaphoid|trapezium$|trapezoid$|triquetral')
G['eye']=f('^eyeball$')
if __name__=='__main__':
    for k,v in G.items(): print(k,len(v), [H[x] for x in v][:3] if len(v)<4 else '')
    open('need.txt','w').write('\n'.join(sorted({x for v in G.values() for x in v})))
