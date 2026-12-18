"""Build the editable 3D uphill cycle and render the web atlas with Blender 4.3.

From the repository root run blender -b -t 8 -P blender/ascent.py
Pass -- preview to render only the first pose.
"""
import json
import sys
from pathlib import Path
from math import sin, cos, pi, sqrt

import bpy
import bmesh
import numpy as np
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / "node_modules/.cache/ascent"
CACHE.mkdir(parents=True, exist_ok=True)
PREVIEW = "preview" in sys.argv
W, H, COLS, ROWS = 300, 400, 8, 5
COUNT = COLS * ROWS
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 4 if PREVIEW else 8
scene.cycles.max_bounces = 2
scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.render.resolution_percentage = 100
scene.render.resolution_x, scene.render.resolution_y = W, H
scene.render.image_settings.color_mode = 'RGBA'
scene.render.fps = 24
scene.frame_end = COUNT
scene.world = bpy.data.worlds.new("Skylight")
scene.world.color = (.27, .36, .56)
scene.view_settings.exposure = -.68
scene.view_settings.look = "AgX - Medium High Contrast"


def material(name, rgb, gloss=.54, metal=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    shader = m.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*rgb, 1)
    shader.inputs["Roughness"].default_value = gloss
    shader.inputs["Metallic"].default_value = metal
    if not metal:
        shader.inputs["Specular IOR Level"].default_value = .26
        noise = m.node_tree.nodes.new("ShaderNodeTexNoise")
        noise.inputs["Scale"].default_value = 23
        noise.inputs["Detail"].default_value = 4
        bump = m.node_tree.nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = .27
        bump.inputs["Distance"].default_value = .007
        m.node_tree.links.new(noise.outputs["Fac"], bump.inputs["Height"])
        m.node_tree.links.new(bump.outputs["Normal"], shader.inputs["Normal"])
    return m


shell = material("Expedition orange", (.77, .084, .005), .51)
trim = material("Reinforced seams", (.34, .022, .006))
pants = material("Gaiters", (.029, .042, .074))
black = material("Webbing", (.009, .012, .02))
pack = material("Ripstop", (.04, .085, .125))
gold = material("Crampons", (.83, .33, .02), .28, .4)
steel = material("Hardware", (.42, .55, .65), .23, .65)
lens = material("Mirrored goggles", (.036, .22, .39), .11, .74)


def obj(name, data=None, parent=None, loc=(0, 0, 0)):
    ob = bpy.data.objects.new(name, data)
    scene.collection.objects.link(ob)
    ob.parent = parent
    ob.location = loc
    return ob


def cloth(parent, pos, size, mat, baffles=0):
    mesh = bpy.data.meshes.new(mat.name)
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=48 if baffles else 16, radius=1)
    if baffles:
        for v in bm.verts:
            x, y, z = v.co
            # Gather the down along the seams, adding small asymmetric folds.
            t = z + .018 * sin(4*x + 7*y)
            fold = 1 - .119 * abs(cos(baffles * pi * t / 2))**6
            fold += .041 * sin(23*x + 28*z) * cos(11*y - 4*z)
            f = fold * (1 + .34 * z*z)
            v.co.x *= f
            v.co.y *= f
    bm.to_mesh(mesh)
    bm.free()
    for face in mesh.polygons:
        face.use_smooth = True
    mesh.materials.append(mat)
    ob = obj(mat.name, mesh, parent, pos)
    ob.scale = size
    return ob


def cord(parent, points, radius, mat):
    curve = bpy.data.curves.new(mat.name, 'CURVE')
    curve.dimensions = '3D'
    curve.bevel_depth = radius
    curve.bevel_resolution = 2
    path = curve.splines.new('POLY')
    path.points.add(len(points)-1)
    for pt, xyz in zip(path.points, points):
        pt.co = (*xyz, 1)
    curve.materials.append(mat)
    return obj(mat.name, curve, parent)


def pose(ob, xyz, rotation):
    ob.location = xyz
    ob.rotation_euler = rotation
    ob.keyframe_insert("location")
    ob.keyframe_insert("rotation_euler")


def bone(ob, a, b):
    pose(ob, (a+b)/2, (b-a).to_track_quat('Z', 'Y').to_euler())
    ob.scale.z = (b-a).length
    ob.keyframe_insert("scale")


def joint(a, b, pole, length):
    axis = (b-a).normalized()
    normal = (pole - axis * axis.dot(pole)).normalized()
    return (a+b)/2 + normal * sqrt(max(.0001, length**2 - (b-a).length_squared/4))


body = obj("Chest")
head = obj("Hood", parent=body)
cloth(body, (0,0,.28), (.25,.189,.39), shell, 7)
cloth(body, (0,.218,.39), (.253,.17,.46), pack, 4)
cloth(body, (0,.215,.766), (.255,.18,.11), pants, 2)
cloth(body, (0,0,.045), (.247,.196,.064), black)
cord(body, [(0,-.192,.04),(0,-.19,.47),(0,-.146,.59)], .008, black)
cord(body, [(-.18,-.175,.37),(.18,-.175,.37)], .016, black)
cloth(body, (0,-.193,.37), (.027,.012,.022), steel)
cloth(head, (0,0,0), (.187,.18,.218), shell, 3)
cloth(head, (0,-.113,-.012), (.141,.101,.157), trim)
cloth(head, (0,-.131,-.012), (.13,.099,.147), black)
cloth(head, (0,-.196,.02), (.141,.054,.066), pants)
cloth(head, (0,-.204,.022), (.13,.055,.052), lens)
cloth(head, (0,-.208,-.062), (.085,.046,.071), black, 3)
cloth(head, (0,-.165,.118), (.054,.035,.025), pants)
cloth(head, (0,-.197,.118), (.018,.008,.016), steel)

limbs = {}
for s in (-1, 1):
    cord(body, [(s*.12,.30,.82),(s*.135,.198,.854),(s*.134,.109,.822),
                (s*.165,.061,.754),(s*.182,.066,.63)], .015, black)
    cloth(body, (s*.154,.08,.779),(.023,.016,.031),steel)
    cord(body, [(s*.171,.21,.61),(s*.158,0,.616),(s*.142,-.161,.47),
                (s*.15,-.167,.26),(s*.222,-.075,.14)], .026, black)
    cloth(body, (s*.15,-.178,.32), (.031,.018,.034), pants)
    cloth(body, (s*.194,.292,.36), (.097,.098,.31), pants, 3)
    cord(body, [(s*.163,-.154,.074),(s*.173,-.183,-.058),(s*.127,-.194,-.044),
                (s*.141,-.17,.064)],.009, gold)
    upper, lower, thigh, calf, boot, glove = limbs[s] = [
        obj(name) for name in ("Sleeve","Forearm","Thigh","Shin","Boot","Glove")]
    cloth(upper,(0,0,0),(.112,.107,.71),shell,4)
    cloth(upper,(0,0,-.29),(.108,.109,.039),trim)
    cord(upper,[(s*.077,-.051,-.41),(s*.085,-.073,-.1),(s*.081,-.068,.28)],.005,trim)
    cloth(lower,(0,0,.24),(.082,.083,.042),trim)
    cloth(lower,(0,0,0),(.094,.094,.68),shell,4)
    cloth(lower,(0,0,.39),(.088,.086,.22),black)
    cloth(glove,(0,0,0),(.069,.083,.099),black,3)
    cloth(glove,(-s*.047,-.046,.027),(.031,.043,.052),pants)
    cloth(thigh,(0,0,0),(.124,.128,.71),pants,4)
    cloth(thigh,(0,0,-.19),(.127,.131,.069),black)
    cloth(calf,(0,0,0),(.103,.099,.68),pants,5)
    cloth(calf,(0,0,-.41),(.103,.11,.245),black)
    cloth(boot,(0,-.053,.01),(.097,.181,.101),black,2)
    cloth(boot,(0,-.056,-.057),(.104,.187,.035),gold)
    cloth(boot,(0,-.055,-.076),(.103,.182,.027),black)
    for j in range(3):
        cord(boot,[(-.069,-.15+.034*j,.06), (0,-.135+.034*j,.104),
                   (.069,-.15+.034*j,.06)],.006,trim)
    if s == -1:
        cord(glove,[(0,0,.041),(0,.092,-.58)],.017,steel)
        cord(glove,[(0,0,.06),(0,.029,-.15)],.022,black)
        cord(glove,[(-.15,0,.02),(-.027,0,.066),(.11,0,.052)],.016,steel)

# The camera looks down the route, tracking the average uphill velocity.
camera = obj("Ridge camera", bpy.data.cameras.new("Tracking lens"), loc=(1.38,-6,3.36))
camera.rotation_euler = (Vector((0,0,.84))-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.type = 'ORTHO'
camera.data.ortho_scale = 2.32
scene.camera = camera
for pos, color, power, size in [((-3,-4,5),(.76,.86,1),380,4),
                                 ((2,2,4),(1,.74,.49),850,2.5),
                                 ((-1,1,2),(.46,.65,1),75,1)]:
    light = obj("Softbox", bpy.data.lights.new("Sky",'AREA'),loc=pos)
    light.rotation_euler = (Vector((0,0,1))-light.location).to_track_quat('-Z','Y').to_euler()
    light.data.color, light.data.energy, light.data.size = color,power,size


def smooth(x):
    x = max(0,min(1,x))
    return x*x*(3-2*x)


contacts = []
for frame in range(COUNT+1):
    scene.frame_set(frame+1)
    t = 2*frame/COUNT
    swing = sin(pi*t)
    load = cos(2*pi*t)
    hips = Vector((-.049*swing, .025, .817 - .041*load))
    pose(body, hips, (.48+.084*load, -.085*swing, .134*cos(pi*t)))
    pose(head,(0,-.062,.705),(-.29+.09*sin(2*pi*t), .04*swing, -.12*cos(pi*t)))
    bpy.context.view_layer.update()
    soles = []
    for s, (upper, lower, thigh, calf, boot, glove) in limbs.items():
        # Hold each foot in world space until the other has taken the load.
        phase = (t + (s>0)) % 2
        release = smooth((phase-1.04)/.92)
        lift = sin(pi*release)
        stride = .50 - phase + 2*release
        ankle = Vector((s*.153, -.306*stride, .105+.241*stride+.174*lift))
        hip = hips + Vector((s*.115,0,0))
        knee = joint(hip,ankle,Vector((s*.28,-1,0)),.431)
        bone(thigh,hip,knee)
        bone(calf,knee,ankle)
        pose(boot,ankle,(.38*lift,0,s*.105))
        contact = ankle + Vector((0,-.113,-.1-.174*lift))
        projected = world_to_camera_view(scene,camera,contact)
        soles.append([round(projected.x,4),round(1-projected.y,4),round(1-lift,3)])
        shoulder = body.matrix_world @ Vector((s*.212,0,.494))
        opposite = s*cos(pi*(t+.09))
        wrist = Vector((s*(.405+.036*opposite),-.409-.204*opposite,
                        .774+.13*opposite-.055*load))
        elbow = joint(shoulder,wrist,Vector((s*.52,1,-.4)),.353)
        bone(upper,shoulder,elbow)
        bone(lower,elbow,wrist)
        pose(glove,wrist,(.16*opposite,-s*.13,0))
    contacts.append(soles)

scene.frame_set(1)
scene.render.filepath = "//frames/trek-"
if not PREVIEW:
    (ROOT/"src/assets/trek-contacts.json").write_text(json.dumps(contacts[:COUNT]))
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/"blender/Ascent.blend"), compress=True)

# Pack the transparent Cycles frames into one WebP for the browser.
atlas = np.zeros((H*ROWS,W*COLS,4),dtype=np.float32)
for i in range(1 if PREVIEW else COUNT):
    scene.frame_set(i+1)
    scene.render.filepath = str(CACHE / f"step-{i:02}.png")
    bpy.ops.render.render(write_still=True)
    img = bpy.data.images.load(scene.render.filepath)
    row, col = divmod(i,COLS)
    y, x = (ROWS-row-1)*H, col*W
    atlas[y:y+H,x:x+W] = np.array(img.pixels[:]).reshape(H,W,4)
    bpy.data.images.remove(img)
if not PREVIEW:
    output = bpy.data.images.new("Trek",width=W*COLS,height=H*ROWS,alpha=True)
    output.pixels.foreach_set(atlas.ravel())
    output.file_format = 'WEBP'
    output.filepath_raw = str(ROOT/"src/assets/trek-cycle.webp")
    output.save()
