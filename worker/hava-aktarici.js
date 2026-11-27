// Dispatch Desk · hava aktarıcısı (Cloudflare Worker)
// Görevi: aviationweather.gov'dan METAR/TAF çekip yalnızca Dispatch Desk sitesine iletmek.
// Kullanım: https://<worker-adresi>/metar?ids=LTFM,EDDM   ·   https://<worker-adresi>/taf?ids=EDDM

const IZINLI = ["https://yavuzsirinkan.github.io"];
const ICAO = /^[A-Z]{4}$/;
const KAYNAK = "https://aviationweather.gov/api/data/";

export default {
  async fetch(istek) {
    const origin = istek.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": IZINLI.includes(origin) ? origin : IZINLI[0],
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Vary": "Origin",
    };
    if (istek.method === "OPTIONS") return new Response(null, { headers: cors });
    if (istek.method !== "GET") return yanit({ hata: "yalnizca_get" }, 405, cors);

    const url = new URL(istek.url);
    const tur = url.pathname.replace(/^\/+|\/+$/g, "");
    if (tur === "") return yanit({ durum: "calisiyor", servis: "dispatch-desk-hava" }, 200, cors);
    if (tur !== "metar" && tur !== "taf") return yanit({ hata: "bulunamadi" }, 404, cors);

    const kodlar = (url.searchParams.get("ids") || "")
      .toUpperCase().split(",").map((s) => s.trim()).filter((s) => ICAO.test(s)).slice(0, 12);
    if (!kodlar.length) return yanit({ hata: "gecersiz_meydan_kodu" }, 400, cors);

    const kaynakUrl = `${KAYNAK}${tur}?ids=${kodlar.join(",")}&format=json`;
    let cevap;
    try {
      cevap = await fetch(kaynakUrl, {
        headers: { "User-Agent": "DispatchDesk/1.0 (egitim amacli simulator; github.com/yavuzsirinkan/dispatch-desk)" },
      });
    } catch (e) {
      return yanit({ hata: "kaynaga_ulasilamadi" }, 502, cors);
    }
    if (cevap.status === 204) return yanit([], 200, cors, 300);
    if (!cevap.ok) return yanit({ hata: "kaynak_hatasi", durum: cevap.status }, 502, cors);
    return new Response(await cevap.text(), {
      status: 200,
      headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=300", ...cors },
    });
  },
};

function yanit(veri, durum, cors, onbellek = 0) {
  return new Response(JSON.stringify(veri), {
    status: durum,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": onbellek ? `public, max-age=${onbellek}` : "no-store",
      ...cors,
    },
  });
}
