#!/usr/bin/env python3
"""Dispatch Desk seyrüsefer verisi derleyicisi.

OurAirports (kamu malı) meydan, pist ve seyrüsefer yardımcısı verisini ve
Natural Earth (kamu malı) kıyı çizgisi ve sınır verisini indirir, simülatörün
kapsadığı bölgeye göre filtreler ve data/navdata.json dosyasını üretir.
Yalnızca Python standart kütüphanesini kullanır; GitHub Actions'ta çalışır.
"""
import csv
import datetime
import io
import json
import os
import sys
import urllib.request

LAT_MIN, LAT_MAX, LON_MIN, LON_MAX = 28.0, 62.0, -12.0, 45.0
OA = "https://davidmegginson.github.io/ourairports-data/"
NE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/"
NAV_TYPES = {"VOR", "VOR-DME", "VORTAC", "DME", "NDB", "NDB-DME", "TACAN"}
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "navdata.json")


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "dispatch-desk-navdata (github.com/yavuzsirinkan/dispatch-desk)"})
    with urllib.request.urlopen(req, timeout=180) as r:
        return r.read()


def rows(name):
    text = get(OA + name).decode("utf-8")
    return list(csv.DictReader(io.StringIO(text)))


def inside(lat, lon, pad=0.0):
    return LAT_MIN - pad <= lat <= LAT_MAX + pad and LON_MIN - pad <= lon <= LON_MAX + pad


def num(v, cast=float):
    try:
        return cast(v)
    except (TypeError, ValueError):
        return None


def icao_of(a):
    for k in ("icao_code", "gps_code", "ident"):
        v = (a.get(k) or "").strip().upper()
        if len(v) == 4 and v.isalpha():
            return v
    return None


def build_airports():
    apts, ref = {}, {}
    for a in rows("airports.csv"):
        if a["type"] not in ("large_airport", "medium_airport"):
            continue
        if a["type"] == "medium_airport" and a.get("scheduled_service") != "yes":
            continue
        lat, lon = num(a["latitude_deg"]), num(a["longitude_deg"])
        code = icao_of(a)
        if lat is None or lon is None or not code or not inside(lat, lon):
            continue
        apts[code] = [a["name"], round(lat, 4), round(lon, 4), num(a["elevation_ft"], int),
                      a["iso_country"], a.get("municipality") or "", []]
        ref[a["id"]] = code
    for r in rows("runways.csv"):
        code = ref.get(r["airport_ref"])
        if not code or r.get("closed") == "1":
            continue
        length = num(r["length_ft"], int)
        if not length or length < 1500:
            continue
        hdg = num(r["le_heading_degT"])
        apts[code][6].append([r["le_ident"], r["he_ident"], length, num(r["width_ft"], int),
                              (r["surface"] or "").upper()[:12], r["lighted"] == "1",
                              round(hdg) if hdg is not None else None])
    for v in apts.values():
        v[6].sort(key=lambda x: -(x[2] or 0))
    return apts


def build_navaids():
    out = []
    for n in rows("navaids.csv"):
        if n["type"] not in NAV_TYPES:
            continue
        lat, lon = num(n["latitude_deg"]), num(n["longitude_deg"])
        if lat is None or lon is None or not inside(lat, lon):
            continue
        out.append([n["ident"], n["type"], num(n["frequency_khz"], int), round(lat, 3), round(lon, 3), n["name"]])
    out.sort(key=lambda x: (x[0], x[1]))
    return out


def clip_lines(name, step=0.02):
    gj = json.loads(get(NE + name))
    lines = []
    for f in gj["features"]:
        g = f.get("geometry") or {}
        parts = [g["coordinates"]] if g.get("type") == "LineString" else g.get("coordinates", []) if g.get("type") == "MultiLineString" else []
        for part in parts:
            cur = []
            for lon, lat in part:
                if inside(lat, lon, pad=1.0):
                    p = [round(lon, 2), round(lat, 2)]
                    if not cur or abs(p[0] - cur[-1][0]) >= step or abs(p[1] - cur[-1][1]) >= step:
                        cur.append(p)
                else:
                    if len(cur) > 1:
                        lines.append(cur)
                    cur = []
            if len(cur) > 1:
                lines.append(cur)
    return lines


def main():
    apts = build_airports()
    nav = build_navaids()
    coast = clip_lines("ne_50m_coastline.geojson")
    border = clip_lines("ne_50m_admin_0_boundary_lines_land.geojson")
    data = {
        "meta": {
            "generated": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ"),
            "bbox": [LAT_MIN, LAT_MAX, LON_MIN, LON_MAX],
            "sources": ["OurAirports (ourairports.com/data, public domain)", "Natural Earth 1:50m (naturalearthdata.com, public domain)"],
            "counts": {"airports": len(apts), "navaids": len(nav), "coast": len(coast), "border": len(border)},
            "format": {"apt": "ICAO: [name, lat, lon, elev_ft, country, city, [[le, he, length_ft, width_ft, surface, lighted, le_heading_true]]]",
                       "nav": "[ident, type, freq_khz, lat, lon, name]", "coast/border": "[[lon, lat], ...]"},
        },
        "apt": apts, "nav": nav, "coast": coast, "border": border,
    }
    if len(apts) < 100 or len(nav) < 200 or len(coast) < 10:
        sys.exit(f"Beklenenden az veri: {data['meta']['counts']}")
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, separators=(",", ":"))
    print(json.dumps(data["meta"]["counts"]), os.path.getsize(OUT), "bytes")


if __name__ == "__main__":
    main()
