"""Art-directed sun directions shared between the viewport and Blender.

Azimuth is measured counterclockwise from the east in model coordinates.
These are composition settings and not timestamps or a solar survey.
"""
# azimuth from +X towards +Y. Dusk is reserved for selected shots.
LIGHTS={4:(-122,False),7:(-72,False),8:(-108,False),12:(-119,False),14:(-61,False),
    19:(-146,False),21:(-110,False),22:(-106,False),23:(-66,False),24:(-78,False),
    25:(-94,False),26:(-123,False),27:(-76,False),28:(-84,False),29:(-106,False),30:(169,True),31:(-143,False)}
LIGHTS.update({32:(-134,False),33:(49,False),35:(-124,False),36:(-103,False),38:(-127,False)})
LIGHTS.update({40:(-141,False),41:(-146,False),42:(-149,False),43:(117,False),44:(-98,False),45:(-55,False),46:(-137,False),47:(-121,False)})
LIGHTS.update({48:(-33,False),49:(38,False),50:(-125,False),51:(-125,False),52:(-125,False)})
LIGHTS.update({53:(-128,False),54:(-94,False),55:(-153,False)})
LIGHTS.update({56:(-143,False),57:(-111,False),58:(-46,False),59:(-71,False),60:(-134,False),61:(-89,False),62:(145,False),63:(-98,False)})
LIGHTS.update({64:(-136,False),65:(-107,False),66:(48,False),67:(-107,False),68:(-53,False),69:(-61,False),70:(-37,False),71:(-61,False)})
LIGHTS.update({72:(-152,False),73:(-113,False),74:(-81,False),75:(-158,False)})
LIGHTS.update({76:(-72,False),77:(-146,False),78:(-38,False),79:(-68,False),80:(-68,False),81:(-44,False),82:(14,False),83:(-45,False),84:(-116,False),85:(-87,False)})
LIGHTS.update({86:(89,False),87:(38,False),88:(95,False),89:(54,False)})
LIGHTS.update({90:(-29,False),91:(-102,False),92:(-32,False),93:(-21,False),94:(-103,False),95:(-77,False),96:(-132,False)})
LIGHTS.update({97:(-92,False),98:(-104,False),99:(-142,False),100:(-83,False),101:(31,False)})
LIGHTS.update({102:(115,False),103:(-115,False),104:(-159,False),105:(127,False),106:(-102,False),107:(-145,False),108:(-37,False),109:(-68,False),110:(-156,False)})
LIGHTS.update({111:(-104,False),112:(-132,False),113:(-133,False),114:(-129,False),115:(-113,False),116:(131,False),117:(-120,False)})
LIGHTS.update({118:(29,False),119:(57,False),120:(-107,False),121:(83,False)})
LIGHTS.update({122:(-38,False),123:(89,False),124:(69,False)})
LIGHTS.update({125:(-67,False),126:(-18,False),127:(-63,False),128:(-92,False),129:(158,False),130:(-78,False),131:(-107,False),132:(172,False),133:(-53,False),134:(-133,False),135:(-96,False),136:(-115,False)})
LIGHTS.update({137:(-32,False),138:(-84,False),139:(-34,False),140:(-60,False),141:(-137,False),142:(-23,False),143:(-132,False),144:(-35,False),145:(-28,False),146:(-83,False),147:(-52,False),148:(-62,False),149:(-21,False),150:(-115,False),151:(-26,False),152:(-78,False)})
LIGHTS.update({154:(-45,False),155:(-123,False),156:(-53,False),157:(-91,False),158:(-106,False),159:(-72,False),160:(-95,False),161:(-114,False),162:(-24,False),163:(-150,False)})
LIGHTS.update({164:(-62,False)})
LIGHTS.update({170:(108,False),171:(-99,False),172:(127,False),173:(-56,False),174:(152,False)})
LIGHTS.update({175:(-34,False),176:(-43,False),177:(-61,False),178:(-89,False),179:(-112,False)})
LIGHTS.update({449:(-33,False),450:(-46,False),451:(-36,False),452:(-32,False),453:(-28,False),
               454:(-35,False),455:(-57,False),456:(-42,False),457:(-42,False),458:(-61,False),
               459:(-94,False),460:(-89,False),461:(-87,False),462:(-34,False)})
LIGHTS.update({180:(-74,False),181:(-52,False),182:(12,False),183:(-97,False),184:(-55,False)})
LIGHTS.update({185:(-36,False),186:(-146,False),187:(-84,False),188:(-87,False),189:(-105,False),190:(-97,False)})
LIGHTS.update({191:(-59,True),192:(-56,False),193:(-71,False),194:(-28,False),195:(-53,False),196:(-51,False),
             197:(-37,False),198:(-53,False),199:(-104,False),200:(-68,False)})
LIGHTS.update({201:(-131,False),202:(-136,False),203:(-143,False),204:(67,False),205:(-69,False),206:(-154,False),207:(-42,False)})
LIGHTS.update({208:(67,False),209:(-63,False),210:(107,False),211:(-51,False),212:(46,False),213:(-55,False),214:(-48,False)})
LIGHTS.update({218:(-114,False),219:(-147,False),220:(-81,False),221:(-43,False),222:(-46,False),223:(-67,False),224:(-62,False),225:(-121,False),226:(-85,False)})
LIGHTS.update({227:(-56,True),228:(-148,False),229:(-22,False),230:(-47,False),231:(-65,False),232:(-107,False)})
LIGHTS.update({247:(23,False),248:(-127,False),249:(-81,False),250:(-137,False),251:(-78,False),252:(-74,False),253:(-140,False),254:(-87,False)})
LIGHTS.update({330:(77,False),331:(105,False),332:(111,False),333:(83,False)})
LIGHTS.update({325:(-104,False),326:(152,False),327:(-124,False),328:(114,False),329:(-121,False)})
LIGHTS.update({308:(-64,False),309:(-111,False),310:(-92,False),311:(-148,False),312:(-69,False),313:(-91,False),314:(-96,False),315:(-42,False),316:(65,False),317:(131,False),318:(174,False),319:(178,False),320:(169,False),321:(148,False),322:(177,False),323:(-8,False),324:(-18,False)})
LIGHTS.update({303:(64,False),304:(-91,False),305:(-142,False),306:(8,False),307:(-127,False),56:(3,False),57:(-37,False)})
LIGHTS.update({295:(-85,False),296:(108,False),297:(-94,False),298:(-96,False),299:(-115,False),300:(-138,False),301:(-106,False),302:(-102,False)})
LIGHTS.update({281:(14,False),282:(-108,False),283:(-121,False),284:(81,False),285:(156,False),286:(167,False)})
LIGHTS.update({268:(-84,False),269:(-111,False),270:(-83,False),271:(-49,False),272:(29,False),273:(-161,False),274:(-143,False),275:(-159,False),276:(141,False),277:(-142,False),278:(-33,False),279:(-75,False),280:(-93,False)})
LIGHTS.update({262:(154,False),263:(144,False),264:(158,False),265:(127,False),266:(140,False),267:(18,True)})
LIGHTS.update({256:(63,False),257:(82,False),258:(87,False),259:(113,False),260:(33,False),261:(31,False)})
LIGHTS.update({336:(-74.,False),337:(-128.,False),338:(-115.,False),339:(-68.,False),340:(-59.,False),341:(-93.,False),342:(-128.,False),343:(-66.,False),344:(-44.,False),345:(-18.,False),346:(-18.,False),347:(-18.,False)})

LIGHTS[93]=(-49.,False)
LIGHTS.update({367:(-69.,False),368:(-56.,False),369:(-72.,False),370:(29.,False),371:(-43.,False),
               372:(61.,False),373:(-129.,False),374:(-63.,False)})
LIGHTS.update({375:(60.,False),376:(112.,False),377:(97.,False),378:(81.,False),379:(29.,False)})
LIGHTS.update({380:(-67.,False),381:(-118.,False),382:(-58.,False)})
LIGHTS.update({27:(-153.,False),383:(46.,False),384:(-8.,False),385:(-147.,False),
               386:(-133.,False),387:(-118.,False),388:(23.,False),389:(-118.,False)})
LIGHTS.update({323:(158,False),324:(-17,False),390:(-20,False),391:(-17,False),
               392:(157,False),393:(-14,False),394:(158,False),395:(161,False)})
LIGHTS.update({396:(-155,False),397:(-132,False),398:(-137,False),399:(-118,False),400:(-145,False)})
from daily import VIEWS as LIFE_VIEWS
LIGHTS.update({i:(entry[5],False) for i,entry in LIFE_VIEWS.items()})
LIGHTS.update({413:(-108,False),414:(-157,False),415:(-68,False),416:(-148,False),
               417:(-98,False),418:(-44,False),420:(-130,False)})
LIGHTS.update({421:(-51,False),422:(-6,False),423:(-37,False),424:(-67,False),
               425:(-29,False),426:(-16,False),427:(-61,False),428:(-61,False),
               429:(-42,False),430:(-42,False),431:(-42,False),432:(-87,False)})
LIGHTS.update({433:(168,False),434:(138,False),435:(177,False),436:(84,False)})
LIGHTS.update({437:(-122,False),438:(-105,False),439:(-109,False),440:(-143,False),441:(-127,False),442:(-135,False),443:(-138,False),444:(-92,False),445:(-113,False),446:(-154,False),447:(-137,True),448:(-102,False)})
LIGHTS.update({165:(96,False),166:(168,False),167:(158,False),168:(152,False),169:(-37,False),
               463:(139,False),464:(176,False),465:(150,False),466:(151,False),467:(108,False),
               468:(114,False),469:(129,False),470:(149,False),471:(137,False),472:(114,False),
               473:(114,False),474:(114,False),475:(114,False),476:(114,False),477:(67,False),478:(168,True)})
LIGHTS.update({185:(-41,False),186:(-143,False),187:(-84,False),188:(-96,False),189:(-96,False),190:(-97,False),
               334:(-96,False),335:(-96,False),479:(-73,False),480:(-44,False),481:(-116,False),
               482:(-96,False),483:(-19,False),484:(-54,False),485:(-32,False),486:(-32,False),487:(-127,False),
               488:(-78,False),489:(-96,False),490:(-96,False),491:(-96,False),492:(-47,False),493:(-42,False),
               494:(-42,False),495:(-42,False),496:(-46,False),497:(-77,False),498:(-32,True),499:(-37,False),500:(-37,False)})
LIGHTS.update({501:(-172,False),502:(-84,False),503:(-103,False),504:(134,False),505:(-77,False),506:(-72,False),507:(-72,False),508:(-49,False),509:(96,False),510:(159,False),511:(159,False),512:(149,False),513:(153,False),514:(131,False),515:(163,False),516:(-109,True)})
LIGHTS.update({517:(-119,False),518:(-86,False),519:(-58,False),520:(-82,False),521:(-111,False),522:(-95,False),
               523:(137,False),524:(161,False),525:(146,False),526:(178,False),527:(153,False),528:(123,False)})
LIGHTS.update({n:(-112,False) for n in range(529,537)})
LIGHTS.update({537:(144,False),538:(166,False),539:(194,False),540:(141,False),
               541:(193,False),542:(152,False),543:(191,False),544:(143,False)})
LIGHTS.update({545:(-142,False),546:(-157,False),547:(-151,False),548:(-48,False)})
LIGHTS.update({39:(70,False),553:(128,False),554:(63,False),555:(115,False),
               556:(102,False),557:(65,False),558:(101,False)})
LIGHTS.update({559:(32,False),560:(61,False),561:(73,False),562:(-66,False)})

def daylight_height(view):
    if int(view) in (122,418):return 69.44
    if int(view) in (50,51,53,54,55,414):return 56.339
    if int(view)==123:return 34.38
    return 37.79

def viewer_light(view):
    az,golden=lighting(view)
    if int(view)==123:az=71.315
    return (az,golden,daylight_height(view),18.3 if int(view)==30 else 7.65 if golden else 12.3)

def lighting(view):
    return LIGHTS.get(int(view),(-103.,False))
