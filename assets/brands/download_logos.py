
import os
import time
import requests
from ddgs import DDGS
from PIL import Image
from io import BytesIO

# Output directory
OUTPUT_DIR = "logos"
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Manufacturer logos
logos = {
    "Aiko Solar": "aiko.png",
    "Astronergy": "astronergy.png",
    "Blue Carbon": "bluecarbon.png",
    "BSLBATT": "bslbatt.png",
    "Codi": "codi.png",
    "Evolt": "evolt.png",
    "Fronius": "fronius.png",
    "GenixGreen": "genixgreen.png",
    "Hanchu ESS": "hanchu.png",
    "JSD Solar": "jsd.png",
    "Leoch": "leoch.png",
    "Livoltek": "livoltek.png",
    "Luxpower": "luxpower.png",
    "LVTOPSUN": "lvtop.png",
    "Polaris": "polaris.png",
    "Primax": "primax.png",
    "Risen Energy": "risen.png",
    "Shoto": "shoto.png",
    "Sigenergy": "sigenergy.png",
    "SMA": "sma.png",
    "Sunpro": "sunpro.png",
    "Svolt": "svolt.png",
    "Tesla": "tesla.png",
    "Trojan Battery": "trojan.png",
    "TW Solar": "tw-solar.png"
}

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                  "AppleWebKit/537.36 Chrome/120.0 Safari/537.36"
}


def search_logo(brand):
    """Search DuckDuckGo for a manufacturer's logo."""

    try:
        with DDGS() as ddgs:
            results = ddgs.images(
                f"{brand} official company logo transparent PNG",
                max_results=10
            )

            for result in results:
                image_url = result.get("image")

                if image_url:
                    return image_url

    except Exception as error:
        print(f"Search failed for {brand}: {error}")

    return None


def download_logo(brand, filename):
    """Download and convert logo to PNG."""

    print(f"\nSearching for {brand}...")

    image_url = search_logo(brand)

    if not image_url:
        print(f"NOT FOUND: {brand}")
        return False

    try:
        response = requests.get(
            image_url,
            headers=HEADERS,
            timeout=30
        )

        response.raise_for_status()

        # Open and validate image
        image = Image.open(BytesIO(response.content))

        # Convert to RGBA to preserve transparency
        image = image.convert("RGBA")

        # Resize while preserving aspect ratio
        image.thumbnail((1200, 1200), Image.Resampling.LANCZOS)

        # Save as PNG
        filepath = os.path.join(OUTPUT_DIR, filename)

        image.save(filepath, format="PNG", optimize=True)

        print(f"SUCCESS: {brand} -> {filename}")

        return True

    except Exception as error:
        print(f"DOWNLOAD FAILED: {brand}: {error}")
        return False


def main():

    successful = 0
    failed = []

    print("=" * 55)
    print("       SOLAR BRAND LOGO DOWNLOADER")
    print("=" * 55)

    for brand, filename in logos.items():

        result = download_logo(brand, filename)

        if result:
            successful += 1
        else:
            failed.append(brand)

        time.sleep(1)

    print("\n" + "=" * 55)
    print("DOWNLOAD SUMMARY")
    print("=" * 55)

    print(f"Total logos: {len(logos)}")
    print(f"Downloaded: {successful}")
    print(f"Failed: {len(failed)}")

    if failed:
        print("\nLogos requiring manual download:")

        for brand in failed:
            print(f" - {brand}")

    print(f"\nSaved in: {os.path.abspath(OUTPUT_DIR)}")


if __name__ == "__main__":
    main()
