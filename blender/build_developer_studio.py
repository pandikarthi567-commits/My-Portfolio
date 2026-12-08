"""
Blender Python Script: Stylized 3D Developer Studio Scene
Run in Blender (3.6+ / 4.x) to regenerate & export `public/models/studio_scene.glb`:
    blender --background --python blender/build_developer_studio.py
"""

import math
import os
import bpy


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_material(name, base_color, metallic=0.2, roughness=0.4, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emission is not None and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def add_box(name, size, location, mat, rotation=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=location, rotation=rotation)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    obj.data.materials.append(mat)
    return obj


def build_studio():
    clear_scene()

    # Materials
    mat_desk = make_material("DeskWoodDark", (0.09, 0.10, 0.14), metallic=0.15, roughness=0.38)
    mat_metal = make_material("AnodizedMetal", (0.18, 0.21, 0.27), metallic=0.85, roughness=0.22)
    mat_screen_code = make_material(
        "ScreenCode", (0.04, 0.12, 0.22), metallic=0.1, roughness=0.15,
        emission=(0.22, 0.74, 0.97), emission_strength=2.2
    )
    mat_screen_ui = make_material(
        "ScreenUI", (0.15, 0.08, 0.03), metallic=0.1, roughness=0.15,
        emission=(0.98, 0.75, 0.14), emission_strength=2.0
    )
    mat_core = make_material(
        "HoloCore", (0.98, 0.75, 0.14), metallic=0.9, roughness=0.15,
        emission=(0.98, 0.75, 0.14), emission_strength=1.8
    )
    mat_lamp_glow = make_material(
        "LampGlow", (1.0, 0.85, 0.45), metallic=0.0, roughness=0.1,
        emission=(1.0, 0.78, 0.30), emission_strength=4.5
    )
    mat_keycap = make_material("Keycap", (0.14, 0.16, 0.22), metallic=0.2, roughness=0.45)
    mat_mug = make_material("CeramicMug", (0.92, 0.90, 0.86), metallic=0.05, roughness=0.25)

    # Desk tabletop & legs
    add_box("DeskTop", (3.6, 1.8, 0.12), (0, 0, 0), mat_desk)
    for lx, ly in [(-1.6, -0.75), (1.6, -0.75), (-1.6, 0.75), (1.6, 0.75)]:
        add_box(f"DeskLeg_{lx}_{ly}", (0.1, 0.1, 1.3), (lx, ly, -0.7), mat_metal)

    # Primary Monitor + Stand
    add_box("MonitorStandBase", (0.55, 0.38, 0.04), (0, 0.45, 0.08), mat_metal)
    add_box("MonitorStandNeck", (0.10, 0.08, 0.45), (0, 0.55, 0.30), mat_metal)
    add_box("MainMonitorFrame", (1.65, 0.07, 0.95), (0, 0.52, 0.82), mat_metal)
    add_box("MainMonitorScreen", (1.55, 0.02, 0.85), (0, 0.48, 0.82), mat_screen_code)

    # Secondary Angled Monitor
    add_box(
        "SideMonitorFrame", (1.05, 0.06, 0.72), (-1.28, 0.28, 0.72),
        mat_metal, rotation=(0, 0, math.radians(-26))
    )
    add_box(
        "SideMonitorScreen", (0.96, 0.02, 0.64), (-1.26, 0.25, 0.72),
        mat_screen_ui, rotation=(0, 0, math.radians(-26))
    )

    # Mechanical Keyboard & Mousepad
    add_box("DeskMat", (1.5, 0.68, 0.015), (0, -0.25, 0.068), mat_metal)
    add_box("KeyboardBase", (0.85, 0.30, 0.04), (-0.08, -0.24, 0.095), mat_keycap)

    # Articulated Desk Lamp
    add_box("LampBase", (0.28, 0.28, 0.04), (1.35, 0.38, 0.08), mat_metal)
    add_box("LampArmLower", (0.05, 0.05, 0.65), (1.35, 0.38, 0.42), mat_metal, rotation=(math.radians(15), 0, 0))
    add_box("LampHead", (0.24, 0.32, 0.12), (1.28, 0.22, 0.78), mat_metal, rotation=(math.radians(-25), 0, math.radians(20)))
    add_box("LampBulb", (0.16, 0.22, 0.04), (1.27, 0.20, 0.72), mat_lamp_glow, rotation=(math.radians(-25), 0, math.radians(20)))

    # Coffee Mug
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.09, depth=0.20, location=(0.92, -0.28, 0.16))
    mug = bpy.context.active_object
    mug.name = "CoffeeMug"
    mug.data.materials.append(mat_mug)

    # Floating Holographic Core above desk
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.22, location=(1.15, -0.05, 0.55))
    core = bpy.context.active_object
    core.name = "FloatingHoloCore"
    core.data.materials.append(mat_core)

    # Keyframe animation on FloatingHoloCore (hover + spin)
    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = 120
    core.location = (1.15, -0.05, 0.52)
    core.rotation_euler = (0, 0, 0)
    core.keyframe_insert(data_path="location", frame=1)
    core.keyframe_insert(data_path="rotation_euler", frame=1)

    core.location = (1.15, -0.05, 0.68)
    core.rotation_euler = (math.radians(180), math.radians(90), math.radians(180))
    core.keyframe_insert(data_path="location", frame=60)
    core.keyframe_insert(data_path="rotation_euler", frame=60)

    core.location = (1.15, -0.05, 0.52)
    core.rotation_euler = (math.radians(360), math.radians(180), math.radians(360))
    core.keyframe_insert(data_path="location", frame=120)
    core.keyframe_insert(data_path="rotation_euler", frame=120)

    out_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "models")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "studio_scene.glb")
    bpy.ops.export_scene.gltf(filepath=out_path, export_format="GLB", export_animations=True)
    print(f"Exported Blender studio scene to {out_path}")


if __name__ == "__main__":
    build_studio()
