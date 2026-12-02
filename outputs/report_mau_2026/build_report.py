"""Build the Vietnamese report and its two original explanatory figures."""
from pathlib import Path
import re
import sys
from PIL import Image, ImageDraw, ImageFont
from docx import Document
from docx.shared import Cm, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

ROOT = Path(__file__).resolve().parent
ENGLISH = '--english' in sys.argv
QA = ROOT / ('_qa_en' if ENGLISH else '_qa')
QA.mkdir(exist_ok=True)
MD = ROOT / ('TBS_MANUFACTURING_SYSTEM_REPORT_2026_EN.md' if ENGLISH else 'REPORT_MAU_HOAN_CHINH_TBS_2026.md')
OUT = MD.with_suffix('.docx')

def font(size, bold=False):
    return ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf' if bold else 'C:/Windows/Fonts/arial.ttf', size)

def center(draw, box, text, size=27, bold=False, fill='#101010'):
    draw.multiline_text(((box[0]+box[2])/2, (box[1]+box[3])/2), text, font=font(size,bold),
                        fill=fill, anchor='mm', align='center', spacing=7)

def figures():
    im = Image.new('RGB', (1800, 670), 'white')
    d = ImageDraw.Draw(im)
    steps = ['Nhận\nphát triển', 'May mẫu', 'Kiểm vật tư\nđầu vào', 'Sản xuất', 'Xuất hàng']
    if ENGLISH:
        steps=['Development\nintake','Sample\nmaking','Incoming\ninspection','Production','Shipment']
    for i, text in enumerate(steps):
        x = 12+i*361
        box = (x, 30, x+326, 175)
        d.rounded_rectangle(box, radius=12, fill='#eef1f3', outline='#64717a', width=2)
        center(d, box, text, 35, True)
        if i < 4:
            d.line((x+330,102,x+355,102),fill='#33434c',width=4)
            d.polygon([(x+356,102),(x+344,94),(x+344,110)],fill='#33434c')
    lanes = [
        ('Thông tin', 'Yêu cầu  →  BOM và rập  →  Mẫu duyệt  →  Căn cứ sản xuất và kiểm tra'),
        ('Vật tư', 'Đặt và nhận vật tư  →  IQC  →  Cấp phát cho sản xuất'),
        ('Sản phẩm', 'Cắt  →  May và ráp  →  Kiểm đầu ra  →  Final audit và đóng gói'),
    ]
    if ENGLISH:
        lanes=[('Information','Requirements → BOM and patterns → Approved sample → Work criteria'),
               ('Materials','Order and receipt → IQC → Release to production'),
               ('Products','Cutting → Sewing and assembly → Output check → Final audit and packing')]
    for i,(label,txt) in enumerate(lanes):
        y=230+i*100
        d.text((24,y),label,font=font(32,True),fill='#111111')
        d.text((255,y),txt,font=font(30),fill='#111111')
        d.line((24,y+66,1770,y+66),fill='#d9d9d9',width=2)
    d.text((24,570),'Explicit feedback in the slides: IQC → Purchasing → Supplier' if ENGLISH else 'Nhánh phản hồi rõ trong slide: IQC → Mua hàng → Nhà cung cấp',font=font(29),fill='#333333')
    d.text((24,618),'Workflow relationships; branches may operate in parallel.' if ENGLISH else 'Quan hệ công việc; các nhánh có thể diễn ra song song.',font=font(27),fill='#555555')
    p=QA/'process.png'; im.save(p)

    im=Image.new('RGB',(1700,530),'white'); d=ImageDraw.Draw(im)
    x0=200; xscale=365; y0=420
    for tick in [0,1,2,3,4]:
        x=x0+tick*xscale
        d.line((x,45,x,y0),fill='#e0e0e0',width=2)
        d.text((x,y0+12),str(tick),font=font(25),anchor='mt',fill='#222222')
    vals=[('B0  Trạm 1',2.0,False),('B0  Trạm 2',3.4,False),('B0  Trạm 3',3.0,False),
          ('B1  Trạm 1',2.9,True),('B1  Trạm 2',2.9,True),('B1  Trạm 3',2.6,True)]
    if ENGLISH:vals=[(name.replace('Trạm','Stn'),val,b) for name,val,b in vals]
    for i,(label,val,b1) in enumerate(vals):
        y=57+i*58
        d.text((x0-16,y+19),label,font=font(27,b1),anchor='rm',fill='#111111')
        d.rectangle((x0,y,x0+val*xscale,y+36),fill='#657f90' if b1 else '#b9c0c5')
        d.text((x0+val*xscale+10,y+18),f'{val:.1f}' if ENGLISH else f'{val:.1f}'.replace('.',','),font=font(27,True),anchor='lm',fill='#111111')
    target=x0+3*xscale
    for y in range(30,y0,18):
        d.line((target,y,target,y+10),fill='#222222',width=3)
    d.text((target,18),'Target 3.00' if ENGLISH else 'Nhịp 3,00',font=font(26,True),anchor='mm',fill='#111111')
    d.text((x0,y0+64),'Station load (min/unit)     B0 grey     B1 blue grey' if ENGLISH else 'Tải trạm (phút/cụm)     B0 màu xám     B1 màu xanh xám',font=font(26),fill='#333333')
    im.save(QA/'loads.png')

def font_run(run, size=None, bold=None):
    run.font.name='Times New Roman'
    run.font.color.rgb=RGBColor(0,0,0)
    if size is not None: run.font.size=Pt(size)
    if bold is not None: run.bold=bold
    rp=run._element.get_or_add_rPr()
    rf=rp.find(qn('w:rFonts'))
    if rf is None:
        rf=OxmlElement('w:rFonts');rp.insert(0,rf)
    for attr in ['ascii','hAnsi','eastAsia','cs']:
        rf.set(qn('w:'+attr),'Times New Roman')

def inline(p,text):
    for i,s in enumerate(re.split(r'(\*\*.*?\*\*)',text)):
        if not s: continue
        b=s.startswith('**') and s.endswith('**')
        font_run(p.add_run(s[2:-2] if b else s),bold=b)

def shade(cell,color):
    pr=cell._tc.get_or_add_tcPr();e=OxmlElement('w:shd');e.set(qn('w:fill'),color);pr.append(e)

def table(doc,lines,index):
    rows=[[x.strip() for x in l.strip().strip('|').split('|')] for l in lines]
    rows=[r for r in rows if not all(re.fullmatch(r':?-+:?',v) for v in r)]
    n=len(rows[0]);t=doc.add_table(rows=0,cols=n)
    t.alignment=WD_TABLE_ALIGNMENT.CENTER;t.autofit=False
    widths={3:[3.9,5.6,7.1],2:[4.0,12.6],8:[2.3]+[14.3/7]*7,
            5:[2.5,5.5,3.2,2.9,2.5],6:[1.2,1.7,3.2,3.3,3.3,3.9]}.get(n,[16.6/n]*n)
    if index==2: widths=[4.5,4.4,7.7]
    if index==3: widths=[2.4]+[14.2/8]*8
    assert len(widths)==n, (index,n,widths)
    assert abs(sum(widths)-16.6)<0.01, (index,widths)
    for col,w in zip(t.columns,widths): col.width=Cm(w)
    borders=OxmlElement('w:tblBorders')
    for edge in ['top','left','bottom','right','insideH','insideV']:
        e=OxmlElement('w:'+edge); e.set(qn('w:val'),'single');e.set(qn('w:sz'),'5');e.set(qn('w:color'),'D9D9D9');borders.append(e)
    t._tbl.tblPr.append(borders)
    for ri,row in enumerate(rows):
        cells=t.add_row().cells
        for ci,(c,txt,w) in enumerate(zip(cells,row,widths)):
            c.width=Cm(w);c.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER
            pr=c._tc.get_or_add_tcPr();mar=OxmlElement('w:tcMar')
            for side,val in [('top',65),('bottom',65),('left',85),('right',85)]:
                e=OxmlElement('w:'+side);e.set(qn('w:w'),str(val));e.set(qn('w:type'),'dxa');mar.append(e)
            pr.append(mar)
            p=c.paragraphs[0];p.paragraph_format.space_after=Pt(0);p.paragraph_format.space_before=Pt(0)
            p.paragraph_format.line_spacing=1.0
            p.alignment=WD_ALIGN_PARAGRAPH.CENTER if (n>=5 or ri==0) else WD_ALIGN_PARAGRAPH.LEFT
            inline(p,txt)
            for run in p.runs:font_run(run,10.7 if n>=5 else 11,bold=(ri==0 or (index==6 and ri==len(rows)-1)))
            shade(c,'E7ECF0' if ri==0 else ('F5F7F8' if ri%2==0 else 'FFFFFF'))
        trpr=t.rows[-1]._tr.get_or_add_trPr();cant=OxmlElement('w:cantSplit');trpr.append(cant)
        if ri==0: repeat=OxmlElement('w:tblHeader');trpr.append(repeat)
    return t

def build():
    figures()
    doc=Document();sec=doc.sections[0]
    sec.page_width=Cm(21);sec.page_height=Cm(29.7)
    sec.top_margin=Cm(1.8);sec.bottom_margin=Cm(1.8)
    sec.left_margin=Cm(2.2);sec.right_margin=Cm(2.2)
    sec.header_distance=Cm(.8);sec.footer_distance=Cm(.8)
    normal=doc.styles['Normal'];normal.font.name='Times New Roman';normal.font.size=Pt(12)
    normal.paragraph_format.line_spacing=1.18 if ENGLISH else 1.22
    normal.paragraph_format.space_after=Pt(6)
    normal.paragraph_format.widow_control=True
    for name,size in [('Title',17),('Heading 1',14),('Heading 2',12.5)]:
        s=doc.styles[name];s.font.name='Times New Roman';s.font.size=Pt(size)
        s.font.color.rgb=RGBColor(0,0,0);s.font.bold=True
        s.paragraph_format.space_before=Pt(8 if name!='Title' else 0)
        s.paragraph_format.space_after=Pt(6)
        s.paragraph_format.keep_with_next=True
    for name in ['Title','Heading 1','Heading 2','Normal']:
        s=doc.styles[name]
        # The Word default template may carry a blue border on Title.
        for e in s.element.xpath('.//w:pBdr'):
            e.getparent().remove(e)
        rf=s.element.get_or_add_rPr().find(qn('w:rFonts'))
        if rf is not None:
            for attr in ['ascii','hAnsi','eastAsia','cs']:rf.set(qn('w:'+attr),'Times New Roman')
    header=sec.header.paragraphs[0]
    font_run(header.add_run('MANUFACTURING SYSTEM 2026  |  TBS CASE AND G‑01 MODEL' if ENGLISH else 'MANUFACTURING SYSTEM 2026  |  CASE TBS VÀ MÔ HÌNH G‑01'),9)
    footer=sec.footer.paragraphs[0];footer.alignment=WD_ALIGN_PARAGRAPH.RIGHT
    font_run(footer.add_run('Sample report  •  ' if ENGLISH else 'Bản mẫu nội dung  •  '),9)
    fld=OxmlElement('w:fldSimple');fld.set(qn('w:instr'),'PAGE');footer._p.append(fld)
    lines=MD.read_text(encoding='utf-8').splitlines();i=0;tableidx=0;pending_break=False
    while i<len(lines):
        l=lines[i].strip();i+=1
        if not l:continue
        if l=='<!-- PAGEBREAK -->':pending_break=True;continue
        if l.startswith('|'):
            tbl=[l]
            while i<len(lines) and lines[i].strip().startswith('|'):
                tbl.append(lines[i]);i+=1
            tableidx+=1;table(doc,tbl,tableidx);continue
        if l in ['{{PROCESS_FIGURE}}','{{LOAD_FIGURE}}']:
            p=doc.add_paragraph();p.paragraph_format.space_after=Pt(3)
            p.paragraph_format.keep_with_next=True
            p.add_run().add_picture(str(QA/('process.png' if 'PROCESS' in l else 'loads.png')),width=Cm(16.55))
            continue
        if l.startswith('# '):
            p=doc.add_paragraph('Sample Development and\nProduction Handoffs at TBS' if ENGLISH else 'Phân tích bàn giao từ phát triển mẫu\nđến sản xuất túi golf tại TBS','Title')
        elif l.startswith('## '):p=doc.add_paragraph(l[3:],'Heading 1')
        elif l.startswith('### '):p=doc.add_paragraph(l[4:],'Heading 2')
        else:
            p=doc.add_paragraph();inline(p,l)
            if l.startswith(('Nguồn:','Hình ','Source:','Sources:','Figure ','Manufacturing System','[1]','[2]','[3]','[4]','[5]','[6]','[7]','[8]','[9]')):
                for r in p.runs:font_run(r,10.2 if l.startswith(('Hình ','Nguồn:','Source:','Sources:','Figure ')) else 10.7)
                p.paragraph_format.space_after=Pt(4)
            elif l.startswith(('Bảng ','Table ')):
                for r in p.runs:font_run(r,11.3,True)
                p.paragraph_format.keep_with_next=True;p.paragraph_format.space_after=Pt(4)
            else:p.alignment=WD_ALIGN_PARAGRAPH.JUSTIFY
        if pending_break:
            p.paragraph_format.page_break_before=True
            pending_break=False
        for r in p.runs:
            if p.style.name in ['Title','Heading 1','Heading 2']:font_run(r)
    doc.core_properties.title='Sample Development and Production Handoffs at TBS' if ENGLISH else 'Phân tích bàn giao từ phát triển mẫu đến sản xuất túi golf tại TBS'
    doc.core_properties.subject='An actual case and a constructed G‑01 line balancing model' if ENGLISH else 'Case thực tế và mô hình cân chuyền cụm G‑01'
    doc.core_properties.author='Student group' if ENGLISH else 'Nhóm sinh viên'
    doc.core_properties.keywords='Manufacturing System, TBS, G-01, constructed model' if ENGLISH else 'Manufacturing System, TBS, G-01, mô hình giả định'
    for node in doc.styles.element.xpath('//w:lang'):
        if ENGLISH:node.set(qn('w:val'),'en-GB')
    # Clear inherited title paragraph borders as well as direct borders.
    for e in doc.element.xpath('.//w:pBdr'):
        e.getparent().remove(e)
    doc.save(OUT)
    text=MD.read_text(encoding='utf-8')
    print(f'Created {OUT}\nCharacters {len(text)}; words {len(text.split())}; planned pages {text.count("<!-- PAGEBREAK -->")+1}')

if __name__=='__main__':build()
