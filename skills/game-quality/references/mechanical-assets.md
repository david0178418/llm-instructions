# Check a mechanical asset before making variants

**Match the view first.** Overlay the model outline on the reference at the same projection, angle, scale and framing. Lock the camera before comparing revisions. Check landmarks such as axle centers and gaps between prongs. A flattened hull can match the outline almost exactly. Turn it sideways and compare with an independent view if available. With one reference, describe unseen depth and attachments as inferred.

**Check generated parts in isolation.** For a multipart blockout from a tool such as [PartCrafter](https://github.com/wgsxm/PartCrafter), hide the hull and move each intended component separately. A valid file with the requested number of meshes can still contain one fused assembly and a few loose fragments. Check for disconnected pieces and establish pivots before rigging.

**Exercise the exported model.** Load it through the game's importer. For moving parts, check that the mount stays fixed as a slider travels its track or a hinged arm swings about its pivot. Check intermediate poses, especially near thin obstacles. Refine the spacing until the fastest point moves less per sample than the smallest relevant feature. Sampling can still miss contact.

## Optional tools

- For a dimensioned mechanism, [Sculta](https://github.com/wrong-nebula/sculta) can check clearance before export. In 0.6.0, use `| unwrap()` for textured parts and set the arm's pivot last with `| pivot((0.25,0,0.4))`. Use the same origin for the sweep. A bare query can report a collision and still export. Require an explicit minimum gap, for example 5 mm in a meter-scale scene.

  ```text
  assert swing_clear(arm,stopper,origin=(0.25,0,0.4),axis=z,deg=90,steps=24) >= 0.005
  ```

  Choose steps for the actual geometry. For a slider, use `slide_clear(sled,post,dir=(1,0,0),dist=2,steps=40)` with the same kind of gap check. Export all named parts with `sculta-3d eval --scene --out joint.glb joint.sculta`. Check the imported axis after coordinate conversion.
- For repeatable surface variants, [Material Maker](https://github.com/RodZill4/material-maker) can export a graph's maps. Check UVs first. Apply the maps to the actual part under fixed lighting. For the 1.8 `GLTF/Plane` preset, use sRGB base color and linear packed occlusion (R), roughness (G) and metalness (B). Inspect seams and use masks to localize wear.

  For batch exports, bound the run time and check the files and dimensions. On Linux with software Vulkan, 1.8 wrote valid maps but kept running after reporting completion. Version 1.7 also ignored the requested size.
