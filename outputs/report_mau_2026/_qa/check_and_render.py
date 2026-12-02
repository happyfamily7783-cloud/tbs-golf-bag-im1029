"""Check report contents, model arithmetic and render native Word PDF."""
from pathlib import Path
from decimal import Decimal, ROUND_FLOOR, ROUND_CEILING
import json
import sys
from zipfile import ZipFile
from lxml import etree
from pypdf import PdfReader
import pypdfium2 as pdfium
from PIL import Image, ImageDraw, ImageFont

ROOT=Path(__file__).resolve().parents[1]
ENGLISH='--english' in sys.argv
QA=ROOT/('_qa_en' if ENGLISH else '_qa')
(QA/'render').mkdir(exist_ok=True)
STEM='TBS_MANUFACTURING_SYSTEM_REPORT_2026_EN' if ENGLISH else 'REPORT_MAU_HOAN_CHINH_TBS_2026'
PDF=QA/(STEM+'.pdf')
DOCX=ROOT/(STEM+'.docx')
D=Decimal
times=list(map(D,['1.4','.6','.9','1','1.5','.4','1.2','1.4']))
assert sum(times)==D('8.4')
config=[[[0,1],[2,3,4],[5,6,7]],[[0,1,2],[3,4,5],[6,7]]]
arith={}
for label,groups in zip(['B0','B1'],config):
    assert sorted(sum(groups,[]))==list(range(8))
    loads=[sum(times[i] for i in group) for group in groups]
    c=max(loads)
    cap=int((D(420)/c).to_integral_value(rounding=ROUND_FLOOR))
    loss=(3*c-sum(times))/(3*c)*100
    arith[label]={'loads':list(map(str,loads)),'cycle':str(c),'gross':cap,'loss_percent':str(loss.quantize(D('.01')))}
assert arith['B0']['gross']==123 and arith['B1']['gross']==144
assert arith['B0']['loss_percent']=='17.65' and arith['B1']['loss_percent']=='3.45'
minutes=[D(420)*(1-D(x)) for x in ['0','.02','.04','0','.10']]
gross=[int((x/D('2.9')).to_integral_value(rounding=ROUND_FLOOR)) for x in minutes]
good=[g-1 for g in gross]
assert gross==[144,141,139,144,130] and good==[143,140,138,143,129]
assert sum(gross)==698 and sum(good)==693 and sum(minutes)==D('2032.8')
assert 698==676+22 and 22==17+5 and 693==676+17
assert 700==698+2 and 700+5==705
assert D(8)*D('2.9')==D('23.2') and 8-2==6
assert int((D('8.4')/D('2.7')).to_integral_value(rounding=ROUND_CEILING))==4
arith['five_shifts']={'minutes':list(map(str,minutes)),'gross':gross,'good':good,
                     'first_pass_percent':str((D(676)/698*100).quantize(D('.01'))),
                     'final_yield_percent':str((D(693)/698*100).quantize(D('.01')))}

ns={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
with ZipFile(DOCX) as z:
    xml=etree.fromstring(z.read('word/document.xml'))
    tabs=xml.xpath('//w:tbl',namespaces=ns)
    assert len(tabs)==6
    all_tables=[]
    for tab in tabs:
        rows=tab.xpath('./w:tr',namespaces=ns)
        cols=[len(row.xpath('./w:tc',namespaces=ns)) for row in rows]
        assert len(set(cols))==1
        texts=[''.join(c.xpath('.//w:t/text()',namespaces=ns)) for c in rows[0].xpath('./w:tc',namespaces=ns)]
        all_tables.append({'rows':len(rows),'columns':cols[0],'headers':texts})
    assert all_tables[2]['columns']==9
    assert all_tables[2]['headers']==['Task' if ENGLISH else 'Việc','A','B','C','D','E','F','G','H']
    assert ''.join(tabs[2].xpath('./w:tr[2]/w:tc[9]//w:t/text()',namespaces=ns))==('1.4' if ENGLISH else '1,4')
    styles=etree.fromstring(z.read('word/styles.xml'))
    assert not styles.xpath('//w:style[@w:styleId="Title"]//w:pBdr',namespaces=ns)
    assert not xml.xpath('//w:pBdr',namespaces=ns)

reader=PdfReader(PDF)
assert len(reader.pages)==12
pages=[]
expected=['1 Mở đầu','3 Hệ thống','3.3 Chuẩn bị','4 Đối chiếu','4.2 Chuyển','4.3 Chất lượng',
          '4.4 Phạm vi','5 Phân tích','5.2 Hai cách','5.3 Năm ca','6 Thảo luận','7 Kết luận']
if ENGLISH:
    expected=['1 Introduction','3 The TBS system','3.3 Material','4 Comparing','4.2 Turning',
              '4.3 Quality','4.4 Limits','5 Quantitative','5.2 Two allocations','5.3 Five shifts',
              '6 Discussion','7 Conclusion']
for i,page in enumerate(reader.pages):
    text=page.extract_text() or ''
    assert expected[i] in text,(i,expected[i])
    assert len(text)>1200 and '\ufffd' not in text and '□' not in text
    if ENGLISH:
        assert 'Bản mẫu' not in text and 'Nguồn:' not in text and 'phút/cụm' not in text
    pages.append({'page':i+1,'characters':len(text),'section_check':expected[i]})
doc=pdfium.PdfDocument(PDF)
page_geometry=[]
for i,page in enumerate(doc):
    page.render(scale=1.65).to_pil().save(QA/'render'/f'page-{i+1}.png')
    # PDFium reports bounds for individual characters in page coordinates.
    tp=page.get_textpage();w,h=page.get_size();outside=[]
    for ci in range(tp.count_chars()):
        box=tp.get_charbox(ci)
        if box[2] < 0 or box[0] > w or box[3] < 0 or box[1] > h:
            outside.append(ci)
    assert not outside,(i,outside)
    page_geometry.append({'page':i+1,'width_pt':w,'height_pt':h,'outside_page_chars':len(outside)})
for base in [0,4,8]:
    sheet=Image.new('RGB',(1000,1480),'#c8c8c8');draw=ImageDraw.Draw(sheet)
    for j in range(4):
        im=Image.open(QA/'render'/f'page-{base+j+1}.png');im.thumbnail((478,698))
        x=12+(j%2)*500;y=36+(j//2)*740
        sheet.paste(im,(x,y));draw.text((x,y-25),f'Page {base+j+1}',fill='black',font=ImageFont.truetype('C:/Windows/Fonts/arial.ttf',20))
    sheet.save(QA/f'contact-{base+1}-{base+4}.png')
summary={'arithmetic':arith,'tables':all_tables,'pages':pages,'geometry':page_geometry,
         'rendering':'Native Microsoft Word PDF export then bundled PDFium; packaged renderer unavailable because LibreOffice is absent.'}
(QA/'checks.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps({'page_count':len(pages),'table_shapes':[(t['rows'],t['columns']) for t in all_tables],
                  'arithmetic':'passed','section_placement':'passed','table_A_H':'passed',
                  'page_bounds':'passed','title_border':'removed'},ensure_ascii=False))
