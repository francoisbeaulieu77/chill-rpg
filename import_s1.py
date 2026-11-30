"""Extract layout and navigation from the local Godot v3."""
import json
import shutil
from pathlib import Path


OUTPUT = Path(__file__).resolve().parent
GAME = OUTPUT.parent / "RPG_Le_Creancier_au_seuil_v3"
DATA = GAME / "data/scenario1"


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def resource(path):
    return GAME / path.removeprefix("res://")


def read_plan(path):
    return [line[5:].rstrip() for line in path.read_text(encoding="utf-8-sig").splitlines()
            if len(line) > 5 and line[:3].strip().isdigit()]


def collect():
    dialogue = {}
    for path in sorted((DATA / "dialogues").glob("*.json")):
        dialogue.update(read_json(path))
    locations = {}
    for path in sorted((DATA / "lieux").glob("*.json")):
        key = path.stem
        if key == "quebec_avant_x2":
            continue
        data = read_json(path)
        grid = read_plan(resource(data["plan"]))
        if key in {"qg", "qg_epilogue"} and grid[10][18:20] == "#X" and grid[11][18:20] == ".K":
            # The imported threshold faces a cabinet. Align it with the free aisle.
            grid[10] = grid[10][:18] + "X#" + grid[10][20:]
        if key in {"qg", "qg_epilogue"}:
            for row in (3, 4):
                if grid[row][17] == "E":
                    grid[row] = grid[row][:17] + "#" + grid[row][18:]
        if key == "ecole" and grid[9][15] == "p" and grid[10][18] == "Z":
            # Keep the bank of lockers and give the classroom a clear aisle.
            grid[9] = grid[9][:15] + "###p" + grid[9][19:]
            grid[10] = grid[10][:18] + "..Z" + grid[10][21:]
            for prop in data["objets"]:
                if prop["case"] == [18, 10] and prop["image"].endswith("/casiers_bleus.png"):
                    prop["case"] = [20, 10]
        if key == "sept_portes":
            folder = "res://art/scenario1/decor/sept_portes/"
            data["objets"] = [
                {"image": folder + ("porte_noire.png" if number == "0" else "porte_fermee.png"),
                 "case": [x - 0.5, y - 0.5]}
                for number, (x, y) in data["portes"].items()
            ] + [{"image": folder + "bruleur.png", "case": data["bruleur"]}]
        points = []
        for item in data.get("sorties", []) + data.get("points", []):
            if not item.get("cases"):
                continue
            target = item.get("aller", "").removeprefix("lieu:")
            lines = dialogue.get(item.get("dialogue"), {})
            lines = lines.get("lignes", []) if isinstance(lines, dict) else []
            point = {"name": item["nom"], "cell": item["cases"][0], "target": target,
                     "passage": item in data.get("sorties", []) or item.get("dialogue") == "escalier_descente",
                     "dialogue": item.get("dialogue"), "conditions": item.get("si", []),
                     "text": lines[0].split("|")[-1] if lines else item["nom"]}
            if (point["passage"] and item["nom"].startswith("La porte") and len(item["cases"]) == 2
                    and item["cases"][0][1] == item["cases"][1][1]
                    and abs(item["cases"][0][0] - item["cases"][1][0]) == 1):
                point["doubleDoor"] = item["cases"]
            if not any(old["cell"] == point["cell"] and old["name"] == point["name"] for old in points):
                points.append(point)
        locations[key] = {"name": data["nom"], "grid": grid, "walk": data["sol"],
                          "start": data["depart"], "city": bool(data.get("ville")), "points": points,
                          "intro": data.get("entree", ""),
                          "minutes": data.get("minutes_par_case", 0)}
        locations[key]["props"] = [
            {"kind": Path(prop["image"]).stem, "cell": prop["case"], "size": prop.get("taille", [1, 1]),
             "angle": prop.get("rotation", 0)}
            for prop in data.get("objets", [])
            if not prop.get("si") and (not data.get("ville") or not prop.get("decalque"))
        ]
        for npc in data.get("pnj", []):
            if npc.get("dialogue"):
                points.append({"name": npc["nom"], "cell": npc["case"], "target": "",
                               "dialogue": npc["dialogue"], "conditions": npc.get("si", []),
                               "npc": npc["cle"], "text": npc["nom"]})
                if npc["cle"] != "armand":
                    child = "/enfants/" in npc.get("dossier", "") or npc["cle"] == "elodie"
                    locations[key]["props"].append({"kind": "npc_child" if child else "npc",
                                                    "cell": npc["case"], "size": [1, 1], "angle": 0})
        if key == "sept_portes":
            points.extend({"name": "Porte noire" if number == "0" else f"Porte {number}",
                           "cell": [x - 0.5, y - 0.5], "target": "",
                           "text": "La porte noire domine la salle." if number == "0"
                           else f"La porte {number} est fermée."}
                          for number, (x, y) in data["portes"].items())
            points.append({"name": "Le brûleur", "cell": data["bruleur"], "target": "",
                           "text": "Le vieux brûleur repose sur les dalles."})
    key = "terrain"
    grid = read_plan(DATA / "cartes/terrain.txt")
    locations[key] = {"name": "Terrain du pensionnat", "grid": grid, "walk": ".twpP:,",
                      "start": [14, len(grid) - 2], "city": False, "points": []}
    return locations


if __name__ == "__main__":
    maps = collect()
    source = f"export const places = {json.dumps(maps, ensure_ascii=False, indent=2)};\n"
    dialogues = {}
    for path in sorted((DATA / "dialogues").glob("*.json")):
        dialogues.update({key: node for key, node in read_json(path).items()
                          if isinstance(node, dict) and "lignes" in node})
    campaign = read_json(DATA / "scenario.json")
    inquiry = read_json(DATA / "enquete.json")
    source += f"export const dialogues = {json.dumps(dialogues, ensure_ascii=False, indent=2)};\n"
    source += f"export const campaign = {json.dumps(campaign, ensure_ascii=False, indent=2)};\n"
    source += f"export const inquiry = {json.dumps(inquiry, ensure_ascii=False, indent=2)};\n"
    (OUTPUT / "places-s1.js").write_text(source, encoding="utf-8")
    media = {}
    sources = {key: person["portrait"] for key, person in campaign["personnes"].items()}
    for name in ("Lucie", "Yvon", "Dominique", "Patrice"):
        sources[name] = f"res://art/portraits/{name.lower()}.png"
    sources.update({node["image"]: node["image"] for node in dialogues.values() if node.get("image")})
    (OUTPUT / "dialogue-media").mkdir(exist_ok=True)
    imports = []
    for index, (key, uri) in enumerate(sources.items()):
        path = resource(uri)
        if not path.is_file():
            continue
        target = f"{index}_{path.name}"
        shutil.copyfile(path, OUTPUT / "dialogue-media" / target)
        identifier = f"art{index}"
        imports.append(f"import {identifier} from './dialogue-media/{target}';")
        media[key] = identifier
    mapping = ", ".join(f"{json.dumps(key, ensure_ascii=False)}: {identifier}" for key, identifier in media.items())
    content = "\n".join(imports) + "\nexport const dialogueMedia = {" + mapping + "};\n"
    (OUTPUT / "dialogue-media.js").write_text(content, encoding="utf-8")
