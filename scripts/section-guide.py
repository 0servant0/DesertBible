"""Build with python scripts/section-guide.py bsb.json clarke.json > section-guide.js
Public domain inputs from https://bible.helloao.org/api/ :
BSB/complete.simple.json and c/adam-clarke/complete.simple.json.
"""
import json, sys, re

def books(filename):
    return {b["id"]: b for b in json.load(open(filename))["books"]}

bsb, clarke = map(books, sys.argv[1:])
aliases = dict(zip("1SA 2SA 1KI 2KI 1CH 2CH SNG EZK JOL NAM ZEC MRK JHN 1CO 2CO PHP 1TH 2TH 1TI 2TI PHM JAS 1PE 2PE JUD".split(),"1SAM 2SAM 1KGS 2KGS 1CHR 2CHR SOL EZE JOE NAH ZAC MAR JOH 1COR 2COR PHI 1THES 2THES 1TIM 2TIM PLM JAM 1PET 2PET JDE".split()))
guide = {}
for code, book in bsb.items():
    introductions = {c["chapter"]["number"]: c["chapter"].get("introduction","")
                     for c in clarke[code]["chapters"]}
    for item in book["chapters"]:
        chapter = item["chapter"]
        n = chapter["number"]
        key = ("Psalms" if code=="PSA" else book["name"])+" "+str(n)
        sections, notes, headings = [], [], []
        for row in chapter["content"]:
            if row["type"]=="heading":
                headings.append(row["text"])
            if row["type"]=="verse":
                if headings:
                    sections.append([row["number"],row["number"]," · ".join(headings)])
                    headings=[]
                if sections:
                    sections[-1][1]=row["number"]
        # Only complete, short outline entries with explicit local verse numbers.
        intro = introductions.get(n,"").split("Introduction\n")[-1].split("\n")[0]
        for sentence in re.split(r'(?<=\.) +',intro):
            match=re.fullmatch(r'([A-Z][^.;:]{20,180}), ([1-3]?[A-Za-z]{2,4}) '+str(n)+r':(\d+)(?:-(\d+))?\.',sentence)
            if match and match[2].upper()==aliases.get(code,code):
                lo,hi=int(match[3]),int(match[4] or match[3])
                if 1<=lo<=hi<=sections[-1][1]:
                    notes.append([lo,hi,match[1]])
        guide[key]=[sections,notes]
# Match the WEB edition used by the reader, including the displaced doxology.
guide["Matthew 17"][0][2][1]=21
guide["Mark 11"][0][3][1]=26
guide["Romans 16"][0][-2][1]=24
guide["Romans 14"][0].append([24,26,guide["Romans 16"][0].pop()[2]])
assert len(guide)==1189
print("// Public domain BSB headings and Adam Clarke outline excerpts. See scripts/section-guide.py.")
print("window.DBSections="+json.dumps(guide,ensure_ascii=False,separators=(',',':'))+";")
# Direct biblical citations in the BSB footnotes. Keep the original notes
# (including textual qualifications) and do not infer prediction/fulfillment.
citations=[]
for book in bsb.values():
    for item in book["chapters"]:
        chapter=item["chapter"]
        key=("Psalms" if book["id"]=="PSA" else book["name"])+" "+str(chapter["number"])
        for row in chapter["content"]:
            if row["type"]!="verse": continue
            for note in row.get("footnotes",[]):
                if not re.match(r'^(?:[1-3] )?[A-Z][a-z ]+ \d+:\d+',note["text"]): continue
                for name,ch,lo,hi in re.findall(r'\b((?:[1-3] )?[A-Z][a-z]+(?: of Solomon)?) (\d+):(\d+)(?:–(\d+))?',note["text"]):
                    target=("Psalms" if name=="Psalm" else name)+" "+ch
                    if target not in guide or int(hi or lo)>guide[target][0][-1][1]: continue
                    if key==target and int(lo)<=row["number"]<=int(hi or lo): continue
                    citations.append([key+":"+str(row["number"]),target+":"+lo+("-"+hi if hi else ""),note["text"]])
print("window.DBFootnotes="+json.dumps(citations,ensure_ascii=False,separators=(',',':'))+";")
