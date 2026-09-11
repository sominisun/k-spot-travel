#!/usr/bin/env python3
"""Build the fixed 10-page Old Seoul on Screen paid edition from canonical JSON."""

from __future__ import annotations

import json
import os
from pathlib import Path
from textwrap import shorten
from urllib.parse import quote

from reportlab.graphics import renderPDF
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.graphics.shapes import Drawing
from reportlab.lib.colors import Color, HexColor, white
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph


ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "src/data/old-seoul-edition.json"
OUTPUT_PATH = ROOT / "output/pdf/old-seoul-on-screen-trip-edition-v1.0.pdf"
TMP_DIR = ROOT / "tmp/pdfs/old-seoul-on-screen"

PAGE_W, PAGE_H = A4
M = 42

INK = HexColor("#17243D")
MUTED = HexColor("#637083")
BLUE = HexColor("#315ADE")
SKY = HexColor("#2497C9")
SKY_DARK = HexColor("#176482")
YELLOW = HexColor("#FFD23F")
ORANGE = HexColor("#FFAE20")
WARM = HexColor("#FBFAF6")
CLOUD = HexColor("#F1F4F7")
LINE = HexColor("#D9E0E7")


def register_fonts() -> None:
    regular = ROOT / "public/fonts/NotoSansKR-Regular.ttf"
    bold = ROOT / "public/fonts/NotoSansKR-Bold.ttf"
    pdfmetrics.registerFont(TTFont("KSpot", str(regular)))
    pdfmetrics.registerFont(TTFont("KSpotBold", str(bold)))


def style(size=10, leading=None, color=INK, bold=False, space_after=0, align=TA_LEFT):
    return ParagraphStyle(
        name=f"s-{size}-{leading}-{bold}-{space_after}-{align}",
        fontName="KSpotBold" if bold else "KSpot",
        fontSize=size,
        leading=leading or size * 1.42,
        textColor=color,
        spaceAfter=space_after,
        alignment=align,
        splitLongWords=True,
    )


def para(c: Canvas, text: str, x: float, y_top: float, width: float, st: ParagraphStyle) -> float:
    p = Paragraph(text.replace("&", "&amp;"), st)
    _, h = p.wrap(width, PAGE_H)
    p.drawOn(c, x, y_top - h)
    return y_top - h


def box(c: Canvas, x, y, w, h, fill=white, stroke=None, radius=0):
    c.setFillColor(fill)
    c.setStrokeColor(stroke or fill)
    if radius:
        c.roundRect(x, y, w, h, radius, fill=1, stroke=1 if stroke else 0)
    else:
        c.rect(x, y, w, h, fill=1, stroke=1 if stroke else 0)


def label(c: Canvas, text: str, x: float, y: float, color=SKY_DARK, size=7.2):
    c.setFillColor(color)
    c.setFont("KSpotBold", size)
    c.drawString(x, y, text.upper())


def footer(c: Canvas, page: int, data: dict):
    c.setStrokeColor(LINE)
    c.line(M, 28, PAGE_W - M, 28)
    c.setFillColor(MUTED)
    c.setFont("KSpot", 6.8)
    c.drawString(M, 16, f"K-SPOT TRIP EDITION 01  |  VERSION {data['product']['version']}  |  CHECKED {data['product']['verifiedOn']}")
    c.setFont("KSpotBold", 7)
    c.drawRightString(PAGE_W - M, 16, f"{page:02d} / 10")


def new_page(c: Canvas, page: int, data: dict, title: str, kicker: str):
    c.setFillColor(WARM)
    c.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
    label(c, kicker, M, PAGE_H - 47)
    para(c, title, M, PAGE_H - 62, PAGE_W - 2 * M, style(27, 31, INK, True))
    footer(c, page, data)


def qr(c: Canvas, value: str, x: float, y: float, size: float = 58):
    widget = QrCodeWidget(value)
    bounds = widget.getBounds()
    scale_x = size / (bounds[2] - bounds[0])
    scale_y = size / (bounds[3] - bounds[1])
    drawing = Drawing(size, size, transform=[scale_x, 0, 0, scale_y, 0, 0])
    drawing.add(widget)
    renderPDF.draw(drawing, c, x, y)


def map_url(query_text: str, provider: str) -> str:
    if provider == "naver":
        return f"https://map.naver.com/p/search/{quote(query_text)}"
    return f"https://www.google.com/maps/search/?api=1&query={quote(query_text)}"


def draw_cover(c: Canvas, data: dict):
    c.setFillColor(WARM)
    c.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
    c.setFillColor(YELLOW)
    c.rect(PAGE_W * .69, PAGE_H * .54, PAGE_W * .34, PAGE_H * .48, fill=1, stroke=0)
    c.setFillColor(SKY)
    c.rect(PAGE_W * .42, 0, PAGE_W * .61, PAGE_H * .24, fill=1, stroke=0)
    c.setFillColor(BLUE)
    c.rect(0, PAGE_H * .82, PAGE_W * .18, 7, fill=1, stroke=0)
    label(c, "K-SPOT TRIP EDITION 01", M, PAGE_H - 71)
    y = para(c, "Old Seoul<br/>on Screen", M, PAGE_H - 105, PAGE_W * .67, style(46, 45, BLUE, True))
    y = para(c, "Stories, Streets and<br/>a Korean Table", M, y - 22, PAGE_W * .61, style(23, 27, INK, True))
    y = para(c, data["product"]["promise"], M, y - 30, PAGE_W * .56, style(10.5, 16, MUTED))
    box(c, M, 116, PAGE_W * .53, 98, white)
    label(c, "FIELD NOTES", M + 16, 194)
    facts = [
        ("START", data["product"]["startArea"]),
        ("BEST DAYS", data["day"]["recommendedDays"]),
        ("FORMAT", data["product"]["format"]),
        ("VERSION", f"{data['product']['version']} / {data['product']['verifiedOn']}"),
    ]
    fy = 178
    for key, value in facts:
        c.setFillColor(INK)
        c.setFont("KSpotBold", 7.4)
        c.drawString(M + 16, fy, key)
        c.setFont("KSpot", 7.4)
        c.drawString(M + 86, fy, value)
        fy -= 18
    c.saveState()
    c.translate(PAGE_W - 37, 44)
    c.rotate(90)
    c.setFillColor(INK)
    c.setFont("KSpotBold", 7)
    c.drawString(0, 0, "PALACE STONE - HANOK LANES - MARKET STEAM - CONCRETE ARCADE")
    c.restoreState()
    footer(c, 1, data)
    c.showPage()


def draw_story(c: Canvas, data: dict):
    new_page(c, 2, data, "The story of the day", "WHY THIS ORDER")
    y = PAGE_H - 125
    for paragraph in data["freePage"]["essay"]:
        y = para(c, paragraph, M, y, PAGE_W - 2 * M, style(10.2, 16, MUTED, space_after=10)) - 15
    y -= 3
    c.setStrokeColor(BLUE)
    c.setLineWidth(2)
    c.line(M, y, PAGE_W - M, y)
    y -= 31
    label(c, "READ THE EVIDENCE LABEL FIRST", M, y + 10)
    col_w = (PAGE_W - 2 * M - 20) / 3
    for i, item in enumerate(data["legend"]):
        x = M + i * (col_w + 10)
        box(c, x, y - 120, col_w, 108, white)
        box(c, x, y - 12, col_w, 4, [BLUE, ORANGE, SKY][i])
        para(c, item["label"], x + 13, y - 27, col_w - 26, style(7.4, 9, SKY_DARK, True))
        para(c, item["meaning"], x + 13, y - 49, col_w - 26, style(8.1, 12, MUTED))
    para(c, "Editorial rule: a useful pairing is labeled as a pairing. A confirmed place is linked to the source that confirms it. Everyday life always takes priority over reenacting a scene.", M, y - 155, PAGE_W - 2 * M, style(9.2, 14, INK, True))
    c.showPage()


def draw_map(c: Canvas, data: dict):
    new_page(c, 3, data, "One direction. Four acts.", "DAY MAP AND TIMING")
    left = M + 22
    top = PAGE_H - 138
    bottom = 260
    c.setStrokeColor(LINE)
    c.setLineWidth(3)
    c.line(left + 18, bottom, left + 18, top)
    interval = (top - bottom) / 3
    for i, stop in enumerate(data["stops"]):
        y = top - i * interval
        c.setFillColor(BLUE)
        c.circle(left + 18, y, 18, fill=1, stroke=0)
        c.setFillColor(white)
        c.setFont("KSpotBold", 8)
        c.drawCentredString(left + 18, y - 3, f"{i + 1:02d}")
        label(c, f"{stop['arrival']}  {stop['act']}", left + 53, y + 8)
        para(c, stop["koreanName"], left + 53, y + 2, PAGE_W - left - M - 53, style(15, 18, INK, True))
        if i < len(data["stops"]) - 1:
            para(c, stop["routeToNext"], left + 53, y - 25, PAGE_W - left - M - 53, style(7.4, 10.5, MUTED))
    box(c, M, 66, PAGE_W - 2 * M, 148, INK)
    facts = [
        ("DAY", f"{data['day']['start']} - {data['day']['finish']}"),
        ("MOVE", data["day"]["movingTime"]),
        ("WALK", data["day"]["distance"]),
        ("LEVEL", data["day"]["difficulty"]),
        ("WEATHER", data["day"]["indoorOutdoor"]),
        ("BUDGET", data["day"]["budget"]),
    ]
    col_w = (PAGE_W - 2 * M - 32) / 2
    for i, (key, value) in enumerate(facts):
        col = i % 2
        row = i // 2
        x = M + 18 + col * col_w
        y = 190 - row * 38
        label(c, key, x, y, Color(.5, .79, .9), 6.7)
        para(c, value, x, y - 6, col_w - 14, style(7.9, 10.5, white, True))
    c.showPage()


def draw_stop_page(c: Canvas, data: dict, page: int, stop: dict):
    new_page(c, page, data, stop["actTitle"], f"{stop['act']}  |  {stop['connection']}")
    y = PAGE_H - 124
    para(c, stop["koreanName"], M, y, PAGE_W - 2 * M, style(20, 24, BLUE, True))
    y -= 42
    para(c, stop["screenContext"], M, y, PAGE_W - 2 * M, style(9.4, 14.2, MUTED))
    box(c, M, y - 160, PAGE_W - 2 * M, 120, white)
    schedule = [("ARRIVE", stop["arrival"]), ("STAY", stop["stay"]), ("DEPART", stop["depart"])]
    col_w = (PAGE_W - 2 * M - 36) / 3
    for i, (key, value) in enumerate(schedule):
        x = M + 18 + i * col_w
        label(c, key, x, y - 65)
        para(c, value, x, y - 78, col_w - 8, style(14, 17, INK, True))
    y -= 194
    details = [
        ("FIND IT", f"<b>{stop['address']}</b><br/>{stop['koreanAddress']}<br/>{stop['entrance']}"),
        ("HOURS + COST", f"{stop['hours']}<br/><b>{stop['price']}</b>"),
        ("TO THE NEXT ACT", stop["routeToNext"]),
        ("USE THE PLACE WELL", stop["etiquette"]),
        ("PLAN B", stop["planB"]),
    ]
    for key, value in details:
        label(c, key, M, y)
        y = para(c, value, M, y - 8, PAGE_W - 2 * M - 82, style(8.5, 12.5, MUTED)) - 15
    qr(c, map_url(stop["naverQuery"], "naver"), PAGE_W - M - 67, 86, 62)
    label(c, "NAVER MAP", PAGE_W - M - 67, 76, SKY_DARK, 6.2)
    c.linkURL(map_url(stop["naverQuery"], "naver"), (PAGE_W - M - 67, 86, PAGE_W - M - 5, 148), relative=0)
    c.showPage()


def mini_stop(c: Canvas, stop: dict, x: float, y_top: float, w: float, h: float):
    box(c, x, y_top - h, w, h, white)
    label(c, f"{stop['act']}  |  {stop['connection']}", x + 16, y_top - 22)
    para(c, stop["koreanName"], x + 16, y_top - 35, w - 112, style(15, 18, BLUE, True))
    para(c, stop["screenContext"], x + 16, y_top - 77, w - 32, style(7.7, 10.8, MUTED))
    facts_y = y_top - 134
    label(c, "TIME", x + 16, facts_y)
    para(c, f"{stop['arrival']} / {stop['stay']}", x + 16, facts_y - 7, 116, style(8, 10, INK, True))
    label(c, "FIND IT", x + 150, facts_y)
    para(c, f"{stop['koreanAddress']}<br/>{stop['entrance']}", x + 150, facts_y - 7, w - 242, style(7.5, 10.2, MUTED))
    label(c, "PLAN B", x + 16, facts_y - 51)
    para(c, stop["planB"], x + 16, facts_y - 58, w - 112, style(7.5, 10.2, MUTED))
    qr(c, map_url(stop["naverQuery"], "naver"), x + w - 76, y_top - h + 17, 55)


def draw_two_stops(c: Canvas, data: dict):
    new_page(c, 6, data, "Table to concrete arcade", "ACTS 3 AND 4")
    mini_stop(c, data["stops"][2], M, PAGE_H - 122, PAGE_W - 2 * M, 286)
    mini_stop(c, data["stops"][3], M, PAGE_H - 424, PAGE_W - 2 * M, 286)
    c.showPage()


def draw_food(c: Canvas, data: dict):
    new_page(c, 7, data, data["food"]["title"], "FOOD AND BOOKING")
    y = PAGE_H - 130
    box(c, M, y - 92, PAGE_W - 2 * M, 82, YELLOW)
    label(c, "BOOKING RULE", M + 18, y - 31, INK)
    para(c, data["food"]["booking"], M + 18, y - 43, PAGE_W - 2 * M - 36, style(9, 13, INK, True))
    y -= 130
    label(c, "ORDER WITH A PLAN", M, y)
    for i, item in enumerate(data["food"]["order"]):
        box(c, M, y - 58, 32, 32, BLUE, radius=16)
        c.setFillColor(white)
        c.setFont("KSpotBold", 8)
        c.drawCentredString(M + 16, y - 47, f"{i + 1:02d}")
        para(c, item, M + 48, y - 25, PAGE_W - 2 * M - 48, style(9.2, 13.5, MUTED))
        y -= 77
    box(c, M, y - 105, PAGE_W - 2 * M, 92, CLOUD)
    label(c, "QUEUE OR CLOSURE", M + 18, y - 37)
    para(c, data["food"]["fallback"], M + 18, y - 49, PAGE_W - 2 * M - 36, style(8.8, 13, INK, True))
    c.showPage()


def draw_variants(c: Canvas, data: dict):
    new_page(c, 8, data, "The day still works when plans change.", "RAIN AND LOW-ENERGY VERSIONS")
    items = [
        ("RAIN", data["variants"]["rain"], SKY),
        ("LOW ENERGY", data["variants"]["lowEnergy"], BLUE),
        ("LATE START", data["variants"]["lateStart"], ORANGE),
        ("MONDAY", data["variants"]["monday"], INK),
        ("SUNDAY", data["variants"]["sunday"], SKY_DARK),
    ]
    y = PAGE_H - 130
    for title, body, color in items:
        box(c, M, y - 104, 7, 92, color)
        label(c, title, M + 22, y - 25, color)
        para(c, body, M + 22, y - 39, PAGE_W - 2 * M - 38, style(8.9, 13.2, MUTED))
        y -= 115
    c.showPage()


def draw_addresses(c: Canvas, data: dict):
    new_page(c, 9, data, "Show, point, arrive.", "KOREAN ADDRESS CARDS")
    card_w = (PAGE_W - 2 * M - 14) / 2
    card_h = 266
    for i, card in enumerate(data["addressCards"]):
        col = i % 2
        row = i // 2
        x = M + col * (card_w + 14)
        y = PAGE_H - 133 - row * (card_h + 14)
        box(c, x, y - card_h, card_w, card_h, white, LINE)
        box(c, x, y - 6, card_w, 6, [BLUE, SKY, ORANGE, INK][i])
        label(c, card["label"], x + 17, y - 29)
        para(c, card["korean"], x + 17, y - 46, card_w - 34, style(17, 21, INK, True))
        para(c, card["address"], x + 17, y - 91, card_w - 34, style(10.5, 15, BLUE, True))
        box(c, x + 17, y - 181, card_w - 34, 55, CLOUD)
        para(c, card["question"], x + 29, y - 145, card_w - 58, style(10, 14, INK, True))
        qr(c, map_url(card["korean"], "naver"), x + 17, y - 249, 55)
        qr(c, map_url(card["label"], "google"), x + 86, y - 249, 55)
        label(c, "NAVER", x + 22, y - 258, SKY_DARK, 5.8)
        label(c, "GOOGLE", x + 89, y - 258, SKY_DARK, 5.8)
    c.showPage()


def draw_sources(c: Canvas, data: dict):
    new_page(c, 10, data, "Sources, limits and updates", "VERIFY BEFORE YOU GO")
    y = PAGE_H - 130
    para(c, data["updatePolicy"], M, y, PAGE_W - 2 * M, style(9.1, 13.5, MUTED))
    y -= 68
    label(c, "PRIMARY SOURCES", M, y)
    y -= 18
    for i, source in enumerate(data["sources"], 1):
        title = f"{i:02d}  <b>{source['title']}</b>"
        y = para(c, title, M, y, PAGE_W - 2 * M, style(7.7, 10.2, INK))
        y = para(c, f"Supports: {source['supports']}<br/><link href='{source['url']}' color='#315ADE'>{source['url']}</link>", M + 22, y - 2, PAGE_W - 2 * M - 22, style(6.6, 8.8, MUTED)) - 10
    box(c, M, 58, PAGE_W - 2 * M, 55, INK)
    para(c, "K-SPOT is an independent travel editorial. Titles are referenced for identification and commentary. No copyrighted stills or posters are reproduced in this edition.", M + 15, 96, PAGE_W - 2 * M - 30, style(7.2, 10.2, white, True))
    c.showPage()


def validate(data: dict):
    assert len(data["stops"]) == 4
    assert len(data["addressCards"]) == 4
    assert len(data["sources"]) >= 8
    assert data["product"]["price"] == "$4.90"
    assert data["product"]["version"]
    for stop in data["stops"]:
        for field in ("arrival", "stay", "routeToNext", "koreanAddress", "hours", "planB"):
            assert stop[field], f"Missing {field} for {stop['name']}"


def main():
    register_fonts()
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    validate(data)
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    TMP_DIR.mkdir(parents=True, exist_ok=True)
    c = Canvas(str(OUTPUT_PATH), pagesize=A4, pageCompression=1)
    c.setTitle(data["product"]["name"])
    c.setAuthor("K-SPOT Travel")
    c.setSubject(data["product"]["promise"])
    draw_cover(c, data)
    draw_story(c, data)
    draw_map(c, data)
    draw_stop_page(c, data, 4, data["stops"][0])
    draw_stop_page(c, data, 5, data["stops"][1])
    draw_two_stops(c, data)
    draw_food(c, data)
    draw_variants(c, data)
    draw_addresses(c, data)
    draw_sources(c, data)
    c.save()
    print(OUTPUT_PATH)


if __name__ == "__main__":
    main()
