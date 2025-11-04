import requests
import csv
import random
import time
from datetime import date

# === CONFIGURATION ===
OPENCORP_API_TOKEN = "VOTRE_API_TOKEN_OPENCORP"
EPEAT_API_KEY = "VOTRE_API_KEY_EPEAT"  # si disponible
OUTPUT_CSV = "suppliers_tech_ecorank_advanced.csv"
NUM_SUPPLIERS = 500

# === FONCTIONS ===

def fetch_companies_opencorp(query="technology", country=None, page=1, per_page=50):
    url = "https://api.opencorporates.com/v0.4/companies/search"
    params = {
        "q": query,
        "api_token": OPENCORP_API_TOKEN,
        "page": page,
        "per_page": per_page
    }
    if country:
        params["jurisdiction_code"] = country
    resp = requests.get(url, params=params)
    if resp.status_code != 200:
        return []
    data = resp.json().get("results", {}).get("companies", [])
    return [c["company"] for c in data]

def get_epeat_label(manufacturer_name):
    # Exemple simplifié : vérifier si fabricant est dans la registry EPEAT
    # Ici on simule par hasard ou via API s’il y a une vraie
    # Remarque : l’accès API EPEAT peut nécessiter une licence
    possible = ["EPEAT Gold", "EPEAT Silver", "EPEAT Bronze", None]
    return random.choice(possible)

def get_emissions_data(company_name):
    # Exemple simplifié : tenter de récupérer via CDP (ou dataset) sinon estimer
    # Dans ce prototype on effectue une estimation aléatoire
    scope1 = random.randint(50000, 200000)
    scope2 = random.randint(40000, 150000)
    scope3 = random.randint(300000, 1500000)
    return scope1, scope2, scope3, "estimation"

# === GENERATION CSV ===

with open(OUTPUT_CSV, "w", newline="", encoding="utf-8") as csvfile:
    writer = csv.writer(csvfile)
    writer.writerow([
        "supplier_id","name","country","city","website","industry_codes",
        "employees","annual_revenue_usd","eco_label","energy_efficiency_score",
        "recycled_material_pct","emissions_scope1","emissions_scope2","emissions_scope3",
        "total_emissions","emissions_source","transport_mode","avg_transport_km",
        "sustainability_rating","last_update"
    ])
    supplier_count = 10000
    page = 1
    per_page = 50
    while supplier_count < 10000 + NUM_SUPPLIERS:
        companies = fetch_companies_opencorp(page=page, per_page=per_page)
        if not companies:
            break
        for comp in companies:
            if supplier_count >= 10000 + NUM_SUPPLIERS:
                break
            name = comp.get("name","Unknown")
            country = comp.get("jurisdiction_code","")
            website = comp.get("homepage_url","")
            city = comp.get("registered_address_in_full","").split(",")[0] if comp.get("registered_address_in_full") else ""
            # Renseignements estimés
            industry_codes = "334111"
            employees = random.randint(1000, 200000)
            annual_revenue = random.randint(500000000, 200000000000)
            eco_label = get_epeat_label(name)
            energy_eff = random.randint(70, 95)
            recycled_pct = random.randint(20, 50)
            scope1, scope2, scope3, src = get_emissions_data(name)
            total_em = scope1 + scope2 + scope3
            transport_mode = random.choice(["maritime","aérien","routier"])
            avg_km = random.randint(1000, 7000)
            rating = random.choice(["A","B","C","D","E"])
            writer.writerow([
                f"OC{supplier_count}", name, country, city, website, industry_codes,
                employees, annual_revenue, eco_label, energy_eff, recycled_pct,
                scope1, scope2, scope3, total_em, src, transport_mode, avg_km,
                rating, date.today().isoformat()
            ])
            supplier_count += 1
        page += 1
        time.sleep(1)  # pour respecter les quotas API

print(f"CSV généré : {OUTPUT_CSV} ({NUM_SUPPLIERS} enregistrements approximatifs)")
