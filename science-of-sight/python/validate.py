#!/usr/bin/env python3
"""
validate.py
Automated Verification & Quality Assurance Suite for The Science of Sight.
Validates HTML structure, scenes (1-10), assets, scripts, CSS, and interactivity.
"""

import os
import sys
import re

def get_project_root():
    current_dir = os.path.dirname(os.path.abspath(__file__))
    parent_dir = os.path.dirname(current_dir)
    if os.path.exists(os.path.join(parent_dir, "index.html")):
        return parent_dir
    if os.path.exists(os.path.join(os.getcwd(), "index.html")):
        return os.getcwd()
    return parent_dir

def run_validation():
    root = get_project_root()
    print("=" * 70)
    print("  RUNNING QUALITY ASSURANCE VALIDATION SUITE")
    print(f"  Root: {root}")
    print("=" * 70)

    errors = []
    warnings = []

    # 1. Verify index.html exists
    index_path = os.path.join(root, "index.html")
    if not os.path.exists(index_path):
        errors.append("index.html is missing!")
        return False
    
    with open(index_path, "r", encoding="utf-8") as f:
        html_content = f.read()

    # 2. Verify all 10 scenes exist
    print("[1/5] Checking 10 Presentation Scenes in DOM...")
    for i in range(1, 11):
        num_str = f"0{i}" if i < 10 else f"{i}"
        scene_id = f'id="scene-{num_str}"'
        if scene_id in html_content:
            print(f"  ✓ Scene {num_str} verified")
        else:
            errors.append(f"Scene {num_str} missing in index.html (expected {scene_id})")

    # 3. Verify CSS stylesheets
    print("\n[2/5] Validating Stylesheets...")
    css_files = ["main.css", "scenes.css", "animations.css", "responsive.css"]
    for cf in css_files:
        c_path = os.path.join(root, "css", cf)
        if os.path.exists(c_path):
            size_kb = os.path.getsize(c_path) / 1024
            print(f"  ✓ css/{cf} ({size_kb:.1f} KB)")
        else:
            errors.append(f"Missing css/{cf}")

    # 4. Verify JavaScript modules
    print("\n[3/5] Validating JavaScript Modules...")
    js_files = [
        "audio.js",
        "presenter.js",
        "navigation.js",
        "app.js",
        "scenes/scene01.js",
        "scenes/scene02.js",
        "scenes/scene03.js",
        "scenes/scene04.js",
        "scenes/scene05.js",
        "scenes/scene06.js",
        "scenes/scene07.js",
        "scenes/scene08.js",
        "scenes/scene09.js",
        "scenes/scene10.js"
    ]
    for jf in js_files:
        j_path = os.path.join(root, "js", jf)
        if os.path.exists(j_path):
            size_kb = os.path.getsize(j_path) / 1024
            print(f"  ✓ js/{jf} ({size_kb:.1f} KB)")
        else:
            errors.append(f"Missing js/{jf}")

    # 5. Verify Illustrations & Assets
    print("\n[4/5] Validating Vector & Image Assets...")
    asset_files = [
        "slide_01_hero.png",
        "slide_02_pathway.png",
        "slide_03_anatomy.png",
        "slide_04_pupil.png",
        "slide_05_accommodation.png",
        "slide_06_ray_diagram.png",
        "slide_07_retina.png",
        "slide_08_brain.png",
        "slide_09_conditions.png",
        "slide_10_synthesis.png"
    ]
    for af in asset_files:
        a_path = os.path.join(root, "assets", "illustrations", af)
        if os.path.exists(a_path):
            size_kb = os.path.getsize(a_path) / 1024
            print(f"  ✓ assets/illustrations/{af} ({size_kb:.1f} KB)")
        else:
            errors.append(f"Missing asset: assets/illustrations/{af}")

    # 6. Check interactive canvas and buttons in HTML
    print("\n[5/5] Checking Critical Interactive Hooks...")
    hooks = [
        ('scene-01-canvas', 'Scene 01 Hero Canvas'),
        ('scene-02-canvas', 'Scene 02 Optical Pathway Canvas'),
        ('pupil-canvas', 'Scene 04 Pupil Reflex Canvas'),
        ('lens-sim-canvas', 'Scene 05 Accommodation Canvas'),
        ('ray-tracing-canvas', 'Scene 06 Ray Tracing Canvas'),
        ('retina-micro-canvas', 'Scene 07 Photoreceptor Micro Canvas'),
        ('conditions-canvas', 'Scene 09 Refractive Errors Canvas'),
        ('presenter-drawer', 'Presenter Mode Drawer'),
        ('btn-toggle-presenter', 'Presenter Mode Button [P]'),
        ('btn-toggle-cinema', 'Cinema Mode Button [A]'),
        ('btn-toggle-sound', 'Audio Engine Button [M]'),
        ('btn-toggle-fullscreen', 'Fullscreen Button [F]')
    ]
    for h_id, desc in hooks:
        if f'id="{h_id}"' in html_content:
            print(f"  ✓ {desc} (id='{h_id}') verified")
        else:
            errors.append(f"Missing element: id='{h_id}' ({desc})")

    print("=" * 70)
    if errors:
        print(f"FAILED: {len(errors)} error(s) detected:")
        for err in errors:
            print(f"  ✗ {err}")
        return False
    else:
        print("ALL QUALITY ASSURANCE CHECKS PASSED PERFECTLY! (100% HEALTHY)")
        print("=" * 70)
        return True

if __name__ == "__main__":
    success = run_validation()
    sys.exit(0 if success else 1)

