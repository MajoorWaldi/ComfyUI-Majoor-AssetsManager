"""Offline CPU probe for ComfyUI's native caption and visual encoders.

Run with the host's Python. Does not launch ComfyUI or touch the asset index.
"""

import argparse
import os
import sys
from pathlib import Path


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--core", type=Path, default=Path(__file__).resolve().parents[4])
    parser.add_argument("--vision-dir", type=Path, help="Register for this process only")
    parser.add_argument("--vision", action="append", default=[], help="Comfy clip_vision filename")
    parser.add_argument("--caption", help="Multimodal text encoder filename")
    options = parser.parse_args()
    root = options.core.resolve()
    if not (root / "comfy" / "sd.py").is_file():
        parser.error("Pass --core pointing to the ComfyUI directory containing main.py")
    sys.path.insert(0, str(root))
    os.environ["HF_HUB_OFFLINE"] = "1"
    from comfy.cli_args import args

    args.cpu = True
    import folder_paths
    import utils.extra_config

    config = root / "extra_model_paths.yaml"
    if config.is_file():
        utils.extra_config.load_extra_path_config(str(config))
    if options.vision_dir:
        folder_paths.add_model_folder_path("clip_vision", str(options.vision_dir.resolve(strict=True)))
    for category in ("text_encoders", "clip_vision"):
        print(category, folder_paths.get_filename_list(category))
    if not (options.vision or options.caption):
        return

    import comfy.clip_vision
    import torch

    torch.set_num_threads(min(8, torch.get_num_threads()))
    with torch.inference_mode():
        image = torch.ones(1, 256, 256, 3)
        image[:, 42:214, 42:214, 1:] = 0
        for name in options.vision:
            path = folder_paths.get_full_path_or_raise("clip_vision", name)
            model = comfy.clip_vision.load(path)
            features = model.encode_image(image).image_embeds
            print(name, tuple(features.shape), "finite", torch.isfinite(features).all().item())
            del features, model
        if options.caption:
            from importlib import import_module

            from comfy_extras.nodes_textgen import TextGenerateV2

            clip, = import_module("nodes").CLIPLoader().load_clip(options.caption, device="cpu")
            result = TextGenerateV2.execute(
                clip=clip, prompt="Name the color and shape at the center in two words.",
                max_length=16, sampling_mode={"sampling_mode": "off"},
                images={"image1": image}, thinking=False, mtp="off",
            )
            print("Expected a red square. Received", result.args[0])


if __name__ == "__main__":
    main()
