import hashlib
import logging
import os

import requests
from django.core.cache import cache
from rest_framework.decorators import api_view, throttle_classes
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle

logger = logging.getLogger(__name__)

SERPER_URL = "https://google.serper.dev/shopping"
CACHE_SECONDS = 900
MAX_QUERY_LENGTH = 100


class SearchThrottle(AnonRateThrottle):
    """Limits each IP so one client can't use up the API credits."""
    rate = "20/min"


def normalise(item):
    return {
        "id": item.get("productId", ""),
        "name": item.get("title", "").strip(),
        "price": item.get("price", ""),
        "image": item.get("imageUrl", ""),
        "buy_url": item.get("link", ""),
        "source": item.get("source", ""),
        "rating": str(item.get("rating", "")),
    }


def search_products(query):
    response = requests.post(
        SERPER_URL,
        headers={"X-API-KEY": os.environ["SERPER_API_KEY"]},
        json={"q": query, "gl": "in", "hl": "en"},
        timeout=15,
    )
    response.raise_for_status()

    products, seen = [], set()
    for product in map(normalise, response.json().get("shopping", [])):
        key = (product["name"].lower(), product["source"].lower(), product["price"])
        if product["name"] and product["buy_url"] and key not in seen:
            seen.add(key)
            products.append(product)
    return products


@api_view(["GET"])
@throttle_classes([SearchThrottle])
def get_products(request):
    query = " ".join(request.GET.get("q", "").lower().split())
    if not query or len(query) > MAX_QUERY_LENGTH:
        return Response({"error": f"q must be 1-{MAX_QUERY_LENGTH} characters"}, status=400)

    try:
        start = int(request.GET.get("start", 0))
        limit = int(request.GET.get("limit", 60))
    except ValueError:
        return Response({"error": "start and limit must be numbers"}, status=400)
    if start < 0 or not 1 <= limit <= 100:
        return Response({"error": "start must be >= 0 and limit 1-100"}, status=400)

    if not os.environ.get("SERPER_API_KEY"):
        logger.error("SERPER_API_KEY is not set")
        return Response({"error": "Search is not configured"}, status=500)

    cache_key = "products:" + hashlib.sha256(query.encode()).hexdigest()
    products = cache.get(cache_key)
    if products is None:
        try:
            products = search_products(query)
        except (requests.RequestException, ValueError):
            logger.exception("Product search failed for %r", query)
            return Response({"error": "Search is unavailable, try again"}, status=502)
        # Cache empty results briefly so repeats don't spend credits
        cache.set(cache_key, products, CACHE_SECONDS if products else 60)

    return Response(products[start:start + limit])