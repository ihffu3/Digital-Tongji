"""AN5 oblique view (745x567). For architectural alignment only, not surveying.
Camera model as for JT1. Corners are at the top of the parapet and base.
Use the pre-digitisation of the wings to inform roof layout independently.
"""
from match_teaching import Photo,local,np,teaching_frame,TEACH_IDS,REG
A,B,C=map(teaching_frame,TEACH_IDS[:3])
fit=[
 ('A-SE', A(44.49,-17.53,19.55),(242.,53.)),
 ('A-SW', A(-31.35,-17.67,19.55),(475.,54.)),
 ('A-NE', A(44.63,17.58,19.55),(211.,104.)),
 ('A-NW', A(-30.98,17.61,19.55),(477.,105.)),
 ('X22-NW', A(-64.79,17.63,15.93),(589.,112.)),
 ('X22-SW', A(-64.96,-17.36,15.93),(575.,61.)),
 ('B-SE', B(53.51,-15.06,17.65),(170.,175.)),
 ('B-SW', B(-53.6,-15.,17.65),(609.,177.)),
 ('B-NE', B(53.6,15.06,17.65),(127.,256.)),
 ('B-NW', B(-53.6,14.81,17.65),(631.,257.)),
 ('C-SE', C(54.93,-6.72,17.30),(76.,349.)),
 ('C-SW', C(-54.95,-6.83,17.30),(657.,351.)),
 ('C-NE', C(54.95,14.4,17.30),(18.,446.)),
 ('C-NW', C(-54.84,14.4,17.30),(681.,448.)),
]
test=[
 ('B-NW 底',B(-53.6,14.81,.14),(621.,319.)),
 ('C-NE 底',C(54.95,14.4,.14),(52.,515.)),
 ('C-NW 底',C(-54.84,14.4,.14),(665.,514.)),
 ('连廊 A 北',A(-19.22,17.62,10.7),(439.,130.)),
 ('连廊 B 北',B(13.65,15.09,10.7),(339.,287.)),
]
def solve():
    return Photo(fit,(745,567))
if __name__=='__main__':solve().save(fit,test,'AN5 · teachplan_02','abc_match.json')
