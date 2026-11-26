from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "resume" / "Nischala-GS-Resume-SWE.pdf"
FONT_DIR = Path("C:/Windows/Fonts")
pdfmetrics.registerFont(TTFont("ArialResume", str(FONT_DIR / "arial.ttf")))
pdfmetrics.registerFont(TTFont("ArialResumeBold", str(FONT_DIR / "arialbd.ttf")))
pdfmetrics.registerFontFamily("ArialResume", normal="ArialResume", bold="ArialResumeBold")

INK = colors.HexColor("#20221e")
ACCENT = colors.HexColor("#526e16")
MUTED = colors.HexColor("#50564d")
RULE = colors.HexColor("#d9d8d0")

styles = {
    "name": ParagraphStyle("name", fontName="ArialResumeBold", fontSize=20, leading=24, textColor=INK, alignment=TA_CENTER),
    "contact": ParagraphStyle("contact", fontName="ArialResume", fontSize=8.7, leading=12, textColor=MUTED, alignment=TA_CENTER),
    "section": ParagraphStyle("section", fontName="ArialResumeBold", fontSize=10, leading=12, textColor=ACCENT, spaceBefore=7, spaceAfter=4),
    "role": ParagraphStyle("role", fontName="ArialResumeBold", fontSize=9.4, leading=12.7, textColor=INK),
    "date": ParagraphStyle("date", fontName="ArialResume", fontSize=8.6, leading=12.7, textColor=MUTED, alignment=2),
    "body": ParagraphStyle("body", fontName="ArialResume", fontSize=8.8, leading=12.2, textColor=INK, spaceAfter=2),
    "bullet": ParagraphStyle("bullet", fontName="ArialResume", fontSize=8.8, leading=12.2, leftIndent=10, firstLineIndent=-8, textColor=INK, spaceAfter=2),
}


def section(title):
    return [Paragraph(title.upper(), styles["section"]), HRFlowable(width="100%", thickness=0.6, color=RULE, spaceAfter=4)]


def entry(title, dates, lines):
    header = Table([[Paragraph(title, styles["role"]), Paragraph(dates, styles["date"])]], colWidths=[405, 114])
    header.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 1), ("BOTTOMPADDING", (0, 0), (-1, -1), 1)]))
    return KeepTogether([header, *[Paragraph(f"- {line}", styles["bullet"]) for line in lines], Spacer(1, 2)])


story = [
    Paragraph("Nischala G. S.", styles["name"]),
    Paragraph("Bengaluru, India  |  +91 95910 35732  |  nischala755@gmail.com  |  nischalags.in", styles["contact"]),
    Paragraph('<link href="https://www.linkedin.com/in/nischalags/" color="#526e16">linkedin.com/in/nischalags</link>  |  <link href="https://github.com/nischala755" color="#526e16">github.com/nischala755</link>', styles["contact"]),
    Spacer(1, 4),
    Paragraph("Software engineering candidate focused on backend systems, applied AI, and dependable implementation. Incoming SWE Intern at Infoblox; previously at Infrrd and CAIR, DRDO.", styles["body"]),
]

story += section("Education")
story += [entry("BNM Institute of Technology - B.E., Artificial Intelligence &amp; Machine Learning", "Sep 2023 - Jul 2027", ["CGPA: 9.94/10 through semester VII; Best Student Award in semesters I-VII."])]

story += section("Technical Skills")
story += [
    Paragraph("<b>Languages:</b> Java, Python, Go, C++, JavaScript/TypeScript, SQL  |  <b>Backend:</b> Spring Boot, FastAPI, gRPC, REST, Redis", styles["body"]),
    Paragraph("<b>Data &amp; infrastructure:</b> MySQL, PostgreSQL, SQLite, Docker, Kubernetes, Helm, GitHub Actions, Linux, Prometheus", styles["body"]),
    Paragraph("<b>AI &amp; ML:</b> PyTorch, TensorFlow, ONNX Runtime, scikit-learn, computer vision, deep learning", styles["body"]),
]

story += section("Experience")
story += [
    entry("Incoming Software Engineer Intern - Infoblox", "Upcoming", ["Incoming internship; project scope will be added after the role begins."]),
    entry("Software Engineer Intern - Infrrd", "Oct 2026 - Nov 2026", ["Worked as a full-stack Java developer intern in product R&amp;D and software infrastructure."]),
    entry("Project Intern - Centre for AI &amp; Robotics (CAIR), DRDO", "Jul 2026 - Nov 2026", ["Built six-class space-target classification and oriented detection pipelines on complex-valued Pol-ISAR data.", "ComplexCNN reached 97.53% held-out accuracy and 97.49% macro-F1; evaluated YOLO11/YOLO26 OBB models and polarimetric fusion."]),
    entry("Project Trainee - Salesforce Compass Program", "May 2026 - Aug 2026", ["Selected for Cohort 2.0; led a team from system design to a working enterprise-AI prototype and mentor-panel demonstration."]),
]

story += section("Selected Projects")
story += [
    entry("NEXUS - Distributed ML Inference Platform | Java, Spring Boot, gRPC, Python", "", ["Designed a five-service system with JWT-secured APIs, Redis rate limiting, consistent-hash routing, ONNX workers, Prometheus metrics, and Helm/Kubernetes delivery."]),
    entry("PolarisDB - Distributed SQL Database Prototype | Go, SQL, MVCC, Raft", "", ["Implemented slotted pages, WAL and recovery, B+ tree and hash indexes, SQL parsing and planning, MVCC modes, and cluster-routing components."]),
    entry("AegisProxy - Health-Aware Reverse Proxy | Go, HTTP, Prometheus", "", ["Built upstream routing, token-bucket rate limiting, connection reuse, health checks, structured logs, metrics, and graceful shutdown."]),
    entry("ComplyLens - DPDP Compliance Operations | Next.js, PostgreSQL, Prisma", "", ["Built deterministic versioned controls, reproducible rule traces, human-approved remediation, incident workflows, and tamper-evident audit proofs."]),
    Paragraph("<b>Open source:</b> Contributed a tool-authorization feature for LangChain agent tool execution (merged to main).", styles["body"]),
]

story += section("Research, Recognition &amp; Leadership")
story += [
    Paragraph("<b>Research:</b> Five publication records across IEEE and Springer, including ACET (adaptive transformer routing), ship-routing optimization, and graph networks.", styles["body"]),
    Paragraph("<b>Recognition:</b> 4x hackathon awardee; ICSC 2025 Bronze Honour; VTU Inter-College Fest runner-up; selected for Amazon ML Summer School; two Indian patent filings.", styles["body"]),
    Paragraph("<b>Leadership:</b> Chair, IEEE Computational Intelligence Society at BNMIT (formerly Joint Secretary); former Secretary, TechIT Coding Club.", styles["body"]),
]

story += section("Selected Certifications")
story += [Paragraph("Deep Learning Specialization - DeepLearning.AI  |  Azure Essentials - Microsoft  |  DevOps Professional - PagerDuty  |  Security Essentials - Microsoft  |  Java Foundations - JetBrains  |  Data Engineering - Snowflake", styles["body"])]

document = SimpleDocTemplate(str(OUTPUT), pagesize=A4, rightMargin=38, leftMargin=38, topMargin=27, bottomMargin=25, title="Nischala G. S. - Software Engineering Resume", author="Nischala G. S.")
document.build(story)
print(OUTPUT)
