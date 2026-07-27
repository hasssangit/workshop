import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

def create_deck():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    # Color Palette
    DARK_GREEN = RGBColor(6, 78, 59)      # #064e3b
    EMERALD = RGBColor(16, 185, 129)     # #10b981
    GOLD = RGBColor(217, 119, 6)         # #d97706
    LIGHT_BG = RGBColor(248, 250, 252)   # #f8fafc
    DARK_TEXT = RGBColor(30, 41, 59)     # #1e293b
    WHITE = RGBColor(255, 255, 255)
    GRAY_TEXT = RGBColor(100, 116, 139)  # #64748b
    CARD_BG = RGBColor(255, 255, 255)
    BORDER_COLOR = RGBColor(226, 232, 240)

    blank_slide_layout = prs.slide_layouts[6]

    def set_slide_background(slide, color):
        background = slide.background
        fill = background.fill
        fill.solid()
        fill.fore_color.rgb = color

    def add_header(slide, title_text, category_text="HIKMA HUB • CONCEPT & FINANCIAL ROI"):
        shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(1.1))
        shape.fill.solid()
        shape.fill.fore_color.rgb = DARK_GREEN
        shape.line.fill.background()

        tf = shape.text_frame
        tf.word_wrap = True
        tf.margin_left = Inches(0.8)
        tf.margin_top = Inches(0.2)

        p0 = tf.paragraphs[0]
        p0.text = category_text.upper()
        p0.font.size = Pt(11)
        p0.font.bold = True
        p0.font.color.rgb = GOLD

        p1 = tf.add_paragraph()
        p1.text = title_text
        p1.font.size = Pt(22)
        p1.font.bold = True
        p1.font.color.rgb = WHITE

    # --- SLIDE 1: TITLE SLIDE ---
    slide1 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide1, DARK_GREEN)

    # Embed Official Logo
    logo_path = os.path.join("public", "images", "hikma_hub_logo.png")
    if os.path.exists(logo_path):
        slide1.shapes.add_picture(logo_path, Inches(1.2), Inches(1.0), height=Inches(1.2))

    acc = slide1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(2.4), Inches(0.15), Inches(4.2))
    acc.fill.solid()
    acc.fill.fore_color.rgb = GOLD
    acc.line.fill.background()

    tb = slide1.shapes.add_textbox(Inches(1.2), Inches(2.4), Inches(11.0), Inches(4.2))
    tf = tb.text_frame
    tf.word_wrap = True

    p = tf.paragraphs[0]
    p.text = "HIKMA HUB"
    p.font.size = Pt(44)
    p.font.bold = True
    p.font.color.rgb = WHITE

    p2 = tf.add_paragraph()
    p2.text = "BUILDING A SELF-SUSTAINING ISLAMIC EDUCATION ECOSYSTEM"
    p2.font.size = Pt(22)
    p2.font.bold = True
    p2.font.color.rgb = GOLD
    p2.space_before = Pt(8)

    p3 = tf.add_paragraph()
    p3.text = "Architectural Concept Board, Studio Program & ₹20 Lakhs Financial ROI Model"
    p3.font.size = Pt(17)
    p3.font.color.rgb = RGBColor(209, 250, 229)
    p3.space_before = Pt(16)

    p4 = tf.add_paragraph()
    p4.text = "\"Scaling Impact, Not Just Size.\""
    p4.font.size = Pt(15)
    p4.font.italic = True
    p4.font.color.rgb = WHITE
    p4.space_before = Pt(20)


    # --- SLIDE 2: WHERE WE ARE TODAY ---
    slide2 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide2, LIGHT_BG)
    add_header(slide2, "1. Where We Are Today - Current Baseline")

    box1 = slide2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(5.6), Inches(4.8))
    box1.fill.solid()
    box1.fill.fore_color.rgb = CARD_BG
    box1.line.color.rgb = BORDER_COLOR
    tf1 = box1.text_frame
    tf1.word_wrap = True
    tf1.margin_left = Inches(0.3)
    tf1.margin_top = Inches(0.3)

    p = tf1.paragraphs[0]
    p.text = "CURRENT ACADEMIC FOUNDATION"
    p.font.size = Pt(14)
    p.font.bold = True
    p.font.color.rgb = DARK_GREEN

    metrics = [
        ("6", "Courses Currently Offered"),
        ("2,000+", "Students Enrolled"),
        ("10", "Dedicated Teachers"),
        ("6", "Part-time Support Staff"),
        ("~₹50,000", "Monthly Operating Expense")
    ]
    for val, lbl in metrics:
        p_m = tf1.add_paragraph()
        p_m.text = f"• {val}  —  {lbl}"
        p_m.font.size = Pt(15)
        p_m.font.color.rgb = DARK_TEXT
        p_m.space_before = Pt(12)

    box2 = slide2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.5), Inches(5.7), Inches(4.8))
    box2.fill.solid()
    box2.fill.fore_color.rgb = CARD_BG
    box2.line.color.rgb = BORDER_COLOR
    tf2 = box2.text_frame
    tf2.word_wrap = True
    tf2.margin_left = Inches(0.3)
    tf2.margin_top = Inches(0.3)

    p = tf2.paragraphs[0]
    p.text = "COMMUNITY REACH & ENGAGEMENT"
    p.font.size = Pt(14)
    p.font.bold = True
    p.font.color.rgb = GOLD

    comm = [
        ("1,107", "WhatsApp Channel Members"),
        ("3,331", "WhatsApp Community Members"),
        ("High Trust", "Active engagement across all course groups"),
        ("Ready to Scale", "Strong foundation requiring media amplification")
    ]
    for val, lbl in comm:
        p_c = tf2.add_paragraph()
        p_c.text = f"• {val} : {lbl}"
        p_c.font.size = Pt(15)
        p_c.font.color.rgb = DARK_TEXT
        p_c.space_before = Pt(14)


    # --- SLIDE 3: OUR VISION & CHALLENGES ---
    slide3 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide3, LIGHT_BG)
    add_header(slide3, "2. Vision & Current Bottlenecks")

    v_box = slide3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(5.6), Inches(5.2))
    v_box.fill.solid()
    v_box.fill.fore_color.rgb = DARK_GREEN
    v_box.line.fill.background()
    v_tf = v_box.text_frame
    v_tf.word_wrap = True
    v_tf.margin_left = Inches(0.4)
    v_tf.margin_top = Inches(0.4)

    p = v_tf.paragraphs[0]
    p.text = "OUR VISION"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = GOLD

    v_points = [
        "Build an Islamic learning ecosystem where Academics, Admin, Media & Tech work together seamlessly.",
        "Target: Self-sustainability within 20 months (1 Year 8 Months).",
        "✓ Teachers are fairly paid",
        "✓ Operations fully self-funded",
        "✓ Studio runs continuously",
        "✓ Future expansion financed by system itself"
    ]
    for pt in v_points:
        p_v = v_tf.add_paragraph()
        p_v.text = pt
        p_v.font.size = Pt(14)
        p_v.font.color.rgb = WHITE
        p_v.space_before = Pt(10)

    c_box = slide3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.5), Inches(5.7), Inches(5.2))
    c_box.fill.solid()
    c_box.fill.fore_color.rgb = CARD_BG
    c_box.line.color.rgb = BORDER_COLOR
    c_tf = c_box.text_frame
    c_tf.word_wrap = True
    c_tf.margin_left = Inches(0.4)
    c_tf.margin_top = Inches(0.4)

    p = c_tf.paragraphs[0]
    p.text = "CURRENT BOTTLENECKS"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = RGBColor(220, 38, 38)

    c_items = [
        ("1. Limited Visibility", "Without consistent media production, public reach remains constrained."),
        ("2. Manual Operations", "Administrative tasks consume valuable teacher hours instead of teaching."),
        ("3. Limited Content Production", "Without a dedicated studio, video quality and publishing frequency remain low.")
    ]
    for title, desc in c_items:
        p_ct = c_tf.add_paragraph()
        p_ct.text = title
        p_ct.font.size = Pt(15)
        p_ct.font.bold = True
        p_ct.font.color.rgb = DARK_TEXT
        p_ct.space_before = Pt(12)

        p_cd = c_tf.add_paragraph()
        p_cd.text = desc
        p_cd.font.size = Pt(13)
        p_cd.font.color.rgb = GRAY_TEXT
        p_cd.space_before = Pt(2)


    # --- SLIDE 4: 3 PILLARS OF TRANSFORMATION ---
    slide4 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide4, LIGHT_BG)
    add_header(slide4, "3. Growth Strategy - 3 Pillars of Transformation")

    pillars = [
        ("PILLAR 1", "Social Media & Website", "Build a strong digital presence to expand reach.\n\n• 5x More Visibility\n• 5x More Dawah Opportunities\n• Direct digital acquisition channel", DARK_GREEN),
        ("PILLAR 2", "Hikma Hub App", "Digital Academics & Governance.\n\n• LMS & Automated Grading\n• 10 Teachers (Same Team) -> 3x Productivity\n• 2,000 -> 6,000+ Enrolled Students", GOLD),
        ("PILLAR 3", "Professional Studio", "High-quality content that inspires & engages.\n\n• Faster Turnaround & High Consistency\n• 3x Better Content Quality\n• 3x Higher Student Engagement", DARK_GREEN)
    ]

    for i, (p_num, p_title, p_desc, p_color) in enumerate(pillars):
        left_pos = Inches(0.8 + i * 3.9)
        p_card = slide4.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left_pos, Inches(1.5), Inches(3.7), Inches(5.2))
        p_card.fill.solid()
        p_card.fill.fore_color.rgb = CARD_BG
        p_card.line.color.rgb = p_color
        p_card.line.width = Pt(2)

        ptf = p_card.text_frame
        ptf.word_wrap = True
        ptf.margin_left = Inches(0.3)
        ptf.margin_top = Inches(0.3)

        p = ptf.paragraphs[0]
        p.text = p_num
        p.font.size = Pt(12)
        p.font.bold = True
        p.font.color.rgb = p_color

        p_t = ptf.add_paragraph()
        p_t.text = p_title
        p_t.font.size = Pt(18)
        p_t.font.bold = True
        p_t.font.color.rgb = DARK_TEXT
        p_t.space_before = Pt(4)

        p_d = ptf.add_paragraph()
        p_d.text = p_desc
        p_d.font.size = Pt(13)
        p_d.font.color.rgb = GRAY_TEXT
        p_d.space_before = Pt(14)


    # --- SLIDE 5: MOOD BOARD ---
    slide5 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide5, LIGHT_BG)
    add_header(slide5, "4. Studio Architectural Mood Board & Materiality")

    mb_text = slide5.shapes.add_textbox(Inches(0.8), Inches(1.5), Inches(5.5), Inches(5.2))
    mtf = mb_text.text_frame
    mtf.word_wrap = True

    p = mtf.paragraphs[0]
    p.text = "DESIGN PHILOSOPHY & ATMOSPHERE"
    p.font.size = Pt(16)
    p.font.bold = True
    p.font.color.rgb = DARK_GREEN

    p_mb = mtf.add_paragraph()
    p_mb.text = "The Hikma Hub Studio design balances spiritual tranquility with cutting-edge broadcast technology."
    p_mb.font.size = Pt(14)
    p_mb.font.color.rgb = DARK_TEXT
    p_mb.space_before = Pt(8)

    palette_items = [
        ("Oak Wood Slats", "Warmth, organic acoustics, natural feel"),
        ("Emerald Green Accents", "Identity, focus, serene background"),
        ("Charcoal Felt Panels", "High NRC soundproofing, low reflection"),
        ("Brushed Brass Highlights", "Subtle elegance, premium detail"),
        ("Modern Mashrabiya", "Contemporary Islamic geometric motif")
    ]
    for item, desc in palette_items:
        p_i = mtf.add_paragraph()
        p_i.text = f"• {item}: {desc}"
        p_i.font.size = Pt(13)
        p_i.font.color.rgb = GRAY_TEXT
        p_i.space_before = Pt(8)

    img_path = os.path.join("public", "images", "mood_board.jpg")
    if os.path.exists(img_path):
        slide5.shapes.add_picture(img_path, Inches(6.6), Inches(1.5), width=Inches(5.9))


    # --- SLIDE 6: AREA STATEMENT ---
    slide6 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide6, LIGHT_BG)
    add_header(slide6, "5. Studio Area Statement & Space Allocation")

    as_card = slide6.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.4), Inches(11.7), Inches(0.9))
    as_card.fill.solid()
    as_card.fill.fore_color.rgb = DARK_GREEN
    as_card.line.fill.background()
    as_tf = as_card.text_frame
    as_tf.word_wrap = True
    p = as_tf.paragraphs[0]
    p.text = "TOTAL PROPOSED STUDIO AREA: 1,200 SQ.FT. (111 SQ.M.)  |  FACILITY CAPACITY: UP TO 15 PERSONS SIMULTANEOUSLY"
    p.font.size = Pt(14)
    p.font.bold = True
    p.font.color.rgb = GOLD
    p.alignment = PP_ALIGN.CENTER

    rows, cols = 7, 4
    left, top, width, height = Inches(0.8), Inches(2.5), Inches(11.7), Inches(4.2)
    table_shape = slide6.shapes.add_table(rows, cols, left, top, width, height)
    table = table_shape.table

    headers = ["Space Name", "Area (sq.ft.)", "Share (%)", "Primary Function"]
    for j, h in enumerate(headers):
        cell = table.cell(0, j)
        cell.fill.solid()
        cell.fill.fore_color.rgb = DARK_GREEN
        cell.text_frame.paragraphs[0].text = h
        cell.text_frame.paragraphs[0].font.bold = True
        cell.text_frame.paragraphs[0].font.color.rgb = WHITE
        cell.text_frame.paragraphs[0].font.size = Pt(13)

    data = [
        ["1. Main Recording & Production Studio", "450 sq.ft.", "37.5%", "Video shoots, multi-cam lectures, green screen"],
        ["2. Editing & Control Center", "250 sq.ft.", "20.8%", "Post-production, switching, audio mixing, NAS"],
        ["3. Soundproof Audio / Podcast Booth", "100 sq.ft.", "8.3%", "Podcasts, voiceovers, audiobook recording"],
        ["4. Green Room & Waiting Lounge", "200 sq.ft.", "16.7%", "Guest preparation, break space, seating"],
        ["5. Equipment & Props Closet", "80 sq.ft.", "6.7%", "Storage for cameras, lights, mics, cabling"],
        ["6. Circulation & Utility", "120 sq.ft.", "10.0%", "Hallways, acoustic buffer entry, rack server"]
    ]
    for i, row in enumerate(data):
        for j, val in enumerate(row):
            cell = table.cell(i+1, j)
            cell.fill.solid()
            cell.fill.fore_color.rgb = CARD_BG if i % 2 == 0 else RGBColor(241, 245, 249)
            cell.text_frame.paragraphs[0].text = val
            cell.text_frame.paragraphs[0].font.size = Pt(12)
            cell.text_frame.paragraphs[0].font.color.rgb = DARK_TEXT


    # --- SLIDE 7: ROOM 1 ---
    slide7 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide7, LIGHT_BG)
    add_header(slide7, "6. Program Data: Main Recording & Production Studio")

    r1_tb = slide7.shapes.add_textbox(Inches(0.8), Inches(1.5), Inches(5.6), Inches(5.2))
    r1_tf = r1_tb.text_frame
    r1_tf.word_wrap = True

    p = r1_tf.paragraphs[0]
    p.text = "ROOM SPECIFICATIONS & DATA"
    p.font.size = Pt(16)
    p.font.bold = True
    p.font.color.rgb = DARK_GREEN

    r1_specs = [
        ("Floor Area", "450 sq.ft. (Dimensions: ~22.5' x 20')"),
        ("Target Occupancy", "1 - 5 Persons (Instructors, Panel, Crew)"),
        ("Key Equipment", "3x 4K Studio Cameras, Teleprompter, Dimmable Softboxes, RGB Backlights, Green Screen Roll"),
        ("Acoustics", "Double-wall acoustic dampening, NRC > 0.85 timber slat paneling"),
        ("Lighting Setup", "5-point LED Grid (Key, Fill, Hair, Background, Accent)"),
        ("HVAC Requirement", "Silent ducted AC system (< 25 dB ambient noise)")
    ]
    for k, v in r1_specs:
        p_s = r1_tf.add_paragraph()
        p_s.text = f"• {k}: {v}"
        p_s.font.size = Pt(13)
        p_s.font.color.rgb = DARK_TEXT
        p_s.space_before = Pt(8)

    r1_img = os.path.join("public", "images", "recording_studio.jpg")
    if os.path.exists(r1_img):
        slide7.shapes.add_picture(r1_img, Inches(6.6), Inches(1.5), width=Inches(5.9))


    # --- SLIDE 8: ROOM 2 ---
    slide8 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide8, LIGHT_BG)
    add_header(slide8, "7. Program Data: Editing & Control Center")

    r2_tb = slide8.shapes.add_textbox(Inches(0.8), Inches(1.5), Inches(5.6), Inches(5.2))
    r2_tf = r2_tb.text_frame
    r2_tf.word_wrap = True

    p = r2_tf.paragraphs[0]
    p.text = "ROOM SPECIFICATIONS & DATA"
    p.font.size = Pt(16)
    p.font.bold = True
    p.font.color.rgb = GOLD

    r2_specs = [
        ("Floor Area", "250 sq.ft. (Dimensions: ~15' x 16.6')"),
        ("Target Occupancy", "1 - 3 Technicians / Video Editors"),
        ("Key Equipment", "2x Editing Workstations (Mac Studio / RTX), Live Switcher Console, Studio Monitor Speakers, 100TB NAS"),
        ("Acoustics", "Monitor isolation pads, acoustic wall tiles"),
        ("Lighting Setup", "Low-glare bias ambient LED lighting"),
        ("Power & Data", "Dedicated UPS power backup & 10GbE network stack")
    ]
    for k, v in r2_specs:
        p_s = r2_tf.add_paragraph()
        p_s.text = f"• {k}: {v}"
        p_s.font.size = Pt(13)
        p_s.font.color.rgb = DARK_TEXT
        p_s.space_before = Pt(8)

    r2_img = os.path.join("public", "images", "editing_control_room.jpg")
    if os.path.exists(r2_img):
        slide8.shapes.add_picture(r2_img, Inches(6.6), Inches(1.5), width=Inches(5.9))


    # --- SLIDE 9: ROOM 3 ---
    slide9 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide9, LIGHT_BG)
    add_header(slide9, "8. Program Data: Soundproof Audio / Podcast Booth")

    r3_tb = slide9.shapes.add_textbox(Inches(0.8), Inches(1.5), Inches(5.6), Inches(5.2))
    r3_tf = r3_tb.text_frame
    r3_tf.word_wrap = True

    p = r3_tf.paragraphs[0]
    p.text = "ROOM SPECIFICATIONS & DATA"
    p.font.size = Pt(16)
    p.font.bold = True
    p.font.color.rgb = DARK_GREEN

    r3_specs = [
        ("Floor Area", "100 sq.ft. (Dimensions: ~10' x 10')"),
        ("Target Occupancy", "1 - 2 Speakers / Podcasters"),
        ("Key Equipment", "Broadcast Dynamic Mics on Boom Arms, Headphones, USB-C Audio Interface, Acoustic Desk"),
        ("Acoustics", "STC > 50 Sound Insulation, bass traps, high-density acoustic foam"),
        ("Atmosphere", "Warm wooden accents, cozy intimate recording lighting"),
        ("Primary Usage", "Podcast interviews, Quran recitations, audiobook voiceovers")
    ]
    for k, v in r3_specs:
        p_s = r3_tf.add_paragraph()
        p_s.text = f"• {k}: {v}"
        p_s.font.size = Pt(13)
        p_s.font.color.rgb = DARK_TEXT
        p_s.space_before = Pt(8)

    r3_img = os.path.join("public", "images", "audio_podcast_booth.jpg")
    if os.path.exists(r3_img):
        slide9.shapes.add_picture(r3_img, Inches(6.6), Inches(1.5), width=Inches(5.9))


    # --- SLIDE 10: FUNDING ALLOCATION ---
    slide10 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide10, LIGHT_BG)
    add_header(slide10, "9. Capital Requirement — ₹20 Lakhs Total")

    f1_card = slide10.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(5.6), Inches(5.2))
    f1_card.fill.solid()
    f1_card.fill.fore_color.rgb = CARD_BG
    f1_card.line.color.rgb = DARK_GREEN
    f1_card.line.width = Pt(2)
    f1_tf = f1_card.text_frame
    f1_tf.word_wrap = True
    f1_tf.margin_left = Inches(0.4)
    f1_tf.margin_top = Inches(0.4)

    p = f1_tf.paragraphs[0]
    p.text = "₹10 LAKHS"
    p.font.size = Pt(28)
    p.font.bold = True
    p.font.color.rgb = DARK_GREEN

    p_sub = f1_tf.add_paragraph()
    p_sub.text = "STUDIO INFRASTRUCTURE & CAPEX"
    p_sub.font.size = Pt(14)
    p_sub.font.bold = True
    p_sub.font.color.rgb = GOLD
    p_sub.space_before = Pt(4)

    f1_items = [
        "Professional 4K Cameras & Teleprompter",
        "Audio Setup & Wireless Mics",
        "Studio Grid Lighting & Backdrops",
        "High-Performance Editing Workstations",
        "Production Accessories & Storage NAS",
        "Acoustic Treatment, Furnishing & Branding"
    ]
    for item in f1_items:
        p_i = f1_tf.add_paragraph()
        p_i.text = f"✓ {item}"
        p_i.font.size = Pt(13)
        p_i.font.color.rgb = DARK_TEXT
        p_i.space_before = Pt(8)

    f2_card = slide10.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.5), Inches(5.7), Inches(5.2))
    f2_card.fill.solid()
    f2_card.fill.fore_color.rgb = CARD_BG
    f2_card.line.color.rgb = GOLD
    f2_card.line.width = Pt(2)
    f2_tf = f2_card.text_frame
    f2_tf.word_wrap = True
    f2_tf.margin_left = Inches(0.4)
    f2_tf.margin_top = Inches(0.4)

    p = f2_tf.paragraphs[0]
    p.text = "₹10 LAKHS"
    p.font.size = Pt(28)
    p.font.bold = True
    p.font.color.rgb = GOLD

    p_sub2 = f2_tf.add_paragraph()
    p_sub2.text = "ORGANIZATIONAL GROWTH CAPITAL (20-MO RUNWAY)"
    p_sub2.font.size = Pt(14)
    p_sub2.font.bold = True
    p_sub2.font.color.rgb = DARK_GREEN
    p_sub2.space_before = Pt(4)

    f2_items = [
        "Teacher Support & Monthly Stipends",
        "Operations & Administrative Management",
        "Hikma Hub Mobile App & LMS Development",
        "Technology & System Automation",
        "Marketing, Outreach & Community Building",
        "Capacity Building Programs"
    ]
    for item in f2_items:
        p_i = f2_tf.add_paragraph()
        p_i.text = f"✓ {item}"
        p_i.font.size = Pt(13)
        p_i.font.color.rgb = DARK_TEXT
        p_i.space_before = Pt(8)


    # --- SLIDE 11: REVENUE & UNIT ECONOMICS ---
    slide11 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide11, LIGHT_BG)
    add_header(slide11, "10. Financial Mechanics — How We Generate Revenue")

    rev_box = slide11.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(5.6), Inches(5.2))
    rev_box.fill.solid()
    rev_box.fill.fore_color.rgb = CARD_BG
    rev_box.line.color.rgb = DARK_GREEN
    rev_box.line.width = Pt(2)
    rtf = rev_box.text_frame
    rtf.word_wrap = True
    rtf.margin_left = Inches(0.3)
    rtf.margin_top = Inches(0.3)

    p = rtf.paragraphs[0]
    p.text = "PROJECTED MONTHLY REVENUE (MONTH 20)"
    p.font.size = Pt(15)
    p.font.bold = True
    p.font.color.rgb = DARK_GREEN

    p_rev_total = rtf.add_paragraph()
    p_rev_total.text = "₹8,50,000 / Month  (~₹1.02 Cr / Year)"
    p_rev_total.font.size = Pt(20)
    p_rev_total.font.bold = True
    p_rev_total.font.color.rgb = GOLD
    p_rev_total.space_before = Pt(4)

    rev_streams = [
        ("1. Premium Diploma Subscriptions", "1,500 Paid Students @ ₹500/mo = ₹7,50,000/mo"),
        ("   • Free Tier (75%): 4,500 students", "Expanded Dawah reach with basic access"),
        ("   • Paid Diploma (25%): 1,500 students", "Structured certification, LMS & mentorship"),
        ("2. Media & YouTube Monetization", "Digital ad revenue & series sponsorships = ₹1,00,000/mo"),
        ("3. Studio Rental / External Shoots", "Off-peak studio rental to partner orgs = ₹50,000/mo")
    ]
    for title, desc in rev_streams:
        p_t = rtf.add_paragraph()
        p_t.text = f"{title}"
        p_t.font.size = Pt(13)
        p_t.font.bold = True
        p_t.font.color.rgb = DARK_TEXT
        p_t.space_before = Pt(8)

        p_d = rtf.add_paragraph()
        p_d.text = f"  {desc}"
        p_d.font.size = Pt(12)
        p_d.font.color.rgb = GRAY_TEXT
        p_d.space_before = Pt(1)

    exp_box = slide11.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.5), Inches(5.7), Inches(5.2))
    exp_box.fill.solid()
    exp_box.fill.fore_color.rgb = CARD_BG
    exp_box.line.color.rgb = GOLD
    exp_box.line.width = Pt(2)
    etf = exp_box.text_frame
    etf.word_wrap = True
    etf.margin_left = Inches(0.3)
    etf.margin_top = Inches(0.3)

    p = etf.paragraphs[0]
    p.text = "PROJECTED MONTHLY EXPENSES (MONTH 20)"
    p.font.size = Pt(15)
    p.font.bold = True
    p.font.color.rgb = GOLD

    p_exp_total = etf.add_paragraph()
    p_exp_total.text = "₹5,50,000 / Month  (~₹66 Lakhs / Year)"
    p_exp_total.font.size = Pt(20)
    p_exp_total.font.bold = True
    p_exp_total.font.color.rgb = DARK_GREEN
    p_exp_total.space_before = Pt(4)

    exp_items = [
        ("• Teacher Support & Faculty Salaries", "₹2,50,000 / month (10 Paid Teachers)"),
        ("• Studio Production & Maintenance", "₹1,00,000 / month (Media crew & gear upkeep)"),
        ("• App Hosting, Cloud & Tech Systems", "₹80,000 / month (LMS, servers & bandwidth)"),
        ("• Marketing & Community Outreach", "₹70,000 / month (Student acquisition)"),
        ("• Admin Operations & Rent/Utilities", "₹50,000 / month (Facility overhead)")
    ]
    for item, val in exp_items:
        p_i = etf.add_paragraph()
        p_i.text = f"{item}"
        p_i.font.size = Pt(13)
        p_i.font.bold = True
        p_i.font.color.rgb = DARK_TEXT
        p_i.space_before = Pt(10)

        p_v = etf.add_paragraph()
        p_v.text = f"  {val}"
        p_v.font.size = Pt(12)
        p_v.font.color.rgb = GRAY_TEXT


    # --- SLIDE 12: EXACT FINANCIAL ROI NUMBERS & BREAKEVEN ---
    slide12 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide12, LIGHT_BG)
    add_header(slide12, "11. Financial ROI & Breakeven Model")

    roi_b = slide12.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.4), Inches(11.7), Inches(1.2))
    roi_b.fill.solid()
    roi_b.fill.fore_color.rgb = DARK_GREEN
    roi_b.line.fill.background()
    rtf = roi_b.text_frame
    rtf.word_wrap = True
    rtf.margin_top = Inches(0.2)

    p = rtf.paragraphs[0]
    p.text = "EXACT FINANCIAL RETURN ON INVESTMENT (MONTH 20 ONWARDS)"
    p.font.size = Pt(13)
    p.font.bold = True
    p.font.color.rgb = GOLD
    p.alignment = PP_ALIGN.CENTER

    p2 = rtf.add_paragraph()
    p2.text = "+₹3,00,000 / Month Net Surplus  (₹36 Lakhs / Year Net Reinvested Profit)"
    p2.font.size = Pt(22)
    p2.font.bold = True
    p2.font.color.rgb = WHITE
    p2.alignment = PP_ALIGN.CENTER
    p2.space_before = Pt(2)

    cards_data = [
        ("BREAKEVEN POINT", "Month 14", "At 3,500 total enrolled students (approx 1,000 paying subscribers), monthly revenue equals operational cost. Zero further donation capital needed."),
        ("FINANCIAL RETURN (ROI)", "180% Annual Throughput", "Initial ₹20L capital generates ₹36L annual net surplus by Month 20, fully recovering initial seed investment value within 24 months."),
        ("SELF-SUSTAINING RUNWAY", "100% Independent", "System automatically finances ongoing teacher stipends, studio upgrades, app maintenance, and future expansion without external donation rely.")
    ]

    for i, (title, value, desc) in enumerate(cards_data):
        l = Inches(0.8 + i * 3.95)
        card = slide12.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, l, Inches(2.8), Inches(3.8), Inches(4.0))
        card.fill.solid()
        card.fill.fore_color.rgb = CARD_BG
        card.line.color.rgb = DARK_GREEN if i != 1 else GOLD
        card.line.width = Pt(2)

        ctf = card.text_frame
        ctf.word_wrap = True
        ctf.margin_left = Inches(0.3)
        ctf.margin_top = Inches(0.3)

        p = ctf.paragraphs[0]
        p.text = title
        p.font.size = Pt(12)
        p.font.bold = True
        p.font.color.rgb = GRAY_TEXT

        p_val = ctf.add_paragraph()
        p_val.text = value
        p_val.font.size = Pt(20)
        p_val.font.bold = True
        p_val.font.color.rgb = DARK_GREEN if i != 1 else GOLD
        p_val.space_before = Pt(6)

        p_d = ctf.add_paragraph()
        p_d.text = desc
        p_d.font.size = Pt(13)
        p_d.font.color.rgb = DARK_TEXT
        p_d.space_before = Pt(12)


    # --- SLIDE 13: 20-MONTH ROADMAP ---
    slide13 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide13, LIGHT_BG)
    add_header(slide13, "12. Financial Journey — 20 Months Roadmap")

    phases = [
        ("M 0", "Secure Funding", "Raise ₹20L capital"),
        ("M 0-2", "Setup Studio", "Build studio & team"),
        ("M 2-4", "Launch App", "Deploy LMS systems"),
        ("M 4-8", "Content Boom", "5x media visibility"),
        ("M 8-14", "Breakeven Reach", "Reach 1,000 subscribers"),
        ("M 14-18", "Scale Revenue", "Reach ₹6L/mo revenue"),
        ("M 18-20", "Net Surplus", "Generate +₹3L/mo net"),
        ("M 20+", "Self-Sustaining", "Fully independent")
    ]

    for i, (m_code, m_title, m_desc) in enumerate(phases):
        row_i = i // 4
        col_i = i % 4

        l = Inches(0.8 + col_i * 2.95)
        t = Inches(1.8 + row_i * 2.6)

        ph_card = slide13.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, l, t, Inches(2.7), Inches(2.2))
        ph_card.fill.solid()
        ph_card.fill.fore_color.rgb = CARD_BG
        ph_card.line.color.rgb = DARK_GREEN if row_i == 0 else GOLD
        ph_card.line.width = Pt(1.5)

        ptf = ph_card.text_frame
        ptf.word_wrap = True
        ptf.margin_left = Inches(0.2)
        ptf.margin_top = Inches(0.2)

        p = ptf.paragraphs[0]
        p.text = m_code
        p.font.size = Pt(16)
        p.font.bold = True
        p.font.color.rgb = GOLD if row_i == 0 else DARK_GREEN

        p_t = ptf.add_paragraph()
        p_t.text = m_title
        p_t.font.size = Pt(14)
        p_t.font.bold = True
        p_t.font.color.rgb = DARK_TEXT
        p_t.space_before = Pt(4)

        p_d = ptf.add_paragraph()
        p_d.text = m_desc
        p_d.font.size = Pt(12)
        p_d.font.color.rgb = GRAY_TEXT
        p_d.space_before = Pt(6)


    # --- SLIDE 14: IMPACT PROJECTION ---
    slide14 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide14, LIGHT_BG)
    add_header(slide14, "13. Academic & Social Impact Metrics")

    t_shape = slide14.shapes.add_table(7, 4, Inches(0.8), Inches(1.5), Inches(11.7), Inches(5.2))
    t = t_shape.table

    t_headers = ["Metric", "Today", "Target (20 Months)", "Growth Multiplier"]
    for j, h in enumerate(t_headers):
        cell = t.cell(0, j)
        cell.fill.solid()
        cell.fill.fore_color.rgb = DARK_GREEN
        cell.text_frame.paragraphs[0].text = h
        cell.text_frame.paragraphs[0].font.bold = True
        cell.text_frame.paragraphs[0].font.color.rgb = WHITE

    imp_data = [
        ["Courses Offered", "6", "18+", "3x Growth"],
        ["Students Enrolled", "2,000+", "6,000+", "3x Growth"],
        ["Dedicated Teachers", "10", "10 (Same Team)", "3x Productivity via LMS"],
        ["Social Reach & Visibility", "1x Baseline", "5x Expanded", "5x Reach"],
        ["Content Output & Quality", "Standard", "Professional Studio Grade", "3x Output"],
        ["Monthly Financial Surplus", "₹0 (Deficit / Donation)", "+₹3,00,000 / month Net", "Self-Sustaining"]
    ]
    for i, row in enumerate(imp_data):
        for j, val in enumerate(row):
            cell = t.cell(i+1, j)
            cell.fill.solid()
            cell.fill.fore_color.rgb = CARD_BG if i % 2 == 0 else RGBColor(241, 245, 249)
            cell.text_frame.paragraphs[0].text = val
            cell.text_frame.paragraphs[0].font.size = Pt(12)
            cell.text_frame.paragraphs[0].font.color.rgb = DARK_TEXT
            if j == 3:
                cell.text_frame.paragraphs[0].font.bold = True
                cell.text_frame.paragraphs[0].font.color.rgb = GOLD


    # --- SLIDE 15: CLOSING SLIDE ---
    slide15 = prs.slides.add_slide(blank_slide_layout)
    set_slide_background(slide15, DARK_GREEN)

    if os.path.exists(logo_path):
        slide15.shapes.add_picture(logo_path, Inches(5.8), Inches(0.8), height=Inches(1.2))

    c_box = slide15.shapes.add_textbox(Inches(1.0), Inches(2.2), Inches(11.3), Inches(4.0))
    ctf = c_box.text_frame
    ctf.word_wrap = True

    p = ctf.paragraphs[0]
    p.text = "\"And say, 'My Lord, increase me in knowledge.'\""
    p.font.size = Pt(32)
    p.font.bold = True
    p.font.italic = True
    p.font.color.rgb = GOLD
    p.alignment = PP_ALIGN.CENTER

    p2 = ctf.add_paragraph()
    p2.text = "(Surah Taha 20:114)"
    p2.font.size = Pt(18)
    p2.font.color.rgb = RGBColor(209, 250, 229)
    p2.alignment = PP_ALIGN.CENTER
    p2.space_before = Pt(10)

    p3 = ctf.add_paragraph()
    p3.text = "INVEST TODAY. MULTIPLY IMPACT FOREVER."
    p3.font.size = Pt(28)
    p3.font.bold = True
    p3.font.color.rgb = WHITE
    p3.alignment = PP_ALIGN.CENTER
    p3.space_before = Pt(35)

    p4 = ctf.add_paragraph()
    p4.text = "Together, let's build an everlasting legacy of knowledge and impact."
    p4.font.size = Pt(18)
    p4.font.color.rgb = GOLD
    p4.alignment = PP_ALIGN.CENTER
    p4.space_before = Pt(15)

    output_path = os.path.join("public", "hikma_hub_studio_pitch.pptx")
    prs.save(output_path)
    print(f"Presentation successfully created at: {output_path}")

if __name__ == "__main__":
    create_deck()
