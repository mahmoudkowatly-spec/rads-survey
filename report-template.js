/* ============================================================
   قالب تقرير المعاينة — قابل للتنسيق من غير ما تلمس كود التطبيق
   ------------------------------------------------------------
   عدّل القيم تحت (اسم المؤسسة، السطور، التوقيعات، اللوجو)
   أو عدّل شكل التقرير من REPORT_TEMPLATE.
   اللوجو: حط رابط صورة في REPORT_CONFIG.logo، أو ارفعه من إعدادات
   التطبيق (بيتخزن على الجهاز وبياخد أولوية على اللي هنا).
   ============================================================ */
window.REPORT_CONFIG = {
  orgName: 'مؤسسة مصر الخير',
  orgSub: 'قطاع الرعاية الصحية',
  orgSub2: 'إدارة المشروعات الصحية',
  docTitle: 'تقرير معاينة وحدة صحية',
  logo: '',                 // مثال: 'logo.png' أو data:image/png;base64,....
  refPrefix: '',            // مثال: 'MRF-HU'
  signatures: ['اسم المعاين', 'مدير الوحدة', 'الإدارة الصحية'],
  footerNote: 'هذا التقرير أُعد بواسطة فريق المعاينة الميدانية — البيانات مسجلة على جهاز المعاين.',
  showPhotos: true,
  showSketch: true,
  photosPerRow: 2
};

window.REPORT_TEMPLATE = `
<style>
  .printdoc{color:#111;font-family:"Segoe UI",Tahoma,"Noto Naskh Arabic",Arial,sans-serif;direction:rtl}
  .printdoc .rpt-head{display:flex;align-items:center;gap:4mm;border-bottom:1.5pt solid #0f766e;padding-bottom:3mm;margin-bottom:4mm}
  .printdoc .logo{width:26mm;flex:0 0 auto;text-align:center}
  .printdoc .logo img{max-width:26mm;max-height:22mm;display:block;margin:0 auto}
  .printdoc .logo-ph{border:1px dashed #999;border-radius:2mm;padding:6mm 1mm;font-size:7pt;color:#777}
  .printdoc .org{flex:1;text-align:center;line-height:1.45}
  .printdoc .org-name{font-size:14pt;font-weight:700}
  .printdoc .org-sub{font-size:9.5pt}
  .printdoc .org-sub2{font-size:8.5pt;color:#555}
  .printdoc .meta{flex:0 0 auto;font-size:8pt;color:#444;text-align:left;line-height:1.6;min-width:30mm}
  .printdoc h1{font-size:15pt;text-align:center;margin:0 0 1mm}
  .printdoc .subtitle{text-align:center;font-size:10pt;color:#333;margin:0 0 5mm}
  .printdoc h2{font-size:11pt;margin:5mm 0 2mm;background:#eef7f5;border-right:2.5pt solid #0f766e;padding:1.5mm 2.5mm}
  .printdoc table{width:100%;border-collapse:collapse;margin-bottom:2mm}
  .printdoc th,.printdoc td{border:0.6pt solid #aaa;padding:1.4mm 2mm;font-size:8.6pt;text-align:right;vertical-align:top}
  .printdoc th{background:#f2f5f7;font-weight:700}
  .printdoc table.kv td:first-child{width:32%;background:#fafbfc;font-weight:600}
  .printdoc .center{text-align:center}
  .printdoc .ph-grid{display:flex;flex-wrap:wrap;gap:3mm}
  .printdoc .ph-grid figure{margin:0;width:calc(50% - 3mm);border:0.6pt solid #bbb;padding:1.5mm;page-break-inside:avoid}
  .printdoc .ph-grid img{width:100%;display:block}
  .printdoc .ph-grid figcaption{font-size:7.5pt;margin-top:1mm;color:#333}
  .printdoc h3.ph-group{font-size:9.5pt;margin:3mm 0 1.5mm;color:#0b5c55;border-right:2pt solid #0b5c55;padding-right:2mm}
  .printdoc .sketch{text-align:center;margin-bottom:3mm}
  .printdoc .sketch img{max-width:100%;max-height:95mm;border:0.6pt solid #bbb}
  .printdoc .sigs{display:flex;gap:4mm;margin-top:8mm;page-break-inside:avoid}
  .printdoc .sigs .sig{flex:1;text-align:center;font-size:8.5pt}
  .printdoc .sigs .line{border-bottom:0.8pt solid #333;height:14mm;margin-bottom:1.5mm}
  .printdoc .rpt-foot{position:fixed;bottom:0;left:0;right:0;border-top:0.6pt solid #999;padding-top:1.5mm;font-size:7pt;color:#666;display:flex;justify-content:space-between}
  .printdoc .empty{font-size:8.5pt;color:#777;padding:2mm 0}
  @media print{
    .printdoc{padding-bottom:12mm}
    .printdoc h2{page-break-after:avoid}
    .printdoc table{page-break-inside:auto}
    .printdoc tr{page-break-inside:avoid}
  }
</style>

<div class="rpt">
  <header class="rpt-head">
    <div class="logo">{{LOGO}}</div>
    <div class="org">
      <div class="org-name">{{ORG}}</div>
      <div class="org-sub">{{ORG_SUB}}</div>
      <div class="org-sub2">{{ORG_SUB2}}</div>
    </div>
    <div class="meta">
      <div>رقم المعاينة: {{REF}}</div>
      <div>تاريخ التقرير: {{PRINT_DATE}}</div>
    </div>
  </header>

  <h1>{{TITLE}}</h1>
  <p class="subtitle">{{UNIT_NAME}}{{DATE_LINE}}</p>

  <h2>١. بيانات الوحدة</h2>
  <table class="kv">{{KV_UNIT}}</table>

  <h2>٢. المبنى واللوحات</h2>
  <table class="kv">{{KV_BUILD}}</table>

  <h2>٣. جدول القياسات ({{MEAS_COUNT}} صف)</h2>
  <table>
    <thead><tr>
      <th style="width:5%">#</th><th style="width:22%">المكان / العنصر</th>
      <th style="width:7%">الطول</th><th style="width:7%">العرض</th><th style="width:7%">الارتفاع</th>
      <th style="width:6%">العدد</th><th style="width:7%">الوحدة</th><th style="width:10%">المساحة</th>
      <th style="width:9%">الحالة</th><th>ملاحظات</th>
    </tr></thead>
    <tbody>{{MEAS_ROWS}}</tbody>
  </table>

  <h2>٤. قايمة الصور المطلوبة</h2>
  <table>
    <thead><tr><th style="width:45%">البند</th><th style="width:18%">الحالة</th><th>ملاحظة</th></tr></thead>
    <tbody>{{CHECK_ROWS}}</tbody>
  </table>

  {{SKETCH_BLOCK}}

  <h2>٦. الصور المرفقة ({{PHOTO_COUNT}})</h2>
  {{PHOTOS_BLOCK}}

  <div class="sigs">{{SIGS}}</div>

  <div class="rpt-foot">
    <span>{{ORG}} — {{ORG_SUB}}</span>
    <span>{{FOOTER_NOTE}}</span>
  </div>
</div>
`;
