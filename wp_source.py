"""Client for the headless WordPress CMS: knowledge export and project search."""
import json
import urllib.error
import urllib.request

import config

PROJECT_SEARCH_QUERY = """
query ChatbotProjectSearch($where: RootQueryToProjectConnectionWhereArgs) {
  projects(first: 8, where: $where) {
    nodes {
      databaseId
      title
      uri
      projectSegments { nodes { name } }
      projectLocations { nodes { name } }
      projectConcepts { nodes { name } }
      projectStatuses { nodes { name } }
      projectDetails {
        priceLabel
        priceOnRequest
        configurationLabel
        carpetAreaMin
        carpetAreaMax
        possessionDate
        readyToMove
      }
    }
  }
}
"""


class SourceError(RuntimeError):
    pass


def _request(url: str, data: dict | None = None, headers: dict | None = None, timeout: float = 30) -> dict:
    body = json.dumps(data).encode() if data is not None else None
    req = urllib.request.Request(url, data=body, headers={"Accept": "application/json", **(headers or {})})
    if body is not None:
        req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        raise SourceError(f"CMS returned HTTP {exc.code} for {url}") from exc
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
        raise SourceError(f"CMS request failed for {url}: {exc}") from exc


def fetch_documents(instance: str) -> list[dict]:
    """All published knowledge documents for one assistant instance."""
    try:
        if not config.GERA_API_KEY:
            raise SourceError("GERA_API_KEY is not set")
        payload = _request(
            f"{config.WP_BASE_URL}/wp-json/gera/v1/knowledge?instance={instance}",
            headers={"X-Gera-Key": config.GERA_API_KEY},
        )
    except SourceError:
        if not config.DEMO_DATA:
            raise
        import demo_data

        return demo_data.documents(instance)
    documents = payload.get("documents")
    if not isinstance(documents, list):
        raise SourceError("Unexpected knowledge export shape")
    return documents


def search_projects(where: dict) -> list[dict]:
    """Structured project search through the CMS GraphQL filters (public data only)."""
    try:
        payload = _request(f"{config.WP_BASE_URL}/graphql", data={"query": PROJECT_SEARCH_QUERY, "variables": {"where": where}}, timeout=15)
    except SourceError:
        if not config.DEMO_DATA:
            raise
        import demo_data

        return demo_data.search(where)
    if payload.get("errors"):
        raise SourceError(payload["errors"][0].get("message", "GraphQL error"))
    nodes = (((payload.get("data") or {}).get("projects") or {}).get("nodes")) or []

    def names(node: dict, key: str) -> list[str]:
        return [n["name"] for n in ((node.get(key) or {}).get("nodes") or [])]

    results = []
    for node in nodes:
        details = node.get("projectDetails") or {}
        results.append(
            {
                "project_id": node.get("databaseId"),
                "name": node.get("title"),
                "path": node.get("uri"),
                "segment": names(node, "projectSegments"),
                "location": names(node, "projectLocations"),
                "concept": names(node, "projectConcepts"),
                "status": names(node, "projectStatuses"),
                "price": "on request" if details.get("priceOnRequest") else details.get("priceLabel"),
                "configurations": details.get("configurationLabel"),
                "carpet_area_sqft": [details.get("carpetAreaMin"), details.get("carpetAreaMax")],
                "possession": (details.get("possessionDate") or "")[:10] or None,
                "ready_to_move": bool(details.get("readyToMove")),
            }
        )
    return results
