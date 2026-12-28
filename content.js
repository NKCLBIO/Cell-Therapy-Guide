/* ============================================================
   NKCL 셀테라피 안내 — 내용 파일. 자료를 보완할 때는 이 파일만 고칩니다.
   · 모든 문구는 ["한글","English"] 한 쌍입니다.
   · 섹션 추가: SECTIONS 안의 { } 한 덩어리를 복사해 넣으면 홈 카드와 목차에 자동으로 나타납니다.
   · ready:false 인 섹션은 화면에 나오지 않습니다. 내용이 확정되면 true로 바꿉니다.
     (작성 중인 섹션 미리 보기: 주소 끝에 ?preview=1)
   · 공개 주소에 올리는 파일입니다. 공급가 등 내부 정보는 적지 마세요.
   블록 종류: text, cards, steps, table, timeline, programs, faq, list, link
   ============================================================ */
window.GUIDE = {
 version: "v0.1", updated: "2026-12-28",
 stats: [
  ["3",  ["셀테라피 종류","Cell therapy types"]],
  ["10", ["추천 프로그램","Suggested programs"]],
  ["14", ["NK세포 배양 일수","Days of NK cell culture"]],
  ["60cc", ["1회 채혈량","Blood drawn per session"]],
  ["3",  ["필수 사전검사","Required pre-tests"]]
 ],
 SECTIONS: [
 {id:"compare", part:"PART 01", tone:"navy", ready:true,
  title:["NK세포와 줄기세포","NK cells and stem cells"],
  tag:["방어와 재생의 차이","Defense versus repair"],
  desc:["두 세포의 역할과 함께 쓰는 순서","What each cell does, and the order they are used in"],
  blocks:[
   {type:"text", body:["건강한 몸을 유지하려면 비정상 세포를 제거하는 방어(NK면역세포)와 손상된 조직을 채우는 재생(줄기세포)이 함께 작동해야 합니다.","Staying healthy takes two systems working together: defense, where NK immune cells clear abnormal cells, and repair, where stem cells support damaged tissue."]},
   {type:"table", head:[["항목","Item"],["NK면역세포 (방어)","NK immune cells (defense)"],["줄기세포 (재생)","Stem cells (repair)"]], rows:[
    [["개념","What it is"],["골수에서 생성된 분화세포. 외부 침입자를 막습니다.","A differentiated cell made in bone marrow that guards against invaders."],["아직 운명이 정해지지 않은 미분화 세포. 지방·골수·제대혈·태반·양막 등에서 얻습니다.","An undifferentiated cell, sourced from fat, bone marrow, cord blood, placenta or amniotic membrane."]],
    [["주요 역할","Main role"],["암세포·바이러스 감염세포·노화세포를 감시하고 제거합니다.","Watches for and removes cancer cells, virus-infected cells and senescent cells."],["손상된 조직과 만성 염증 부위에 회복 신호를 보냅니다.","Sends repair signals to damaged tissue and sites of chronic inflammation."]],
    [["활용 목적","Used for"],["면역력 관리, 만성 감염·염증 환경 관리 보조","Immune care; support in managing chronic infection and inflammation"],["관절·신경·혈관·피부 조직 회복 보조, 전신 컨디션 관리","Support for joint, nerve, vessel and skin tissue recovery; general condition"]],
    [["함께 받을 때","When combined"],["1단계: 노화·비정상 세포와 염증을 먼저 정리","Step 1: clear senescent and abnormal cells and inflammation first"],["2단계: 정리된 환경에 재생 신호를 전달","Step 2: deliver repair signals into the cleared environment"]]]}
  ]},
 {id:"nk", part:"PART 02", tone:"navy", ready:true,
  title:["NK셀 테라피","NK Cell Therapy"],
  tag:["RK-NKTM · 자가 NK세포 14일 배양","RK-NKTM · autologous, 14-day culture"],
  desc:["내 혈액 60cc에서 NK세포를 늘려 다시 투여","NK cells grown from 60cc of the patient's own blood"],
  blocks:[
   {type:"text", h:["NK세포란?","What are NK cells?"], body:["NK세포(Natural Killer Cell, 자연살해세포)는 바이러스나 암세포를 발견하면 별도의 신호 없이 스스로 공격하는 면역세포입니다. 항원·항체 반응을 거치는 일반 면역세포보다 반응이 빠릅니다.","Natural killer (NK) cells attack virus-infected and cancer cells on contact, without waiting for a separate signal. They respond faster than immune cells that rely on an antigen–antibody reaction."]},
   {type:"cards", h:["왜 필요한가요?","Why they matter"], items:[
    [["비정상 세포 감시","Surveillance"],["비정상 세포를 찾아 제거하는 역할을 합니다.","They find and remove abnormal cells."]],
    [["만성 감염·염증 관리","Infection and inflammation"],["대상포진 등 만성 바이러스 질환에서 면역 체계의 균형을 돕습니다.","They help balance the immune system in chronic viral conditions such as shingles."]],
    [["면역 노화 관리","Immune aging"],["나이가 들며 떨어지는 면역세포 활성도를 관리합니다.","They address the decline in immune cell activity that comes with age."]]]},
   {type:"steps", h:["치료 프로세스","How it works"], note:["활성·증식 배양에 총 14일이 걸립니다.","Activation and expansion take 14 days in total."], items:[
    [["채혈","Blood draw"],["60cc, 헤파린 튜브 6본","60cc, 6 heparin tubes"]],
    [["원심분리","Centrifugation"],["림프구와 혈장 분리","Lymphocytes and plasma separated"]],
    [["활성·증식 배양","Culture"],["총 14일","14 days in total"]],
    [["세척·수집·충진","Harvest"],["배양된 세포를 모아 충진","Cells washed, collected and filled"]],
    [["투여","Infusion"],["생리식염수 수액으로 정맥 주입 30~40분","IV in normal saline, 30–40 min"]]]}
  ]},
 {id:"exvar", part:"PART 03", tone:"steel", ready:true,
  title:["ExVAR","ExVAR"],
  tag:["체외 활성화 · 배양 없이 당일","Ex vivo activation · same day, no culture"],
  desc:["채혈한 면역세포를 활성화해 당일 재투여","Immune cells activated and reinfused the same day"],
  blocks:[
   {type:"text", h:["ExVAR란?","What is ExVAR?"], body:["ExVAR(Ex Vivo Activation Reinfusion, 체외 활성화 재투여)은 장기 배양 없이, 채혈한 면역세포를 최소 조작으로 단기간에 활성화하는 프로그램입니다. 세포 수를 늘리기보다 세포의 기능을 끌어올리는 데 초점을 둡니다.","ExVAR (Ex Vivo Activation Reinfusion) activates immune cells from a blood draw in a short time, with minimal manipulation and no long culture. It focuses on how well cells function, not on multiplying them."]},
   {type:"text", h:["배경: 인플라메이징","Background: inflammaging"], body:["노화세포가 쌓여 만성 염증을 일으키고 전신 노화를 앞당기는 현상을 인플라메이징(Inflammaging)이라고 합니다.","Inflammaging is the process in which accumulated senescent cells drive chronic inflammation and speed up aging throughout the body."]},
   {type:"steps", h:["시술 프로세스","How it works"], items:[
    [["정밀 상담","Consultation"],["면역 상태 확인","Immune status reviewed"]],
    [["채혈","Blood draw"],["60cc","60cc"]],
    [["ExVAR 활성화","Activation"],["배양 없이 물리적 활성화","Physical activation, no culture"]],
    [["정맥 투여","Infusion"],["30~40분, 당일 귀가","30–40 min, home the same day"]]]},
   {type:"timeline", h:["ExVAR와 NK셀 테라피 비교","ExVAR and NK Cell Therapy compared"]},
   {type:"table", head:[["항목","Item"],["ExVAR","ExVAR"],["NK셀 테라피","NK Cell Therapy"]], rows:[
    [["원리","Principle"],["배양 없이 세포의 활성도를 회복","Restores cell activity without culture"],["약 2주 배양으로 수량과 활성도를 함께 높임","About 2 weeks of culture raises both number and activity"]],
    [["과정","Process"],["60cc 채혈 → 당일 분리·활성화 → 정맥 주입","60cc draw → same-day separation and activation → IV"],["60cc 채혈 → 2주 배양 → 정맥 주입","60cc draw → 2-week culture → IV"]],
    [["상담 대상","Consider for"],["만성 피로, 수면 저하, 회복기, 정기 컨디션 관리","Chronic fatigue, poor sleep, recovery periods, regular upkeep"],["면역력 저하, 암 가족력, 만성·재발성 바이러스 질환, 만성 염증성 질환","Low immunity, family history of cancer, chronic or recurrent viral illness, chronic inflammatory conditions"]]]}
  ]},
 {id:"amnion", part:"PART 04", tone:"gold", ready:true,
  title:["양막유래 줄기세포","Amniotic Stem Cells"],
  tag:["출산 후 양막에서 얻는 세포","Sourced from amniotic membrane after birth"],
  desc:["5개 유래별 비교 · 특징 · 치료 5단계","Five sources compared, features, five treatment steps"],
  blocks:[
   {type:"text", body:["줄기세포는 채취 부위에 따라 세포의 젊음, 채취 부담, 면역 반응, 재생 신호가 다릅니다. 양막유래 줄기세포는 출산 후 폐기되는 태반의 가장 안쪽 층(양막)에서 얻습니다.","Stem cells differ by source in cell age, collection burden, immune response and repair signaling. Amniotic stem cells come from the innermost layer of the placenta, which is normally discarded after birth."]},
   {type:"table", wide:true, h:["유래별 비교","Comparison by source"], hi:1, head:[["항목","Item"],["양막","Amniotic"],["제대혈","Cord blood"],["태반","Placenta"],["지방","Fat"],["골수","Bone marrow"]], rows:[
    [["세포 연령","Cell age"],["0세","Newborn"],["0세","Newborn"],["0세","Newborn"],["성인","Adult"],["성인","Adult"]],
    [["채취","Collection"],["비침습 (폐기조직)","Non-invasive (discarded tissue)"],["1회성","One time only"],["모체 세포 혼재","Mixed with maternal cells"],["지방흡입","Liposuction"],["골수천자","Marrow aspiration"]],
    [["세포 크기","Cell size"],["작고 균일","Small, uniform"],["작음~중간","Small–medium"],["중간","Medium"],["중간~큼","Medium–large"],["상대적으로 큼","Relatively large"]],
    [["증식력","Growth"],["매우 빠름","Very fast"],["우수","Good"],["우수","Good"],["중간 (연령 영향)","Medium (age-dependent)"],["낮음 (연령 영향)","Low (age-dependent)"]],
    [["면역 거부 반응","Immune rejection"],["낮음","Low"],["낮음","Low"],["편차 있음","Varies"],["자가 사용 시 없음","None if autologous"],["자가 사용 시 없음","None if autologous"]],
    [["회복 신호 (파라크린)","Paracrine signaling"],["강함","Strong"],["우수","Good"],["우수","Good"],["중상","Medium–high"],["중간","Medium"]]]},
   {type:"cards", h:["특징","Features"], items:[
    [["채취 부담이 없습니다","No collection procedure"],["분만 후 폐기되는 양막을 쓰므로 지방흡입이나 골수 채취가 필요 없습니다.","It uses amniotic membrane discarded after birth, so no liposuction or marrow aspiration is needed."]],
    [["면역 조절 인자","Immune-modulating factors"],["HLA-G 등 면역 조절 인자가 있어 거부 반응이 낮은 편입니다.","Factors such as HLA-G are associated with low immune rejection."]],
    [["회복 신호 분비","Repair signaling"],["성장인자, 항염 사이토카인, 엑소좀을 분비해 주변 세포에 신호를 보냅니다.","Cells release growth factors, anti-inflammatory cytokines and exosomes that signal nearby cells."]]]},
   {type:"steps", h:["치료 5단계","Five treatment steps"], note:["세포 주입은 보통 1시간 30분~2시간 걸립니다.","Cell infusion usually takes 1.5–2 hours."], items:[
    [["사전 상담","Consultation"],["정밀 진단, 위험도 평가","Diagnosis and risk review"]],
    [["세포 준비","Cell preparation"],["활성화, 품질검사","Activation and quality testing"]],
    [["세포 주입","Infusion"],["정맥 또는 국소 투여","IV or local"]],
    [["안정 모니터링","Monitoring"],["30분~1시간 관찰","Observed for 30–60 min"]],
    [["사후 관리","Follow-up"],["경과 관찰, 추적 관리","Progress tracked over time"]]]}
  ]},
 {id:"programs", part:"PART 05", tone:"orange", ready:true,
  title:["추천 프로그램","Suggested Programs"],
  tag:["목적·일정별 10개 구성","10 programs by goal and schedule"],
  desc:["ExVAR · NK · 양막 · 복합 · 스킨","ExVAR, NK, amniotic, combined, skin"],
  blocks:[
   {type:"programs", note:["프로그램명은 가칭입니다. 비용과 일정은 상담 후 개인별로 정합니다.","Program names are provisional. Cost and schedule are set individually after consultation."], items:[
    /* g: 분류 / d: 투여 횟수 [ExVAR, NK, 양막, 스킨] / star: 대표 프로그램 */
    {g:"ex",d:[1,0,0,0],n:["셀-스위치 리부트 원데이","Cell-Switch Reboot One Day"],c:["웰니스 리부트","Wellness reboot"],s:["당일 1회","1 session, same day"],w:["만성 피로, 첫 체험, 빠른 활력 관리를 원하는 분","Chronic fatigue, first-time clients, quick energy care"]},
    {g:"ex",d:[4,0,0,0],n:["인플라메이징 디톡스 4주","Inflammaging Detox 4 Weeks"],c:["만성 염증 관리","Chronic inflammation"],s:["1주 간격 × 4회 (4주)","Weekly × 4 (4 weeks)"],w:["잦은 피로·붓기·수면 저하가 있는 분","Frequent fatigue, swelling or poor sleep"]},
    {g:"nk",d:[0,1,0,0],n:["이뮨 실드 베이직","Immune Shield Basic"],c:["기초 면역 방어","Basic immune care"],s:["채혈 2주 후 1회","1 session, 2 weeks after blood draw"],w:["암 가족력, 건강검진 후 면역 관리, 분기·반기 정기 케어","Family history of cancer, post-checkup care, quarterly or half-yearly upkeep"]},
    {g:"nk",d:[0,3,0,0],n:["이뮨 가디언 집중 3X","Immune Guardian Intensive 3X"],c:["고강도 면역 관리","Intensive immune care"],s:["2주 간격 × 3회 (6주)","Every 2 weeks × 3 (6 weeks)"],w:["잦은 감염, 만성 바이러스 관리, 장기 면역 저하","Frequent infections, chronic viral conditions, long-term low immunity"]},
    {g:"am",d:[0,0,1,0],n:["제네시스 리페어 싱글","Genesis Repair Single"],c:["국소·관절","Local and joint"],s:["당일 1회","1 session, same day"],w:["관절·근골격 불편, 단일 회차를 원하는 분","Joint or musculoskeletal discomfort, single-session preference"]},
    {g:"am",star:1,d:[0,0,3,0],n:["제네시스 3-Day 인텐시브","Genesis 3-Day Intensive"],c:["단기 집중","Short-stay intensive"],s:["3일 연속 투여","3 consecutive days"],w:["해외·지방에서 단기 체류하는 분","Clients visiting from overseas or out of town"]},
    {g:"mix",star:1,d:[0,3,1,0],n:["듀얼 시너지 밸런스 3+1","Dual Synergy Balance 3+1"],c:["균형 항노화","Balanced anti-aging"],s:["NK 2주 간격 × 3회 (6주) + 양막 1회 (1주)","NK every 2 weeks × 3 (6 weeks) + amniotic × 1 (1 week)"],w:["NK → 양막 → NK 순서의 복합 관리를 원하는 분","Combined care in NK → amniotic → NK order"]},
    {g:"mix",star:1,d:[0,5,3,0],n:["마스터 리제너레이션 5+3","Master Regeneration 5+3"],c:["토탈 케어","Total care"],s:["NK 2주 간격 × 5회 (10주) + 양막 1주 간격 × 3회 (3주)","NK every 2 weeks × 5 (10 weeks) + amniotic weekly × 3 (3 weeks)"],w:["면역과 재생을 장기로 함께 관리하려는 분","Long-term care covering both immunity and repair"]},
    {g:"nk",star:1,d:[0,10,0,0],n:["이뮨 포트리스 10X","Immune Fortress 10X"],c:["장기 집중 면역","Long-term intensive immune care"],s:["2주 간격 × 10회 (20주)","Every 2 weeks × 10 (20 weeks)"],w:["중증·만성 질환으로 주치의와 함께 면역 관리를 계획하는 분","Serious or chronic illness, planned together with the treating physician"]},
    {g:"sk",d:[0,0,0,3],n:["10-Min 3레이어","10-Min 3-Layer"],c:["사이토칸 스킨","Cyto-Khan skin care"],s:["1주 간격 × 3회","Weekly × 3"],w:["피부 탄력과 윤기 관리를 원하는 분","Clients focused on skin firmness and glow"]}]}
  ]},
 {id:"safety", part:"PART 06", tone:"grey", ready:true,
  title:["사전검사와 채혈","Pre-tests and Blood Draw"],
  tag:["시술 2주 전 필수 3종","3 required tests, 2 weeks before"],
  desc:["CBC · 감염성 검사 · 종양표지자","CBC, infection screening, tumor markers"],
  blocks:[
   {type:"text", body:["시술 2주 전에 3가지 검사를 시행합니다. 원장님이 직접 문진표를 확인하고 동의서를 설명합니다.","Three tests are done 2 weeks before treatment. The physician personally reviews the questionnaire and explains the consent form."]},
   {type:"cards", items:[
    [["기본 혈액검사 (CBC)","Complete blood count (CBC)"],["백혈구·적혈구·혈소판 수치로 면역 상태와 채혈 가능 여부를 확인합니다.","White cell, red cell and platelet counts show immune status and whether blood can be drawn safely."]],
    [["바이러스·감염성 검사","Virus and infection screening"],["배양 공정의 교차오염을 막기 위해 확인합니다.","Checked to prevent cross-contamination during culture."]],
    [["종양표지자 검사","Tumor markers"],["잠재적 악성 병변을 미리 선별합니다. 이상 소견이 있으면 정밀 영상 확인과 협진 후 결정합니다.","Screens for possible malignancy. Abnormal results lead to imaging and specialist review before any decision."]]]},
   {type:"steps", h:["NK세포 채혈 안내","Blood draw for NK culture"], items:[
    [["채혈","Draw"],["헤파린 튜브 10cc × 6본, 총 60cc","Heparin tubes 10cc × 6, 60cc in total"]],
    [["배양","Culture"],["약 2주","About 2 weeks"]],
    [["품질 검수","Quality check"],["검수 후 투여","Completed before infusion"]]]}
  ]},
 {id:"faq", part:"PART 07", tone:"grey", ready:true,
  title:["주의사항과 Q&A","Aftercare and Q&A"],
  tag:["시술 전후 자주 묻는 질문","Common questions before and after"],
  desc:["이상 반응 · 일상 복귀 · 효과 시점","Reactions, daily life, when effects appear"],
  blocks:[
   {type:"list", alert:true, h:["이런 증상은 즉시 병원에 연락하세요","Contact the clinic immediately if you have"], items:[["38℃ 이상의 고열","A fever of 38°C (100.4°F) or higher"],["호흡곤란","Difficulty breathing"],["심한 발진","A severe rash"]]},
   {type:"faq", items:[
    [["시술 후 미열, 몸살 기운, 피곤함이 있습니다. 부작용인가요?","I have a mild fever, aches or fatigue after treatment. Is this a side effect?"],["투여 후 미열과 몸살 기운이 나타날 수 있으며 보통 1~2일 안에 사라집니다. 증상이 있으면 의료진에게 알려 주세요. 38℃ 이상의 고열, 호흡곤란, 심한 발진이 있거나 증상이 이어지면 즉시 병원에 연락하세요.","Mild fever and aches can occur after infusion and usually pass within 1–2 days. Tell your care team about any symptoms. Contact the clinic immediately for a fever of 38°C (100.4°F) or higher, difficulty breathing or a severe rash, or if symptoms continue."]],
    [["정맥주사 중 두통이 느껴지면 어떻게 하나요?","What if I get a headache during the infusion?"],["즉시 의료진에게 말씀해 주세요. 상태를 확인하고 주입 속도를 조절합니다.","Tell the staff right away. They will check on you and adjust the infusion rate."]],
    [["일상생활, 운동, 음주는 언제부터 가능한가요?","When can I return to daily life, exercise and alcohol?"],["가벼운 걷기 등 일상생활은 당일부터 가능합니다. 음주, 흡연, 사우나, 격렬한 운동은 최소 1주일간 피하고 수분과 단백질을 충분히 섭취하세요.","Light activity such as walking is fine the same day. Avoid alcohol, smoking, saunas and intense exercise for at least 1 week, and get enough fluids and protein."]],
    [["효과는 언제 느낄 수 있나요?","When will I notice an effect?"],["개인차가 있습니다. ExVAR은 당일~1주, 자가 NK세포와 양막유래 줄기세포는 수주~2~3개월에 걸쳐 경과를 확인합니다.","This varies by person. Progress is reviewed over the same day to 1 week for ExVAR, and over several weeks to 2–3 months for autologous NK cells and amniotic stem cells."]]]}
  ]},
 {id:"evidence", part:"EVIDENCE", tone:"dark", ready:true,
  title:["연구 근거자료","Research Evidence"],
  tag:["디지털 연구자료실 연결","Links to the Digital Research Library"],
  desc:["RK-NKTM 전임상 보고서 · 등록특허","RK-NKTM preclinical reports and patents"],
  blocks:[
   {type:"text", body:["RK-NKTM 전임상 보고서, 등록특허, 학술 포스터는 NKCL 디지털 연구자료실에서 원문으로 볼 수 있습니다. 전임상 자료는 임상적 효능이나 규제기관의 승인을 의미하지 않습니다.","Full RK-NKTM preclinical reports, registered patents and academic posters are in the NKCL Digital Research Library. Preclinical data do not indicate clinical efficacy or regulatory approval."]},
   {type:"link", url:"https://nkclbio.github.io/research-library/", label:["연구자료실 열기","Open the research library"]}]},
 /* ---------- 아래는 자료를 받으면 채울 자리 (화면에 나오지 않음) ---------- */
 {id:"adopt", part:"PART 08", tone:"grey", ready:false,
  title:["병원 도입 절차","Clinic Onboarding"], tag:["원장님용","For physicians"], desc:["상담 · 계약 · 교육 · 첫 시술","Consultation, contract, training, first case"],
  blocks:[{type:"text", body:["도입 절차, 준비 인력·장비, 검체 운송 방법을 넣을 자리입니다.","Space for onboarding steps, staff and equipment, and specimen transport."]}]},
 {id:"regulation", part:"PART 09", tone:"grey", ready:false,
  title:["제도와 적용 범위","Regulatory Scope"], tag:["국가별 정리","By country"], desc:["한국 · 미국 적용 가능 범위","What applies in Korea and the US"],
  blocks:[{type:"text", body:["치료별 허가·심의 상태를 넣을 자리입니다.","Space for the approval or review status of each therapy."]}]},
 {id:"references", part:"PART 10", tone:"grey", ready:false,
  title:["참고 문헌","References"], tag:["양막유래 줄기세포","Amniotic stem cells"], desc:["논문명 · 저널 · 연도 · DOI","Title, journal, year, DOI"],
  blocks:[{type:"text", body:["원문을 확인한 논문을 넣을 자리입니다.","Space for papers checked against the original."]}]}
 ]
};
