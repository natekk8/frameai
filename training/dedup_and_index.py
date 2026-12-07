import os
import re
import glob
import json
import hashlib
from collections import defaultdict

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE_DIR = os.path.join(ROOT_DIR, "database")
OUT_DIR = os.path.join(ROOT_DIR, "training", "output")

HIGH_AUTHORITY_KEYWORDS = (
    "w3c", "wcag", "mdn", "material", "apple", "gov-uk", "ietf", "rfc",
    "baymard", "nngroup", "nn-g", "skill-md", "design-md", "motion-dev",
    "react-spring", "chrome", "web-dev", "radix", "design-tokens", "openapi",
    "json-schema", "gherkin", "android", "emilkowalski", "refactoring-ui",
)

TOPIC_RULES = [
    ("color_oklch_and_dark_mode", r"\b(oklch|oklab|helmholtz|kohlrausch|gamut|color-mix|dark mode|dark theme|tone-based|glassmorphism)\b"),
    ("contrast_wcag_and_apca", r"\b(apca|wcag|contrast|1\.4\.1|1\.4\.11|2\.4\.13|colorblind|color blindness|achromatopsia|deuteranopia)\b"),
    ("typography_and_fluid_clamp", r"\b(typography|type scale|font pairing|clamp\(|fluid type|tabular-nums|font-variant-numeric|text-box-trim|text-box-edge|line-clamp|overflow-wrap)\b"),
    ("grids_spacing_and_geometry", r"\b(8-point|8pt|8px grid|12-column|baseline grid|nested border|border-radius|concentric|gestalt|proximity|layered shadow|box shadow)\b"),
    ("responsive_mobile_and_thumb", r"\b(container quer|viewport unit|svh|dvh|lvh|thumb zone|bottom sheet|navigation rail|window-size|touch target|44pt|48dp|2\.5\.8|safe-area|mobile table)\b"),
    ("forms_validation_and_filters", r"\b(form design|input field|inline validation|on blur|checkout|filter|facet|debounced search|command palette|cmd-k|command bar)\b"),
    ("edge_states_and_loading", r"\b(empty state|error message|error state|skeleton|optimistic ui|5xx|loading state|pagination|virtualiz|infinite scroll|response time)\b"),
    ("keyboard_and_a11y", r"\b(keyboard|focus trap|character key shortcut|2\.1\.4|aria|apg|508)\b"),
    ("motion_physics_and_perf", r"\b(motion|spring|stiffness|damping|framer|css animation|will-change|prefers-reduced-motion|view transition|rail model|rendering performance|micro-interaction)\b"),
    ("anti_slop_and_craft", r"\b(ai slop|slop|purple gradient|inter font|uniform card|vibe-coded|desloppify|anti-slop)\b"),
    ("design_systems_and_archetypes", r"\b(linear|wise|airbnb|teenage engineering|swiss|brutalism|minimalist|liquid glass|design system|skill\.md|design\.md)\b"),
    ("engineering_standards", r"\b(rfc 2119|gherkin|openapi|json schema|design tokens|heuristic)\b"),
]

def authority_score(filename: str) -> int:
    low = filename.lower()
    for kw in HIGH_AUTHORITY_KEYWORDS:
        if kw in low:
            return 3
    return 1

def classify_topic(text: str, section_folder: str) -> str:
    sample = text[:2000].lower()
    best_topic = None
    best_hits = 0
    for topic, pattern in TOPIC_RULES:
        hits = len(re.findall(pattern, sample))
        if hits > best_hits:
            best_hits = hits
            best_topic = topic
    if best_topic:
        return best_topic
    fallback = {
        "01-anti-slop-design-systems": "design_systems_and_archetypes",
        "02-color-contrast-typography-grids": "color_oklch_and_dark_mode",
        "03-responsiveness-forms-edge-states-keyboard": "forms_validation_and_filters",
        "04-motion-physics-standards": "motion_physics_and_perf",
    }
    return fallback.get(section_folder, "design_systems_and_archetypes")

def split_into_chunks(text: str, min_chars: int = 350, max_chars: int = 2600) -> list[tuple[str, str]]:
    lines = text.splitlines()
    doc_title = ""
    if lines and lines[0].startswith("# "):
        doc_title = lines[0][2:].strip()

    sections = []
    cur_heading = doc_title or "Overview"
    cur_buf = []
    in_code = False

    for line in lines:
        s = line.strip()
        if s.startswith("```"):
            in_code = not in_code
        if not in_code and re.match(r"^#{1,3}\s+\S", line):
            if cur_buf:
                body = "\n".join(cur_buf).strip()
                if body:
                    sections.append((cur_heading, body))
                cur_buf = []
            cur_heading = re.sub(r"^#{1,3}\s+", "", line).strip()
        else:
            cur_buf.append(line)

    if cur_buf:
        body = "\n".join(cur_buf).strip()
        if body:
            sections.append((cur_heading, body))

    # Merge tiny consecutive sections and split overly long ones on paragraph boundaries
    merged = []
    for heading, body in sections:
        if merged and len(merged[-1][1]) < min_chars and len(merged[-1][1]) + len(body) <= max_chars:
            prev_h, prev_b = merged[-1]
            merged[-1] = (prev_h, f"{prev_b}\n\n### {heading}\n\n{body}")
        elif len(body) > max_chars:
            paras = body.split("\n\n")
            part = []
            part_len = 0
            part_idx = 1
            for p in paras:
                if part and part_len + len(p) > max_chars:
                    merged.append((f"{heading} (part {part_idx})", "\n\n".join(part)))
                    part = [p]
                    part_len = len(p)
                    part_idx += 1
                else:
                    part.append(p)
                    part_len += len(p) + 2
            if part:
                suffix = f" (part {part_idx})" if part_idx > 1 else ""
                merged.append((f"{heading}{suffix}", "\n\n".join(part)))
        else:
            merged.append((heading, body))

    return [(h, b) for h, b in merged if len(b.strip()) >= 120]

def get_shingles(text: str, k: int = 5) -> set[int]:
    words = re.findall(r"[a-z0-9]+", text.lower())
    if len(words) < k:
        return {hash(" ".join(words))} if words else set()
    return {hash(" ".join(words[i:i+k])) for i in range(len(words) - k + 1)}

def jaccard(a: set[int], b: set[int]) -> float:
    if not a or not b:
        return 0.0
    inter = len(a & b)
    if inter == 0:
        return 0.0
    return inter / (len(a) + len(b) - inter)

def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    files = sorted(
        glob.glob(os.path.join(BASE_DIR, "**", "*.md"), recursive=True)
        + glob.glob(os.path.join(BASE_DIR, "**", "*.txt"), recursive=True)
    )
    files = [f for f in files if os.path.basename(f) != "INDEX.md"]

    raw_chunks = []
    for fpath in files:
        rel = os.path.relpath(fpath, BASE_DIR).replace("\\", "/")
        sec_folder = rel.split("/")[0]
        auth = authority_score(rel)
        with open(fpath, "r", encoding="utf-8", errors="replace") as f:
            txt = f.read()
        for heading, body in split_into_chunks(txt):
            topic = classify_topic(f"{heading}\n{body}", sec_folder)
            norm = re.sub(r"\s+", " ", body.lower()).strip()
            exact_hash = hashlib.sha1(norm.encode("utf-8")).hexdigest()
            shingles = get_shingles(body, k=5)
            raw_chunks.append({
                "source_file": rel,
                "topic": topic,
                "authority": auth,
                "heading": heading,
                "text": body,
                "char_len": len(body),
                "exact_hash": exact_hash,
                "shingles": shingles,
            })

    # Sort highest authority and richest chunks first so deduplication preserves the best version
    raw_chunks.sort(key=lambda c: (-c["authority"], -c["char_len"]))

    seen_hashes = set()
    kept_by_topic = defaultdict(list)
    dropped_exact = 0
    dropped_near = 0

    for c in raw_chunks:
        if c["exact_hash"] in seen_hashes:
            dropped_exact += 1
            continue
        seen_hashes.add(c["exact_hash"])

        # Compare against kept chunks in the SAME topic for fast, accurate near-dedup
        is_near_dup = False
        for existing in kept_by_topic[c["topic"]]:
            if jaccard(c["shingles"], existing["shingles"]) >= 0.42:
                is_near_dup = True
                break
        if is_near_dup:
            dropped_near += 1
            continue

        kept_by_topic[c["topic"]].append(c)

    # Write knowledge_index.jsonl
    index_jsonl = os.path.join(OUT_DIR, "knowledge_index.jsonl")
    topic_counts = {}
    total_kept = 0
    total_chars = 0

    with open(index_jsonl, "w", encoding="utf-8") as out:
        idx = 1
        for topic in sorted(kept_by_topic.keys()):
            items = kept_by_topic[topic]
            topic_counts[topic] = len(items)
            for c in items:
                record = {
                    "chunk_id": f"k_{idx:05d}",
                    "topic": c["topic"],
                    "authority": c["authority"],
                    "source_file": c["source_file"],
                    "heading": c["heading"],
                    "char_len": c["char_len"],
                    "text": c["text"],
                }
                out.write(json.dumps(record, ensure_ascii=False) + "\n")
                total_kept += 1
                total_chars += c["char_len"]
                idx += 1

    report = {
        "source_files": len(files),
        "raw_chunks": len(raw_chunks),
        "dropped_exact_duplicates": dropped_exact,
        "dropped_near_duplicates": dropped_near,
        "kept_unique_chunks": total_kept,
        "kept_total_chars": total_chars,
        "estimated_tokens": int(total_chars / 3.8),
        "topics": topic_counts,
    }
    report_path = os.path.join(OUT_DIR, "dedup_report.json")
    with open(report_path, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2, ensure_ascii=False)

    print(json.dumps(report, indent=2, ensure_ascii=False))

if __name__ == "__main__":
    main()
