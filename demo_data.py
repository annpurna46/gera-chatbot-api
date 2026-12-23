"""Sample content for demos when the CMS is not running (CHATBOT_DEMO_DATA=true).

ILLUSTRATIVE ONLY: prices, areas, dates and report figures below are placeholders for
presentation and must never be shown to real customers. Real answers come from the CMS.
"""
import config

SITE = "https://www.gera.in"

PROJECTS = [
    {"project_id": 101, "name": "Gera's Island of Joy", "path": "/projects/island-of-joy/", "segment": ["residential"], "location": ["pune", "kharadi"], "concept": ["childcentric"], "status": ["ongoing"], "price": "Starting ₹1.15 Cr", "price_inr": 11500000, "configurations": "2 BHK, 3 BHK", "carpet_area_sqft": [720, 1050], "possession": "2028-06-30", "ready_to_move": False},
    {"project_id": 102, "name": "Gera's World of Joy", "path": "/projects/world-of-joy/", "segment": ["residential"], "location": ["pune", "kharadi"], "concept": ["childcentric"], "status": ["ongoing"], "price": "Starting ₹1.35 Cr", "price_inr": 13500000, "configurations": "2 BHK, 3 BHK", "carpet_area_sqft": [760, 1120], "possession": "2027-12-31", "ready_to_move": False},
    {"project_id": 103, "name": "Gera's Song of Joy", "path": "/projects/song-of-joy/", "segment": ["residential"], "location": ["pune", "kharadi"], "concept": ["childcentric"], "status": ["completed"], "price": "Starting ₹1.05 Cr", "price_inr": 10500000, "configurations": "1 BHK, 2 BHK, 3 BHK", "carpet_area_sqft": [480, 1000], "possession": None, "ready_to_move": True},
    {"project_id": 104, "name": "Gera's Emerald City", "path": "/projects/emerald-city/", "segment": ["residential"], "location": ["pune", "kharadi"], "concept": ["wellnesscentric"], "status": ["ongoing"], "price": "Starting ₹1.45 Cr", "price_inr": 14500000, "configurations": "2 BHK, 3 BHK", "carpet_area_sqft": [800, 1180], "possession": "2028-03-31", "ready_to_move": False},
    {"project_id": 105, "name": "Gera Greensville", "path": "/projects/greensville/", "segment": ["residential"], "location": ["pune", "kharadi"], "concept": ["wellnesscentric"], "status": ["completed"], "price": "Starting ₹95 L", "price_inr": 9500000, "configurations": "1 BHK, 2 BHK", "carpet_area_sqft": [450, 780], "possession": None, "ready_to_move": True},
    {"project_id": 106, "name": "Gera's Park View", "path": "/projects/park-view/", "segment": ["residential"], "location": ["pune", "kharadi"], "concept": ["wellnesscentric"], "status": ["ongoing"], "price": "Starting ₹1.6 Cr", "price_inr": 16000000, "configurations": "3 BHK, 4 BHK", "carpet_area_sqft": [1050, 1600], "possession": "2029-01-31", "ready_to_move": False},
    {"project_id": 107, "name": "Gera Commerzone", "path": "/projects/commerzone/", "segment": ["commercial"], "location": ["pune", "kharadi"], "concept": [], "status": ["completed"], "price": "on request", "price_inr": None, "configurations": "Office spaces", "carpet_area_sqft": [None, None], "possession": None, "ready_to_move": True},
]

_SITE_DOCS = [
    {"id": "d1", "type": "page", "title": "About Gera Developments", "url": f"{SITE}/about-us/",
     "text": "Gera Developments is a Pune-headquartered real estate developer with residential and commercial projects across Pune, Bengaluru, Goa and California.\nGera is known for two homes concepts: ChildCentric Homes and WellnessCentric Homes."},
    {"id": "d2", "type": "page", "title": "ChildCentric Homes", "url": f"{SITE}/childcentric-homes/",
     "text": "ChildCentric Homes is Gera's concept of designing homes and communities around children's needs: safe play areas, learning and activity spaces, and amenities that support a child's growth.\nProjects in this concept include Gera's Island of Joy, World of Joy and Song of Joy in Kharadi, Pune."},
    {"id": "d3", "type": "page", "title": "WellnessCentric Homes", "url": f"{SITE}/wellnesscentric-homes/",
     "text": "WellnessCentric Homes is Gera's concept of homes designed for the wellbeing of residents: green open spaces, fitness and recreation amenities, and healthy living design.\nProjects in this concept include Gera's Emerald City, Gera Greensville and Gera's Park View in Kharadi, Pune."},
    {"id": "d4", "type": "page", "title": "Gera Advantage", "url": f"{SITE}/gera-advantage/",
     "text": "The Gera Advantage covers what buyers get with a Gera home: a trusted developer, thoughtfully designed communities, quality construction, and a customer-first approach from booking to possession."},
    {"id": "d5", "type": "page", "title": "Book a site visit", "url": f"{SITE}/contact-us/",
     "text": "Buyers can enquire or book a site visit from the Contact Us page. The Gera team will arrange a visit to any project and answer questions about pricing, availability and possession."},
]

_REPORT_DOCS = [
    {"id": "r1", "type": "report", "title": "Pune Realty Report: market overview", "url": f"{SITE}/realty-reports/",
     "text": "Pune's residential market has seen steady demand, led by East Pune micro-markets such as Kharadi, Hadapsar and Wagholi, supported by IT and commercial employment hubs.\nBuyers are increasingly preferring larger homes (2 and 3 BHK) in well-planned communities with strong amenities."},
    {"id": "r2", "type": "report", "title": "Pune Realty Report: price trends", "url": f"{SITE}/realty-reports/",
     "text": "Prices in Pune's established micro-markets have appreciated gradually over the past years, with premium and mid-premium segments growing faster than affordable housing.\nKharadi continues to be one of the most sought-after micro-markets because of its connectivity and office ecosystem."},
    {"id": "r3", "type": "report", "title": "Pune Realty Report: what buyers want", "url": f"{SITE}/realty-reports/",
     "text": "Homebuyers rank location and connectivity first, followed by developer trust, amenities and green open spaces.\nFamily-oriented concepts such as child-friendly and wellness-oriented communities are gaining attention among end-users.\nThe full Realty Report can be downloaded from the Realty Reports section of gera.in."},
]


def documents(instance: str) -> list[dict]:
    return (_SITE_DOCS + [_project_doc(p) for p in PROJECTS]) if instance == "site" else _REPORT_DOCS


def _project_doc(p: dict) -> dict:
    lines = [
        f"Project: {p['name']}",
        f"Location: {', '.join(l.title() for l in p['location'])}, Pune" if "pune" not in p["location"] else f"Location: Kharadi, Pune",
        f"Segment: {p['segment'][0].title()}",
        f"Concept: {p['concept'][0].title() if p['concept'] else 'Commercial'}",
        f"Status: {p['status'][0].title()}",
        f"Price: {p['price']}",
        f"Configurations: {p['configurations']}",
        f"Possession: {p['possession'] or 'Ready to move'}",
    ]
    return {"id": f"p{p['project_id']}", "type": "project", "title": f"Project: {p['name']}", "url": SITE + p["path"], "text": "\n".join(lines)}


def search(where: dict) -> list[dict]:
    """Same filters as the CMS GraphQL search, applied to the sample projects."""
    def hit(p):
        for key, field in (("segment", "segment"), ("concept", "concept"), ("location", "location"), ("projectStatus", "status")):
            if key in where and not set(where[key]) & set(p[field]):
                return False
        if "configuration" in where:
            conf = p["configurations"].lower().replace(" ", "-")
            if not any(c in conf for c in where["configuration"]):
                return False
        if "priceMax" in where and (p["price_inr"] is None or p["price_inr"] > where["priceMax"]):
            return False
        if "priceMin" in where and (p["price_inr"] is None or p["price_inr"] < where["priceMin"]):
            return False
        if where.get("readyToMove") is True and not p["ready_to_move"]:
            return False
        return True

    out = [{k: v for k, v in p.items() if k != "price_inr"} for p in PROJECTS if hit(p)]
    if where.get("sortBy") == "PRICE_DESC":
        out.reverse()
    return out[:8]
