# Loads the ship set in parts, so a scene can take the inside, the outside, or both. Used by scene files through exec.
import os
HERE_ = os.path.dirname(os.path.abspath(__file__)); _s = open(HERE_ + '/ship3d.py').read(); _m = ["# ---- Bolt, suited", "# ---- the hull: eight", "# ---- outside: a planet", "# ---- light", "for o in list(bpy.data.objects):\n    if o.name.startswith(('letter'"]; _i = [0] + [_s.index(k) for k in _m]
PART = {n: _s[_i[k]:_i[k + 1]] for k, n in enumerate(('setup', 'cast', 'inside', 'outside', 'light'))}
