from sports import *
def campus():
    terrain_all()
    sports()
    from memorial import entrance_monument
    entrance_monument()
    from crossings import promenade
    promenade()
    from gardens import gardens
    from artworks import installations
    from streets import streets
    streets()
    from pocketparks import park_scenes
    park_scenes()
    from waterfowl import flock
    flock()
    if HI:
        from sculling import crew
        crew()
    installations()
    gardens()
    from market import market_plaza
    market_plaza()
    from community import plaza
    plaza()
    if '--bare' not in sys.argv:
        from wetland import wetlands
        wetlands()
        from arbor import forest
        forest()
    if HI and '--no-context' not in sys.argv:
        from context import context
        context()
