# backend/compute_scores.py

import re

# Benchmarks sectoriels (exemples)
BENCHMARKS = {
    "components": {"co2_per_unit": 50},
    "hardware": {"co2_per_unit": 100},
    "cloud": {"co2_per_kwh": 0.0002},
    "reconditioned": {"co2_per_unit": 20},
    "default": {"co2_per_unit": 50},
}

# Points certifications
CERT_POINTS = {
    "ISO 14001": 20,
    "ISO 26000": 15,
    "B Corp": 25,
    "GOTS": 20,
    "FSC": 15,
    "Fair Trade": 15,
    "EPEAT": 15,
    "RoHS": 10,
    "ISO 50001": 10,
    "EPEAT Gold": 18,
}

# Poids adaptatifs par profil
PROFILE_WEIGHTS = {
    "hardware": {"env": 0.45, "social": 0.25, "gov": 0.20, "cert": 0.10},
    "components": {"env": 0.50, "social": 0.20, "gov": 0.20, "cert": 0.10},
    "cloud": {"env": 0.35, "social": 0.30, "gov": 0.25, "cert": 0.10},
    "reconditioned": {"env": 0.40, "social": 0.25, "gov": 0.25, "cert": 0.10},
    "default": {"env": 0.40, "social": 0.30, "gov": 0.20, "cert": 0.10},
}

# Helpers
def parse_percent(v):
    if isinstance(v, (int, float)):
        return v
    if not v:
        return 0
    m = re.search(r"(\d+(\.\d+)?)", str(v))
    return float(m.group(1)) if m else 0

def safe_number(v, fallback=0):
    try:
        return float(v)
    except:
        return fallback

# -------------------
# Pilier Environnemental
# -------------------
def compute_co2_score(provider, profile_key="default"):
    co2_value = 0
    if provider.get("metrics") and provider["metrics"].get("co2"):
        m = re.search(r"(\d+(\.\d+)?)", str(provider["metrics"]["co2"]))
        if m:
            co2_value = float(m.group(1))
    benchmark = BENCHMARKS.get(profile_key, BENCHMARKS["default"]).get("co2_per_unit", 50)
    if benchmark <= 0:
        return 50
    score = max(0, min(100, round(100 * (1 - co2_value / benchmark))))
    return score

def compute_environmental_score(provider, profile_key="default"):
    w = {"co2": 0.35, "water": 0.20, "waste": 0.20, "renewable": 0.15, "biodiversity": 0.10}
    co2 = compute_co2_score(provider, profile_key)
    renewable = max(0, min(100, parse_percent(provider.get("metrics", {}).get("energieRenouvelable", 0))))
    waste = max(0, min(100, parse_percent(provider.get("metrics", {}).get("recyclage", 0))))
    water_metric = parse_percent(provider.get("metrics", {}).get("eau_m3_par_unite", 0))
    water = 50 if water_metric <= 0 else max(0, min(100, round(100 * (1 - water_metric / 100))))
    biodiversity = parse_percent(provider.get("metrics", {}).get("biodiversite_score", 50))
    env = round(co2 * w["co2"] + water * w["water"] + waste * w["waste"] + renewable * w["renewable"] + biodiversity * w["biodiversity"])
    return max(0, min(100, env))

# -------------------
# Pilier Social
# -------------------
def compute_social_score(provider):
    weights = {"conditions":0.3, "rights":0.25, "training":0.2, "health":0.15, "community":0.1}
    salary_ratio = safe_number(provider.get("metrics", {}).get("salaire_moyen_vs_sm", 1))
    conditions = max(0, min(100, round((salary_ratio/2)*100)))
    rights_flags = (1 if provider.get("policies", {}).get("no_child_labour") else 0) + \
                   (1 if provider.get("policies", {}).get("non_discrimination") else 0)
    rights = round((rights_flags/2)*100)
    training = max(0, min(100, round((safe_number(provider.get("metrics", {}).get("heures_formation_par_employe",0))/40)*100)))
    accident_rate = safe_number(provider.get("metrics", {}).get("taux_accidents_pct",0))
    health = max(0, min(100, round(100*(1 - accident_rate/10))))
    community = 80 if provider.get("engagement", {}).get("impact_communautaire") else 50
    social = round(conditions*weights["conditions"] + rights*weights["rights"] + training*weights["training"] + health*weights["health"] + community*weights["community"])
    return max(0, min(100, social))

# -------------------
# Pilier Gouvernance
# -------------------
def compute_governance_score(provider):
    w = {"transparency":0.35, "ethics":0.3, "board":0.2, "risk":0.15}
    t_flags = sum([
        1 if provider.get("documents", {}).get("rse_report") else 0,
        1 if provider.get("documents", {}).get("audit_externe") else 0,
        1 if provider.get("documents", {}).get("cdp_report") else 0,
        1 if provider.get("documents", {}).get("csrd_compliant") else 0
    ])
    transparency = round((t_flags/4)*100)
    ethics = 85 if provider.get("policies", {}).get("anti_corruption") else 50
    board = 70 if provider.get("info", {}).get("diversite_conseil") else 50
    risk = 75 if provider.get("policies", {}).get("gestion_risques") else 45
    gov = round(transparency*w["transparency"] + ethics*w["ethics"] + board*w["board"] + risk*w["risk"])
    return max(0, min(100, gov))

# -------------------
# Pilier Certifications
# -------------------
def compute_certifications_score(provider):
    certs = provider.get("labels", []) + provider.get("certifications", [])
    points = 0
    for c in certs:
        points += CERT_POINTS.get(c, 5)
    return max(0, min(100, round(points)))

# -------------------
# Score Global
# -------------------
def computeGlobalScore(provider, profile_key="default"):
    env = compute_environmental_score(provider, profile_key)
    social = compute_social_score(provider)
    gov = compute_governance_score(provider)
    cert = compute_certifications_score(provider)
    weights = PROFILE_WEIGHTS.get(profile_key, PROFILE_WEIGHTS["default"])
    global_score = round(env*weights["env"] + social*weights["social"] + gov*weights["gov"] + cert*weights["cert"])
    return {"score_global": max(0,min(100,global_score)), "breakdown":{"environnemental":env, "social":social, "gouvernance":gov, "certifications":cert}}

# -------------------
# Score produit
# -------------------
def computeProductScore(product, profile_key="components"):
    co2_val = parse_percent(product.get("score_durabilite", {}).get("empreinte_carbone", 0))
    recycl_pct = parse_percent(product.get("score_durabilite", {}).get("recyclabilite_pct", 0))
    duree = safe_number(product.get("caracteristiques_durables", {}).get("duree_vie_estimee_ans", 0))
    weights = {"empreinte":0.6,"recycl":0.3,"duree":0.1}
    benchmark = BENCHMARKS.get(profile_key, BENCHMARKS["default"]).get("co2_per_unit",50)
    empreinte_score = 50 if benchmark==0 else max(0, min(100, round(100*(1 - co2_val/benchmark))))
    duree_score = max(0, min(100, round((duree/5)*100)))
    product_score = round(empreinte_score*weights["empreinte"] + recycl_pct*weights["recycl"] + duree_score*weights["duree"])
    return max(0, min(100, product_score))
