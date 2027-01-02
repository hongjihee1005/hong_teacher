import re,difflib
F=lambda s:re.sub(r'[^가-힣]','',s.replace(' ','').replace('10분','십분').replace('5분','오분').replace('4줄','네줄').replace('1분','일분'))
near=lambda t,h:difflib.SequenceMatcher(None,F(t),F(h)).ratio()
