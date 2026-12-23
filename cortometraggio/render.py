"""Configurazione di Cycles, cinepresa e scatto."""
from base import *
import sys
def prepara(w, h, spp):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.preferences.addon_enable(module='cycles')
    S = bpy.context.scene; R = S.render; R.engine = 'CYCLES'; c = S.cycles; c.device = 'CPU'
    c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .04; c.adaptive_min_samples = 8
    try: c.sampling_pattern = 'BLUE_NOISE'
    except Exception as e: print('salto', e)
    c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    for k, v in dict(denoising_prefilter='FAST', denoising_quality='BALANCED', max_bounces=3, diffuse_bounces=1, glossy_bounces=2, transmission_bounces=2, transparent_max_bounces=8, volume_bounces=0, sample_clamp_indirect=3., sample_clamp_direct=30., use_light_tree=True, caustics_reflective=False, caustics_refractive=False, use_fast_gi=False).items():
        try: setattr(c, k, v)
        except Exception as e: print('salto', k, e)
    R.use_persistent_data = True; R.resolution_x, R.resolution_y, R.resolution_percentage = w, h, 100
    S.view_settings.view_transform = 'Raw' if 'Raw' in [i.name for i in S.view_settings.bl_rna.properties['view_transform'].enum_items] else S.view_settings.view_transform
    I = R.image_settings
    try: I.media_type = 'IMAGE'
    except Exception: pass
    I.file_format = 'OPEN_EXR'; I.color_depth = '16'; I.color_mode = 'RGB'; I.exr_codec = 'ZIP'; S.render.fps = 12
    cam = bpy.data.cameras.new('cam'); cam.clip_end = 600; cam.clip_start = .02; S.camera = metti('cam', cam)
def camera(pos, tgt, lente=35, fuoco=None, f=4., rollio=0.):
    o = bpy.context.scene.camera; d = Vector(tgt) - Vector(pos); o.location = pos; q = d.to_track_quat('-Z', 'Y'); o.rotation_mode = 'QUATERNION'
    o.rotation_quaternion = q @ Quaternion((0, 0, 1), rollio); c = o.data; c.lens = lente; c.sensor_width = 36; c.dof.use_dof = fuoco is not None
    if fuoco is not None: c.dof.focus_distance = (Vector(fuoco) - Vector(pos)).dot(d.normalized()); c.dof.aperture_fstop = f / 4   # scala da miniatura
def scatta(path): R = bpy.context.scene.render; R.filepath = path; bpy.ops.render.render(write_still=True)
