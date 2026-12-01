/* 맞춤법 100 퀴즈 · 학급 경제 (Firebase 실시간 데이터베이스 + GitHub Pages) */

/* ---------- 화면 뼈대 ---------- */
/* 메뉴 한 곳에서 관리: [탭 이름, 글자, 아이콘 선] */
const NAV=[
  ["quiz","오늘의 퀴즈",'<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>'],
  ["run","달리기",'<circle cx="15" cy="4.5" r="2"/><path d="M7 21l3.5-6 3 2.5V22"/><path d="M5.5 11.5L9 8.5h4.5l3 4 3.5 1"/><path d="M10.5 15l2-5"/>'],
  ["bank","지갑·은행",'<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v10a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z"/><path d="M16.5 14h.01"/>'],
  ["stock","주식",'<path d="M4 19h16"/><path d="M5 15l5-5 3 3 6-7"/>'],
  ["shop","상점",'<path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'],
  ["class","우리 반",'<path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/><path d="M3 19a6 6 0 0 1 12 0"/><path d="M16 5.5a3 3 0 0 1 0 5.5"/><path d="M17.5 14a5 5 0 0 1 3.5 5"/>'],
  ["board","자유게시판",'<path d="M4 5h16v11H9l-5 4V5z"/>'],
  ["rooms","토의방",'<path d="M3 5h11v8H8l-3 3v-3H3V5z"/><path d="M17 9h4v7h-2v3l-3-3h-5"/>'],
  ["me","마이페이지",'<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/><path d="M4 20a8 8 0 0 1 16 0"/>'],
  ["teacher","선생님",'<path d="M9 4h6v3H9z"/><path d="M9 5.5H6v15h12v-15h-3"/><path d="M9 13l2 2 4-4"/>']
];
const navIco=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
document.getElementById("app").innerHTML=`
  <header class="top">
    <div class="brand">
      <p class="eyebrow" id="brandTag">우리 반 실험실</p>
      <h1 class="brand-h"><button type="button" class="home-btn" id="homeBtn" aria-label="홈으로"><span class="flask"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 15H17.4L19.4 18.4A1.8 1.8 0 0 1 17.8 21H6.2A1.8 1.8 0 0 1 4.6 18.4Z" fill="var(--accent)"/><path d="M9 3h6M10 3v6.2L4.6 18.4A1.8 1.8 0 0 0 6.2 21h11.6a1.8 1.8 0 0 0 1.6-2.6L14 9.2V3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="11" cy="12.4" r=".9" fill="var(--accent)"/><circle cx="13.4" cy="10.9" r=".6" fill="var(--accent)"/></svg></span><span id="brandName">CLASS <em>LAB</em></span></button><span class="cls-tag" id="clsTag" hidden></span><button type="button" class="lab-q" id="labQ" aria-expanded="false" aria-controls="labTip">LAB이 뭐예요?</button></h1>
      <p class="lab-tip" id="labTip" hidden>LAB(랩)은 영어 <b>laboratory</b>의 줄임말로 <b>실험실</b>이라는 뜻이에요. 노래하는 랩(rap)과는 철자도 뜻도 달라요. 우리 반은 매일 배우고, 모으고, 함께 자라는 실험실이에요!</p>
    </div>
    <div class="me" id="me"></div>
  </header>
  <nav class="tabs" id="tabs" role="tablist" aria-label="메뉴" hidden>
    ${NAV.map(([t,label,d])=>`<button type="button" role="tab" data-tab="${t}" id="tab-${t}"${t==="teacher"?" hidden":""}>${navIco(d)}<span>${label}</span></button>`).join("")}
  </nav>
  <nav class="qnav" id="qnav" aria-label="빠른 메뉴" hidden><div class="qnav-in">
    ${NAV.map(([t,label,d])=>`<button type="button" data-tab="${t}" id="qtab-${t}" aria-label="${label}" title="${label}"${t==="teacher"?" hidden":""}>${navIco(d)}<span aria-hidden="true">${label}</span></button>`).join("")}
  </div></nav>
  <section class="view" id="view-login" hidden></section>
  <section class="view" id="view-ban" hidden></section>
  <section class="view" id="view-quiz" hidden>
    <section class="tbanner" id="tbanner" hidden></section>
    <div class="notes" id="notes" hidden></div>
    <main id="stage" aria-live="polite"></main>
    <section id="meal"></section>
  </section>
  <section class="view" id="view-run" hidden></section>
  <section class="view" id="view-bank" hidden></section>
  <section class="view" id="view-stock" hidden></section>
  <section class="view" id="view-shop" hidden></section>
  <section class="view" id="view-class" hidden></section>
  <section class="view" id="view-board" hidden></section>
  <section class="view" id="view-rooms" hidden></section>
  <section class="view" id="view-me" hidden></section>
  <section class="view" id="view-teacher" hidden></section>
`;

/* [일차, 번호, 바른 말, 틀린 말, 설명, 문장, (문장 정답), (문장 오답)] */
const A=[
[1,1,"아기","애기","'애기'는 소리 나는 대로 쓴 말이고, 표준어는 '아기'예요.","엄마 품에서 ___가 새근새근 잠들었다."],
[1,1,"창피","챙피","'챙피'가 아니라 '창피'가 표준어예요.","발표하다 말을 더듬어서 ___했다."],
[1,2,"건더기","건데기","국물 속에 든 덩어리는 '건더기'예요. '데'가 아니라 '더'로 써요.","라면 국물만 마시고 ___는 남겼다."],
[1,2,"무더기","무데기","한데 수북이 쌓인 것은 '무더기'예요. 이것도 '더'로 써요.","길가에 낙엽이 한 ___ 쌓여 있다."],
[1,3,"우유갑","우유곽","'갑'은 물건을 담는 작은 상자를 뜻해요. '곽'은 잘못된 말이에요.","다 마신 ___은 씻어서 펼쳐 말린다."],
[1,3,"역할","역활","맡은 일을 뜻하는 말은 '역할'이에요. '활'이 아니라 '할'이에요.","연극에서 내가 맡은 ___은 나무꾼이다."],
[1,4,"양복장이","양복쟁이","그 일을 직업으로 하는 기술자에게는 '-장이'를 붙여요(간판장이처럼).","옷을 맞추러 솜씨 좋은 ___를 찾아갔다."],
[1,4,"욕심쟁이","욕심장이","그런 성질을 많이 가진 사람에게는 '-쟁이'를 붙여요(고집쟁이처럼).","과자를 혼자 다 먹다니 너는 ___구나!"],
[2,5,"베개","베게","잠잘 때 머리를 받치는 물건은 '베개'예요. '게'가 아니라 '개'예요.","푹신한 ___를 베고 누웠다."],
[2,5,"찌개","찌게","'개'와 '게'는 소리가 비슷하지만 '찌개'가 바른 말이에요.","보글보글 끓는 된장___ 냄새가 난다."],
[2,6,"도대체","도데체","'도데체'는 잘못된 말이고 '도대체'가 바른 말이에요.","___ 내 지우개는 어디로 간 걸까?"],
[2,6,"재작년","제작년","'재'는 '다시, 두 번째'라는 뜻이에요. 그래서 지난해의 전 해는 '재작년'이에요.","___에는 1학년이었는데 벌써 3학년이 되었다."],
[2,7,"쓰레기","쓰래기","'쓰래기'가 아니라 '쓰레기'가 바른 말이에요.","운동장에 떨어진 ___를 주웠다."],
[2,7,"건네다","건내다","기본형이 '건네다'라서 지난 일은 '건넸다'로 써요.","친구에게 생일 선물을 ___.","건넸다","건냈다"],
[2,8,"요새","요세","'요사이'가 줄어든 말이라 '요새'예요.","___ 날씨가 부쩍 추워졌다."],
[2,8,"금세","금새","'금시에'가 줄어든 말이라 '금세'예요.","아이스크림이 ___ 녹아 버렸다."],
[3,9,"함부로","함부러","'함부로'의 끝 글자는 '로'예요.","도서관 책에 ___ 낙서하면 안 된다."],
[3,9,"일부러","일부로","'일부러'의 끝 글자는 '러'예요. '함부로'와 헷갈리지 않게 기억해요.","동생을 놀래 주려고 ___ 숨어 있었다."],
[3,10,"삼촌","삼춘","'삼춘'이 아니라 '삼촌'이 표준어예요.","주말에 ___과 낚시를 갔다."],
[3,10,"쌍둥이","쌍동이","'쌍동이'가 아니라 '쌍둥이'가 표준어예요.","옆 반 ___ 형제는 얼굴이 꼭 닮았다."],
[3,11,"수군대다","수근대다","남이 못 듣게 작은 소리로 이야기하는 것은 '수군대다'예요.","친구들이 내 뒤에서 ___ 것 같았다.","수군대는","수근대는"],
[3,11,"핼쑥하다","핼쓱하다","얼굴이 마르고 핏기가 없는 것은 '핼쑥하다'예요.","감기를 앓고 나더니 얼굴이 ___.","핼쑥해졌다","핼쓱해졌다"],
[3,12,"웃어른","윗어른","'위·아래'로 짝이 없는 말 앞에는 '웃-'을 써요. '아랫어른'은 없으니 '웃어른'이에요.","___께는 두 손으로 물건을 드린다."],
[3,12,"윗니","웃니","'아랫니'가 있으니 '위'를 뜻하는 '윗-'을 붙여 '윗니'라고 써요.","흔들리던 ___가 드디어 빠졌다."],
[4,13,"방귀","방구","'방구'라고 많이 말하지만 바른 말은 '방귀'예요.","엘리베이터에서 누가 ___를 뀌었다."],
[4,13,"아귀찜","아구찜","물고기 이름이 '아귀'라서 '아귀찜'으로 써요.","할머니께서 매콤한 ___을 만들어 주셨다."],
[4,14,"뵈다","봬다","'봬'는 '뵈어'가 줄어든 말이에요. 기본형은 '뵈다'라서 '뵈었다'로 써요.","설날에 할아버지를 ___.","뵈었다","봬었다"],
[4,14,"쐬다","쐐다","'쐐'는 '쐬어'가 줄어든 말이에요. 기본형은 '쐬다'라서 '쐬었다'로 써요.","답답해서 밖에 나가 바람을 ___.","쐬었다","쐐었다"],
[4,15,"웬일","왠일","'어찌 된 일'이라는 뜻은 '웬일'이에요. '왠'이 들어간 말은 '왠지'뿐이에요.","늦잠꾸러기 형이 ___로 일찍 일어났다."],
[4,15,"왠지","웬지","'왜인지'가 줄어든 말이라 '왠지'예요.","오늘은 ___ 좋은 일이 생길 것 같다."],
[4,16,"훼손","회손","헐거나 깨뜨려 못 쓰게 만드는 것은 '훼손'이에요.","공원 나무를 ___하면 안 된다."],
[4,16,"당최","당췌","'당초에'가 줄어든 말이라 '당최'예요.","동생이 하는 말을 ___ 알아들을 수가 없다."],
[5,17,"잠그다","잠구다","기본형이 '잠그다'라서 '잠갔다, 잠그고'로 써요.","집을 나서며 현관문을 ___.","잠갔다","잠궜다"],
[5,17,"담그다","담구다","기본형이 '담그다'라서 '담갔다, 담그고'로 써요.","할머니와 함께 김치를 ___.","담갔다","담궜다"],
[5,18,"치르다","치루다","기본형이 '치르다'라서 '치렀다'로 써요.","어제 수학 시험을 ___.","치렀다","치뤘다"],
[5,18,"움츠리다","움추리다","기본형이 '움츠리다'라서 '움츠렸다'로 써요.","찬바람에 어깨를 잔뜩 ___.","움츠렸다","움추렸다"],
[5,19,"십상","쉽상","'십상'은 거의 틀림없다는 뜻이에요. '쉽다'와는 관계가 없어요.","서두르다가는 넘어지기 ___이다."],
[5,19,"두더지","두더쥐","쥐의 한 종류 같지만 '두더지'가 바른 말이에요.","밭에 ___가 굴을 파 놓았다."],
[5,20,"트림","트름","'트름'이 아니라 '트림'이 바른 말이에요.","탄산음료를 마셨더니 ___이 났다."],
[5,20,"어이없다","어의없다","너무 뜻밖이라 기가 막히는 것은 '어이없다'예요.","공을 헛발질해서 ___ 웃음이 나왔다.","어이없는","어의없는"],
[6,21,"승낙","승락","'승락'이 아니라 '승낙'이 바른 말이에요.","엄마께 친구 집에 가도 된다는 ___을 받았다."],
[6,21,"곤란","곤난","'곤난'이 아니라 '곤란'이 바른 말이에요.","갑자기 비가 와서 ___한 상황이 되었다."],
[6,22,"통째","통채","'-째'는 '그대로, 전부'라는 뜻이라 '통째'예요.","사과를 깎지 않고 ___로 먹었다."],
[6,22,"어차피","어짜피","'어짜피'가 아니라 '어차피'가 바른 말이에요.","___ 해야 할 숙제라면 지금 하자."],
[6,23,"덩굴","덩쿨","'덩쿨'은 잘못된 말이에요. '덩굴'이나 '넝쿨'로 써요.","담장을 따라 호박 ___이 뻗어 있다."],
[6,23,"폭발","폭팔","'폭팔'이 아니라 '폭발'이 바른 말이에요.","화산이 ___하는 장면을 영상으로 보았다."],
[6,24,"불현듯","불연듯","갑자기 생각이 떠오르는 모양은 '불현듯'이에요.","___ 집에 두고 온 준비물이 생각났다."],
[6,24,"희한하다","희안하다","매우 드물거나 신기한 것은 '희한하다'예요.","구름 모양이 정말 ___.","희한하다","희안하다"],
[7,25,"오랫동안","오랜동안","'오래'와 '동안'이 합쳐지며 사이시옷이 들어가 '오랫동안'이 돼요.","___ 기다린 소풍날이 드디어 왔다."],
[7,25,"오랜만","오랫만","'오래간만'이 줄어든 말이라 '오랜만'이에요.","___에 사촌 동생을 만났다."],
[7,26,"빨간색","빨강색","'빨강'에 이미 색의 뜻이 있어요. '빨간색'이나 '빨강'으로 써요.","신호등이 ___으로 바뀌었다."],
[7,26,"노란색","노랑색","'노랑'에 이미 색의 뜻이 있어요. '노란색'이나 '노랑'으로 써요.","봄이 되자 ___ 개나리가 피었다."],
[7,27,"숟가락","숫가락","'숟가락'은 받침이 'ㄷ'이에요. '젓가락'과 다르니 조심해요.","국을 ___으로 떠먹었다."],
[7,27,"젓가락","젇가락","'젓가락'은 받침이 'ㅅ'이에요. '숟가락'과 받침이 달라요.","___으로 콩을 집는 연습을 했다."],
[7,28,"오지랖","오지랍","웃옷의 앞자락을 뜻하는 말은 '오지랖'이에요.","남의 일에 참견을 잘하는 사람을 ___이 넓다고 한다."],
[7,28,"갚다","값다","빌린 것을 돌려줄 때는 '갚다'예요. '값'은 물건의 가격이에요.","친구에게 빌린 돈을 ___.","갚았다","값았다"],
[8,29,"꺾다","꺽다","'꺾다'의 받침은 'ㄲ'이에요.","꽃을 함부로 ___ 안 된다.","꺾으면","꺽으면"],
[8,29,"닦달","닥달","'닦달'의 '닦'도 받침이 'ㄲ'이에요.","숙제를 빨리 하라고 형이 ___했다."],
[8,30,"섞다","석다","'섞다'의 받침은 'ㄲ'이에요.","파란색과 노란색 물감을 ___ 초록색이 된다.","섞으면","석으면"],
[8,30,"썩다","썪다","'썩다'의 받침은 'ㄱ' 하나예요.","양치를 안 하면 이가 ___.","썩는다","썪는다"],
[8,31,"묻다","뭍다","땅속에 넣고 흙으로 덮는 것은 '묻다'예요.","화단에 씨앗을 ___.","묻었다","뭍었다"],
[8,31,"숫기","숯기","활발해서 부끄러움을 타지 않는 기운은 '숫기'예요.","동생은 ___가 없어서 낯선 사람 앞에서 말을 못 한다."],
[8,32,"부엌","부억","소리는 [부억]처럼 나도 받침은 'ㅋ'이라 '부엌'이에요.","엄마가 ___에서 요리를 하신다."],
[8,32,"벚꽃","벗꽃","'벚나무의 꽃'이라서 '벚꽃'으로 써요.","봄이면 학교 앞에 ___이 활짝 핀다."],
[9,33,"덥석","덥썩","소리는 [덥썩]이지만 '덥석'으로 써요.","강아지가 간식을 ___ 물었다."],
[9,33,"법석","법썩","소리는 [법썩]이지만 '법석'으로 써요.","생일 파티 준비로 집 안이 ___이었다."],
[9,34,"거꾸로","꺼꾸로","'꺼꾸로'가 아니라 '거꾸로'로 쓰고 읽어요.","그림을 ___ 걸어 놓았다."],
[9,34,"주꾸미","쭈꾸미","'쭈꾸미'가 아니라 '주꾸미'로 쓰고 읽어요.","바닷가 식당에서 ___ 볶음을 먹었다."],
[9,35,"뚝배기","뚝빼기","'뚝배기'에서는 '배'로 써요.","___에 담긴 된장찌개가 보글보글 끓는다."],
[9,35,"곱빼기","곱배기","'곱빼기'에서는 '빼'로 써요. '뚝배기'와 달라요.","배가 고파서 짜장면 ___를 시켰다."],
[9,36,"짭짤하다","짭잘하다","비슷한 소리가 겹치는 말이라 '짭짤하다'로 써요.","감자칩 맛이 ___.","짭짤하다","짭잘하다"],
[9,36,"멋쩍다","멋적다","어색하고 쑥스러운 것은 '멋쩍다'예요.","칭찬을 받으니 ___ 머리를 긁었다.","멋쩍어서","멋적어서"],
[10,37,"며칠","몇일","'몇일'이라고 쓰는 경우는 없어요. 언제나 '며칠'이에요.","방학이 ___ 남았는지 세어 보았다."],
[10,37,"설거지","설겆이","'설겆이'가 아니라 '설거지'가 바른 말이에요.","저녁을 먹고 내가 ___를 했다."],
[10,38,"건드리다","건들이다","'건드리다'가 바른 말이에요.","자는 고양이를 ___ 마.","건드리지","건들이지"],
[10,38,"부리나케","불이나케","몹시 서둘러 급하게라는 뜻은 '부리나케'예요.","늦잠을 자서 ___ 학교로 뛰어갔다."],
[10,39,"깍두기","깍둑이","'깍둑이'가 아니라 '깍두기'예요.","설렁탕에는 ___가 잘 어울린다."],
[10,39,"뻐꾸기","뻐꾹이","'뻐꾹이'가 아니라 '뻐꾸기'예요.","숲속에서 ___ 우는 소리가 들렸다."],
[10,40,"낭떠러지","낭떨어지","'떨어지다'가 떠오르지만 '낭떠러지'로 써요.","___ 근처에서는 조심해야 한다."],
[10,40,"빈털터리","빈털털이","'빈털털이'가 아니라 '빈털터리'로 써요.","용돈을 다 써서 ___가 되었다."],
[11,41,"얼마큼","얼만큼","'얼마만큼'이 줄어든 말이라 '얼마큼'이에요.","학교까지 ___ 더 가야 해?"],
[11,41,"자그마치","자그만치","생각보다 많다는 뜻은 '자그마치'예요.","줄넘기를 ___ 백 번이나 했다."],
[11,42,"기다랗다","길다랗다","'길다'에서 왔지만 '기다랗다'가 바른 말이에요.","기린은 목이 ___.","기다랗다","길다랗다"],
[11,42,"졸리다","졸립다","'졸립다'는 잘못된 말이고 '졸리다'가 바른 말이에요.","점심을 먹고 나니 너무 ___.","졸리다","졸립다"],
[11,43,"설레다","설레이다","'설레이다'처럼 '이'를 넣지 않아요. '설렌다, 설렘'으로 써요.","내일 소풍 갈 생각에 마음이 ___.","설렌다","설레인다"],
[11,43,"데다","데이다","뜨거운 것에 닿아 다치는 것은 '데다'예요. '데었다'로 써요.","뜨거운 냄비에 손을 ___.","데었다","데였다"],
[11,44,"삼가다","삼가하다","'삼가하다'는 잘못된 말이에요. '삼가다, 삼가 주세요'로 써요.","도서관에서는 큰 소리로 떠드는 것을 ___ 주세요.","삼가","삼가해"],
[11,44,"놀래다","놀래키다","남을 놀라게 하는 것은 '놀래다'예요.","문 뒤에 숨어서 동생을 ___ 주었다.","놀래","놀래켜"],
[12,45,"솔직히","솔직이","'솔직하다'처럼 '-하다'가 붙는 말은 '-히'로 써요.","___ 말하면 나도 조금 무서웠어."],
[12,45,"조용히","조용이","'조용하다'처럼 '-하다'가 붙는 말은 '-히'로 써요.","도서관에서는 ___ 걸어야 한다."],
[12,46,"깨끗이","깨끗히","'-하다'가 붙는 말이라도 'ㅅ' 받침 뒤에서는 '-이'로 써요.","밥을 먹기 전에 손을 ___ 씻었다."],
[12,46,"뚜렷이","뚜렷히","'ㅅ' 받침 뒤에서는 '-이'로 써요.","안경을 쓰니 칠판 글씨가 ___ 보인다."],
[12,47,"틈틈이","틈틈히","'틈틈'처럼 같은 말이 겹친 말 뒤에는 '-이'를 붙여요.","쉬는 시간마다 ___ 책을 읽었다."],
[12,47,"낱낱이","낱낱히","'낱낱'처럼 같은 말이 겹친 말 뒤에는 '-이'를 붙여요.","탐정은 사건을 ___ 조사했다."],
[12,48,"가벼이","가벼히","'가볍다'처럼 'ㅂ' 받침이 바뀌는 말은 '-이'로 써요.","친구의 부탁을 ___ 여기지 마라."],
[12,48,"너그러이","너그러히","'너그럽다'처럼 'ㅂ' 받침이 바뀌는 말은 '-이'로 써요.","선생님께서 내 실수를 ___ 용서해 주셨다."],
[13,49,"비율","비률","'률'은 모음이나 'ㄴ' 받침 뒤에서 '율'로 바뀌어요.","우리 반은 남학생 ___이 조금 더 높다."],
[13,49,"할인율","할인률","'인'처럼 'ㄴ' 받침 뒤에서는 '율'로 써요.","이 운동화는 ___이 30%나 된다."],
[13,50,"확률","확율","'ㄴ'이 아닌 받침 뒤에서는 '률'을 그대로 써요.","동전을 던져 앞면이 나올 ___은 절반이다."],
[13,50,"성공률","성공율","'공'처럼 'ㅇ' 받침 뒤에서는 '률'을 그대로 써요.","연습을 많이 할수록 슛 ___이 올라간다."],
[13,51,"나열","나렬","'렬'은 모음이나 'ㄴ' 받침 뒤에서 '열'로 바뀌어요.","좋아하는 과일 이름을 차례로 ___해 보았다."],
[13,51,"진열","진렬","'진'처럼 'ㄴ' 받침 뒤에서는 '열'로 써요.","가게 창문에 새 장난감이 ___되어 있다."],
[13,52,"일렬","일열","'일'처럼 'ㄴ'이 아닌 받침 뒤에서는 '렬'을 그대로 써요.","체육 시간에 ___로 줄을 섰다."],
[13,52,"행렬","행열","'행'처럼 'ㅇ' 받침 뒤에서는 '렬'을 그대로 써요.","축제 날 거리에 긴 ___이 지나갔다."],
[14,53,"비눗방울","비누방울","'비누+방울'은 [비눋빵울]로 소리 나서 사이시옷을 붙여요.","놀이터에서 ___을 불었다."],
[14,53,"나뭇가지","나무가지","'나무+가지'는 [나묻까지]로 소리 나서 사이시옷을 붙여요.","___에 참새 두 마리가 앉아 있다."],
[14,54,"등굣길","등교길","'등교+길'은 [등교낄]로 소리 나서 사이시옷을 붙여요.","___에 친구와 만나 함께 걸었다."],
[14,54,"자릿수","자리수","'자리+수'는 [자릳쑤]로 소리 나서 사이시옷을 붙여요.","곱셈을 할 때는 ___를 잘 맞춰야 한다."],
[14,55,"개수","갯수","두 한자어가 만난 말에는 보통 사이시옷을 쓰지 않아요.","상자에 든 사과의 ___를 세어 보았다."],
[14,55,"대가","댓가","'대(代)+가(價)'는 두 한자어라 사이시옷을 쓰지 않아요.","열심히 노력한 ___로 상을 받았다."],
[14,56,"횟수","회수","'횟수'는 한자어끼리 만났지만 사이시옷을 쓰는 예외예요.","줄넘기 ___가 어제보다 늘었다."],
[14,56,"숫자","수자","'숫자'도 사이시옷을 쓰는 예외 낱말이에요.","내가 가장 좋아하는 ___는 7이다."],
[15,57,"초콜릿","초콜렛","외래어 표기법에 따라 '초콜릿'으로 써요.","밸런타인데이에 ___을 선물했다."],
[15,57,"비스킷","비스켓","외래어 표기법에 따라 '비스킷'으로 써요.","우유에 ___을 찍어 먹었다."],
[15,58,"주스","쥬스","외래어에는 '쥬'를 쓰지 않고 '주'로 써요.","아침마다 오렌지 ___를 마신다."],
[15,58,"텔레비전","텔레비젼","외래어에는 '젼'을 쓰지 않고 '전'으로 써요.","저녁에 가족과 ___을 보았다."],
[15,59,"메시지","메세지","'메'가 아니라 '시'가 들어가 '메시지'예요.","엄마께 문자 ___를 보냈다."],
[15,59,"소시지","소세지","'세'가 아니라 '시'가 들어가 '소시지'예요.","도시락 반찬으로 ___ 볶음이 나왔다."],
[15,60,"에어컨","에어콘","'에어컨디셔너'를 줄인 말이라 '컨'으로 써요.","너무 더워서 ___을 켰다."],
[15,60,"리모컨","리모콘","'리모트 컨트롤'을 줄인 말이라 '컨'으로 써요.","소파 밑에서 ___을 찾았다."]
];

/* [일차, 번호, 낱말1, 뜻1, 낱말2, 뜻2, [[문장, 정답, 오답], ...]] */
const B=[
[16,61,"가르치다","지식이나 기술을 알려 주다.","가리키다","손가락 등으로 방향이나 대상을 집어 보이다.",[["선생님께서 우리에게 구구단을 ___.","가르쳐 주셨다","가리켜 주셨다"],["동생이 손가락으로 하늘의 무지개를 ___.","가리켰다","가르쳤다"]]],
[16,62,"맞추다","떨어진 부분을 제자리에 맞게 붙이다.","맞히다","문제에 대한 옳은 답을 대다.",[["퍼즐 조각을 하나하나 ___.","맞췄다","맞혔다"],["퀴즈 다섯 문제를 모두 ___.","맞혔다","맞췄다"]]],
[16,63,"이따가","조금 지난 뒤에.","있다가","어느 곳에 머물다가.",[["지금은 바쁘니까 ___ 전화할게.","이따가","있다가"],["집에 ___ 심심해서 공원에 나갔다.","있다가","이따가"]]],
[16,64,"한참","꽤 오랜 시간.","한창","어떤 일이 가장 활발하게 일어나는 때.",[["버스가 오지 않아서 ___ 기다렸다.","한참","한창"],["지금 들판에서는 벼 베기가 ___이다.","한창","한참"]]],
[17,65,"갖다","손에 쥐거나 자기 것으로 하다('가지다'의 준말).","같다","서로 다르지 않고 하나이다.",[["나도 저런 자전거를 ___ 싶다.","갖고","같고"],["나와 짝꿍은 좋아하는 색이 ___.","같다","갖다"]]],
[17,66,"낫다","병이나 상처가 고쳐져 없어지다.","낳다","아이나 새끼, 알을 몸 밖으로 내놓다.",[["약을 먹었더니 감기가 금방 ___.","나았다","낳았다"],["우리 집 고양이가 새끼를 세 마리 ___.","낳았다","나았다"]]],
[17,67,"업다","사람이나 동물을 등에 대고 붙잡다.","엎다","물건을 거꾸로 돌려 위가 밑을 향하게 하다.",[["아빠가 잠든 동생을 등에 ___.","업었다","엎었다"],["실수로 물컵을 ___ 바닥이 젖었다.","엎어서","업어서"]]],
[17,68,"짓다","재료를 들여 밥, 옷, 집 등을 만들다.","짖다","개나 까치 등이 크게 소리를 내다.",[["할아버지께서 시골에 새집을 ___.","지으셨다","짖으셨다"],["옆집 강아지가 밤새 멍멍 ___.","짖었다","지었다"]]],
[18,69,"안다","두 팔로 가슴 쪽으로 끌어당겨 품다.","앉다","엉덩이를 바닥이나 의자에 붙이고 몸을 올려놓다.",[["곰 인형을 꼭 ___ 잠이 들었다.","안고","앉고"],["의자에 바르게 ___ 책을 읽었다.","앉아서","안아서"]]],
[18,70,"잃어버리다","갖고 있던 물건이 없어져 더 이상 갖지 못하다.","잊어버리다","알던 것을 기억하지 못하다.",[["놀이터에서 장갑 한 짝을 ___.","잃어버렸다","잊어버렸다"],["준비물을 챙기는 것을 깜빡 ___.","잊어버렸다","잃어버렸다"]]],
[18,71,"집다","손가락이나 도구로 물건을 잡아서 들다.","짚다","바닥이나 벽, 지팡이 등에 몸을 기대다.",[["젓가락으로 콩을 하나씩 ___.","집었다","짚었다"],["할머니께서 지팡이를 ___ 걸으신다.","짚고","집고"]]],
[18,72,"찢다","물체를 잡아당겨 갈라지게 하다.","찧다","곡식을 빻거나, 어디에 세게 부딪치다.",[["쓰지 않는 종이를 잘게 ___.","찢었다","찧었다"],["문틀에 이마를 ___ 혹이 났다.","찧어서","찢어서"]]],
[19,73,"거치다","오가는 길에 어디를 지나거나 들르다.","걷히다","구름이나 안개가 흩어져 없어지다.",[["학교에 가는 길에 문구점을 ___ 갔다.","거쳐","걷혀"],["해가 뜨자 안개가 ___.","걷혔다","거쳤다"]]],
[19,74,"다치다","부딪치거나 맞아서 몸에 상처가 생기다.","닫히다","열린 문이나 뚜껑이 다시 제자리로 가다.",[["축구를 하다 넘어져서 무릎을 ___.","다쳤다","닫혔다"],["바람이 불어 창문이 쾅 ___.","닫혔다","다쳤다"]]],
[19,75,"부치다","편지나 물건을 일정한 방법으로 상대에게 보내다.","붙이다","맞닿아서 떨어지지 않게 하다.",[["우체국에서 할머니께 소포를 ___.","부쳤다","붙였다"],["공책 표지에 이름표를 ___.","붙였다","부쳤다"]]],
[19,76,"시키다","어떤 일이나 행동을 하게 하다.","식히다","더운 기운을 없애다.",[["엄마가 나에게 방 청소를 ___.","시키셨다","식히셨다"],["뜨거운 국을 후후 불어서 ___.","식혔다","시켰다"]]],
[20,77,"드러내다","가려 있거나 보이지 않던 것을 보이게 하다.","들어내다","안에 있던 물건을 들어서 밖으로 옮기다.",[["강아지가 이빨을 ___ 으르렁거렸다.","드러내며","들어내며"],["이사하려고 방에서 책상을 ___.","들어냈다","드러냈다"]]],
[20,78,"무난하다","별로 어려움이 없거나 흠잡을 데가 없다.","문안하다","웃어른께 안부를 여쭙다.",[["시험이 어렵지 않아서 ___ 통과했다.","무난하게","문안하게"],["아버지는 주말마다 할머니께 전화로 ___.","문안하신다","무난하신다"]]],
[20,79,"반드시","틀림없이 꼭.","반듯이","비뚤어지지 않고 바르게.",[["약속 시간은 ___ 지켜야 한다.","반드시","반듯이"],["사진을 찍을 때 허리를 ___ 펴고 앉았다.","반듯이","반드시"]]],
[20,80,"저리다","피가 잘 통하지 못해 감각이 둔하고 아리다.","절이다","채소나 생선에 소금 등이 배어들게 하다.",[["오래 꿇어앉았더니 다리가 ___.","저렸다","절였다"],["김장을 하려고 배추를 소금에 ___.","절였다","저렸다"]]],
[21,81,"매다","끈이나 줄의 두 끝을 엇걸어 풀어지지 않게 묶다.","메다","물건을 어깨에 걸치거나 올려놓다.",[["운동화 끈을 단단히 ___.","맸다","멨다"],["책가방을 어깨에 ___ 집을 나섰다.","메고","매고"]]],
[21,82,"배다","냄새나 물기가 스며들다.","베다","날이 있는 도구로 자르거나 상처를 내다.",[["고기를 구웠더니 옷에 냄새가 ___.","배었다","베었다"],["종이에 손가락을 ___ 피가 났다.","베어서","배어서"]]],
[21,83,"새다","기체나 액체가 틈이나 구멍으로 빠져나가다.","세다","힘이나 기세가 보통보다 강하다.",[["물병 뚜껑이 헐거워서 물이 ___.","샜다","셌다"],["바람이 너무 ___ 우산이 뒤집혔다.","세서","새서"]]],
[21,84,"해치다","상하게 하거나 해를 입히다.","헤치다","앞을 가로막는 것을 좌우로 밀며 지나가다.",[["단 음식을 너무 많이 먹으면 건강을 ___.","해친다","헤친다"],["탐험대가 우거진 풀숲을 ___ 나아갔다.","헤치고","해치고"]]],
[22,85,"들르다","지나는 길에 잠깐 들어가 머무르다.","들리다","소리가 귀를 통해 알아차려지다.",[["집에 오는 길에 빵집에 ___.","들렀다","들렸다"],["창밖에서 새소리가 ___.","들린다","들른다"]]],
[22,86,"바라다","생각대로 어떤 일이 이루어지기를 원하다.","바래다","햇볕이나 습기를 받아 색이 변하다.",[["할머니의 건강을 ___ 마음으로 편지를 썼다.","바라는","바래는"],["오래된 사진이 누렇게 ___.","바랬다","바랐다"]]],
[22,87,"부수다","단단한 물체를 깨뜨려 여러 조각이 나게 하다.","부시다","빛이나 색이 강해서 마주 보기 어렵다.",[["공사장에서 낡은 담장을 ___.","부쉈다","부셨다"],["햇빛에 눈이 ___ 손으로 가렸다.","부셔서","부숴서"]]],
[22,88,"이루다","어떤 결과를 생기게 하거나 뜻한 대로 되게 하다.","이르다","어떤 장소에 도착하거나 어떤 때가 되다.",[["열심히 노력해서 꼭 꿈을 ___ 거야.","이룰","이를"],["한참을 걸어 마침내 산꼭대기에 ___.","이르렀다","이루었다"]]],
[23,89,"나르다","물건을 한 곳에서 다른 곳으로 옮기다.","날다","공중에 뜬 상태로 움직이다.",[["친구들과 함께 의자를 교실로 ___.","날랐다","날았다"],["제비가 하늘 높이 ___.","날아갔다","날라갔다"]]],
[23,90,"늘리다","크기나 수, 분량을 원래보다 많아지게 하다.","늘이다","길이를 원래보다 더 길어지게 하다.",[["도서관이 책상 수를 두 배로 ___.","늘렸다","늘였다"],["고무줄을 잡아당겨 길게 ___.","늘였다","늘렸다"]]],
[23,91,"벌리다","둘 사이를 넓히거나 열다.","벌이다","일을 계획하여 시작하거나 펼쳐 놓다.",[["치과에서 입을 크게 ___.","벌렸다","벌였다"],["운동장에서 줄다리기 시합을 ___.","벌였다","벌렸다"]]],
[23,92,"싸이다","물건이 보이지 않게 씌워져 가려지다.","쌓이다","여러 물건이 겹겹이 포개어 놓이다.",[["선물이 예쁜 포장지에 ___ 있었다.","싸여","쌓여"],["밤새 내린 눈이 마당에 소복이 ___.","쌓였다","싸였다"]]],
[24,93,"껍데기","달걀이나 조개처럼 겉을 싸고 있는 단단한 것.","껍질","물체의 겉을 싸고 있는 단단하지 않은 것.",[["바닷가에서 조개 ___ 여러 개를 주웠다.","껍데기","껍질"],["귤 ___ 벗기는 일은 내가 맡았다.","껍질","껍데기"]]],
[24,94,"다르다","비교하는 두 대상이 서로 같지 않다.","틀리다","셈이나 답, 사실이 그르게 되거나 어긋나다.",[["나와 언니는 좋아하는 음식이 ___.","다르다","틀리다"],["계산을 잘못해서 답이 ___.","틀렸다","달랐다"]]],
[24,95,"두껍다","두께가 보통보다 크다.","두텁다","믿음, 관계, 인정 등이 굳고 깊다.",[["겨울이라 ___ 외투를 꺼내 입었다.","두꺼운","두터운"],["두 사람은 오랜 친구라 우정이 ___.","두텁다","두껍다"]]],
[24,96,"작다","길이나 넓이, 부피가 기준에 미치지 못하다.","적다","수나 양이 기준에 미치지 못하다.",[["작년에 산 신발이 이제 발에 ___.","작다","적다"],["오늘은 급식 반찬의 양이 ___.","적다","작다"]]],
[25,97,"너머","높이나 경계로 가로막은 것의 저쪽.","넘어","높은 곳이나 경계를 지나서.",[["산 ___ 마을에 할머니 댁이 있다.","너머","넘어"],["고양이가 담을 ___ 도망갔다.","넘어","너머"]]],
[25,98,"대개","거의 전부, 또는 보통의 경우에.","되게","아주 몹시.",[["우리 반 친구들은 ___ 걸어서 학교에 온다.","대개","되게"],["오늘 급식 떡볶이가 ___ 맛있었다.","되게","대개"]]],
[25,99,"로서","어떤 지위나 신분, 자격을 나타냄.","로써","어떤 일의 재료나 수단, 도구를 나타냄.",[["나는 반장___ 친구들을 도왔다.","으로서","으로써"],["대화___ 오해를 풀었다.","로써","로서"]]],
[25,100,"어떡해","'어떻게 해'가 줄어든 말.","어떻게","어떤 방법으로, 어떤 모양으로.",[["아이스크림을 떨어뜨렸어. 이제 ___!","어떡해","어떻게"],["이 문제는 ___ 풀어야 할까?","어떻게","어떡해"]]]
];



/* ---------- 문제 은행 ---------- */
const ALL=[];
A.forEach(([d,n,r,w,e,s,ok,ng])=>{
  ALL.push({id:`s-${n}-${r}`,d,n,type:"spell",kind:"바른 말 고르기",prompt:"바르게 쓴 낱말은 무엇일까요?",opts:[r,w],ans:r,e});
  ALL.push({id:`t-${n}-${r}`,d,n,type:"sent",kind:"문장 빈칸 채우기",sent:s,opts:[ok||r,ng||w],ans:ok||r,e});
});
B.forEach(([d,n,a,am,b,bm,ss])=>{
  const e=`<b>${a}</b>: ${am}<br><b>${b}</b>: ${bm}`;
  ALL.push({id:`m-${n}-${a}`,d,n,type:"spell",kind:"뜻 보고 고르기",mean:am,prompt:"이런 뜻을 가진 낱말은?",opts:[a,b],ans:a,e});
  ALL.push({id:`m-${n}-${b}`,d,n,type:"spell",kind:"뜻 보고 고르기",mean:bm,prompt:"이런 뜻을 가진 낱말은?",opts:[b,a],ans:b,e});
  ss.forEach(([s,ok,ng],i)=>ALL.push({id:`t-${n}-${i}`,d,n,type:"sent",kind:"문장 빈칸 채우기",sent:s,opts:[ok,ng],ans:ok,e}));
});
const BY_ID=Object.fromEntries(ALL.map(q=>[q.id,q]));
/* ---------- 예시문 여러 개 (examples.js) ---------- */
const EXS=typeof EX==="object"&&EX?EX:{};
ALL.forEach(q=>{if(q.type!=="sent")return;q.vars=[[q.sent,q.opts[0],q.opts[1]],...(EXS[q.id]||[]).map(x=>typeof x==="string"?[x,q.opts[0],q.opts[1]]:x)]});
function withVar(q,v){
  if(q&&q.type==="sd"){if(q.sits){const i=q.sits[v]?v:0;q={...q,situ:q.sits[i],vi:i}}return q.pick?{...q,opts:sdOpts(q)}:q}
  const x=q&&q.vars&&q.vars[v];if(!x)return q;return {...q,sent:x[0],ans:x[1],opts:[x[1],x[2]],vi:v}}
const qHist=id=>{const h=ME&&ME.qh&&ME.qh[id];if(!h)return null;const t=String(h);return {d:`20${t.slice(0,2)}-${t.slice(2,4)}-${t.slice(4,6)}`,ok:t[6]==="1",v:+t.slice(7)||0}};
function pickVar(q){
  const n=q.vars?q.vars.length:q.sits?q.sits.length:0;if(n<2)return 0;
  const h=qHist(q.id),last=h?h.v:-1,c=[...Array(n).keys()].filter(i=>i!==last);
  return c[Math.floor(Math.random()*c.length)];
}
/* 최근에 맞힌 문제는 덜, 틀린 문제·안 푼 문제는 더 자주 */
function qWeight(q){
  const h=qHist(q.id);if(!h)return 3;if(!h.ok)return 4;
  const days=(Date.parse(today())-Date.parse(h.d))/864e5;
  return !(days>=0)?1:days<3?0.25:days<7?0.6:days<14?1.2:2;
}
function pickQs(list,n){
  return list.map(q=>({q,k:Math.pow(Math.random(),1/qWeight(q))})).sort((a,b)=>b.k-a.k).slice(0,n).map(x=>x.q);
}
function saveHist(q,ok){
  if(role!=="student"||!KEY||!q||!q.id)return;
  const v=`${today().slice(2).replace(/-/g,"")}${ok?1:0}${q.vi||0}`;
  if(ME){ME.qh=ME.qh||{};ME.qh[q.id]=v}
  R(`students/${KEY}/qh/${q.id}`).set(v).catch(()=>{});
}

/* 2026년 11월 3일 시가총액 기준 코스피·코스닥 상위 10개(우선주 제외). 순위가 바뀌어도 그대로 둡니다. */
const STOCKS=[
["005930","삼성전자","KOSPI","반도체·스마트폰"],["000660","SK하이닉스","KOSPI","반도체 메모리"],["402340","SK스퀘어","KOSPI","투자회사"],
["009150","삼성전기","KOSPI","전자 부품"],["373220","LG에너지솔루션","KOSPI","전기차 배터리"],["207940","삼성바이오로직스","KOSPI","바이오 의약품"],
["005380","현대차","KOSPI","자동차"],["105560","KB금융","KOSPI","은행·금융"],["032830","삼성생명","KOSPI","보험"],["028260","삼성물산","KOSPI","건설·무역"],
["196170","알테오젠","KOSDAQ","바이오 기술"],["086520","에코프로","KOSDAQ","배터리 소재"],["247540","에코프로비엠","KOSDAQ","배터리 양극재"],
["036930","주성엔지니어링","KOSDAQ","반도체 장비"],["277810","레인보우로보틱스","KOSDAQ","로봇"],["028300","HLB","KOSDAQ","바이오 신약"],
["039030","이오테크닉스","KOSDAQ","레이저 장비"],["222800","심텍","KOSDAQ","반도체 기판"],["240810","원익IPS","KOSDAQ","반도체 장비"],["058470","리노공업","KOSDAQ","반도체 검사 부품"]
];
const SEED_MARKET={label:"11월 4일 종가",prices:{"005930":[218000,219500],"000660":[1322000,1398000],"402340":[899000,899000],"009150":[1105000,1105000],"373220":[339500,338000],"207940":[1495000,1452000],"005380":[283500,277500],"105560":[151400,151400],"032830":[260000,261500],"028260":[299500,309500],"196170":[201500,213500],"086520":[69900,70200],"247540":[87600,87600],"036930":[163000,155100],"277810":[347000,348000],"028300":[33300,40700],"039030":[363500,358000],"222800":[120800,112300],"240810":[84500,84500],"058470":[54700,53500]}};
const DEF_CFG={rate:3,coinPer:10,bonus:50,passPct:0,reviewPct:100,count:10,timer:20,fastSec:5,fastBonus:0,range:"1-25",random:false,type:"둘다",subject:"맞춤법",subjs:"",hUnits:"1,2,3",hTimer:30,sRange:"1-25",sTimer:30,feeRate:0,feeMin:1,shortDays:3,shortRate:0,note:"",board:"상위5",boardName:"이름",className:"우리 반",siteName:"CLASS LAB",classTag:"",tagline:"우리 반 실험실",mealOn:true,mealLink:true,mealCoins:250,mealFrom:"12:30",mealTo:"13:40",mealSeen:true,roomOn:true,roomFrom:"08:00",roomTo:"16:00",roomWeekend:false,roomUntil:0};
const DEF_SHOP={p1:{name:"칭찬 카드 1개",price:100,desc:"선생님께 칭찬 카드 1장을 받아요.",on:true},p2:{name:"칭찬 카드 2개",price:190,desc:"칭찬 카드 2장 묶음이에요.",on:true},p3:{name:"칭찬 카드 3개",price:270,desc:"칭찬 카드 3장 묶음이에요.",on:true}};

/* ---------- 도구 ---------- */
const store={
  get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(_){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}}
};
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const page=d=>5+(d-1)*2;
const pad=n=>String(n).padStart(2,"0");
const r2=n=>Math.round(n*100)/100;
const fmt=n=>r2(+n||0).toLocaleString("ko-KR",{maximumFractionDigits:2});
const fmtQ=n=>(Math.round(n*10000)/10000).toLocaleString("ko-KR",{maximumFractionDigits:4});
const today=()=>new Date().toLocaleDateString("sv-SE",{timeZone:"Asia/Seoul"});
const addDays=(ds,n)=>{const d=new Date(ds+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const md=ds=>{const [,m,d]=String(ds).split("-");return `${+m}월 ${+d}일`};
const whenKST=t=>new Date(t).toLocaleString("ko-KR",{timeZone:"Asia/Seoul",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});
function parseDays(s){
  const out=new Set();
  String(s||"1-25").split(/[,\s]+/).forEach(p=>{const m=p.match(/^(\d+)(?:-(\d+))?$/);if(!m)return;const a=+m[1],b=m[2]?+m[2]:a;for(let d=Math.min(a,b);d<=Math.max(a,b);d++)if(d>=1&&d<=25)out.add(d)});
  return out.size?[...out].sort((x,y)=>x-y):Array.from({length:25},(_,i)=>i+1);
}
function rangeText(days){
  if(!days||!days.length) return "선택 없음";
  const s=[...days].sort((a,b)=>a-b),out=[];let st=s[0],pv=s[0];
  for(let i=1;i<=s.length;i++){if(s[i]===pv+1){pv=s[i];continue}out.push(st===pv?`${st}`:`${st}~${pv}`);st=pv=s[i]}
  return out.join(", ")+"일차";
}
const sk=c=>"c"+c; // 주식 코드 키 (숫자 키가 배열로 바뀌지 않게)

/* ---------- 속담 100 (sokdam.js) ----------
   속담마다 문제가 3개예요: 완성하기(pc), 뜻 고르기(pm), 상황에 맞는 속담 고르기(ps, 예시문 4개 중 하나).
   보기는 4개. 뜻·상황 문제의 틀린 보기는 다른 속담에서 뽑고, 뜻이 비슷해 헷갈리는 속담(x)은 빼요. */
const SDS=typeof SD==="object"&&Array.isArray(SD)?SD:[];
const SD_BY={};
SDS.forEach(([n,p,m,q,a,w,s,x])=>{
  const d=Math.ceil(n/4),base={d,n,sd:n,type:"sd",e:`<b>${esc(p)}</b>: ${esc(m)}`};
  SD_BY[n]={n,d,p,m,x:new Set(x||[])};
  [{...base,id:`pc-${n}`,kind:"속담 완성하기",sent:q,opts:[a,...w],ans:a},
   {...base,id:`pm-${n}`,kind:"속담 뜻 고르기",mean:p,prompt:"이 속담은 어떤 뜻일까요?",ans:m,long:true,pick:"m"},
   {...base,id:`ps-${n}`,kind:"상황에 맞는 속담 고르기",sits:s,prompt:"이럴 때 어울리는 속담은 무엇일까요?",ans:p,long:true,pick:"p"}
  ].forEach(x=>{ALL.push(x);BY_ID[x.id]=x});
});
/* 틀린 보기 3개: 지금 배우는 범위의 속담에서 먼저 뽑고, 모자라면 나머지에서 채워요. */
function sdOpts(q){
  const me=SD_BY[q.sd],c=cfg(),inR=new Set(c.random?[]:c.sdays);
  const ok=shuffle(Object.values(SD_BY).filter(o=>o.n!==me.n&&!me.x.has(o.n)));
  return [q.ans,...[...ok.filter(o=>inR.has(o.d)),...ok.filter(o=>!inR.has(o.d))].slice(0,3).map(o=>o[q.pick])];
}

/* ---------- 역사 (history.js, 5학년 2학기 사회) ----------
   문제마다 4지선다·O/X·빈칸 중 하나예요. 단원(1~3)은 차시로 정해지고, 선생님이 단원별로 켜고 꺼요. */
const HSS=typeof HS==="object"&&Array.isArray(HS)?HS:[];
const hsUnitOf=l=>{const a=+String(l).split("~")[0];return a<=20?1:a<=34?2:3};
const HS_COUNT={1:0,2:0,3:0};
HSS.forEach(([n,l,q,a,f,w,e,pg])=>{
  const u=hsUnitOf(l);HS_COUNT[u]++;
  const base={id:`h-${n}`,n,d:0,u,les:l,pg,type:"hs",e:esc(e),ans:a,opts:[a,...(w||[])]};
  const x=f==="빈칸"?{...base,kind:"역사 · 빈칸 채우기",sent:q,long:true}
    :f==="OX"?{...base,kind:"역사 · O/X",prompt:q,opts:["O","X"],fixed:true,ox:true}
    :{...base,kind:"역사 · 알맞은 답 고르기",prompt:q,long:true};
  ALL.push(x);BY_ID[x.id]=x;
});

/* ---------- Firebase ---------- */
let db=null,auth=null,SV=null;
const R=p=>db.ref("matchum/"+p);
let FUND={},CFG={...DEF_CFG},SHOP={...DEF_SHOP},MARKET=SEED_MARKET,STUDENTS={},ME=null,KEY=null,LOGS=[],BUYS=[],ALLBUYS={};
let role=null; // "student" | "teacher"
let subs=[];
function on(ref,fn){ref.on("value",fn,err=>console.warn(err));subs.push(ref)}
function offAll(){subs.forEach(r=>r.off());subs=[]}
const TEACHER=()=>(window.EDITOR_EMAIL||"").toLowerCase();
const emailOf=(g,c,n,gen)=>`s${+g}-${+c}-${+n}-${+gen||0}@matchum100.class`;
const keyOfEmail=e=>{const m=String(e||"").match(/^s(\d+)-(\d+)-(\d+)-\d+@/);return m?`${+m[1]}-${+m[2]}-${+m[3]}`:null};
/* 과목: subjs = "sp,sd,hs" 중 고른 것(맞춤법·속담·역사). 예전 설정(subject)만 있으면 그걸로 정해요. */
const SUBJ_KEYS=["sp","sd","hs"],SUBJ_LABEL={sp:"맞춤법",sd:"속담",hs:"역사"},SUBJ_TKEY={sp:"timer",sd:"sTimer",hs:"hTimer"};
function subjSet(){
  const s=CFG.subjs,set=new Set(typeof s==="string"&&s?s.split(",").filter(k=>SUBJ_LABEL[k]):CFG.subject==="속담"?["sd"]:CFG.subject==="섞기"?["sp","sd"]:["sp"]);
  if(!SDS.length)set.delete("sd");if(!HSS.length)set.delete("hs");if(!set.size)set.add("sp");return set;
}
const hsUnits=()=>{const s=CFG.hUnits;return new Set((s==null?"1,2,3":String(s)).split(",").map(Number).filter(n=>n>=1&&n<=3))};
const subjTitle=c=>SUBJ_KEYS.filter(k=>c.sub.has(k)).map(k=>SUBJ_LABEL[k]).join("·");
const unitText=set=>set.size?[...set].sort().join("·")+"단원":"켠 단원 없음";
const cfg=()=>({...CFG,days:parseDays(CFG.range),sdays:parseDays(CFG.sRange),sub:subjSet(),hunits:hsUnits(),spell:CFG.type!=="빈칸",sent:CFG.type!=="고르기"});
const byOrder=(a,b)=>((a.order??1e9)-(b.order??1e9));
const shopList=()=>Object.entries(SHOP||{}).filter(([,it])=>it&&it.name&&it.on!==false).map(([id,it])=>({id,...it,price:Math.max(0,Math.round(+it.price||0))})).sort(byOrder);

function authMsg(e){
  const c=e&&e.code||"";
  if(/network/.test(c))return "인터넷 연결을 확인하고 다시 눌러 주세요.";
  if(/too-many-requests/.test(c))return "너무 여러 번 시도했어요. 잠시 뒤에 다시 해 주세요.";
  if(/operation-not-allowed/.test(c))return "선생님, Firebase에서 이메일 로그인이 꺼져 있어요.";
  if(/PERMISSION_DENIED|permission/i.test(String(e&&e.message||c)))return "저장 권한이 없어요. 선생님께 말씀드려요.";
  return e&&e.message?e.message:"잠시 뒤에 다시 해 주세요.";
}
async function studentLogin(g,c,n,name,pin){
  const key=`${g}-${c}-${n}`;
  const gen=(await db.ref("matchum/gens/"+key).once("value")).val()||0;
  const email=emailOf(g,c,n,gen),pw="mc100-"+pin;
  let created=false;
  try{await auth.signInWithEmailAndPassword(email,pw)}
  catch(e){
    if(!/invalid-credential|user-not-found|wrong-password|invalid-login|INVALID_LOGIN/.test(e.code||e.message||""))throw new Error(authMsg(e));
    if(!name)throw new Error("비밀번호가 맞지 않아요. 처음 왔다면 이름도 적어 주세요.");
    try{await auth.createUserWithEmailAndPassword(email,pw);created=true}
    catch(e2){if(/email-already-in-use/.test(e2.code||""))throw new Error("비밀번호가 맞지 않아요. 잊어버렸다면 선생님께 말씀드려요.");throw new Error(authMsg(e2))}
  }
  const uid=auth.currentUser.uid;
  const ref=R("students/"+key),snap=(await ref.once("value")).val();
  if(!snap){
    await ref.set({uid,grade:+g,cls:+c,num:+n,name:(name||`${n}번`).slice(0,20),wallet:0,bank:0,lastPaid:"",qCount:0,qRight:0,joined:SV.TIMESTAMP,seen:SV.TIMESTAMP});
  }else if(!snap.uid||snap.uid!==uid){
    await ref.update({uid,seen:SV.TIMESTAMP,...(name?{name:name.slice(0,20)}:{})});
  }else{
    await ref.update({seen:SV.TIMESTAMP});
  }
  return created;
}

/* ---------- 학생 기록 쓰기 ---------- */
async function upd(fields){await R("students/"+KEY).update(fields)}
async function log(text,amount){await R("logs/"+KEY).push({t:SV.TIMESTAMP,text,amount:r2(amount)})}
/* ---------- 은행 이자: 실제 은행처럼 맡긴 날수만큼, 반 전체 매주 월요일 지급 ----------
   이자 날(월요일)에 지난 7일 평균 잔액 × 금리. lastPaid = 마지막으로 정산한 월요일,
   accr = 잔액×날수 합, accrAt = 어디까지 더했는지 */
const dayDiff=(a,b)=>Math.round((Date.parse(b+"T00:00:00Z")-Date.parse(a+"T00:00:00Z"))/864e5);
const dowOf=ds=>new Date(ds+"T00:00:00Z").getUTCDay();
const nextMon=ds=>addDays(ds,((8-dowOf(ds))%7)||7);
const monOf=ds=>addDays(ds,-((dowOf(ds)+6)%7));
function bankState(s,t){
  const rate=Math.max(0,+CFG.rate||0);
  let bank=+s.bank||0,last=s.lastPaid||"",accr=+s.accr||0,at=s.accrAt||last;const pays=[];
  if(!last)return {bank,lastPaid:"",accr:0,accrAt:"",pays,rate};
  if(at<last)at=last;
  let g=0;
  while(nextMon(last)<=t&&g++<520){
    const p=nextMon(last);accr+=bank*Math.max(0,dayDiff(at,p));
    const avg=accr/7,it=r2(avg*rate/100);
    if(it>0){bank=r2(bank+it);pays.push({it,avg:r2(avg),date:p})}
    accr=0;at=p;last=p;
  }
  if(at<t){accr+=bank*dayDiff(at,t);at=t}
  return {bank,lastPaid:last,accr:r2(accr),accrAt:at,pays,rate};
}
function bankInfo(s){
  const t=today(),st=bankState(s,t);if(!st.lastPaid)return null;
  const next=nextMon(st.lastPaid),avg=(st.accr+st.bank*dayDiff(st.accrAt,next))/7;
  return {next,left:dayDiff(t,next),avg:r2(avg),expect:r2(avg*st.rate/100),rate:st.rate};
}
async function bankTx(fn){
  let err=null,pays=[],rate=0;
  const res=await R("students/"+KEY).transaction(cur=>{
    if(!cur)return cur;
    err=null;const t=today(),st=bankState(cur,t);pays=st.pays;rate=st.rate;
    const ch=fn(cur,st,t);
    if(typeof ch==="string"){err=ch;return}
    if(!ch)return;
    return {...cur,...ch};
  });
  if(err)throw new Error(err);
  if(res&&res.committed)for(const p of pays)await log(`은행 이자 (${md(p.date)} · 평균 ${fmt(p.avg)}코인 × ${rate}%)`,p.it);
  return !!(res&&res.committed);
}
async function payInterest(){
  if(!ME||!ME.lastPaid)return;
  if(bankState(ME,today()).lastPaid===ME.lastPaid)return;
  try{await bankTx((cur,st)=>cur.lastPaid&&st.lastPaid!==cur.lastPaid?{bank:st.bank,lastPaid:st.lastPaid,accr:st.accr,accrAt:st.accrAt}:null)}catch(e){}
}

/* ---------- 시세 ---------- */
async function loadMarket(){
  const url=window.PRICES_URL;if(!url)return;
  try{const r=await fetch(url+"?t="+Math.floor(Date.now()/60000),{cache:"no-store"});if(!r.ok)return;const j=await r.json();
    applyMarket(j)}catch(_){}
}
/* 시세는 두 곳에서 와요: 구글 Apps Script가 넣는 Firebase(matchum/market), GitHub가 올리는 파일. 더 새것을 써요. */
function applyMarket(j){
  if(!j||!j.prices||!Object.keys(j.prices).length)return;
  if(MARKET&&MARKET.asOf&&String(j.asOf||"")<String(MARKET.asOf))return;
  MARKET=j;renderMe();if(!busy&&!typing()){if(current==="stock")renderStock();if(current==="class")renderClass()}
}
const typing=()=>document.activeElement&&/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
const priceOf=c=>{const p=MARKET.prices[c];return p?+p[0]||0:0};
const prevOf=c=>{const p=MARKET.prices[c];return p&&+p[1]?+p[1]:priceOf(c)};
const coinPrice=c=>priceOf(c)/1000;
const valueOf=st=>Object.entries((st&&st.stocks)||{}).reduce((s,[k,h])=>s+(+h.qty||0)*coinPrice(k.slice(1)),0);

/* ---------- 공통 ---------- */
let busy=false;
async function act(btn,msgEl,fn){
  if(busy)return;busy=true;
  const label=btn?btn.textContent:"";
  if(btn){btn.disabled=true;btn.textContent="저장하는 중…"}
  try{await fn();busy=false;return true}
  catch(e){busy=false;if(btn&&document.body.contains(btn)){btn.disabled=false;btn.textContent=label}const m=e instanceof Error&&!e.code?e.message:authMsg(e);if(msgEl)msgEl.textContent=m;return false}
}
/* ---------- 사이트 이름 (CLASS LAB + 반 표시) ---------- */
function autoTag(){
  if(ME&&ME.grade&&ME.cls)return `${ME.grade}-${ME.cls}`;
  const cnt={};Object.values(STUDENTS||{}).forEach(s=>{if(s&&s.grade&&s.cls){const k=`${s.grade}-${s.cls}`;cnt[k]=(cnt[k]||0)+1}});
  return Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0]?.[0]||"";
}
function renderBrand(){
  const name=String(CFG.siteName||"CLASS LAB").trim()||"CLASS LAB",tag=String(CFG.classTag||"").trim()||autoTag(),line=String(CFG.tagline??"우리 반 실험실").trim();
  const w=name.split(/\s+/),nm=$("#brandName"),ct=$("#clsTag"),tg=$("#brandTag");
  if(nm)nm.innerHTML=w.length>1?`${esc(w.slice(0,-1).join(" "))} <em>${esc(w[w.length-1])}</em>`:`<em>${esc(name)}</em>`;
  if(ct){ct.textContent=tag;ct.hidden=!tag}
  if(tg){tg.textContent=line;tg.hidden=!line}
  const q=$("#labQ");if(q)q.hidden=!/\bLAB\b|랩/i.test(name);
  document.title=[name+(tag?" "+tag:""),line].filter(Boolean).join(" · ");
}
$("#labQ").addEventListener("click",()=>{const t=$("#labTip"),q=$("#labQ");t.hidden=!t.hidden;q.setAttribute("aria-expanded",String(!t.hidden))});
/* ---------- 내 가방: 선생님이 '건네줬어요'를 누른 물건 ----------
   '칭찬 카드 2개'처럼 이름 끝에 개수가 있으면 2장으로 셉니다. 선생님이 '1장 사용'을 누르면 purchases/…/spent 가 늘어요. */
const BAG_SKIP=["lotto","pet","fx"];
const bagSplit=nm=>{nm=String(nm||"물건").trim();const m=nm.match(/^(.*?)\s*(\d+)\s*(개|장)$/);return m&&m[1]&&+m[2]>0&&+m[2]<=50?{base:m[1].trim(),n:+m[2]}:{base:nm,n:1}};
const bagUnit=nm=>/카드|권|쿠폰/.test(nm)?"장":"개";
const bagIcon=nm=>/칭찬|카드/.test(nm)?"⭐":/자리/.test(nm)?"💺":/급식/.test(nm)?"🍱":/과자|파티/.test(nm)?"🍪":/피구|공/.test(nm)?"🏐":/짝/.test(nm)?"🤝":"🎁";
function bagOf(list){
  const m={};
  (list||[]).forEach(p=>{
    if(!p||BAG_SKIP.includes(p.kind))return;
    const {base,n}=bagSplit(p.name),e=m[base]=m[base]||{name:base,have:0,wait:0,used:0};
    if(p.used){const sp=Math.min(n,+p.spent||0);e.have+=n-sp;e.used+=sp}else e.wait+=n;
  });
  return Object.values(m).sort((a,b)=>(b.have-a.have)||(b.wait-a.wait)||a.name.localeCompare(b.name,"ko"));
}
const bagReqs=s=>Object.entries((s&&s.bagReq)||{}).map(([id,r])=>({id,...r})).filter(r=>r&&r.name).sort((a,b)=>(+a.t||0)-(+b.t||0));
let bagMsg="";
function bagCardHtml(list){
  const items=bagOf(list),reqs=bagReqs(ME);
  return `<article class="card bag"><div class="bag-head"><h3>내 가방</h3><span class="t-help">선생님께 받은 물건이에요. 쓰고 싶을 때 '사용 신청'을 누르면 선생님이 확인해 줘요.</span></div>
    ${items.length?`<ul class="bag-grid">${items.map(e=>{const pend=reqs.filter(r=>r.name===e.name).reduce((t,r)=>t+(+r.n||1),0),can=e.have-pend,u=bagUnit(e.name);
      return `<li class="bag-item${e.have?"":" none"}"><span class="bi" aria-hidden="true">${bagIcon(e.name)}</span><span class="bn">${esc(e.name)}</span><b class="bc">${e.have}<small>${u}</small></b>
      <span class="bx">${pend?`<small class="bp">사용 신청 중 ${pend}${u}</small><button type="button" class="link" data-breq-cancel="${esc(e.name)}">신청 취소</button>`:""}${e.wait?`<small class="bw">받기 전 ${e.wait}</small>`:""}${e.used?`<small>쓴 것 ${e.used}</small>`:""}</span>
      ${can>0?`<button type="button" class="ghost breq" data-breq="${esc(e.name)}">1${u} 사용 신청</button>`:""}</li>`}).join("")}</ul>`
      :`<p class="empty">아직 가방이 비어 있어요. 상점에서 산 물건을 선생님께 받으면 여기에 쌓여요.</p>`}
    <p class="msg" id="bagMsg" role="status">${esc(bagMsg)}</p>
  </article>`;
}
function bagBindStudent(){
  bagMsg="";
  document.querySelectorAll("[data-breq]").forEach(b=>b.onclick=()=>{
    const nm=b.dataset.breq,u=bagUnit(nm);
    if(b.dataset.armed!=="1"){b.dataset.armed="1";b.textContent=`한 번 더 누르면 신청해요`;return}
    act(b,$("#bagMsg"),()=>R(`students/${KEY}/bagReq`).push({name:nm,n:1,t:SV.TIMESTAMP})).then(ok=>{if(ok){bagMsg=`'${nm}' 1${u} 사용을 신청했어요. 선생님이 확인하면 가방에서 빠져요.`;renderMyPage()}});
  });
  document.querySelectorAll("[data-breq-cancel]").forEach(b=>b.onclick=()=>{
    const nm=b.dataset.breqCancel,r=bagReqs(ME).filter(x=>x.name===nm).pop();if(!r)return;
    act(b,$("#bagMsg"),()=>R(`students/${KEY}/bagReq/${r.id}`).remove()).then(ok=>{if(ok){bagMsg="사용 신청을 취소했어요.";renderMyPage()}});
  });
}
/* 여러 학생·여러 장을 한 번에: 오래된 구매부터 spent를 채우는 갱신 목록을 만들어요 */
function bagPlan(up,planned,k,base,n){
  const ps=Object.entries((ALLBUYS||{})[k]||{}).map(([id,p])=>({id,...p})).filter(p=>p.used&&!BAG_SKIP.includes(p.kind)&&bagSplit(p.name).base===base).sort((a,b)=>(+a.t||0)-(+b.t||0));
  let left=n;
  for(const p of ps){
    if(left<=0)break;
    const key=k+"/"+p.id,sp=planned[key]??(+p.spent||0),room=bagSplit(p.name).n-sp,take=Math.min(room,left);
    if(take>0){planned[key]=sp+take;up[`purchases/${k}/${p.id}/spent`]=sp+take;up[`purchases/${k}/${p.id}/spentAt`]=SV.TIMESTAMP;left-=take}
  }
  return left===0;
}
function bagReqCardHtml(){
  const all=[];Object.entries(STUDENTS||{}).forEach(([k,s])=>bagReqs(s).forEach(r=>all.push({k,who:s.name||k,...r})));
  all.sort((a,b)=>(+a.t||0)-(+b.t||0));
  return `<article class="card" id="bagReqCard">
    <div class="t-head"><h3>가방 사용 신청 (${all.length})</h3>${all.length>1?`<button type="button" class="primary" id="bReqAll">모두 확인</button>`:""}</div>
    ${all.length?`<ul class="receipts">${all.map(r=>`<li><span class="rinfo"><b>${esc(r.who)} · ${bagIcon(r.name)} ${esc(r.name)} ${+r.n||1}${bagUnit(r.name)}</b><small>${whenKST(r.t)} 신청</small></span><span class="row-btns"><button type="button" class="ghost" data-breq-ok="${esc(r.k)}|${esc(r.id)}">확인</button><button type="button" class="link" data-breq-no="${esc(r.k)}|${esc(r.id)}">돌려보내기</button></span></li>`).join("")}</ul>`:`<p class="empty">학생이 '사용 신청'을 누르면 여기에 떠요.</p>`}
    <p class="msg" id="bReqMsg" role="status"></p>
  </article>`;
}
/* 반 전체 가방: 보유 개수만 보는 표예요. 사용 처리는 '가방 사용 신청' 카드나 학생 명단의 '수정·리셋' 정보창에서 해요. */
function bagClassCardHtml(){
  const studs=Object.entries(STUDENTS||{}).sort((a,b)=>(a[1].grade-b[1].grade)||(a[1].cls-b[1].cls)||(a[1].num-b[1].num));
  const bags={},names=new Set();
  shopList().forEach(it=>{if(!(typeof isLotto==="function"&&isLotto(it)))names.add(bagSplit(it.name).base)});
  studs.forEach(([k])=>{const items=bagOf(Object.entries((ALLBUYS||{})[k]||{}).map(([id,p])=>({id,...p})));bags[k]={};items.forEach(e=>{if(e.have||e.used){bags[k][e.name]=+e.have||0;names.add(e.name)}})});
  const cols=[...names].sort((a,b)=>/칭찬/.test(b)-/칭찬/.test(a)||a.localeCompare(b,"ko"));
  return `<article class="card" id="bagClassCard">
    <h3>반 전체 가방</h3>
    <p class="t-help">학생들이 가방에 가진 물건 개수를 한눈에 봐요. 학생이 '사용 신청'을 누르면 위의 '가방 사용 신청' 카드에서 확인해요. 선생님이 바로 빼려면 아래 학생 명단의 '수정·리셋'에서 해요.</p>
    ${studs.length?`<div class="tbl-wrap"><table class="tbl bag-tbl"><thead><tr><th>학번</th><th>이름</th>${cols.map(c=>`<th class="c">${bagIcon(c)} ${esc(c)}</th>`).join("")}</tr></thead><tbody>
    ${studs.map(([k,s])=>`<tr><td>${esc(k)}</td><td><b>${esc(s.name||k)}</b></td>${cols.map(c=>{const n=bags[k][c]||0;return `<td class="c">${n?`<b class="bag-n">${n}</b>`:`<span class="bag-0">-</span>`}</td>`}).join("")}</tr>`).join("")}
    </tbody></table></div>`:`<p class="empty">아직 등록된 학생이 없어요.</p>`}
  </article>`;
}
function bagBindTeacher(){
  const msg=$("#bReqMsg");
  const approve=(list)=>{const up={},planned={},fail=[];
    list.forEach(r=>{if(bagPlan(up,planned,r.k,r.name,+r.n||1))up[`students/${r.k}/bagReq/${r.id}`]=null;else fail.push(r)});
    return {up,fail}};
  const reqOf=(k,id)=>{const r=((STUDENTS[k]||{}).bagReq||{})[id];return r?{k,id,...r}:null};
  document.querySelectorAll("[data-breq-ok]").forEach(b=>b.onclick=()=>{const [k,id]=b.dataset.breqOk.split("|"),r=reqOf(k,id);if(!r)return;
    const {up,fail}=approve([r]);if(fail.length){msg.textContent="가방에 남은 물건이 없어요. '돌려보내기'를 눌러 주세요.";return}
    act(b,msg,()=>R("").update(up)).then(()=>renderTeacher())});
  document.querySelectorAll("[data-breq-no]").forEach(b=>b.onclick=()=>{const [k,id]=b.dataset.breqNo.split("|"),r=reqOf(k,id);if(!r)return;
    act(b,msg,()=>R("").update({[`students/${k}/bagReq/${id}`]:null,[`students/${k}/bagLog/${R("logs").push().key}`]:{t:SV.TIMESTAMP,text:`선생님이 '${r.name}' 사용 신청을 돌려보냈어요.`}})).then(()=>renderTeacher())});
  const all=$("#bReqAll");if(all)all.onclick=()=>{const list=[];Object.entries(STUDENTS||{}).forEach(([k,s])=>bagReqs(s).forEach(r=>list.push({k,...r})));
    const {up,fail}=approve(list);act(all,msg,()=>R("").update(up)).then(ok=>{renderTeacher();if(ok&&fail.length){const m=$("#bReqMsg");if(m)m.textContent=`${fail.length}건은 가방에 남은 물건이 없어서 그대로 두었어요.`}})};
}
function bagTeacherHtml(k){
  const list=Object.entries((ALLBUYS||{})[k]||{}).map(([id,p])=>({id,...p})),items=bagOf(list).filter(e=>e.have||e.used);
  return `<div class="t-sec"><h3>가방</h3>
    ${items.length?`<ul class="bag-grid">${items.map(e=>`<li class="bag-item${e.have?"":" none"}"><span class="bi" aria-hidden="true">${bagIcon(e.name)}</span><span class="bn">${esc(e.name)}</span><b class="bc">${e.have}<small>${bagUnit(e.name)}</small></b>
      <span class="bx"><button type="button" class="ghost" data-bag-use="${esc(k)}|${esc(e.name)}" ${e.have?"":"disabled"}>1${bagUnit(e.name)} 사용</button>${e.used?`<button type="button" class="link" data-bag-undo="${esc(k)}|${esc(e.name)}">사용 취소</button>`:""}</span></li>`).join("")}</ul>`:`<p class="t-help">아직 건네받은 물건이 없어요.</p>`}
    <p class="t-help">학생이 물건을 쓰면 '사용'을 눌러요. 학생 가방에서 하나가 빠지고 학생에게 알림이 가요.</p>
  </div>`;
}
async function bagUse(k,base,undo){
  const ps=Object.entries((ALLBUYS||{})[k]||{}).map(([id,p])=>({id,...p})).filter(p=>p.used&&!BAG_SKIP.includes(p.kind)&&bagSplit(p.name).base===base);
  const pick=undo?ps.filter(p=>+p.spent>0).sort((a,b)=>(+b.spentAt||0)-(+a.spentAt||0))[0]
    :ps.filter(p=>(+p.spent||0)<bagSplit(p.name).n).sort((a,b)=>(+a.t||0)-(+b.t||0))[0];
  if(!pick)throw new Error(undo?"되돌릴 사용 기록이 없어요.":"가방에 남은 물건이 없어요.");
  await R(`purchases/${k}/${pick.id}`).update(undo?{spent:(+pick.spent||0)-1}:{spent:(+pick.spent||0)+1,spentAt:SV.TIMESTAMP});
}
/* ---------- 알림 (🔔) ----------
   이미 쌓이는 기록(게시판·은행 기록·상점·급식·퀴즈)에서 알림을 만들어요. 본 시각만 저장: 학생 students/학번/notiSeen, 선생님 tmeta/notiSeen */
let bellOpen=false,TSEEN=0;
const NOTI_DAYS=14;
const jo=(w,a,b)=>{w=String(w);const c=w.charCodeAt(w.length-1);return w+(c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28?a:b)};
const qj=(w,a,b)=>{w=String(w);const c=w.charCodeAt(w.length-1);return `'${w}'`+(c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28?a:b)};
const kstAt=(ds,hm)=>Date.parse(`${ds}T${hm}:00+09:00`);
const snip=t=>{t=String(t||"").replace(/\s+/g," ").trim();return t.length>14?t.slice(0,14)+"…":t};
function notiList(){
  const out=[],since=Date.now()-NOTI_DAYS*864e5,posts=(BRD&&BRD.posts)||{},cmts=(BRD&&BRD.comments)||{};
  const add=(t,ico,text,go)=>{if(+t>=since)out.push({t:+t,ico,text,go})};
  if(role==="student"&&ME){
    Object.entries(cmts).forEach(([pid,cs])=>{
      const p=posts[pid];if(!p)return;
      const list=Object.values(cs||{}).filter(c=>c&&c.t).sort((a,b)=>a.t-b.t);
      const mineAt=(list.find(c=>c.k===KEY)||{}).t;
      list.forEach(c=>{
        if(c.k===KEY)return;
        if(c.re&&c.to===KEY){const par=(cs||{})[c.re];add(c.t,"↩️",`${jo(c.name||"친구","이","가")} 내 댓글${par&&par.k===KEY?` '${snip(par.text)}'`:""}에 답글을 달았어요: '${snip(c.text)}'`,{tab:"board",post:pid,thread:c.re});return}
        if(p.k===KEY)add(c.t,"💬",`${jo(c.name||"친구","이","가")} 내 글 '${snip(p.text)}'에 댓글을 달았어요.`,{tab:"board",post:pid});
        else if(mineAt&&c.t>mineAt)add(c.t,"💬",`${jo(c.name||"친구","이","가")} 내가 댓글 단 글 '${snip(p.text)}'에 댓글을 달았어요.`,{tab:"board",post:pid});
      });
    });
    Object.entries(posts).forEach(([pid,p])=>{if(p&&p.notice&&p.k==="T")add(p.t,"📢",`선생님이 공지를 올렸어요: '${snip(p.text)}'`,{tab:"board",post:pid})});
    (LOGS||[]).forEach(l=>{
      const tx=String(l.text||""),a=+l.amount||0;
      if(tx.startsWith("은행 이자"))add(l.t,"🏦",`은행 이자 +${fmt(a)}코인이 들어왔어요.${tx.match(/\((.*)\)/)?` (${tx.match(/\((.*)\)/)[1]})`:""}`,{tab:"bank"});
      else if(tx==="선생님: 급식 보상 취소")add(l.t,"🍚",`선생님이 급식 보상을 취소했어요. (${fmt(a)}코인)`,{tab:"quiz"});
      else if(tx.startsWith("선생님:")){const why=tx.slice(4).trim();add(l.t,"🎁",a>=0?`선생님이 코인을 줬어요: ${why} +${fmt(a)}`:`선생님이 코인을 뺐어요: ${why} ${fmt(a)}`,{tab:"bank"})}
    });
    (BUYS||[]).forEach(b=>{if(b.used&&b.usedAt&&!["lotto","pet","fx"].includes(b.kind))add(b.usedAt,"🛍️",`산 물건 ${qj(b.name||"물건","을","를")} 선생님이 건네줬어요. 내 가방에 들어갔어요.`,{tab:"me"});
      if(b.spentAt&&+b.spent>0&&!["lotto","pet","fx"].includes(b.kind)){const nm=bagSplit(b.name).base;add(b.spentAt,"🎒",`선생님이 가방의 '${nm}' 1${bagUnit(nm)}${bagUnit(nm)==="장"?"을":"를"} 사용 처리했어요.`,{tab:"me"})}});
    Object.values((ME.bagLog)||{}).forEach(x=>{if(x&&x.t)add(x.t,"🎒",x.text||"",{tab:"me"})});
    if(typeof roomNoti==="function")roomNoti(add);
    const d=today(),dw=dowOf(d);
    {const p=popCfg();if(p.on)add(p.ver,"📣",`선생님 알림: ${p.title||snip(p.body)}`,{tab:"",popup:true})}
    if(dw>0&&dw<6&&nowHM()>="14:00"&&!(ME.quiz&&ME.quiz.date===d))add(kstAt(d,"14:00"),"📝","오늘의 도전을 아직 안 했어요. 오늘 안에 도전해 보세요!",{tab:"quiz"});
  }else if(role==="teacher"){
    Object.entries(posts).forEach(([pid,p])=>{if(p&&p.k&&p.k!=="T")add(p.t,"📝",`${jo(p.name||p.k,"이","가")} 새 글을 올렸어요: '${snip(p.text)}'`,{tab:"board",post:pid})});
    Object.entries(cmts).forEach(([pid,cs])=>{const p=posts[pid];if(p&&p.k==="T")Object.values(cs||{}).forEach(c=>{if(c&&c.k!=="T"&&!(c.re&&c.to==="T"))add(c.t,"💬",`${jo(c.name||c.k,"이","가")} 선생님 글 '${snip(p.text)}'에 댓글을 달았어요.`,{tab:"board",post:pid})})});
    Object.entries(cmts).forEach(([pid,cs])=>Object.values(cs||{}).forEach(c=>{if(c&&c.re&&c.to==="T"&&c.k!=="T")add(c.t,"↩️",`${jo(c.name||c.k,"이","가")} 선생님 댓글에 답글을 달았어요: '${snip(c.text)}'`,{tab:"board",post:pid,thread:c.re})}));
    if(typeof roomNoti==="function")roomNoti(add);
    const d=today();
    Object.entries(STUDENTS||{}).forEach(([k,s])=>{const f=s&&s.mealFlag;if(f&&f.d===d&&f.k)Object.entries(f.k).forEach(([tk,v])=>{const who=(STUDENTS[tk]||{}).name||tk;add(+v>1?+v:kstAt(d,"12:30"),"🍚",`${jo(s.name||k,"이","가")} ${who}의 급식 완식 확인을 요청했어요.`,{tab:"quiz"})})});
    Object.entries(STUDENTS||{}).forEach(([k,s])=>bagReqs(s).forEach(r=>add(r.t,"🎒",`${jo(s.name||k,"이","가")} '${r.name}' ${+r.n||1}${bagUnit(r.name)} 사용을 신청했어요.`,{tab:"teacher"})));
    Object.entries(ALLBUYS||{}).forEach(([k,ps])=>Object.values(ps||{}).forEach(p=>{if(p&&!p.used&&!["lotto","pet","fx"].includes(p.kind))add(p.t,"🛍️",`${jo((STUDENTS[k]||{}).name||k,"이","가")} ${qj(p.name||"물건","을","를")} 샀어요. 건네주세요.`,{tab:"teacher"})}));
  }
  return out.sort((a,b)=>b.t-a.t).slice(0,40);
}
const notiSeen=()=>role==="teacher"?TSEEN:(+(ME&&ME.notiSeen)||0);
function renderBell(){
  const slot=$("#bellSlot");if(!slot)return;
  const list=notiList(),seen=notiSeen(),n=list.filter(x=>x.t>seen).length;
  slot.innerHTML=`<button type="button" class="bell" id="bellBtn" aria-expanded="${!!bellOpen}" aria-controls="bellPanel" aria-label="알림${n?` ${n}개 새로 왔어요`:""}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15L6 16z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>${n?`<b class="bell-n">${n>99?"99+":n}</b>`:""}</button>
    ${bellOpen?`<div class="bell-panel" id="bellPanel" role="dialog" aria-label="알림">
      <div class="bell-head"><b>알림</b><button type="button" class="link" id="bellClose">닫기</button></div>
      ${list.length?`<ul class="bell-list">${list.map((x,i)=>`<li class="${x.t>(bellOpen.seen??seen)?"new":""}"><button type="button" data-ni="${i}"><span class="ni" aria-hidden="true">${x.ico}</span><span class="nt">${esc(x.text)}<small>${whenKST(x.t)}</small></span></button></li>`).join("")}</ul>`:`<p class="empty">최근 ${NOTI_DAYS}일 동안 알림이 없어요.</p>`}
    </div>`:""}`;
  $("#bellBtn").onclick=()=>{
    if(bellOpen){bellOpen=false;renderBell();return}
    bellOpen={seen};renderBell();markSeen(list[0]?list[0].t:0);
  };
  const c=$("#bellClose");if(c)c.onclick=()=>{bellOpen=false;renderBell()};
  document.querySelectorAll("[data-ni]").forEach(b=>b.onclick=()=>{
    const x=list[+b.dataset.ni];bellOpen=false;renderBell();if(!x)return;
    if(x.go.popup){popShow(true);return}
    if(x.go.post&&typeof openPost!=="undefined")openPost=x.go.post;
    if(x.go.thread&&typeof openReplies!=="undefined")openReplies.add(x.go.post+"|"+x.go.thread);
    if(x.go.room&&typeof openRoom!=="undefined"){openRoom=x.go.room;roomMake=false;roomReply=null;roomDraft=""}
    if(location.hash!=="#"+x.go.tab)location.hash=x.go.tab;else showTab(x.go.tab);
    if(x.go.post)setTimeout(()=>{const el=document.getElementById("post-"+x.go.post);if(el)el.scrollIntoView({block:"start",behavior:"smooth"})},150);
  });
}
function markSeen(t){
  const v=Math.max(Date.now(),+t||0);
  if(role==="teacher"){TSEEN=v;R("tmeta/notiSeen").set(v).catch(()=>{})}
  else if(role==="student"&&KEY){if(ME)ME.notiSeen=v;R(`students/${KEY}/notiSeen`).set(v).catch(()=>{})}
}
document.addEventListener("click",e=>{if(bellOpen&&e.target.isConnected&&!e.target.closest("#bellSlot")){bellOpen=false;renderBell()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&bellOpen){bellOpen=false;renderBell();const b=$("#bellBtn");if(b)b.focus()}});
function renderMe(){
  if(role==="teacher"){$("#me").innerHTML=`<div class="me-id"><b>선생님</b><span>${esc(TEACHER())}</span><button type="button" class="link" id="logoutBtn">로그아웃</button><span class="bell-slot" id="bellSlot"></span></div>`;$("#logoutBtn").onclick=()=>auth.signOut();renderBell();return}
  if(!ME){$("#me").innerHTML="";return}
  const v=valueOf(ME),total=(+ME.wallet||0)+(+ME.bank||0)+v;
  $("#me").innerHTML=`<div class="me-id"><b>${esc(ME.name)}</b><span>${esc(ME.grade)}학년 ${esc(ME.cls)}반 ${esc(ME.num)}번</span><button type="button" class="link" id="logoutBtn">로그아웃</button><span class="bell-slot" id="bellSlot"></span></div>
    <div class="bal">
      <span class="pill total"><i>내 코인 모두</i><b>${fmt(total)}<small>코인</small></b></span>
      <span class="pill"><i>지갑</i><b>${fmt(ME.wallet)}</b></span>
      <span class="pill"><i>은행</i><b>${fmt(ME.bank)}</b></span>
      <span class="pill"><i>주식</i><b>${fmt(v)}</b></span>
    </div>`;
  $("#logoutBtn").onclick=()=>auth.signOut();
  renderBell();
}

/* ---------- 로그인 화면 ---------- */
const VIEWS=["login","quiz","run","bank","stock","shop","class","board","rooms","me","teacher"];
let loginMode="student";
function showLogin(msg){
  $("#tabs").hidden=true;$("#qnav").hidden=true;VIEWS.forEach(x=>$("#view-"+x).hidden=x!=="login");
  const last=store.get("mc100-last",{});
  if(loginMode==="teacher"){
    $("#view-login").innerHTML=`<article class="card">
      <p class="kind">선생님 로그인</p><h2>선생님 계정으로 들어가요</h2>
      <form class="ob" id="tForm" novalidate>
        <label class="t-field full" for="tEmail">이메일<input type="email" id="tEmail" value="${esc(TEACHER())}" autocomplete="username"></label>
        <label class="t-field full" for="tPw">비밀번호<input type="password" id="tPw" autocomplete="current-password"></label>
        <p class="msg full" id="tMsg" role="status">${esc(msg||"")}</p>
        <div class="actions"><button type="submit" class="primary" id="tGo">들어가기</button><button type="button" class="ghost" id="toStudent">학생 로그인으로</button></div>
      </form></article>`;
    $("#toStudent").onclick=()=>{loginMode="student";showLogin()};
    $("#tForm").addEventListener("submit",e=>{e.preventDefault();const m=$("#tMsg");
      act($("#tGo"),m,async()=>{try{await auth.signInWithEmailAndPassword($("#tEmail").value.trim(),$("#tPw").value)}catch(e){throw new Error(/invalid|wrong|not-found/.test(e.code||"")?"이메일이나 비밀번호가 맞지 않아요.":authMsg(e))}})});
    return;
  }
  $("#view-login").innerHTML=`<article class="card">
    <p class="kind">들어가기</p>
    <h2>학년·반·번호와 비밀번호를 적어요</h2>
    <p class="t-help">처음이면 이름과 비밀번호 4자리를 새로 정해요. 다음부터는 비밀번호만 있으면 돼요. 기록은 선생님 서버에 저장돼서 어느 기기에서 들어와도 이어져요.</p>
    <form class="ob" id="obForm" novalidate>
      <label class="t-field" for="obGrade">학년<select id="obGrade">${[1,2,3,4,5,6].map(g=>`<option value="${g}" ${(+last.grade||5)===g?"selected":""}>${g}학년</option>`).join("")}</select></label>
      <label class="t-field" for="obCls">반<input type="number" id="obCls" min="1" max="30" inputmode="numeric" value="${esc(last.cls||"")}"></label>
      <label class="t-field" for="obNum">번호<input type="number" id="obNum" min="1" max="60" inputmode="numeric" value="${esc(last.num||"")}"></label>
      <label class="t-field full" for="obName">이름 (처음 한 번만)<input type="text" id="obName" maxlength="20" autocomplete="off"></label>
      <label class="t-field full" for="obPin">비밀번호 4자리<input type="password" id="obPin" inputmode="numeric" maxlength="4" autocomplete="off"></label>
      <p class="msg full" id="obMsg" role="status">${esc(msg||"")}</p>
      <div class="actions"><button type="submit" class="primary" id="obGo">들어가기</button></div>
    </form>
    <p class="t-help">비밀번호를 잊었다면 선생님께 말씀드려요. 선생님이 초기화해 주면 새 비밀번호를 정할 수 있어요.</p>
    <p class="t-help"><button type="button" class="link" id="toTeacher">선생님 로그인</button></p>
  </article>`;
  $("#toTeacher").onclick=()=>{loginMode="teacher";showLogin()};
  $("#obForm").addEventListener("submit",e=>{
    e.preventDefault();
    const g=+$("#obGrade").value,c=parseInt($("#obCls").value,10),n=parseInt($("#obNum").value,10),name=$("#obName").value.trim(),pin=$("#obPin").value.trim();
    const m=$("#obMsg");
    if(!(c>=1))return m.textContent="반을 숫자로 적어 주세요.";
    if(!(n>=1))return m.textContent="번호를 숫자로 적어 주세요.";
    if(!/^\d{4}$/.test(pin))return m.textContent="비밀번호는 숫자 4자리로 적어 주세요.";
    store.set("mc100-last",{grade:g,cls:c,num:n});
    act($("#obGo"),m,()=>studentLogin(g,c,n,name,pin));
  });
}

/* ---------- 사용 정지 ----------
   matchum/ban/학번 = {sc:"all"(사이트 전체)|"game"(달리기만), until:풀리는 시각(서버 ms, 0=선생님이 풀 때까지), why, t}
   선생님만 쓸 수 있고, Firebase 규칙도 정지 중인 학생의 쓰기를 막아요(전체: 학생 기록·글·대화방, 게임: 달리기 판수·코인·대결). */
let BAN={},banTimer=0;
const banNow=()=>Date.now()+(typeof RUN_OFF==="number"?RUN_OFF:0);
const banOn=b=>!!(b&&b.sc&&(!+b.until||+b.until>banNow()));
const myBan=()=>role==="student"&&KEY?(banOn(BAN[KEY])?BAN[KEY]:null):null;
const banAll=()=>{const b=myBan();return !!(b&&b.sc==="all")};
const banGame=()=>{const b=myBan();return !!(b&&(b.sc==="game"||b.sc==="all"))};
const banUntilTxt=b=>{if(!+b.until)return "선생님이 풀어 줄 때까지";const d=new Date(+b.until-1+9*3600e3),wd="일월화수목금토"[d.getUTCDay()];return `${d.getUTCMonth()+1}월 ${d.getUTCDate()}일(${wd})까지`};
/* 기간 N일: 오늘을 1일로 쳐서 N일째 밤 12시(한국 시간)에 풀려요 */
function banUntil(days){if(!days)return 0;const d=new Date(banNow()+9*3600e3);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()+days)-9*3600e3}
function banLive(){
  clearTimeout(banTimer);
  if(role==="student"){const b=BAN[KEY];if(b&&+b.until&&banOn(b))banTimer=setTimeout(banLive,Math.min(864e5,+b.until-banNow()+500));
    if(banAll()){if(window.RunGame&&RunGame.mounted)try{RunGame.unmount()}catch(_){}renderBanScreen();return}
    if(!$("#view-ban").hidden)$("#view-ban").hidden=true;
    if(ME)showTab(current||"quiz");return}
  if(role==="teacher"&&current==="teacher")rerender();
}
function renderBanScreen(){
  const b=myBan();if(!b)return;
  $("#tabs").hidden=true;const q=$("#qnav");if(q)q.hidden=true;VIEWS.forEach(x=>$("#view-"+x).hidden=true);
  const v=$("#view-ban");v.hidden=false;
  v.innerHTML=`<article class="card ban-card"><p class="kind">⛔ 사용 정지</p><h2>선생님이 잠시 사이트 사용을 멈췄어요</h2>
    ${b.why?`<p class="ban-why">선생님 말씀: <b>${esc(b.why)}</b></p>`:""}
    <p class="ban-until">🗓️ ${banUntilTxt(b)}</p>
    <p class="t-help">그동안 공책과 학습지로 공부해요. 지갑·은행·주식과 기록은 그대로 있어요. 은행 이자는 다시 들어오면 밀린 만큼 들어와요.</p></article>`;
}
let banMsg="",banRow=null;
function banFieldsHtml(p){return `<label class="t-field" for="${p}Sc">범위<select id="${p}Sc"><option value="all">사이트 전체 (로그인하면 정지 화면만)</option><option value="game">달리기만 (퀴즈·은행·주식은 그대로)</option></select></label>
      <label class="t-field" for="${p}Days">기간<select id="${p}Days">${[1,2,3,4,5,6,7].map(n=>`<option value="${n}">${n===1?"1일 (오늘 하루)":n===2?"2일 (내일까지)":n===7?"7일 (1주일)":n+"일"}</option>`).join("")}<option value="0">선생님이 풀 때까지</option></select></label>
      <label class="t-field" for="${p}Why"><span class="tf-l">학생에게 보여 줄 이유 <small>선택</small></span><input type="text" id="${p}Why" maxlength="40" placeholder="예: 종이 학습지 먼저 끝내고 와요"></label>`}
/* 학생들 정지하기 (줄의 ⛔ 정지, 여러 명 선택 바에서 같이 써요) */
function banApply(ks,p,btn,msgEl,done){
  ks=ks.filter(k=>STUDENTS[k]);if(!ks.length)return;
  const sc=$("#"+p+"Sc").value,days=+$("#"+p+"Days").value,why=$("#"+p+"Why").value.trim().slice(0,40),until=banUntil(days);
  const names=ks.map(k=>STUDENTS[k].name).join(", ");
  if(!confirm(`${names} 학생을 ${sc==="all"?"사이트 전체":"달리기만"} ${days?days+"일":"선생님이 풀 때까지"} 정지할까요?`))return;
  act(btn,msgEl,async()=>{const u={};ks.forEach(k=>u[k]={sc,until,why,t:SV.TIMESTAMP});await R("ban").update(u)})
    .then(ok=>{if(ok){banMsg=`${names} 학생을 정지했어요 (${sc==="all"?"사이트 전체":"달리기만"}, ${banUntilTxt({until})}).`;done&&done();renderTeacher()}});
}
function banLift(ks,btn,msgEl,done){
  ks=ks.filter(k=>BAN[k]);if(!ks.length)return;const names=ks.map(k=>(STUDENTS[k]||{}).name||k).join(", ");
  act(btn,msgEl,async()=>{const u={};ks.forEach(k=>u[k]=null);await R("ban").update(u)}).then(ok=>{if(ok){banMsg=`${names} 학생의 정지를 풀었어요.`;done&&done();renderTeacher()}});
}
function banTeacherHtml(studs){
  const on=studs.filter(([k])=>banOn(BAN[k]));
  return `<div class="t-sec ban-sec" id="banSec"><h3>⛔ 정지 중인 학생 ${on.length?`(${on.length}명)`:""}</h3>
    <p class="t-help">정지는 표에서 학생 줄의 '⛔ 정지'를 누르거나, 왼쪽 칸을 체크해 여러 명을 한꺼번에 해요. 기간이 끝나면 저절로 풀리고, 지갑·기록은 그대로예요.</p>
    ${on.length?`<ul class="ban-list">${on.map(([k,s])=>{const b=BAN[k];return `<li><span><b>${esc(k)} ${esc(s.name)}</b> <span class="ban-sc ${b.sc}">${b.sc==="all"?"사이트 전체":"달리기만"}</span> <small>${banUntilTxt(b)}${b.why?` · ${esc(b.why)}`:""}</small></span><button type="button" class="ghost" data-unban="${esc(k)}">정지 풀기</button></li>`}).join("")}</ul>`:`<p class="empty">지금 정지된 학생이 없어요.</p>`}
    <p class="msg" id="banMsg" role="status">${esc(banMsg)}</p></div>`;
}
function banBind(){
  const m=$("#banMsg");
  document.querySelectorAll("[data-unban]").forEach(b=>b.onclick=()=>banLift([b.dataset.unban],b,m||$("#banRMsg")));
  document.querySelectorAll("[data-banrow]").forEach(b=>b.onclick=()=>{const k=b.dataset.banrow;banRow=banRow===k?null:k;banMsg="";renderTeacher();const r=$("#banRowForm");if(r)r.scrollIntoView({block:"nearest"})});
  const go=$("#banRGo");if(go)go.onclick=()=>banApply([banRow],"banR",go,$("#banRMsg"),()=>{banRow=null});
  const cx=$("#banRX");if(cx)cx.onclick=()=>{banRow=null;renderTeacher()};
}
/* ---------- 탭 ---------- */
const TABS=["quiz","run","bank","stock","shop","class","board","rooms","me","teacher"];
let current="quiz";
function allowedTabs(){return role==="teacher"?["quiz","run","stock","class","board","rooms","teacher"]:["quiz",...(typeof runCfg!=="function"||runCfg().open?["run"]:[]),"bank","stock","shop","class","board","rooms","me"]}
function showTab(t){
  if(!role){showLogin();return}
  if(role==="student"&&!ME)return;
  if(banAll()){renderBanScreen();return}
  {const vb=$("#view-ban");if(vb&&!vb.hidden)vb.hidden=true}
  const ok=allowedTabs();
  if(!ok.includes(t))t=role==="teacher"?"teacher":"quiz";
  current=t;$("#tabs").hidden=false;
  TABS.forEach(x=>{$("#tab-"+x).hidden=!ok.includes(x);$("#tab-"+x).setAttribute("aria-selected",String(x===t));
    const q=$("#qtab-"+x);q.hidden=!ok.includes(x);if(x===t)q.setAttribute("aria-current","page");else q.removeAttribute("aria-current")});
  VIEWS.forEach(x=>$("#view-"+x).hidden=x!==t);
  ({quiz:renderQuizTab,run:typeof renderRun==="function"?renderRun:()=>{$("#view-run").innerHTML=`<article class="card"><p class="empty">달리기를 불러오지 못했어요. 새로 고쳐 주세요.</p></article>`},bank:renderBank,stock:renderStock,shop:renderShop,class:renderClass,board:renderBoard,rooms:typeof renderRooms==="function"?renderRooms:()=>{$("#view-rooms").innerHTML=`<article class="card"><p class="empty">토의방을 불러오지 못했어요. 새로 고쳐 주세요.</p></article>`},me:renderMyPage,teacher:renderTeacher})[t]();
  if(qJump){qJump=false;const q=$("#qnav"),y=$("#view-"+t).getBoundingClientRect().top+window.scrollY-(q.hidden?0:q.offsetHeight)-12;window.scrollTo({top:Math.max(0,y)})}
  syncQnav();
}
/* 따라오는 메뉴: 큰 메뉴가 화면 위로 사라지면 얇은 메뉴가 위에 붙어요. 여기서 누르면 새 화면의 맨 위부터 보여요. */
let qJump=false;
function syncQnav(){const tabs=$("#tabs"),q=$("#qnav");if(!tabs||!q)return;const show=!tabs.hidden&&tabs.getBoundingClientRect().bottom<60;if(q.hidden===show)q.hidden=!show}
window.addEventListener("scroll",syncQnav,{passive:true});
window.addEventListener("resize",syncQnav);
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>{
  const t=b.dataset.tab;if(b.closest("#qnav"))qJump=true;if(location.hash!=="#"+t)location.hash=t;else showTab(t);
}));
window.addEventListener("hashchange",()=>{if(role)showTab(location.hash.slice(1))});
$("#homeBtn").addEventListener("click",()=>{if(!role)return;const h=role==="teacher"?"teacher":"quiz";if(h==="quiz"&&Q&&Q.finished)Q=null;if(location.hash!=="#"+h)location.hash=h;else showTab(h);window.scrollTo({top:0})});
function rerender(){if(busy||typing())return;if(document.querySelector("#view-"+current+" .t-save.dirty"))return;   // 저장 안 한 설정은 지우지 않아요
  if(role&&!$("#view-"+current).hidden)showTab(current)}

/* ---------- 급식 완식 보드 ----------
   학생 자기 기록에만 써요: meal {d,t,c,x(취소)} · mealSeen {d,k:{학번:1}} 봤어요 · mealFlag {d,k:{학번:1}} 선생님께 확인 요청 */
let mealPledge=false,mealMsg="";
const nowHM=()=>new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Seoul",hour12:false}).slice(0,5);
const cardItem=()=>Object.values(SHOP||{}).find(it=>/칭찬\s*카드\s*1/.test(it.name||""));
const mealCoins=()=>{const c=cardItem();return CFG.mealLink!==false&&c?Math.max(0,+c.price||0):Math.max(0,Math.round(+CFG.mealCoins||0))};
const mealOpen=()=>{const d=dowOf(today()),h=nowHM();return d>0&&d<6&&h>=(CFG.mealFrom||"12:30")&&h<=(CFG.mealTo||"13:40")};
const dayMark=(o,k)=>{const d=today();return !!(o&&o.d===d&&o.k&&o.k[k])};
function mealList(){const d=today();return Object.entries(STUDENTS||{}).filter(([,s])=>s.meal&&s.meal.d===d).sort((a,b)=>(+a[1].meal.t||0)-(+b[1].meal.t||0))}
const seenBy=k=>Object.entries(STUDENTS||{}).filter(([,s])=>dayMark(s.mealSeen,k)).map(([kk])=>kk);
const flagBy=k=>Object.entries(STUDENTS||{}).filter(([,s])=>dayMark(s.mealFlag,k)).map(([kk,s])=>s.name||kk);
function renderMeal(){
  const el=$("#meal");if(!el)return;
  if(CFG.mealOn===false||(Q&&!Q.finished)){el.innerHTML="";return}
  const list=mealList(),ok=list.filter(([,s])=>!s.meal.x),c=mealCoins(),open=mealOpen(),useSeen=CFG.mealSeen!==false,t=role==="teacher";
  const mine=ME&&ME.meal&&ME.meal.d===today()?ME.meal:null;
  let top="";
  if(!t){
    if(mine&&mine.x)top=`<p class="meal-state no">선생님이 오늘 급식 보상을 취소했어요.</p>`;
    else if(mine)top=`<p class="meal-state">다 먹었어요! <b>+${fmt(mine.c)}코인</b>을 받았어요.</p>`;
    else if(open)top=`<label class="meal-pledge" for="mealPledge"><input type="checkbox" id="mealPledge" ${mealPledge?"checked":""}> 정직하게 눌러요. 다 먹지 않았으면 누르지 않아요.</label>
      <div class="actions"><button type="button" class="primary" id="mealBtn" ${mealPledge?"":"disabled"}>급식 다 먹었어요 (+${fmt(c)}코인)</button></div>`;
    else top=`<p class="meal-state off">급식을 다 먹었다면 평일 ${esc(CFG.mealFrom||"12:30")}~${esc(CFG.mealTo||"13:40")}에 누를 수 있어요.</p>`;
  }
  const row=([k,s])=>{
    const x=!!s.meal.x,seen=seenBy(k),me=k===KEY,iSeen=!t&&dayMark(ME&&ME.mealSeen,k),iFlag=!t&&dayMark(ME&&ME.mealFlag,k),flags=t?flagBy(k):[];
    return `<li class="${x?"x":""}${flags.length?" flag":""}"><span class="mn">${esc(s.name||k)}${me?` <small>(나)</small>`:""}</span><span class="mt">${new Date(+s.meal.t||0).toLocaleTimeString("ko-KR",{timeZone:"Asia/Seoul",hour:"numeric",minute:"2-digit"})}</span>
      ${useSeen?`<span class="ms${seen.length>=2?" ok":""}" title="봤어요 ${seen.length}명">${seen.length>=2?"✔ ":""}봤어요 ${seen.length}</span>`:""}
      ${x?`<span class="mx">취소됨</span>`:t?`${flags.length?`<span class="mf">확인 요청: ${esc(flags.join(", "))}</span>`:""}<button type="button" class="ghost" data-mcancel="${esc(k)}">보상 취소</button>`
        :me?"":`${useSeen?`<button type="button" class="ghost" data-mseen="${esc(k)}" aria-pressed="${iSeen}">${iSeen?"봤어요 ✓":"봤어요"}</button>`:""}<button type="button" class="link mflag" data-mflag="${esc(k)}" aria-pressed="${iFlag}">${iFlag?"확인 요청함":"선생님께 확인 요청"}</button>`}
    </li>`};
  el.innerHTML=`<article class="card meal">
    <div class="meal-head"><h3>오늘의 급식 완식</h3><span class="meal-n">${ok.length}명</span></div>
    <p class="t-help">다 먹은 친구가 직접 눌러요. 칭찬 카드 1장 값인 <b>${fmt(c)}코인</b>을 받아요.${useSeen?" 급식실에서 친구 식판을 봤다면 '봤어요'를 눌러 주세요.":""}${t?" 확인 요청은 선생님에게만 보여요.":" '선생님께 확인 요청'은 선생님에게만 보여요."}</p>
    ${top}<p class="msg" id="mealMsg" role="status">${esc(mealMsg)}</p>
    ${list.length?`<ol class="meal-list">${list.map(row).join("")}</ol>`:`<p class="empty">아직 누른 친구가 없어요.</p>`}
  </article>`;
  mealMsg="";
  const pl=$("#mealPledge");if(pl)pl.onchange=()=>{mealPledge=pl.checked;const b=$("#mealBtn");if(b)b.disabled=!mealPledge};
  const mb=$("#mealBtn");if(mb)mb.onclick=()=>act(mb,$("#mealMsg"),async()=>{
    if(!mealOpen())throw new Error("지금은 누를 수 있는 시간이 아니에요.");
    const d=today(),coins=mealCoins();let dup=false;
    const r=await R("students/"+KEY).transaction(cur=>{if(!cur)return cur;dup=!!(cur.meal&&cur.meal.d===d);if(dup)return;return {...cur,wallet:r2((+cur.wallet||0)+coins),meal:{d,t:Date.now(),c:coins}}});
    if(dup)throw new Error("오늘은 이미 눌렀어요.");
    if(!r||!r.committed)throw new Error("저장하지 못했어요. 다시 눌러 주세요.");
    if(coins>0)await log("급식 다 먹었어요 (칭찬 카드 1장 값)",coins);
    mealPledge=false;mealMsg="잘했어요! 코인이 지갑에 들어갔어요.";
  }).then(()=>renderMeal());
  const toggle=(field,k)=>{const d=today(),cur=ME&&ME[field]&&ME[field].d===d?{...(ME[field].k||{})}:{};if(cur[k])delete cur[k];else cur[k]=Date.now();return R(`students/${KEY}/${field}`).set({d,k:cur})};
  document.querySelectorAll("[data-mseen]").forEach(b=>b.onclick=()=>act(b,null,()=>toggle("mealSeen",b.dataset.mseen)).then(()=>renderMeal()));
  document.querySelectorAll("[data-mflag]").forEach(b=>b.onclick=()=>{const was=dayMark(ME&&ME.mealFlag,b.dataset.mflag);act(b,null,()=>toggle("mealFlag",b.dataset.mflag)).then(ok=>{if(ok){mealMsg=was?"확인 요청을 거뒀어요.":"선생님께만 조용히 알렸어요.";renderMeal()}})});
  document.querySelectorAll("[data-mcancel]").forEach(b=>b.onclick=()=>{
    if(b.dataset.sure!=="1"){b.dataset.sure="1";b.textContent="한 번 더 누르면 취소";setTimeout(()=>{if(document.body.contains(b)){b.dataset.sure="";b.textContent="보상 취소"}},3000);return}
    const k=b.dataset.mcancel,d=today();let c=0;
    act(b,$("#mealMsg"),async()=>{
      const r=await R("students/"+k).transaction(cur=>{if(!cur||!cur.meal||cur.meal.d!==d||cur.meal.x)return;c=+cur.meal.c||0;return {...cur,wallet:r2(Math.max(0,(+cur.wallet||0)-c)),meal:{...cur.meal,x:true}}});
      if(r&&r.committed&&c)await R("logs/"+k).push({t:SV.TIMESTAMP,text:"선생님: 급식 보상 취소",amount:-c});
      mealMsg="보상을 취소했어요.";
    }).then(()=>renderMeal());
  });
}

/* ---------- 오늘의 퀴즈 ---------- */
let wrongNote=store.get("mc100-wrong",{});
let Q=null;
function pools(){
  const c=cfg(),all=Array.from({length:25},(_,i)=>i+1),ds=new Set(c.random?all:c.days),ss=new Set(c.random?all:c.sdays);
  return {sp:!c.sub.has("sp")?[]:ALL.filter(q=>ds.has(q.d)&&((q.type==="spell"&&c.spell)||(q.type==="sent"&&c.sent))),
          sd:!c.sub.has("sd")?[]:ALL.filter(q=>q.type==="sd"&&ss.has(q.d)),
          hs:!c.sub.has("hs")?[]:ALL.filter(q=>q.type==="hs"&&c.hunits.has(q.u))};
}
function pool(){const p=pools();return [...p.sp,...p.sd,...p.hs]}
const passPct=()=>Math.max(0,Math.min(100,Math.round(+CFG.passPct||0)));   // 기준 점수(0이면 끔). 이보다 낮으면 오늘의 도전 코인이 없어요
const passNeed=n=>{const p=passPct();if(!p||!n)return 0;for(let r=0;r<=n;r++)if(Math.round(r/n*100)>=p)return r;return n};
const takeN=()=>{const n=pool().length,k=+CFG.count||0;return k&&k<n?k:n};
/* 오늘 낼 문제: 속담은 되도록 서로 다른 속담에서 뽑고, 과목을 여러 개 고르면 고른 과목끼리 똑같이 나눠 내요.
   한 과목의 문제가 모자라면 남는 몫은 다른 과목이 채워요. */
/* 오답 우선: 가장 최근 결과가 '틀림'인 문제(오늘 범위 밖 지난 범위도 포함, 고른 과목 안에서)를 하루 문제 수의 reviewPct%까지 맨 앞에 내요.
   오래전에 틀린 문제부터. 다시 맞히면(도전·연습 모두) 빠지고, 또 틀리면 남아요. */
const reviewPct=()=>{const v=CFG.reviewPct;return v==null||v===""?100:Math.max(0,Math.min(100,Math.round(+v||0)))};
const subjOf=q=>q.type==="hs"?"hs":q.type==="sd"?"sd":"sp";
function reviewQs(n){
  const pct=reviewPct(),k=Math.floor(n*pct/100);if(!k||role!=="student"||!ME||!ME.qh)return [];
  const c=cfg();
  return shuffle(ALL.filter(q=>c.sub.has(subjOf(q))).map(q=>({q,h:qHist(q.id)})).filter(x=>x.h&&!x.h.ok))
    .sort((a,b)=>a.h.d<b.h.d?-1:a.h.d>b.h.d?1:0).slice(0,k).map(x=>x.q);
}
function pickChallenge(){const n=takeN(),rv=reviewQs(n),ex=new Set(rv.map(q=>q.id));return {rv:shuffle(rv),main:shuffle(pickToday(n-rv.length,ex))}}
function pickToday(n=takeN(),ex){
  const p0=pools(),p=ex&&ex.size?{sp:p0.sp.filter(q=>!ex.has(q.id)),sd:p0.sd.filter(q=>!ex.has(q.id)),hs:p0.hs.filter(q=>!ex.has(q.id))}:p0;if(n<=0)return [];
  const sdPick=k=>{const seen=new Set(),first=[],rest=[];pickQs(p.sd,p.sd.length).forEach(q=>{if(seen.has(q.sd))rest.push(q);else{seen.add(q.sd);first.push(q)}});return [...first,...rest].slice(0,k)};
  const pick={sp:k=>pickQs(p.sp,k),sd:sdPick,hs:k=>pickQs(p.hs,k)};
  const g=SUBJ_KEYS.filter(k=>p[k].length);if(!g.length)return [];
  const share={};g.forEach(k=>share[k]=0);let left=n;const order=shuffle(g);
  while(left>0){let moved=false;for(const k of order){if(left<=0)break;if(share[k]<p[k].length){share[k]++;left--;moved=true}}if(!moved)break}
  return g.flatMap(k=>share[k]?pick[k](share[k]):[]);
}
const qTag=q=>q.type==="hs"?`사회 ${q.u}단원 · ${q.les}차시 · 교과서 ${q.pg}쪽`:`${q.type==="sd"?"속담 ":""}${q.d}일차 · ${pad(q.n)}번 · 교재 ${page(q.d)}쪽`;
function quizScope(){
  const c=cfg(),r=d=>c.random?"전체 무작위":rangeText(d),ks=SUBJ_KEYS.filter(k=>c.sub.has(k));
  if(ks.length===1&&ks[0]==="sp")return r(c.days);
  return ks.map(k=>k==="sp"?`맞춤법 ${r(c.days)}`:k==="sd"?`속담 ${r(c.sdays)}`:`역사 ${unitText(c.hunits)}`).join(" + ");
}
function applyBanner(){
  const tb=$("#tbanner"),c=cfg();
  tb.hidden=false;
  tb.innerHTML=`<span class="tb-label">선생님이 정한 오늘의 퀴즈</span><strong>${esc(quizScope())} · ${takeN()}문제</strong>${CFG.note?`<p>${esc(CFG.note)}</p>`:""}`;
}
function renderNotes(){
  const ids=Object.keys(wrongNote).filter(id=>BY_ID[id]);
  const el=$("#notes");
  el.hidden=!ids.length||!!(Q&&!Q.finished);
  if(el.hidden){el.innerHTML="";return}
  el.innerHTML=`<span>오답 노트에 <b>${ids.length}문제</b>가 있어요. 연습은 코인 없이 몇 번이든 할 수 있어요.</span>
    <button type="button" class="ghost" id="noteRun">오답 연습하기</button>
    <button type="button" class="ghost" id="noteClear">비우기</button>`;
  $("#noteRun").onclick=()=>startPractice(ids.map(i=>BY_ID[i]));
  $("#noteClear").onclick=()=>{wrongNote={};store.set("mc100-wrong",wrongNote);renderNotes()};
}
/* ---------- 제한 시간 ---------- */
const TIMEOUT="(시간 초과)";
const timeX=s=>{const v=s&&s.timeX;return v==null||v===""||isNaN(+v)?1:+v};
const baseSec=q=>q&&q.type==="sd"?(+CFG.sTimer||0):q&&q.type==="hs"?(CFG.hTimer==null?30:+CFG.hTimer||0):(+CFG.timer||0);
function limitSec(){
  const base=Q?baseSec(Q.qs[Q.i]):0;if(!base)return 0;
  if(Q.mode==="challenge")return Math.round(base*timeX(ME));
  return role==="teacher"?base:0;
}
let tTick=null;
function stopTimer(){if(tTick){clearInterval(tTick);tTick=null}}
function startTimer(){
  stopTimer();Q.limit=limitSec();Q.tStart=Date.now();
  if(Q.mode==="challenge"){
    const qt=(Q.qz&&Q.qz.qt)||{};const saved=+qt[Q.i];
    if(saved&&saved<=Date.now())Q.tStart=saved;
    else{Q.qz.qt=Q.qz.qt||{};Q.qz.qt[Q.i]=Q.tStart;R(`students/${KEY}/quiz/qt/${Q.i}`).set(Q.tStart).catch(()=>{})}
  }
  if(!Q.limit)return;
  const draw=()=>{
    const el=$("#tbar");if(!el||!Q||Q.locked){stopTimer();return}
    const left=Math.max(0,Q.limit*1000-(Date.now()-Q.tStart)),sec=Math.ceil(left/1000);
    el.querySelector("i").style.width=(left/(Q.limit*10))+"%";
    el.querySelector(".sec").textContent=sec+"초";
    el.classList.toggle("low",sec<=5);
    if(left<=0){stopTimer();choose(-1)}
  };
  draw();if(Q&&!Q.locked)tTick=setInterval(draw,200);
}
function renderQuizTab(){
  applyBanner();renderMeal();
  if(Q&&!Q.finished){if(!$("#stage .opts"))renderQ();renderNotes();return}
  if(Q&&Q.finished){renderEnd();renderNotes();return}
  if(role==="teacher"){
    $("#stage").innerHTML=`<article class="card"><p class="kind">선생님 미리보기</p><h2>지금 설정으로 ${takeN()}문제 풀어 보기</h2><p class="t-help">선생님 화면에서는 코인이 쌓이지 않아요.</p><div class="actions"><button type="button" class="primary" id="tryBtn">미리 풀어 보기</button></div></article>`;
    $("#tryBtn").onclick=()=>startPractice(pickToday());renderNotes();return;
  }
  const qz=ME.quiz||{};
  if(qz.date===today()&&qz.state==="시작"&&qz.qids){resumeChallenge(qz);renderNotes();return}
  if(qz.date===today()&&qz.state==="완료"){renderDoneOnly(qz);renderNotes();return}
  renderStart();renderNotes();
}
function renderStart(){
  const n=takeN(),c=cfg(),tx=timeX(ME),ts=SUBJ_KEYS.filter(k=>c.sub.has(k)).map(k=>[SUBJ_LABEL[k],Math.round(baseSec({type:k})*tx)]),tl=Math.max(0,...ts.map(t=>t[1]));
  const tline=ts.length>1&&new Set(ts.map(t=>t[1])).size>1?ts.filter(t=>t[1]).map(t=>`${t[0]} 문제는 <b>${t[1]}초</b>`).join(", "):tl?`문제마다 <b>${tl}초</b>`:"";
  $("#stage").innerHTML=`<article class="card">
    <p class="kind">오늘의 도전 · ${md(today())}</p>
    <h2>${subjTitle(c)} 퀴즈 ${n}문제</h2>
    <p class="t-help">하루에 한 번만 도전할 수 있어요. 시작하면 끝까지 풀어야 해요.</p>
    <ul class="rules">${tline?`<li>${tline} 안에 골라야 해요. 시간이 지나면 틀린 것으로 쳐요.</li>`:""}${(()=>{const r=reviewQs(n).length;return r?`<li class="review-rule">🔁 예전에 틀린 문제 <b>${r}문제</b>가 맨 앞에 나와요. 이번에 맞히면 다음부터는 안 나와요.</li>`:""})()}<li>맞힌 문제마다 <b>${fmt(CFG.coinPer)}코인</b></li>${tl&&+CFG.fastBonus?`<li>${+CFG.fastSec||5}초 안에 맞히면 번개 보너스 <b>+${fmt(CFG.fastBonus)}코인</b></li>`:""}<li>모두 맞히면 보너스 <b>${fmt(CFG.bonus)}코인</b></li>${passPct()?`<li class="pass-rule"><b>기준 점수 ${passPct()}점</b>: ${takeN()}문제 중 <b>${passNeed(takeN())}문제 이상</b> 맞혀야 코인을 받아요. 기준 점수보다 낮으면 이번에는 코인과 달리기 티켓이 없어요.</li>`:""}<li>받은 코인은 지갑에 들어가요. 저금하거나 주식을 사거나 상점에서 쓸 수 있어요.</li></ul>
    <p class="msg" id="startMsg" role="status"></p>
    <div class="actions"><button type="button" class="primary" id="goBtn" ${n?"":"disabled"}>도전 시작</button></div>
  </article>`;
  $("#goBtn").onclick=()=>{
    const pk=pickChallenge(),qs=[...pk.rv,...pk.main].map(q=>withVar(q,pickVar(q)));
    const qz={date:today(),state:"시작",qids:qs.map(q=>q.id),rv:pk.rv.length,shown:qs.map(q=>q.fixed?[...q.opts]:shuffle(q.opts)),vi:qs.map(q=>q.vi||0),picks:[]};
    act($("#goBtn"),$("#startMsg"),async()=>{
      const cur=(await R(`students/${KEY}/quiz`).once("value")).val()||{};
      if(cur.date===today())throw new Error("오늘의 도전은 이미 시작했어요.");
      await upd({quiz:qz});ME.quiz=qz;
    }).then(ok=>{if(ok){resumeChallenge(qz);renderNotes()}else setTimeout(renderQuizTab,1200)});
  };
}
function renderDoneOnly(qz){
  $("#stage").innerHTML=`<article class="card">
    <p class="kind">오늘의 도전 · ${md(today())}</p>
    <h2>오늘 도전은 끝났어요</h2>
    <p class="t-help">${qz.total?(qz.below?`${qz.total}문제 중 ${qz.right}문제를 맞혔어요. 기준 점수 ${qz.below}점보다 낮아서 코인과 달리기 티켓은 없었어요. `:`${qz.total}문제 중 ${qz.right}문제를 맞혀서 ${fmt(qz.coins)}코인을 받았어요. `):""}내일 또 도전할 수 있어요. 그동안 오답 노트로 연습해 보세요.</p>
  </article>`;
}
function resumeChallenge(qz){
  const picks=qz.picks?Object.values(qz.picks):[];
  const qs=qz.qids.map((id,i)=>BY_ID[id]?{...withVar(BY_ID[id],(qz.vi&&+qz.vi[i])||0),shown:qz.shown[i]}:null).filter(Boolean);
  const msv=qz.ms?Object.values(qz.ms):[];
  Q={mode:"challenge",qz,qs,picks,ms:qz.ms?{...qz.ms}:{},i:Math.min(picks.length,qs.length),res:picks.slice(0,qs.length).map((p,i)=>({q:qs[i],picked:p,ok:p===qs[i].ans})),locked:false,finished:false};
  if(Q.i>=Q.qs.length){finishChallenge();return}
  renderQ();
}
function startPractice(list){
  Q={mode:"practice",qs:shuffle(list).map(q=>{const x=withVar(BY_ID[q.id]||q,pickVar(q));return {...x,shown:x.fixed?[...x.opts]:shuffle(x.opts)}}),i:0,ms:{},res:[],locked:false,finished:false};
  if(current!=="quiz"){location.hash="quiz";return}
  renderQ();renderNotes();
}
const boxes=w=>`<span class="boxes">${[...w].map(c=>c===" "?`<span class="box sp"></span>`:`<span class="box">${esc(c)}</span>`).join("")}</span>`;
const CIRCLE=`<svg class="mark" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" vector-effect="non-scaling-stroke" d="M52 5 C82 4 98 24 96 50 C94 80 72 97 46 95 C18 93 2 73 5 46 C8 22 28 7 60 8"/></svg>`;
const SLASH=`<svg class="mark" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" vector-effect="non-scaling-stroke" d="M12 88 L88 12"/></svg>`;
function qText(q,filled){
  if(q.sent){const blank=filled?`<span class="blank filled">${esc(q.ans)}</span>`:`<span class="blank">?</span>`;return esc(q.sent).replace("___",blank)}
  if(q.mean) return `<span class="mean">‘${esc(q.mean)}’</span>${esc(q.prompt)}`;
  if(q.situ) return `<span class="situ">${esc(q.situ)}</span>${esc(q.prompt)}`;
  return esc(q.prompt);
}
function renderQ(){
  const q=Q.qs[Q.i];Q.locked=false;
  const lab=Q.mode==="challenge"?"오늘의 도전":"연습 · 코인 없음";
  $("#stage").innerHTML=`<article class="card">
    <div class="meta"><span class="prog">${Q.i+1} / ${Q.qs.length}</span>
      <span class="tag">${lab}</span>${Q.mode==="challenge"&&Q.qz&&Q.i<(+Q.qz.rv||0)?`<span class="tag review">🔁 다시 도전</span>`:""}
      <span class="tag">${qTag(q)}</span>
      <div class="bar"><i style="width:${(Q.i/Q.qs.length)*100}%"></i></div></div>
    ${limitSec()?`<div class="tbar" id="tbar" role="timer" aria-label="남은 시간"><span class="tlbl" aria-hidden="true">⏱</span><span class="track"><i></i></span><span class="sec">${limitSec()}초</span></div>`:""}
    <p class="kind">${q.kind}</p>
    <p class="q" id="qText">${qText(q,false)}</p>
    <div class="opts${q.long?" long":""}">${q.shown.map((o,k)=>`<button type="button" class="opt" id="opt-${k}" data-k="${k}"><span class="key">${k+1}번</span>${q.long?`<span class="otxt">${esc(o)}</span>`:boxes(o)}</button>`).join("")}</div>
    <div class="feedback" id="fb" hidden></div>
  </article>`;
  document.querySelectorAll(".opt").forEach(b=>b.addEventListener("click",()=>choose(+b.dataset.k)));
  startTimer();
}
const YES=["딩동댕!","정답이에요!","잘했어요!","완벽해요!"],NO=["아깝다!","다시 한번 볼까요?","헷갈렸구나!"];
function choose(k){
  if(!Q||Q.locked||Q.finished)return;Q.locked=true;stopTimer();
  const q=Q.qs[Q.i],late=k<0,picked=late?TIMEOUT:q.shown[k],ok=!late&&picked===q.ans;
  const ms=Math.max(0,Date.now()-(Q.tStart||Date.now())),fastOn=Q.mode==="challenge"&&Q.limit&&+CFG.fastBonus>0,fast=ok&&fastOn&&ms<=(+CFG.fastSec||5)*1000;
  Q.ms[Q.i]=ms;
  Q.res.push({q,picked,ok});saveHist(q,ok);
  if(Q.mode==="challenge"){Q.picks.push(picked);R(`students/${KEY}/quiz/picks/${Q.picks.length-1}`).set(picked).catch(()=>{});R(`students/${KEY}/quiz/ms/${Q.i}`).set(ms).catch(()=>{})}
  const tb=$("#tbar");if(tb&&!late)tb.classList.add("stopped");
  if(ok)delete wrongNote[q.id];else wrongNote[q.id]=(wrongNote[q.id]||0)+1;
  store.set("mc100-wrong",wrongNote);
  document.querySelectorAll(".opt").forEach(b=>{
    b.disabled=true;const o=q.shown[+b.dataset.k];
    if(o===q.ans){b.classList.add("right");b.insertAdjacentHTML("beforeend",CIRCLE)}
    else if(+b.dataset.k===k){b.classList.add("wrong");b.insertAdjacentHTML("beforeend",SLASH)}
  });
  if(q.sent)$("#qText").innerHTML=qText(q,true);
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const last=Q.i===Q.qs.length-1;
  const fb=$("#fb");fb.hidden=false;
  const gain=Q.mode==="challenge"&&ok?` +${fmt(CFG.coinPer)}코인${fast?` · 번개 +${fmt(CFG.fastBonus)}`:""}`:"";
  fb.innerHTML=`<p class="verdict ${ok?"":"no"}">${ok?pick(YES)+gain:(late?"시간이 다 됐어요!":pick(NO))+(q.long?` 정답은 ${q.shown.indexOf(q.ans)+1}번이에요.`:` 정답은 ‘${esc(q.ans)}’`)}</p>
    <p class="why">${q.e}</p>
    <div class="next-row"><button type="button" class="primary" id="nextBtn">${last?"채점 결과 보기":"다음 문제 →"}</button></div>`;
  $("#nextBtn").addEventListener("click",next);$("#nextBtn").focus({preventScroll:true});
}
function next(){
  if(!Q||!Q.locked)return;
  if(Q.i<Q.qs.length-1){Q.i++;renderQ();$("#stage").scrollIntoView({block:"nearest"})}
  else if(Q.mode==="challenge")finishChallenge();
  else{Q.finished=true;renderEnd();renderNotes()}
}
function finishChallenge(){
  const right=Q.res.filter(r=>r.ok).length,total=Q.res.length;
  $("#stage").innerHTML=`<article class="card"><p class="kind">채점하는 중</p><h2>코인을 지갑에 넣고 있어요…</h2><p class="msg" id="doneMsg" role="status"></p><div class="actions"><button type="button" class="primary" id="doneBtn" hidden>다시 보내기</button></div></article>`;
  const send=()=>act(null,$("#doneMsg"),async()=>{
    const cur=(await R("students/"+KEY).once("value")).val()||{};
    const qz=cur.quiz||{};
    if(qz.state==="완료"){Q.coins=qz.coins||0;Q.below=qz.below||0;return}
    const msAll={...(qz.ms||{}),...(Q.ms||{})},fs=(+CFG.fastSec||5)*1000;
    const fast=+CFG.fastBonus>0?Q.res.filter((r,i)=>r.ok&&baseSec(r.q)>0&&msAll[i]!=null&&+msAll[i]<=fs).length:0;
    const pp=passPct(),score=total?Math.round(right/total*100):0,below=pp>0&&score<pp;
    const coins=below?0:right*(+CFG.coinPer||0)+(right===total&&total>0?(+CFG.bonus||0):0)+fast*(+CFG.fastBonus||0);
    await upd({wallet:r2((+cur.wallet||0)+coins),qCount:(+cur.qCount||0)+1,qRight:(+cur.qRight||0)+right,
      quiz:{date:qz.date||today(),state:"완료",right,total,coins,fast,...(below?{below:pp}:{})}});
    if(coins>0)await log(`오늘의 퀴즈 (${total}문제 중 ${right}문제)`,coins);
    Q.coins=coins;Q.below=below?pp:0;
  }).then(ok=>{if(ok){Q.finished=true;renderEnd();renderNotes()}else if($("#doneBtn")){$("#doneBtn").hidden=false}});
  $("#doneBtn").onclick=send;send();
}
function renderEnd(){
  const total=Q.res.length,right=Q.res.filter(r=>r.ok).length,score=total?Math.round(right/total*100):0;
  const wrong=Q.res.filter(r=>!r.ok),ch=Q.mode==="challenge";
  const mv=Object.values(Q.ms||{}).map(Number).filter(x=>x>0),avg=mv.length?mv.reduce((a,b)=>a+b,0)/mv.length/1000:0,lateN=Q.res.filter(r=>r.picked===TIMEOUT).length;
  const list=wrong.length?`<ul class="review">${wrong.map(({q,picked})=>`<li>
      <span class="tag" style="align-self:flex-start">${qTag(q)}</span>
      <p class="rq">${q.sent?qText(q,true):q.type==="hs"?`${esc(q.prompt)} → <span class="blank filled">${esc(q.ans)}</span>`:q.situ?`${esc(q.situ)} → <span class="blank filled">${esc(q.ans)}</span>`:(q.mean?`‘${esc(q.mean)}’ → <span class="blank filled">${esc(q.ans)}</span>`:`바른 말: <span class="blank filled">${esc(q.ans)}</span>`)}</p>
      <p class="rmine">${picked===TIMEOUT?"시간이 다 돼서 못 골랐어요":`내가 고른 답: <s>${esc(picked)}</s>`}</p>
      <p class="rwhy">${q.e}</p></li>`).join("")}</ul>`:`<p class="allright">하나도 안 틀렸어요! ${(()=>{const t=new Set(Q.res.map(r=>r.q.type==="hs"?"hs":r.q.type==="sd"?"sd":"sp"));return t.size>1?(t.has("hs")?"척척":"우리말"):SUBJ_LABEL[[...t][0]]||"맞춤법"})()} 박사네요.</p>`;
  $("#stage").innerHTML=`<article class="card">
    <p class="kind">${ch?`오늘의 도전 결과 · ${md(today())}`:"연습 결과 · 코인 없음"}</p>
    <div class="score"><div class="score-num">${score}점${score>=80?CIRCLE.replace('class="mark"','class=""'):""}</div>
      <div class="score-txt"><strong>${total}문제 중 ${right}문제 맞혔어요</strong>
      ${avg?`<span class="empty">한 문제 평균 ${avg.toFixed(1)}초${lateN?` · 시간 초과 ${lateN}문제`:""}</span>`:""}
      ${ch?`${Q.below?`<p class="earned below">기준 점수 ${Q.below}점보다 낮아서 이번에는 코인과 달리기 티켓이 없어요</p>`:`<p class="earned">+${fmt(Q.coins||0)}코인을 지갑에 넣었어요</p>`}<span class="empty">내일 또 도전할 수 있어요.</span>${typeof runLeft==="function"&&runLeft()>0?`<p class="run-ticket">🎫 달리기 티켓 ${runLeft()}장을 받았어요! <a href="#run">달리러 가기 →</a></p>`:""}`:""}</div></div>
    ${wrong.length?`<p class="kind">다시 보기</p>`:""}
    ${list}
    <div class="actions">
      ${wrong.length?`<button type="button" class="primary" id="retryBtn">틀린 문제 연습하기 (코인 없음)</button>`:""}
      ${ch?`<button type="button" class="secondary" id="toBank">지갑·은행 가기</button>`:`<button type="button" class="secondary" id="backToday">오늘의 퀴즈로 돌아가기</button>`}
    </div></article>`;
  if(wrong.length)$("#retryBtn").onclick=()=>startPractice(wrong.map(r=>r.q));
  if($("#toBank"))$("#toBank").onclick=()=>{Q=null;location.hash="bank"};
  if($("#backToday"))$("#backToday").onclick=()=>{Q=null;renderQuizTab()};
}
document.addEventListener("keydown",e=>{
  if(current!=="quiz"||!Q||Q.finished||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  if(!Q.locked&&/^[1-9]$/.test(e.key)&&+e.key<=Q.qs[Q.i].shown.length){choose(+e.key-1)}
  else if(Q.locked&&(e.key==="Enter"||e.key==="ArrowRight")&&e.target.id!=="nextBtn"){e.preventDefault();next()}
});

/* ---------- 지갑·은행 ---------- */
let bankMsg="";
function renderBank(){
  const rate=+CFG.rate||0,bi=bankInfo(ME),ex=r2(1300/7*rate/100);
  $("#view-bank").innerHTML=`<article class="card">
    <h2>지갑과 은행</h2>
    <div class="acct three">
      <div class="acct-box"><span class="lbl">지갑</span><b>${fmt(ME.wallet)}</b><small>바로 쓸 수 있는 코인</small></div>
      <div class="acct-box"><span class="lbl">은행 저금</span><b>${fmt(ME.bank)}</b><small>금리: 1주일에 ${fmt(rate)}%</small></div>
      <div class="acct-box next"><span class="lbl">다음 이자</span>${bi?`<b>+${fmt(bi.expect)}</b><small><strong>${md(bi.next)} 월요일</strong> (${bi.left<=0?"오늘":bi.left+"일 뒤"}) 예상</small><small>이번 주 평균 잔액 ${fmt(bi.avg)}코인 × ${fmt(rate)}%</small><small>지금 잔액 그대로 두었을 때예요. 넣고 빼면 바뀌어요.</small>`:`<b>-</b><small>매주 월요일이 이자 날이에요. 저금하면 넣은 날부터 이자가 쌓여요.</small>`}</div>
    </div>
    <div class="field">
      <label class="label" for="bankAmt">옮길 코인</label>
      <div class="amt-row">
        <input class="num-in" type="number" id="bankAmt" min="1" step="1" inputmode="numeric" placeholder="코인">
        <button type="button" class="ghost" data-fill="10">10</button>
        <button type="button" class="ghost" data-fill="50">50</button>
        <button type="button" class="ghost" data-fill="100">100</button>
        <button type="button" class="ghost" data-fill="wallet">지갑 전부</button>
        <button type="button" class="ghost" data-fill="bank">저금 전부</button>
      </div>
      <div class="actions">
        <button type="button" class="primary" id="depBtn">저금하기</button>
        <button type="button" class="secondary" id="wdBtn">찾기</button>
      </div>
      <p class="msg" id="bankMsg" role="status">${esc(bankMsg)}</p>
    </div>
    <p class="t-help">한국은행 기준금리를 우리 반에서는 1주일 이율로 써요. 우리 반 은행은 <b>매주 월요일</b>에 이자를 줘요. 이자는 맡긴 날수만큼 계산해서, 지난 7일 동안의 평균 잔액 × 금리만큼 붙고, 이자에도 다시 이자가 붙어요. 예를 들어 월요일에 100코인을 넣고 화요일에 100코인을 더 넣으면, 다음 월요일에는 (100코인 × 7일 + 100코인 × 6일) ÷ 7 = 평균 185.71코인에 대한 이자 ${fmt(ex)}코인이 붙어요. 중간에 모두 찾아도 그때까지 맡긴 날수만큼의 이자는 월요일에 들어와요. 금리는 선생님이 정해요.</p>
  </article>
  <article class="card">
    <h3>최근 기록</h3>
    ${LOGS.length?`<ul class="log">${LOGS.map(l=>`<li><span>${esc(l.text)}<span class="when">${whenKST(l.t)}</span></span><span class="amt ${l.amount>=0?"up":"down"}">${l.amount>=0?"+":""}${fmt(l.amount)}</span></li>`).join("")}</ul>`:`<p class="empty">아직 기록이 없어요. 오늘의 퀴즈를 풀면 첫 코인이 들어와요.</p>`}
  </article>`;
  bankMsg="";
  const amtIn=$("#bankAmt");
  document.querySelectorAll("[data-fill]").forEach(x=>x.onclick=()=>{const f=x.dataset.fill;amtIn.value=f==="wallet"?r2(ME.wallet):f==="bank"?r2(ME.bank):f});
  const amt=()=>r2(parseFloat(amtIn.value));
  const m=$("#bankMsg");
  $("#depBtn").onclick=()=>{const a=amt();if(!(a>0))return m.textContent="옮길 코인을 적어 주세요.";
    act($("#depBtn"),m,async()=>{
      const ok=await bankTx((cur,st,t)=>{const w=+cur.wallet||0;if(a>w+1e-9)return `지갑에 ${fmt(w)}코인밖에 없어요.`;
        return {wallet:r2(w-a),bank:r2(st.bank+a),lastPaid:st.lastPaid||monOf(t),accr:st.accr,accrAt:st.accrAt||t}});
      if(!ok)throw new Error("저금하지 못했어요. 다시 해 보세요.");
      await log("은행에 저금",-a);bankMsg=`${fmt(a)}코인을 저금했어요.`;
    }).then(ok=>ok&&renderBank())};
  $("#wdBtn").onclick=()=>{const a=amt();if(!(a>0))return m.textContent="찾을 코인을 적어 주세요.";
    act($("#wdBtn"),m,async()=>{
      const ok=await bankTx((cur,st)=>{if(a>st.bank+1e-9)return `저금한 코인은 ${fmt(st.bank)}코인이에요.`;
        return {bank:r2(st.bank-a),wallet:r2((+cur.wallet||0)+a),lastPaid:st.lastPaid,accr:st.accr,accrAt:st.accrAt}});
      if(!ok)throw new Error("찾지 못했어요. 다시 해 보세요.");
      await log("은행에서 찾기",a);bankMsg=`${fmt(a)}코인을 지갑으로 옮겼어요.`;
    }).then(ok=>ok&&renderBank())};
}

/* ---------- 주식 ---------- */
let stockFilter="KOSPI",openCode=null,tradeMsg="";
function renderStock(){
  const mine=(ME&&ME.stocks)||{};
  const holds=Object.entries(mine).filter(([,h])=>h.qty>1e-6);
  const val=valueOf(ME),cost=holds.reduce((s,[,h])=>s+(+h.cost||0),0),pl=val-cost;
  const list=stockFilter==="MINE"?STOCKS.filter(s=>(mine[sk(s[0])]?.qty||0)>1e-6):STOCKS.filter(s=>s[2]===stockFilter);
  const plTxt=cost?`${pl>=0?"+":""}${fmt(pl)}코인 (${pl>=0?"+":""}${(pl/cost*100).toFixed(1)}%)`:"아직 산 주식이 없어요";
  $("#view-stock").innerHTML=`<article class="card">
    ${ME?`<div class="mkt-sum">
      <div><span class="lbl">내 주식 평가액</span><br><b class="big">${fmt(val)}</b> 코인 <span class="${cost?(pl>=0?"up":"down"):"empty"}">${plTxt}</span></div>
      <span class="lbl">지갑 ${fmt(ME.wallet)}코인</span>
    </div>`:`<h2>주식 시세</h2>`}
    <p class="mkt-note">시세: ${esc(MARKET.label||"정보 없음")} (평일 장중 10분마다 바뀌어요, 약 20분 지연) · 1코인 = 1,000원 · 소수점 단위로 살 수 있어요. 빨간색은 오름, 파란색은 내림이에요.</p>
    <div class="seg" role="tablist" aria-label="시장">
      ${[["KOSPI","코스피 10"],["KOSDAQ","코스닥 10"]].concat(ME?[["MINE","내 주식"]]:[]).map(([k,l])=>`<label><input type="radio" name="mkt" id="mkt-${k}" value="${k}" ${stockFilter===k?"checked":""}>${l}</label>`).join("")}
    </div>
    <ul class="stocks">${list.length?list.map(rowHtml).join(""):`<li class="empty" style="padding:12px 4px">아직 가진 주식이 없어요. 코스피나 코스닥에서 종목을 눌러 사 보세요.</li>`}</ul>
  </article>`;
  document.querySelectorAll("input[name=mkt]").forEach(r=>r.onchange=()=>{stockFilter=r.value;openCode=null;renderStock()});
  if(ME)document.querySelectorAll(".sbtn").forEach(b=>b.onclick=()=>{openCode=openCode===b.dataset.code?null:b.dataset.code;tradeMsg="";renderStock()});
  if(ME&&openCode&&$("#tradeAmt"))bindTrade(openCode);
}
function rowHtml(s){
  const [c,name,mkt,sector]=s,p=priceOf(c),pv=prevOf(c),ch=pv?(p-pv)/pv*100:0,h=ME&&ME.stocks&&ME.stocks[sk(c)];
  const cls=ch>0.0001?"up":ch<-0.0001?"down":"";
  const arrow=cls==="up"?"▲":cls==="down"?"▼":"–";
  return `<li class="srow ${openCode===c?"open":""}">
    <button type="button" class="sbtn" data-code="${c}" aria-expanded="${openCode===c}">
      <span class="sname"><b>${esc(name)}${h&&h.qty>1e-6?`<span class="mine">보유</span>`:""}</b><small>${mkt==="KOSPI"?"코스피":"코스닥"} · ${esc(sector)}</small></span>
      <span class="sprice"><b>${p?p.toLocaleString("ko-KR")+"원":"-"}</b><small class="${cls}">${arrow} ${Math.abs(ch).toFixed(2)}%</small></span>
    </button>
    ${openCode===c&&ME?tradeHtml(c):""}
  </li>`;
}
/* ---------- 주식 수수료 · 반 기금 ----------
   사고팔 때 거래 금액의 feeRate%(최소 feeMin코인). 산 날부터 shortDays일 안에 팔면 shortRate%를 더 내요.
   낸 수수료는 학생 기록 fee에 쌓이고, 반 기금 = 모든 학생 fee 합 + fund/carry(삭제된 학생 몫) - fund/used 합. */
const clampN=(v,a,b)=>Math.min(b,Math.max(a,+v||0));
const feeCfg=()=>({rate:clampN(CFG.feeRate,0,10),min:clampN(CFG.feeMin,0,1e6),days:Math.round(clampN(CFG.shortDays,0,30)),srate:clampN(CFG.shortRate,0,10)});
const feeOn=()=>{const f=feeCfg();return f.rate>0||(f.srate>0&&f.days>0)};
const daysSince=ds=>ds?Math.round((Date.parse(today())-Date.parse(ds))/864e5):99;
function tradeFee(amount,kind,h){
  const f=feeCfg(),a=+amount||0;if(!(a>0))return {fee:0,short:false,held:0};
  let fee=f.rate>0?Math.max(a*f.rate/100,f.min):0;
  const held=h&&h.t?daysSince(h.t):99,short=kind==="sell"&&f.srate>0&&f.days>0&&held<f.days;
  if(short)fee+=a*f.srate/100;
  return {fee:r2(Math.min(a,fee)),short,held};
}
function feeRuleText(){
  const f=feeCfg(),out=[];
  if(f.rate>0)out.push(`사고팔 때마다 ${fmt(f.rate)}%${f.min>0?` (최소 ${fmt(f.min)}코인)`:""}`);
  if(f.srate>0&&f.days>0)out.push(`산 날부터 ${f.days}일 안에 팔면 ${fmt(f.srate)}% 더`);
  return out.join(" · ");
}
function tradeCount(s,fee){const wk=weekOf(today()),t=(s&&s.tr&&s.tr.w===wk)?s.tr:{w:wk,n:0,f:0};return {w:wk,n:(+t.n||0)+1,f:r2((+t.f||0)+fee)}}
function fundInfo(){
  const studs=Object.values(STUDENTS||{}),wk=weekOf(today());
  const fees=r2(studs.reduce((t,s)=>t+(+(s&&s.fee)||0),0)),carry=r2(+FUND.carry||0);
  const used=Object.entries(FUND.used||{}).map(([id,u])=>({id,...u})).filter(u=>u&&u.t).sort((a,b)=>b.t-a.t);
  const usedSum=r2(used.reduce((t,u)=>t+(+u.amount||0),0));
  const week=r2(studs.reduce((t,s)=>t+(s&&s.tr&&s.tr.w===wk?+s.tr.f||0:0),0));
  return {balance:r2(fees+carry-usedSum),fees:r2(fees+carry),used,usedSum,week};
}
function fundCardHtml(){
  const fi=fundInfo();if(!feeOn()&&!fi.fees&&!fi.used.length)return "";
  return `<article class="card fund">
    <div class="t-head"><h3>우리 반 기금</h3><b class="fund-n">${fmt(fi.balance)}코인</b></div>
    <p class="t-help">친구들이 주식을 사고팔 때 낸 수수료가 모인 돈이에요. 어디에 쓸지는 선생님과 함께 정해요.${feeOn()?` 수수료: ${esc(feeRuleText())}.`:""}</p>
    ${fi.used.length?`<ul class="log">${fi.used.slice(0,5).map(u=>`<li><span>${esc(u.memo||"기금 사용")}<span class="when">${whenKST(u.t)}</span></span><span class="amt down">-${fmt(u.amount)}</span></li>`).join("")}</ul>`:""}
  </article>`;
}
function tradeHtml(c){
  const cp=coinPrice(c),h=(ME.stocks||{})[sk(c)]||{qty:0,cost:0},v=h.qty*cp,pl=v-h.cost;
  return `<div class="trade">
    <p class="tline">1주 = <b>${fmt(cp)}</b>코인${h.qty>1e-6?` · 가진 주식 ${fmtQ(h.qty)}주 (지금 ${fmt(v)}코인, <span class="${pl>=0?"up":"down"}">${pl>=0?"+":""}${fmt(pl)}</span>)`:""}</p>
    <div class="amt-row">
      <input class="num-in" type="number" id="tradeAmt" min="1" step="1" inputmode="numeric" placeholder="코인">
      <span class="lbl">코인어치</span>
      <button type="button" class="ghost" data-tfill="10">10</button>
      <button type="button" class="ghost" data-tfill="50">50</button>
      <button type="button" class="ghost" data-tfill="wallet">지갑 전부</button>
    </div>
    ${feeOn()?`<p class="fee-rule">수수료: ${esc(feeRuleText())}. 낸 수수료는 우리 반 기금으로 모여요.</p><p class="fee-line" id="feeLine" aria-live="polite"></p>`:""}
    <div class="actions">
      <button type="button" class="primary" id="buyBtn" ${cp?"":"disabled"}>사기</button>
      <button type="button" class="secondary" id="sellBtn" ${h.qty>1e-6?"":"disabled"}>팔기</button>
      <button type="button" class="ghost" id="sellAllBtn" ${h.qty>1e-6?"":"disabled"}>전부 팔기</button>
    </div>
    <p class="msg" id="tradeMsg" role="status">${esc(tradeMsg)}</p>
  </div>`;
}
function bindTrade(c){
  const inp=$("#tradeAmt"),m=$("#tradeMsg"),name=STOCKS.find(s=>s[0]===c)[1],k=sk(c);
  const maxBuy=()=>{const w=+ME.wallet||0,f=feeCfg();if(!(f.rate>0))return Math.floor(w*100)/100;return Math.max(0,Math.floor(Math.min(w/(1+f.rate/100),w-f.min)*100)/100)};
  const preview=()=>{const el=$("#feeLine");if(!el)return;const a=r2(parseFloat(inp.value)),h=(ME.stocks||{})[k],cp=coinPrice(c);
    if(!(a>0)){el.textContent="";return}
    const b=tradeFee(a,"buy",h),lines=[`사면: ${fmt(a)}코인어치 + 수수료 ${fmt(b.fee)}코인 = ${fmt(r2(a+b.fee))}코인이 빠져요.`];
    if(h&&h.qty>1e-6){const sa=Math.min(a,r2(h.qty*cp)),sf=tradeFee(sa,"sell",h);lines.push(`팔면: ${fmt(sa)}코인 - 수수료 ${fmt(sf.fee)}코인 = ${fmt(r2(sa-sf.fee))}코인을 받아요.${sf.short?` (${sf.held?`산 지 ${sf.held}일 된`:"오늘 산"} 주식이라 단기 매매 수수료가 붙어요)`:""}`)}
    el.innerHTML=lines.map(t=>`<span>${esc(t)}</span>`).join("")};
  inp.oninput=preview;
  document.querySelectorAll("[data-tfill]").forEach(x=>x.onclick=()=>{inp.value=x.dataset.tfill==="wallet"?maxBuy():x.dataset.tfill;preview()});
  const done=ok=>{if(ok)renderStock()};
  $("#buyBtn").onclick=()=>{const a=r2(parseFloat(inp.value)),cp=coinPrice(c);if(!(a>0))return m.textContent="살 만큼의 코인을 적어 주세요.";
    act($("#buyBtn"),m,async()=>{
      const {fee}=tradeFee(a,"buy");
      if(a+fee>(+ME.wallet||0)+1e-9)throw new Error(fee?`수수료 ${fmt(fee)}코인까지 ${fmt(r2(a+fee))}코인이 필요해요. 지갑에는 ${fmt(ME.wallet)}코인이 있어요.`:`지갑에 ${fmt(ME.wallet)}코인밖에 없어요.`);
      const qty=Math.round(a/cp*1e6)/1e6,h=(ME.stocks||{})[k]||{qty:0,cost:0};
      await upd({wallet:r2(ME.wallet-a-fee),[`stocks/${k}`]:{qty:Math.round((h.qty+qty)*1e6)/1e6,cost:r2(h.cost+a),t:today()},...(fee?{fee:r2((+ME.fee||0)+fee)}:{}),tr:tradeCount(ME,fee)});
      await log(`${name} ${fmtQ(qty)}주 사기`,-a);if(fee)await log(`주식 수수료 (${name} 사기)`,-fee);
      tradeMsg=`${name} ${fmtQ(qty)}주를 ${fmt(a)}코인에 샀어요.${fee?` 수수료 ${fmt(fee)}코인은 반 기금으로 갔어요.`:""}`;
    }).then(done)};
  const sell=qty=>act(null,m,async()=>{
    const h=(ME.stocks||{})[k],cp=coinPrice(c);if(!h||h.qty<=1e-6)throw new Error("가진 주식이 없어요.");
    qty=Math.min(qty,h.qty);
    const money=r2(qty*cp),costPart=r2(h.cost*qty/h.qty),left=Math.round((h.qty-qty)*1e6)/1e6,{fee,short}=tradeFee(money,"sell",h);
    await upd({wallet:r2((+ME.wallet||0)+money-fee),[`stocks/${k}`]:left>1e-6?{qty:left,cost:r2(h.cost-costPart),...(h.t?{t:h.t}:{})}:null,...(fee?{fee:r2((+ME.fee||0)+fee)}:{}),tr:tradeCount(ME,fee)});
    await log(`${name} ${fmtQ(qty)}주 팔기`,money);if(fee)await log(`주식 수수료 (${name} 팔기${short?", 단기 매매":""})`,-fee);
    tradeMsg=`${name} ${fmtQ(qty)}주를 팔아서 ${fmt(money)}코인을 받았어요.${fee?` 수수료 ${fmt(fee)}코인${short?"(단기 매매 포함)":""}을 빼고 ${fmt(r2(money-fee))}코인이 지갑에 들어갔어요.`:""}`;
  }).then(done);
  $("#sellBtn").onclick=()=>{const a=r2(parseFloat(inp.value)),cp=coinPrice(c),h=(ME.stocks||{})[k];if(!(a>0))return m.textContent="팔 만큼의 코인을 적어 주세요.";
    if(!h)return;if(a>h.qty*cp+0.01)return m.textContent=`가진 주식은 지금 ${fmt(h.qty*cp)}코인어치예요.`;sell(a/cp)};
  $("#sellAllBtn").onclick=()=>{const h=(ME.stocks||{})[k];if(h)sell(h.qty)};
}

/* ---------- 상점 ---------- */
let confirmId=null,shopMsg="";
function renderShop(){
  const items=shopList();
  $("#view-shop").innerHTML=`<article class="card">
    <div class="mkt-sum"><h2>상점</h2><span class="lbl">지갑 <b style="color:var(--coin)">${fmt(ME.wallet)}</b>코인</span></div>
    ${items.length?`<ul class="shop">${items.map(it=>{
      const p=it.price,lack=(+ME.wallet||0)+1e-9<p;
      return `<li class="item"><span class="iname">${esc(it.name)}</span><span class="idesc">${esc(it.desc||"")}</span><span class="iprice">${fmt(p)}코인</span>
        ${confirmId===it.id?`<div class="confirm"><span>지갑 ${fmt(ME.wallet)} → ${fmt(ME.wallet-p)}코인이 돼요.</span><div class="actions"><button type="button" class="primary" data-yes="${esc(it.id)}">살게요</button><button type="button" class="ghost" data-no="1">취소</button></div></div>`
        :`<button type="button" class="primary" data-buy="${esc(it.id)}" ${lack?"disabled":""}>${lack?`${fmt(p-ME.wallet)}코인이 모자라요`:"사기"}</button>`}
      </li>`}).join("")}</ul>`:`<p class="empty">지금은 파는 물건이 없어요.</p>`}
    <p class="msg" id="shopMsg" role="status">${esc(shopMsg)}</p>
  </article>
  <article class="card">
    <h3>내 구매 확인증</h3>
    <p class="t-help">산 물건은 선생님께 확인 코드를 보여 주고 받아요. 선생님이 건네주면 '받았어요'로 바뀌고 마이페이지 '내 가방'에 들어가요.</p>
    ${BUYS.length?`<ul class="receipts">${BUYS.map(r=>`<li class="${r.used?"used":""}" data-rid="${esc(r.id||"")}">
      <span class="rinfo"><b>${esc(r.name)}</b><small>${whenKST(r.t)} · ${fmt(r.price)}코인</small></span>
      <span class="rcode" aria-label="확인 코드">${esc(r.code)}</span>
      <span class="donetag">${r.used?"받았어요 ✓":"선생님 확인 전"}</span>
    </li>`).join("")}</ul>`:`<p class="empty">아직 산 물건이 없어요.</p>`}
  </article>`;
  shopMsg="";
  enhanceShop();
  document.querySelectorAll("[data-buy]").forEach(b=>b.onclick=()=>{confirmId=b.dataset.buy;renderShop()});
  document.querySelectorAll("[data-no]").forEach(b=>b.onclick=()=>{confirmId=null;renderShop()});
  document.querySelectorAll("[data-yes]").forEach(b=>b.onclick=()=>{
    const it=shopList().find(x=>x.id===b.dataset.yes);
    act(b,$("#shopMsg"),async()=>{
      if(!it)throw new Error("지금은 팔지 않는 물건이에요.");
      if((+ME.wallet||0)+1e-9<it.price)throw new Error("코인이 모자라요.");
      const AZ="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let code="";for(let i=0;i<4;i++)code+=AZ[Math.floor(Math.random()*AZ.length)];
      await upd({wallet:r2(ME.wallet-it.price)});
      await R("purchases/"+KEY).push({t:SV.TIMESTAMP,name:it.name,price:it.price,code,used:false,...(isLotto(it)?{kind:"lotto"}:{})});
      await log(`상점: ${it.name}`,-it.price);
      shopMsg=isLotto(it)?`${it.name}을(를) 샀어요. 아래 '내 구매 확인증'에서 긁어 보세요.`:`${it.name}을(를) 샀어요. 확인 코드 ${code}를 선생님께 보여 주세요.`;
    }).then(ok=>{confirmId=null;if(ok)renderShop()});
  });
}

/* ---------- 우리 반 ---------- */
function boardData(){
  const list=Object.entries(STUDENTS||{}).map(([k,s])=>({k,name:CFG.boardName==="번호"?`${s.num}번`:String(s.name||""),total:r2((+s.wallet||0)+(+s.bank||0)+valueOf(s)),bank:r2(+s.bank||0),quiz:+s.qCount||0}));
  return {list,classTotal:r2(list.reduce((t,x)=>t+x.total,0)),classBank:r2(list.reduce((t,x)=>t+x.bank,0))};
}
function renderClass(){
  const b=boardData(),mode=CFG.board||"상위5",lim=mode==="상위5"?5:mode==="상위10"?10:999;
  const rows=(arr,val,unit)=>arr&&arr.length?`<ol class="rank">${arr.map((x,i)=>`<li><span class="rk">${i+1}</span><span class="rn">${avatarSvg(avOf(STUDENTS[x.k]||{}),28,x.name)}${esc(x.name)}</span><span class="rv">${val(x)}${unit}</span></li>`).join("")}</ol>`:`<p class="empty">아직 기록이 없어요.</p>`;
  const top=b.list.slice().sort((x,y)=>y.total-x.total).slice(0,lim);
  const savers=b.list.filter(x=>x.bank>0).sort((x,y)=>y.bank-x.bank).slice(0,Math.min(lim,5));
  const quizzers=b.list.filter(x=>x.quiz>0).sort((x,y)=>y.quiz-x.quiz).slice(0,Math.min(lim,5));
  $("#view-class").innerHTML=`<article class="card">
    <h2>${esc(CFG.className||"우리 반")}이 함께 모은 코인</h2>
    <div class="acct">
      <div class="acct-box"><span class="lbl">모두 합친 코인 (${b.list.length}명)</span><b>${fmt(b.classTotal)}</b></div>
      <div class="acct-box"><span class="lbl">은행에 함께 저금한 코인</span><b>${fmt(b.classBank)}</b></div>
    </div>
  </article>
  ${mode==="숨김"&&role!=="teacher"?"":`<article class="card"><h3>코인 부자 ${mode==="전체"||mode==="숨김"?"":mode.replace("상위","상위 ")}</h3>${rows(top,x=>fmt(x.total),"코인")}</article>
  <div class="two">
    <article class="card"><h3>저축왕</h3>${rows(savers,x=>fmt(x.bank),"코인")}</article>
    <article class="card"><h3>꾸준히 도전왕</h3>${rows(quizzers,x=>x.quiz,"번")}</article>
  </div>`}
  ${fundCardHtml()}
  <p class="mkt-note">친구들 기록은 실시간으로 바뀌어요. 주식은 지금 시세로 계산해요.${mode==="숨김"&&role==="teacher"?" (학생 화면에서는 순위가 숨겨져 있어요.)":""}</p>`;
}

/* ---------- 알림 팝업 ----------
   선생님이 '저장하고 띄우기'를 누를 때마다 config/popup.ver가 새 시각이 되고,
   학생의 popSeen이 그보다 작으면 들어올 때(또는 들어와 있을 때 바로) 한 번 떠요. */
const POP_TABS=[["","없음"],["quiz","오늘의 퀴즈"],["run","달리기"],["bank","지갑·은행"],["stock","주식"],["shop","상점"],["class","우리 반"],["board","자유게시판"],["rooms","토의방"],["me","마이페이지"]];
const popCfg=()=>{const p=CFG.popup||{};return {on:!!p.on&&!!+p.ver,ver:+p.ver||0,title:String(p.title||""),body:String(p.body||""),tab:POP_TABS.some(t=>t[0]===p.tab)?p.tab:""}};
let popOpen=0;
function popShow(preview){
  const p=popCfg(),old=$("#popOverlay");if(old)old.remove();
  if(!preview&&(!p.on||role!=="student"||!ME||(+ME.popSeen||0)>=p.ver))return;
  const tabName=(POP_TABS.find(t=>t[0]===p.tab)||[])[1];
  document.body.insertAdjacentHTML("beforeend",`<div class="pop-overlay" id="popOverlay" role="dialog" aria-modal="true" aria-labelledby="popTitle">
    <div class="pop-card"><p class="kind">${preview?"미리 보기 · ":""}선생님 알림</p>
      <h2 id="popTitle">${esc(p.title||"새 소식이 있어요")}</h2>
      ${p.body?`<p class="pop-body">${esc(p.body)}</p>`:""}
      <div class="actions">${p.tab?`<button type="button" class="primary" id="popGo">${esc(tabName)} 바로 가기</button>`:""}<button type="button" class="${p.tab?"secondary":"primary"}" id="popOk">확인했어요</button></div>
    </div></div>`);
  popOpen=p.ver;
  const close=go=>{const el=$("#popOverlay");if(el)el.remove();popOpen=0;
    if(!preview&&ME&&(+ME.popSeen||0)<p.ver){ME.popSeen=p.ver;upd({popSeen:p.ver}).catch(()=>{})}
    if(go&&p.tab&&!preview){if(location.hash!=="#"+p.tab)location.hash=p.tab;else showTab(p.tab);window.scrollTo({top:0})}};
  $("#popOk").onclick=()=>close(false);if($("#popGo"))$("#popGo").onclick=()=>close(true);
  $("#popOverlay").onkeydown=e=>{if(e.key==="Escape")close(false)};
  ($("#popGo")||$("#popOk")).focus();
}
function popCheck(){if(banAll())return;const p=popCfg();if(role==="student"&&ME&&p.on&&(+ME.popSeen||0)<p.ver&&popOpen!==p.ver)popShow(false);if(!p.on&&popOpen&&role==="student"){const el=$("#popOverlay");if(el)el.remove();popOpen=0}}
let popMsg="";
function popTeacherHtml(){
  const p=popCfg(),studs=Object.values(STUDENTS||{}),seen=studs.filter(s=>(+s.popSeen||0)>=p.ver),not=studs.filter(s=>(+s.popSeen||0)<p.ver).sort((a,b)=>(a.num||0)-(b.num||0));
  return `<article class="card" id="popCard">
    <div class="t-head"><h2>학생 알림 팝업</h2>${p.on?`<span class="rstate on">떠 있어요</span>`:`<span class="rstate">꺼져 있어요</span>`}</div>
    <p class="t-help">'저장하고 띄우기'를 누르면 그 뒤로 학생이 들어올 때 한 번 떠요. 학생이 '확인했어요'를 누르면 다시 뜨지 않고, 다시 저장하면 모두에게 다시 떠요.</p>
    ${p.on?`<p class="t-status">${md(new Date(p.ver).toLocaleDateString("sv-SE",{timeZone:"Asia/Seoul"}))} ${new Date(p.ver).toLocaleTimeString("ko-KR",{timeZone:"Asia/Seoul",hour:"numeric",minute:"2-digit"})}에 띄움 · 확인한 학생 ${seen.length}/${studs.length}명</p>${not.length&&seen.length?`<details class="pop-not"><summary>아직 안 본 학생 ${not.length}명</summary><p>${not.map(s=>esc(s.name||"")).join(", ")}</p></details>`:""}`:""}
    <label class="t-field" for="popTitleIn">제목<input type="text" id="popTitleIn" maxlength="40" value="${esc(p.title)}" placeholder="예: 오늘은 받아쓰기가 있어요"></label>
    <label class="t-field" for="popBodyIn">내용<textarea id="popBodyIn" maxlength="400" rows="4" placeholder="학생들에게 알릴 내용을 적어요. 줄을 바꿀 수 있어요.">${esc(p.body)}</textarea></label>
    <div class="row2"><label class="t-field" for="popTabIn">바로 가기 버튼${`<select id="popTabIn">${POP_TABS.map(([v,l])=>`<option value="${v}" ${p.tab===v?"selected":""}>${l}</option>`).join("")}</select>`}</label></div>
    <div class="actions"><button type="button" class="primary" id="popSave">저장하고 띄우기</button><button type="button" class="secondary" id="popPrev">미리 보기</button>${p.on?`<button type="button" class="ghost" id="popOff">팝업 끄기</button>`:""}</div>
    <p class="msg" id="popMsg" role="status">${esc(popMsg)}</p>
  </article>`;
}
function popTeacherBind(){
  const m=$("#popMsg");if(!m)return;
  const val=()=>({title:$("#popTitleIn").value.trim().slice(0,40),body:$("#popBodyIn").value.trim().slice(0,400),tab:$("#popTabIn").value});
  $("#popSave").onclick=()=>{popMsg="";const v=val();if(!v.title&&!v.body)return m.textContent="제목이나 내용을 적어 주세요.";
    act($("#popSave"),m,()=>R("config/popup").set({...v,on:true,ver:SV.TIMESTAMP})).then(ok=>{if(ok){popMsg="저장했어요. 학생들이 들어오면 팝업이 떠요.";renderTeacher()}})};
  $("#popPrev").onclick=()=>{const keep=CFG.popup;CFG={...CFG,popup:{...val(),on:true,ver:1}};popShow(true);CFG={...CFG,popup:keep}};
  if($("#popOff"))$("#popOff").onclick=()=>act($("#popOff"),m,()=>R("config/popup/on").set(false)).then(ok=>{if(ok){popMsg="팝업을 껐어요.";renderTeacher()}});
}
let fundMsg="";
function fundTeacherHtml(){
  const fi=fundInfo(),wk=weekOf(today());
  const tr=Object.entries(STUDENTS||{}).map(([k,s])=>({k,name:s.name||k,n:s.tr&&s.tr.w===wk?+s.tr.n||0:0,f:s.tr&&s.tr.w===wk?+s.tr.f||0:0,all:+s.fee||0})).filter(x=>x.n>0).sort((a,b)=>b.n-a.n||b.f-a.f);
  return `<article class="card" id="fundCard">
    <div class="t-head"><h3>반 기금 (주식 수수료)</h3><b class="fund-n">${fmt(fi.balance)}코인</b></div>
    <p class="t-help">지금까지 모인 수수료 ${fmt(fi.fees)}코인 · 이번 주(${md(wk)}~) ${fmt(fi.week)}코인 · 쓴 돈 ${fmt(fi.usedSum)}코인. 학생 '우리 반' 화면에도 기금이 보여요.${feeOn()?"":" 지금은 수수료가 꺼져 있어요(선생님 설정의 '주식 수수료')."}</p>
    ${tr.length?`<h3>이번 주 많이 거래한 학생</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>이름</th><th>거래</th><th>이번 주 수수료</th><th>모두 낸 수수료</th></tr></thead><tbody>${tr.slice(0,10).map(x=>`<tr><td>${esc(x.name)}</td><td>${x.n}번</td><td>${fmt(x.f)}</td><td>${fmt(x.all)}</td></tr>`).join("")}</tbody></table></div>`:`<p class="empty">이번 주에는 아직 주식을 거래한 학생이 없어요.</p>`}
    <div class="t-sec"><h3>기금 쓴 곳 기록하기</h3>
      <div class="row2">
        <label class="t-field" for="fdAmt">코인<input type="number" id="fdAmt" min="0" step="1" inputmode="decimal" placeholder="예: 300"></label>
        <label class="t-field" for="fdMemo">어디에 썼나요<input type="text" id="fdMemo" maxlength="40" placeholder="예: 학급 간식 파티"></label>
      </div>
      <div class="actions"><button type="button" class="primary" id="fdGo">기록하기</button></div>
      <p class="msg" id="fdMsg" role="status">${esc(fundMsg)}</p>
      ${fi.used.length?`<ul class="log">${fi.used.slice(0,10).map(u=>`<li><span>${esc(u.memo||"기금 사용")}<span class="when">${whenKST(u.t)}</span></span><span class="amt down">-${fmt(u.amount)} <button type="button" class="link" data-fdel="${esc(u.id)}">지우기</button></span></li>`).join("")}</ul>`:""}
    </div>
  </article>`;
}
function fundBind(){
  const m=$("#fdMsg"),go=$("#fdGo");if(!go)return;
  go.onclick=()=>{fundMsg="";const a=r2(+$("#fdAmt").value||0),memo=$("#fdMemo").value.trim().slice(0,40);
    if(!(a>0))return m.textContent="쓴 코인을 적어 주세요.";if(!memo)return m.textContent="어디에 썼는지 적어 주세요.";
    act(go,m,()=>R("fund/used").push({t:SV.TIMESTAMP,amount:a,memo})).then(ok=>{if(ok){fundMsg=`기금에서 ${fmt(a)}코인을 '${memo}'에 쓴 것으로 기록했어요.`;renderTeacher()}})};
  document.querySelectorAll("[data-fdel]").forEach(b=>b.onclick=()=>{if(b.dataset.armed!=="1"){b.dataset.armed="1";b.textContent="한 번 더 누르면 지워요";return}
    act(b,m,()=>R("fund/used/"+b.dataset.fdel).remove()).then(ok=>{if(ok){fundMsg="기록을 지웠어요. 기금이 다시 늘었어요.";renderTeacher()}})});
}
let TSHOP=null,tMsgTxt="";
/* 선생님: 과목 체크와 사회(역사) 단원 스위치 */
function subjSave(){
  const ks=[...document.querySelectorAll("[data-subj]")].filter(b=>b.checked).map(b=>b.dataset.subj);
  const legacy=ks.length===1&&ks[0]==="sd"?"속담":ks.includes("sd")&&ks.includes("sp")?"섞기":ks.includes("sp")?"맞춤법":ks.includes("sd")?"속담":"맞춤법";
  const v={subjs:ks.join(","),subject:legacy};const t=$("#cHTimer");if(t)v.hTimer=+t.value||0;return v;
}
let hsMsgTxt="";
function hsSwitchHtml(){
  if(!HSS.length)return "";
  const on=hsUnits(),hsOn=cfg().sub.has("hs");
  return `<div class="hs-sw" role="group" aria-label="사회(역사) 단원 켜고 끄기">
    <p class="hs-sw-h"><b>사회(역사) 단원 스위치</b><span>${hsOn?"켠 단원에서만 역사 문제가 나와요.":"과목에서 '역사'를 고르면 켠 단원의 문제가 나와요."} 누르면 바로 저장돼요.</span></p>
    <div class="hs-sw-row">${[1,2,3].map(u=>`<button type="button" class="hs-unit ${on.has(u)?"on":""}" role="switch" aria-checked="${on.has(u)}" data-hunit="${u}">
      <span class="sw" aria-hidden="true"><i></i></span><span class="hs-ut"><b>${u}단원</b> ${esc(HS_UNIT&&HS_UNIT[u]||"")}<small>${HS_COUNT[u]}문제 · ${on.has(u)?"켜짐":"꺼짐"}</small></span></button>`).join("")}</div>
    <p class="msg" id="hsMsg" role="status">${esc(hsMsgTxt)}</p></div>`;
}
function hsSwitchBind(){
  document.querySelectorAll("[data-hunit]").forEach(b=>b.onclick=()=>{
    const u=+b.dataset.hunit,on=hsUnits();if(on.has(u))on.delete(u);else on.add(u);
    const val=[...on].sort().join(",");
    b.disabled=true;
    act(null,$("#hsMsg"),async()=>{await R("config").update({hUnits:val});CFG={...CFG,hUnits:val}}).then(ok=>{b.disabled=false;if(!ok)return;
      hsMsgTxt=`${u}단원 문제를 ${on.has(u)?"켰어요":"껐어요"}. 지금 켜진 단원: ${unitText(on)}${on.size?"":" (역사 문제가 안 나와요)"}`;
      const sw=document.querySelector(".hs-sw");
      if(sw){const tmp=document.createElement("div");tmp.innerHTML=hsSwitchHtml();sw.replaceWith(tmp.firstElementChild);hsSwitchBind()}
    });
  });
}

/* ---------- 선생님 화면: 접히는 설정 칸 ----------
   칸마다 지금 값을 한 줄로 보여 주고, 눌러서 펼쳐요. 펼친 칸은 저장한 뒤 다시 그려도 그대로 펼쳐져 있어요. */
let TG_OPEN=new Set(store.get("cl-tg-open",[]));
function tGrp(id,icon,title,sum,body){return `<details class="t-grp" data-g="${id}"${TG_OPEN.has(id)?" open":""}><summary><span class="tg-ic" aria-hidden="true">${icon}</span><span class="tg-tt"><b>${title}</b><small>${sum}</small></span><span class="tg-chev" aria-hidden="true"></span></summary><div class="tg-body">${body}</div></details>`}
function tSub(t,body,hint,cls){return `<div class="t-sub${cls?" "+cls:""}">${t?`<h4>${t}</h4>`:""}<div class="t-grid">${body}</div>${hint?`<p class="t-hint">${hint}</p>`:""}</div>`}
function tGrpBind(root){
  root.querySelectorAll("details.t-grp").forEach(d=>{if(d._tg)return;d._tg=1;d.addEventListener("toggle",()=>{const g=d.dataset.g;if(d.open)TG_OPEN.add(g);else TG_OPEN.delete(g);store.set("cl-tg-open",[...TG_OPEN])})});
}
/* 저장 안 한 변경이 있으면 저장 줄에 알려요 */
function tDirtyBind(card,bar,msg){
  if(!card||!bar||card._td)return;card._td=1;const mark=()=>{bar.classList.add("dirty");if(msg&&!msg.dataset.busy){msg.className="msg";msg.textContent="바뀐 설정이 있어요. '설정 저장'을 눌러야 학생 화면에 반영돼요."}};
  card.addEventListener("input",e=>{if(e.target.closest(".t-grp"))mark()});card.addEventListener("change",e=>{if(e.target.closest(".t-grp"))mark()});
}
const onOff=(v,t)=>v?t:"끔";
function tSumQuiz(){const c=CFG,rv=reviewPct();return `${esc(quizScope())} · ${takeN()}문제 · 오답 우선 ${rv?(rv>=100?"최대":rv+"%"):"없음"} · 제한 시간 ${+c.timer?c.timer+"초":"없음"}${+c.fastBonus?` · 번개 +${fmt(c.fastBonus)}`:""}`}
function tSumCoin(){const c=CFG;return `맞히면 ${fmt(c.coinPer)}코인 · 만점 +${fmt(c.bonus)} · 기준 점수 ${onOff(passPct(),passPct()+"점")} · 금리 ${fmt(c.rate)}%`}
function tSumStock(){const c=CFG;return `수수료 ${+c.feeRate?`${fmt(+c.feeRate)}% (최소 ${fmt(c.feeMin??1)}코인)`:"없음"} · 단기 매매 ${+c.shortDays&&+c.shortRate?`${c.shortDays}일 안 +${fmt(+c.shortRate)}%`:"없음"}`}
function tSumMeal(){const c=CFG;return c.mealOn===false?"꺼짐":`켜짐 · ${fmt(mealCoins())}코인 · ${esc(c.mealFrom||"12:30")}~${esc(c.mealTo||"13:40")}`}
function tSumBoard(){const c=CFG;return `${esc(c.className||"우리 반")} · ${({"상위5":"상위 5명","상위10":"상위 10명","전체":"전체","숨김":"숨김"})[c.board]||esc(c.board)} · ${c.boardName==="번호"?"번호만":"이름"}`}
function tSumSite(){const c=CFG;return `${esc(c.siteName||"CLASS LAB")} · 반 표시 ${esc(c.classTag||autoTag()||"자동")}${c.tagline?` · ${esc(c.tagline)}`:""}`}
function tNavHtml(){
  const n=Object.values(ALLBUYS||{}).reduce((a,ps)=>a+Object.values(ps||{}).filter(p=>!p.used&&p.kind!=="lotto").length,0);
  const L=[["popCard","📣","알림 팝업"],["tSetCard","⚙️","설정"],["tGiveCard","🎁",`건네줄 물건${n?` <b>${n}</b>`:""}`],["bagReqCard","🎒","가방"],["tStudCard","👥","학생·코인"],["banSec","⛔",`사용 정지${Object.values(BAN||{}).filter(banOn).length?` <b>${Object.values(BAN||{}).filter(banOn).length}</b>`:""}`],["tShopCard","🛍️","상점"],["fundCard","🏦","반 기금"]];
  return `<nav class="t-nav" aria-label="선생님 화면 바로가기">${L.map(([id,i,t])=>`<button type="button" class="ghost" data-jump="${id}"><span aria-hidden="true">${i}</span> ${t}</button>`).join("")}</nav>`;
}
function tNavBind(root){root.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>{const el=document.getElementById(b.dataset.jump);if(el)el.scrollIntoView({behavior:"smooth",block:"start"})})}
function renderTeacher(){
  const c=CFG;
  if(!TSHOP)TSHOP=Object.entries(SHOP||{}).map(([id,it])=>({id,...it})).sort(byOrder);
  const studs=Object.entries(STUDENTS||{}).sort((a,b)=>(a[1].grade-b[1].grade)||(a[1].cls-b[1].cls)||(a[1].num-b[1].num));
  const pend=[];Object.entries(ALLBUYS||{}).forEach(([k,ps])=>Object.entries(ps||{}).forEach(([id,p])=>{if(!p.used&&p.kind!=="lotto")pend.push({k,id,...p,who:STUDENTS[k]?STUDENTS[k].name:k})}));
  pend.sort((a,b)=>a.t-b.t);
  const sel=(id,opts,v)=>`<select id="${id}">${opts.map(o=>`<option value="${esc(o[0])}" ${String(v)===String(o[0])?"selected":""}>${esc(o[1])}</option>`).join("")}</select>`;
  $("#view-teacher").innerHTML=`${tNavHtml()}${popTeacherHtml()}<article class="card t-set" id="tSetCard">
    <div class="t-head"><h2>⚙️ 선생님 설정</h2><span class="t-only">선생님 계정에만 보여요</span></div>
    <p class="t-help">칸을 눌러 펼쳐요. 고친 뒤 아래 '설정 저장'을 누르면 모든 학생 화면에 바로 반영돼요. (역사 단원 스위치는 누르면 바로 저장돼요)</p>
    ${tGrp("quiz","📝","오늘의 퀴즈",tSumQuiz(),
      tSub("무엇을 낼까",`<fieldset class="t-field subj-pick"><legend>과목 <small>여러 개 고르면 똑같이 나눠 섞여요</small></legend>
          ${SUBJ_KEYS.filter(k=>k!=="sd"||SDS.length).filter(k=>k!=="hs"||HSS.length).map(k=>`<label class="inline" for="cSub-${k}"><input type="checkbox" id="cSub-${k}" data-subj="${k}" ${cfg().sub.has(k)?"checked":""}> ${SUBJ_LABEL[k]}</label>`).join("")}
        </fieldset><label class="t-field" for="cRange"><span class="tf-l">맞춤법 범위 <small>일차</small></span><input type="text" id="cRange" value="${esc(c.range)}" placeholder="예: 1-5 또는 1,3,6-8"></label><label class="t-field" for="cSRange"><span class="tf-l">속담 범위 <small>일차</small></span><input type="text" id="cSRange" value="${esc(c.sRange||"1-25")}" placeholder="예: 1-5 또는 1,3,6-8"></label>`,"")+hsSwitchHtml()+
      tSub("몇 문제를 어떻게",`<label class="t-field" for="cCount">하루 문제 수${sel("cCount",[[10,"10문제"],[20,"20문제"],[30,"30문제"],[0,"범위 안 모든 문제"]],c.count)}</label><label class="t-field" for="cReview"><span class="tf-l">오답 우선 <small>지난 범위 포함</small></span>${sel("cReview",[[100,"최대 (전부 오답이어도)"],[50,"절반까지"],[30,"30%까지"],[0,"없음"]],reviewPct())}</label><label class="t-field" for="cType">맞춤법 문제 유형${sel("cType",[["둘다","고르기 + 빈칸"],["고르기","바른 말·뜻 고르기만"],["빈칸","문장 빈칸만"]],c.type)}</label><label class="t-field" for="cRandom">출제 방식${sel("cRandom",[["0","범위 안에서"],["1","범위 없이 전체에서 무작위"]],c.random?1:0)}</label>`,"오답 우선: 학생마다 가장 최근에 틀린 문제(지난 범위 포함, 고른 과목 안)를 맨 앞에 내요. 다시 맞히면 빠져요.")+
      tSub("문제당 제한 시간",`<label class="t-field" for="cTimer">맞춤법${sel("cTimer",[[0,"없음"],[10,"10초"],[15,"15초"],[20,"20초"],[30,"30초"],[45,"45초"],[60,"60초"]],+c.timer||0)}</label><label class="t-field" for="cSTimer">속담${sel("cSTimer",[[0,"없음"],[15,"15초"],[20,"20초"],[30,"30초"],[45,"45초"],[60,"60초"],[90,"90초"]],+c.sTimer||0)}</label>${HSS.length?`<label class="t-field" for="cHTimer">역사${sel("cHTimer",[[0,"없음"],[15,"15초"],[20,"20초"],[30,"30초"],[45,"45초"],[60,"60초"],[90,"90초"]],c.hTimer==null?30:+c.hTimer||0)}</label>`:""}`,"시간이 지나면 틀린 것으로 처리해요. 학생마다 시간을 늘리려면 학생 명단의 '수정·리셋'을 눌러요.")+
      tSub("번개 보너스",`<label class="t-field" for="cFastB"><span class="tf-l">번개 보너스 <small>코인 · 0이면 끔</small></span><input type="number" id="cFastB" min="0" step="1" value="${esc(+c.fastBonus||0)}"></label><label class="t-field" for="cFastS">번개 기준${sel("cFastS",[[3,"3초 안에 맞히면"],[5,"5초 안에 맞히면"],[7,"7초 안에 맞히면"],[10,"10초 안에 맞히면"]],+c.fastSec||5)}</label>`,"제한 시간이 있을 때만, 정해진 초 안에 맞히면 더 줘요.")+
      tSub("안내",`<label class="t-field" for="cNote"><span class="tf-l">학생에게 보여 줄 안내 문구 <small>퀴즈 화면 맨 위</small></span><input type="text" id="cNote" maxlength="80" value="${esc(c.note)}" placeholder="예: 이번 주는 5~7일차예요."></label>`,"",'wide'))}
    ${tGrp("coin","🪙","퀴즈 코인 · 은행",tSumCoin(),
      tSub("오늘의 도전 코인",`<label class="t-field" for="cPer">맞힌 문제당<input type="number" id="cPer" min="0" step="1" value="${esc(c.coinPer)}"></label><label class="t-field" for="cBonus">만점 보너스<input type="number" id="cBonus" min="0" step="1" value="${esc(c.bonus)}"></label><label class="t-field" for="cPass"><span class="tf-l">기준 점수 <small>점 · 0이면 끔</small></span><input type="number" id="cPass" min="0" max="100" step="5" inputmode="numeric" value="${esc(+c.passPct||0)}"></label>`,"점수(맞힌 문제 ÷ 문제 수 × 100)가 기준 점수보다 낮으면 그날 코인(번개·만점 포함)과 달리기 티켓이 없어요.")+
      tSub("은행",`<label class="t-field" for="cRate"><span class="tf-l">은행 금리 <small>1주일 이율 %</small></span><input type="number" id="cRate" min="0" max="50" step="0.05" value="${esc(c.rate)}"></label>`,"매주 월요일 이자. 한국은행 기준금리(연 3.00%, 2026년 10월 22일 동결)를 1주일 이율로 써요."))}
    ${tGrp("stock","📈","주식 수수료",tSumStock(),
      tSub("사고팔 때",`<label class="t-field" for="cFeeRate"><span class="tf-l">수수료율 <small>% · 0~10</small></span><input type="number" id="cFeeRate" min="0" max="10" step="0.1" inputmode="decimal" value="${esc(+c.feeRate||0)}"></label><label class="t-field" for="cFeeMin"><span class="tf-l">최소 수수료 <small>코인</small></span><input type="number" id="cFeeMin" min="0" step="0.5" inputmode="decimal" value="${esc(c.feeMin??1)}"></label>`,"거래 금액 × 수수료율 (최소 수수료보다 적으면 최소 수수료). 0%면 수수료 없음.")+
      tSub("단기 매매",`<label class="t-field" for="cShortDays">단기 매매 기준${sel("cShortDays",[[0,"쓰지 않기"],[1,"산 날 바로 팔면"],[2,"산 날부터 2일 안"],[3,"산 날부터 3일 안"],[5,"산 날부터 5일 안"],[7,"산 날부터 7일 안"]],Math.round(+c.shortDays||0))}</label><label class="t-field" for="cShortRate"><span class="tf-l">추가 수수료 <small>% · 0~10</small></span><input type="number" id="cShortRate" min="0" max="10" step="0.1" inputmode="decimal" value="${esc(+c.shortRate||0)}"></label>`,"기준 안에 팔면 추가 수수료를 더 내요. 걷힌 수수료는 '반 기금'에 모여요."))}
    ${tGrp("meal","🍚","급식 완식 보상",tSumMeal(),
      tSub("보상",`<label class="t-field" for="cMealOn">급식 완식 보드${sel("cMealOn",[["1","켜기"],["0","끄기"]],c.mealOn===false?0:1)}</label><label class="t-field" for="cMealLink">보상 코인${sel("cMealLink",[["1",`칭찬 카드 1개 가격과 같게${cardItem()?` (지금 ${fmt(cardItem().price)}코인)`:""}`],["0","직접 정하기"]],c.mealLink===false?0:1)}</label><label class="t-field" for="cMealCoins">직접 정할 때<input type="number" id="cMealCoins" min="0" step="1" value="${esc(+c.mealCoins||0)}"></label>`,"")+
      tSub("누를 수 있는 때",`<label class="t-field" for="cMealFrom">시작 시각<input type="time" id="cMealFrom" value="${esc(c.mealFrom||"12:30")}"></label><label class="t-field" for="cMealTo">끝 시각<input type="time" id="cMealTo" value="${esc(c.mealTo||"13:40")}"></label><label class="t-field" for="cMealSeen">친구 '봤어요'${sel("cMealSeen",[["1","쓰기"],["0","안 쓰기"]],c.mealSeen===false?0:1)}</label>`,"평일, 하루 한 번. '선생님께 확인 요청'이 들어온 학생은 퀴즈 탭 아래 보드에서 보고, 사실이 아니면 '보상 취소'를 눌러요."))}
    ${tGrp("board","🏆","우리 반 순위표",tSumBoard(),
      tSub("",`<label class="t-field" for="cClass">반 이름<input type="text" id="cClass" maxlength="20" value="${esc(c.className)}"></label><label class="t-field" for="cBoard">순위 보여 주기${sel("cBoard",[["상위5","상위 5명"],["상위10","상위 10명"],["전체","전체"],["숨김","숨김 (합계만)"]],c.board)}</label><label class="t-field" for="cBName">순위표 이름${sel("cBName",[["이름","이름"],["번호","번호만"]],c.boardName)}</label>`,""))}
    ${tGrp("site","🏷️","사이트 이름",tSumSite(),
      tSub("",`<label class="t-field" for="cSite">사이트 이름<input type="text" id="cSite" maxlength="20" value="${esc(c.siteName||"CLASS LAB")}"></label><label class="t-field" for="cTag">반 표시<input type="text" id="cTag" maxlength="12" value="${esc(c.classTag||"")}" placeholder="비우면 자동 (${esc(autoTag()||"예: 5-1")})"></label><label class="t-field" for="cTagline">제목 위 문구<input type="text" id="cTagline" maxlength="40" value="${esc(c.tagline||"")}" placeholder="예: 우리 반 실험실"></label>`,"화면 맨 위 제목과 브라우저 탭 이름이 바뀌어요. 사이트 이름의 마지막 낱말은 파란색이에요."))}
    <div class="apply-bar t-save" id="cBar"><button type="button" class="primary" id="cSave">설정 저장</button><p class="msg" id="cMsg" role="status">${esc(tMsgTxt)}</p></div>
  </article>

  <article class="card" id="tShopCard">
    <h3>🛍️ 상점 품목</h3>
    <div class="shop-edit" id="tShop">${TSHOP.map((it,i)=>`<div class="shop-row">
      <label class="t-field" for="ts-name-${i}">품목 이름<input type="text" id="ts-name-${i}" maxlength="30" value="${esc(it.name)}"></label>
      <label class="t-field" for="ts-price-${i}">가격(코인)<input type="number" id="ts-price-${i}" min="0" step="1" value="${esc(it.price)}"></label>
      <label class="t-field sr-desc" for="ts-desc-${i}">설명<input type="text" id="ts-desc-${i}" maxlength="60" value="${esc(it.desc||"")}"></label>
      <div class="row-btns"><button type="button" class="ghost" data-up="${i}" ${i?"":"disabled"} aria-label="${esc(it.name||"품목")} 위로">▲</button><button type="button" class="ghost" data-down="${i}" ${i<TSHOP.length-1?"":"disabled"} aria-label="${esc(it.name||"품목")} 아래로">▼</button><button type="button" class="ghost" data-del="${i}">삭제</button></div>
    </div>`).join("")||`<p class="empty">품목이 없어요.</p>`}</div>
    <div class="actions"><button type="button" class="ghost" id="tAdd">품목 추가</button><button type="button" class="primary" id="tShopSave">상점 저장</button></div>
    <p class="msg" id="tShopMsg" role="status"></p>
  </article>

  <article class="card" id="tGiveCard">
    <h3>🎁 건네줄 물건 (${pend.length})</h3>
    ${pend.length?`<ul class="receipts">${pend.map(p=>`<li><span class="rinfo"><b>${esc(p.who)} · ${esc(p.name)}</b><small>${whenKST(p.t)} · ${fmt(p.price)}코인</small></span><span class="rcode">${esc(p.code)}</span><button type="button" class="ghost" data-give="${esc(p.k)}|${esc(p.id)}">건네줬어요</button></li>`).join("")}</ul>`:`<p class="empty">아직 건네줄 물건이 없어요.</p>`}
  </article>
  ${bagReqCardHtml()}
  ${bagClassCardHtml()}

  <article class="card" id="tStudCard">
    <h3>👥 학생 (${studs.length}명)</h3>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>학번</th><th>이름</th><th>지갑</th><th>은행</th><th>주식</th><th>퀴즈</th><th>오늘</th><th></th></tr></thead><tbody>
    ${studs.map(([k,s])=>`<tr class="${k===selKey?"picked":""}"><td>${esc(k)}</td><td>${esc(s.name)}${banOn(BAN[k])?` <small class="ban-b">⛔ ${BAN[k].sc==="all"?"전체":"달리기"}</small>`:""}${timeX(s)!==1?` <small class="tx">${timeX(s)?`⏱×${timeX(s)}`:"⏱없음"}</small>`:""}</td><td>${fmt(s.wallet)}</td><td>${fmt(s.bank)}</td><td>${fmt(valueOf(s))}</td><td>${+s.qCount||0}회</td><td>${s.quiz&&s.quiz.date===today()?(s.quiz.state==="완료"?`${s.quiz.right}/${s.quiz.total}`:"푸는 중"):"-"}</td><td><span class="row-acts"><button type="button" class="ghost" data-pick="${esc(k)}" aria-expanded="${k===selKey}">${k===selKey?"접기 ▲":"수정·리셋"}</button>${banOn(BAN[k])?`<button type="button" class="ghost ban-on" data-unban="${esc(k)}" title="${esc(banUntilTxt(BAN[k]))}">⛔ 정지 풀기</button>`:`<button type="button" class="ghost ban-btn" data-banrow="${esc(k)}" aria-expanded="${k===banRow}">${k===banRow?"⛔ 닫기":"⛔ 정지"}</button>`}</span></td></tr>${k===banRow&&!banOn(BAN[k])?`<tr class="edit-row ban-row"><td colspan="8"><div class="ban-form" id="banRowForm"><b>⛔ ${esc(k)} ${esc(s.name)} 정지하기</b><div class="row2">${banFieldsHtml("banR")}</div><div class="actions"><button type="button" class="primary danger" id="banRGo">정지하기</button><button type="button" class="ghost" id="banRX">취소</button></div><p class="msg" id="banRMsg" role="status"></p></div></td></tr>`:""}${k===selKey?`<tr class="edit-row"><td colspan="8">${editHtml(k,s)}</td></tr>`:""}`).join("")||`<tr><td colspan="8" class="empty">아직 들어온 학생이 없어요.</td></tr>`}
    </tbody></table></div>
    ${banTeacherHtml(studs)}
    <div class="t-sec"><h3>코인 직접 주기·빼기</h3>
      <div class="row2">
        <label class="t-field" for="gWho">학생${sel("gWho",studs.map(([k,s])=>[k,`${k} ${s.name}`]),"")}</label>
        <label class="t-field" for="gAmt">코인 (빼려면 -)<input type="number" id="gAmt" step="1" placeholder="예: 30 또는 -20"></label>
        <label class="t-field" for="gWhy">이유<input type="text" id="gWhy" maxlength="30" placeholder="예: 발표 칭찬"></label>
      </div>
      <div class="actions"><button type="button" class="primary" id="gGo" ${studs.length?"":"disabled"}>지갑에 반영</button></div>
      <p class="msg" id="gMsg" role="status"></p>
    </div>
  </article>
  ${fundTeacherHtml()}
  <article class="card"><h3>주가</h3><p class="t-help">지금 시세: ${esc(MARKET.label||"정보 없음")}. 구글 Apps Script(CLASS LAB 주가 갱신)가 평일 장중 10분마다 네이버 시세를 가져와 Firebase에 넣어요. GitHub도 예비로 시세 파일을 올려요. 둘 중 더 새 시세를 써요. 선생님 컴퓨터가 꺼져 있어도 돌아가요.</p></article>`;
  tGrpBind($("#view-teacher"));tNavBind($("#view-teacher"));banBind();tDirtyBind($("#tSetCard"),$("#cBar"),$("#cMsg"));
  $("#tSetCard").addEventListener("input",()=>{tMsgTxt=""});$("#tSetCard").addEventListener("change",()=>{tMsgTxt=""});   // '저장했어요'는 다음에 고칠 때까지 남겨요
  $("#cSave").onclick=()=>{
    const v={feeRate:r2(clampN($("#cFeeRate").value,0,10)),feeMin:r2(clampN($("#cFeeMin").value,0,1e6)),shortDays:+$("#cShortDays").value||0,shortRate:r2(clampN($("#cShortRate").value,0,10)),...subjSave(),sRange:$("#cSRange").value.trim()||"1-25",sTimer:+$("#cSTimer").value||0,range:$("#cRange").value.trim()||"1-25",count:+$("#cCount").value,reviewPct:+$("#cReview").value,type:$("#cType").value,random:$("#cRandom").value==="1",note:$("#cNote").value.trim().slice(0,80),timer:+$("#cTimer").value||0,fastBonus:Math.max(0,Math.round(+$("#cFastB").value||0)),fastSec:+$("#cFastS").value||5,
      coinPer:Math.max(0,Math.round(+$("#cPer").value||0)),bonus:Math.max(0,Math.round(+$("#cBonus").value||0)),passPct:Math.max(0,Math.min(100,Math.round(+$("#cPass").value||0))),rate:Math.max(0,Math.min(50,r2(+$("#cRate").value||0))),
      className:$("#cClass").value.trim()||"우리 반",siteName:$("#cSite").value.trim().slice(0,20)||"CLASS LAB",classTag:$("#cTag").value.trim().slice(0,12),tagline:$("#cTagline").value.trim().slice(0,40),board:$("#cBoard").value,boardName:$("#cBName").value,
      mealOn:$("#cMealOn").value==="1",mealLink:$("#cMealLink").value==="1",mealCoins:Math.max(0,Math.round(+$("#cMealCoins").value||0)),
      mealFrom:$("#cMealFrom").value||"12:30",mealTo:$("#cMealTo").value||"13:40",mealSeen:$("#cMealSeen").value==="1"};
    if(!v.subjs){$("#cMsg").textContent="과목을 하나 이상 골라 주세요.";$("#cMsg").className="msg err";return}
    act($("#cSave"),$("#cMsg"),async()=>{await R("config").update(v);CFG={...CFG,...v};tMsgTxt=`저장했어요. 오늘의 퀴즈: ${quizScope()}`}).then(ok=>ok&&renderTeacher());
  };
  hsSwitchBind();
  const syncShop=()=>TSHOP.forEach((it,i)=>{it.name=$("#ts-name-"+i).value;it.price=Math.max(0,Math.round(+$("#ts-price-"+i).value||0));it.desc=$("#ts-desc-"+i).value});
  $("#tAdd").onclick=()=>{syncShop();TSHOP.push({id:"p"+Date.now().toString(36),name:"",price:100,desc:"",on:true});renderTeacher();$("#ts-name-"+(TSHOP.length-1)).focus()};
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{syncShop();TSHOP.splice(+b.dataset.del,1);renderTeacher()});
  const mv=(i,d)=>{syncShop();const j=i+d;if(j<0||j>=TSHOP.length)return;[TSHOP[i],TSHOP[j]]=[TSHOP[j],TSHOP[i]];renderTeacher();$("#tShopMsg").textContent="순서를 바꿨어요. '상점 저장'을 눌러야 학생 화면에 반영돼요.";const f=$(`[data-${d<0?"up":"down"}="${j}"]`)||$(`[data-${d<0?"down":"up"}="${j}"]`);if(f)f.focus()};
  document.querySelectorAll("[data-up]").forEach(b=>b.onclick=()=>mv(+b.dataset.up,-1));
  document.querySelectorAll("[data-down]").forEach(b=>b.onclick=()=>mv(+b.dataset.down,1));
  $("#tShopSave").onclick=()=>{syncShop();const obj={};TSHOP.filter(it=>it.name.trim()).forEach((it,i)=>obj[it.id]={name:it.name.trim().slice(0,30),price:it.price,desc:(it.desc||"").trim().slice(0,60),on:true,order:i});
    act($("#tShopSave"),$("#tShopMsg"),async()=>{await R("shop").set(obj);TSHOP=null}).then(ok=>{if(ok){renderTeacher();$("#tShopMsg").textContent="상점을 저장했어요."}})};
  bagBindTeacher();
  document.querySelectorAll("[data-bag-use],[data-bag-undo]").forEach(b=>b.onclick=()=>{const undo=!!b.dataset.bagUndo,[k,...rest]=(b.dataset.bagUse||b.dataset.bagUndo).split("|");act(b,null,()=>bagUse(k,rest.join("|"),undo)).then(()=>renderTeacher())});
  document.querySelectorAll("[data-give]").forEach(b=>b.onclick=()=>{const [k,id]=b.dataset.give.split("|");act(b,null,()=>R(`purchases/${k}/${id}`).update({used:true,usedAt:SV.TIMESTAMP}))});
  document.querySelectorAll("[data-pick]").forEach(b=>b.onclick=()=>{
    const k=b.dataset.pick;selKey=selKey===k?null:k;editMsg="";renderTeacher();
    if(selKey){const c=$("#editCard");if(c)c.scrollIntoView({block:"nearest"})}
  });
  if(selKey&&$("#editCard"))bindEdit(selKey);
  enhanceTeacher();fundBind();popTeacherBind();
  $("#gGo").onclick=()=>{const k=$("#gWho").value,a=r2(+$("#gAmt").value||0),why=$("#gWhy").value.trim()||"선생님";
    if(!k||!a)return $("#gMsg").textContent="학생과 코인을 정해 주세요.";
    act($("#gGo"),$("#gMsg"),async()=>{const cur=(await R(`students/${k}/wallet`).once("value")).val()||0;
      await R(`students/${k}/wallet`).set(r2(Math.max(0,cur+a)));await R("logs/"+k).push({t:SV.TIMESTAMP,text:`선생님: ${why}`,amount:a});
      tMsgTxt="";}).then(ok=>{if(ok){$("#gAmt").value="";$("#gMsg").textContent=`${k}에게 ${a>0?"+":""}${fmt(a)}코인을 반영했어요.`}})};
}

/* ---------- 선생님: 학생 한 명 수정·리셋 ---------- */
let selKey=null,editMsg="";
function editHtml(k,s){
  const holds=Object.entries(s.stocks||{}).filter(([,h])=>h.qty>1e-6);
  const qz=s.quiz||{},todayTxt=qz.date===today()?(qz.state==="완료"?`오늘 도전 끝 (${qz.total}문제 중 ${qz.right}문제, +${fmt(qz.coins)}코인)`:"오늘 도전 푸는 중"):"오늘 아직 도전 안 함";
  const sv=valueOf(s);
  return `<section class="edit-card" id="editCard" aria-label="${esc(s.name)} 정보 수정">
    <div class="t-head"><h3>${esc(k)} ${esc(s.name)}</h3><button type="button" class="link" id="eClose">닫기</button></div>
    <p class="t-help">지금: 지갑 ${fmt(s.wallet)} · 은행 ${fmt(s.bank)} · 주식 ${fmt(sv)} · 모두 ${fmt((+s.wallet||0)+(+s.bank||0)+sv)}코인 · ${todayTxt}</p>
    <div class="row2">
      <label class="t-field" for="eName">이름<input type="text" id="eName" maxlength="20" value="${esc(s.name)}"></label>
      <label class="t-field" for="eGrade">학년<input type="number" id="eGrade" min="1" max="6" value="${esc(s.grade)}"></label>
      <label class="t-field" for="eCls">반<input type="number" id="eCls" min="1" max="30" value="${esc(s.cls)}"></label>
      <label class="t-field" for="eNum">번호<input type="number" id="eNum" min="1" max="60" value="${esc(s.num)}"></label>
      <label class="t-field" for="eWallet">지갑 코인<input type="number" id="eWallet" min="0" step="1" value="${esc(r2(+s.wallet||0))}"></label>
      <label class="t-field" for="eBank">은행 코인<input type="number" id="eBank" min="0" step="1" value="${esc(r2(+s.bank||0))}"></label>
      <label class="t-field" for="eQCount">퀴즈 도전 횟수<input type="number" id="eQCount" min="0" step="1" value="${esc(+s.qCount||0)}"></label>
      <label class="t-field" for="eQRight">누적 맞힌 문제<input type="number" id="eQRight" min="0" step="1" value="${esc(+s.qRight||0)}"></label>
      <label class="t-field" for="eTimeX">퀴즈 제한 시간<select id="eTimeX">${[[1,"기본"],[1.5,"1.5배로 늘리기"],[2,"2배로 늘리기"],[0,"시간 제한 없음"]].map(([v,n])=>`<option value="${v}" ${timeX(s)===v?"selected":""}>${n}</option>`).join("")}</select></label>
    </div>
    <p class="t-help">학년·반·번호를 바꾸면 기록은 새 학번으로 옮겨지고, 학생은 새 학번으로 들어와 비밀번호를 새로 정해요. 지갑·은행을 고치면 학생 기록에 '선생님 수정'으로 남아요.</p>
    ${holds.length?`<p class="t-help">가진 주식: ${holds.map(([c,h])=>{const st=STOCKS.find(x=>x[0]===c.slice(1));return `${esc(st?st[1]:c)} ${fmtQ(h.qty)}주(${fmt(h.qty*coinPrice(c.slice(1)))}코인)`}).join(", ")}</p>`:""}
    <div class="actions"><button type="button" class="primary" id="eSave">변경 저장</button></div>
    ${bagTeacherHtml(k)}
    <div class="t-sec">
      <h3>리셋</h3>
      <p class="t-help">버튼을 한 번 누르면 확인 문구로 바뀌어요. 한 번 더 눌러야 실행돼요.</p>
      <div class="reset-grid">
        <button type="button" class="ghost" data-op="pw" data-ok="비밀번호를 초기화했어요. 학생이 다음에 들어올 때 새 비밀번호를 정해요.">비밀번호 초기화</button>
        <button type="button" class="ghost" data-op="quiz" ${qz.date===today()?"":"disabled"} data-ok="오늘 도전을 지웠어요. 오늘 한 번 더 풀 수 있어요. (이미 받은 코인은 그대로예요)">오늘 퀴즈 다시 풀게 하기</button>
        <button type="button" class="ghost" data-op="sell" ${holds.length?"":"disabled"} data-ok="주식을 지금 시세로 모두 팔아 지갑에 넣었어요.">주식 모두 팔아 지갑으로</button>
        <button type="button" class="ghost" data-op="zero" data-ok="지갑·은행·주식을 모두 0으로 만들었어요.">코인 모두 0으로</button>
        <button type="button" class="ghost" data-op="full" data-ok="계정과 이름만 남기고 모든 기록을 지웠어요.">기록 전체 초기화</button>
        <button type="button" class="ghost danger" data-op="del" data-ok="학생을 삭제했어요.">학생 삭제</button>
      </div>
    </div>
    <p class="msg" id="eMsg" role="status">${esc(editMsg)}</p>
  </section>`;
}
async function bumpGen(k){const g=(await db.ref("matchum/gens/"+k).once("value")).val()||0;return g+1}
function bindEdit(k){
  const m=$("#eMsg");
  const done=(msg,keep=true)=>ok=>{if(ok){editMsg=msg;if(!keep)selKey=null;renderTeacher()}};
  $("#eClose").onclick=()=>{selKey=null;editMsg="";renderTeacher()};
  $("#eSave").onclick=()=>{
    const s=STUDENTS[k];if(!s)return;
    const name=$("#eName").value.trim().slice(0,20),g=parseInt($("#eGrade").value,10),c=parseInt($("#eCls").value,10),n=parseInt($("#eNum").value,10);
    const wallet=Math.max(0,r2(+$("#eWallet").value||0)),bank=Math.max(0,r2(+$("#eBank").value||0));
    const qCount=Math.max(0,Math.round(+$("#eQCount").value||0)),qRight=Math.max(0,Math.round(+$("#eQRight").value||0)),tX=+$("#eTimeX").value;
    if(!name)return m.textContent="이름을 적어 주세요.";
    if(!(g>=1&&g<=6&&c>=1&&n>=1))return m.textContent="학년(1~6), 반, 번호를 숫자로 적어 주세요.";
    const nk=`${g}-${c}-${n}`;
    act($("#eSave"),m,async()=>{
      const up={},dw=r2(wallet-(+s.wallet||0)),dbk=r2(bank-(+s.bank||0));
      const fields={name,grade:g,cls:c,num:n,wallet,bank,qCount,qRight,timeX:tX===1?null:tX};
      const newLogs={};
      if(dw)newLogs[R("logs").push().key]={t:SV.TIMESTAMP,text:"선생님 수정: 지갑",amount:dw};
      if(dbk)newLogs[R("logs").push().key]={t:SV.TIMESTAMP,text:"선생님 수정: 은행",amount:dbk};
      if(nk!==k){
        if(STUDENTS[nk])throw new Error(`${nk} 학번은 이미 다른 학생이 쓰고 있어요.`);
        const [lg,pc]=await Promise.all([R("logs/"+k).once("value"),R("purchases/"+k).once("value")]);
        const rec={...s,...fields};delete rec.uid;
        up[`students/${nk}`]=rec;up[`logs/${nk}`]={...(lg.val()||{}),...newLogs};up[`purchases/${nk}`]=pc.val();
        up[`students/${k}`]=null;up[`logs/${k}`]=null;up[`purchases/${k}`]=null;
        up[`gens/${nk}`]=await bumpGen(nk);up[`gens/${k}`]=await bumpGen(k);
      }else{
        for(const f in fields)up[`students/${k}/${f}`]=fields[f];
        for(const id in newLogs)up[`logs/${k}/${id}`]=newLogs[id];
      }
      await db.ref("matchum").update(up);
    }).then(ok=>{if(ok){editMsg=nk!==k?`${k} → ${nk}로 옮겼어요. 학생은 새 학번으로 들어와 비밀번호를 새로 정해요.`:"저장했어요.";if(nk!==k)selKey=nk;renderTeacher()}});
  };
  document.querySelectorAll("#editCard [data-op]").forEach(b=>b.onclick=()=>{
    if(b.dataset.armed!=="1"){
      document.querySelectorAll("#editCard [data-op]").forEach(x=>{if(x!==b&&x.dataset.armed==="1"){x.dataset.armed="";x.textContent=x.dataset.label}});
      b.dataset.label=b.textContent;b.dataset.armed="1";b.textContent=`한 번 더 누르면 ${b.dataset.label}`;b.classList.add("armed");return;
    }
    const op=b.dataset.op,s=STUDENTS[k];if(!s)return;
    act(b,m,async()=>{
      const up={},L=(text,amount)=>{up[`logs/${k}/${R("logs").push().key}`]={t:SV.TIMESTAMP,text,amount:r2(amount)}};
      const sv=r2(valueOf(s)),total=r2((+s.wallet||0)+(+s.bank||0)+sv);
      if(op==="pw"){up[`gens/${k}`]=await bumpGen(k);up[`students/${k}/uid`]=null}
      else if(op==="quiz"){up[`students/${k}/quiz`]=null}
      else if(op==="sell"){up[`students/${k}/wallet`]=r2((+s.wallet||0)+sv);up[`students/${k}/stocks`]=null;L("선생님: 주식 모두 팔기",sv)}
      else if(op==="zero"){Object.assign(up,{[`students/${k}/wallet`]:0,[`students/${k}/bank`]:0,[`students/${k}/lastPaid`]:"",[`students/${k}/accr`]:null,[`students/${k}/accrAt`]:null,[`students/${k}/stocks`]:null});if(total)L("선생님: 코인 초기화",-total)}
      else if(op==="full"){Object.assign(up,{[`students/${k}/wallet`]:0,[`students/${k}/bank`]:0,[`students/${k}/lastPaid`]:"",[`students/${k}/accr`]:null,[`students/${k}/accrAt`]:null,[`students/${k}/stocks`]:null,[`students/${k}/quiz`]:null,[`students/${k}/qh`]:null,[`students/${k}/qCount`]:0,[`students/${k}/qRight`]:0,[`logs/${k}`]:null,[`purchases/${k}`]:null})}
      else if(op==="del"){Object.assign(up,{[`fund/carry`]:r2((+FUND.carry||0)+(+s.fee||0)),[`students/${k}`]:null,[`logs/${k}`]:null,[`purchases/${k}`]:null,[`gens/${k}`]:await bumpGen(k)})}
      await db.ref("matchum").update(up);
    }).then(done(b.dataset.ok,op!=="del"));
  });
}

/* ---------- 시작 ---------- */
function setupData(user){
  offAll();
  on(R("config"),s=>{CFG={...DEF_CFG,...(s.val()||{})};renderBrand();rerender();popCheck()});
  on(R("shop"),s=>{SHOP=s.exists()?s.val():DEF_SHOP;if(role==="teacher"&&current==="teacher"&&!typing())TSHOP=null;rerender()});
  on(R("students"),s=>{STUDENTS=s.val()||{};renderBrand();if(typeof runBoardLive==="function")try{runBoardLive()}catch(_){}if(role==="student"){const mine=STUDENTS[KEY];if(mine){const first=!ME;ME=mine;renderMe();if(first){payInterest();showTab(location.hash.slice(1)||"quiz")}else rerender();popCheck()}}else rerender()});
  on(role==="student"?R("ban/"+KEY):R("ban"),s=>{const v=s.val();BAN=role==="student"?(v?{[KEY]:v}:{}):(v||{});banLive()});
  if(role==="student"){
    on(R("logs/"+KEY).limitToLast(25),s=>{LOGS=Object.values(s.val()||{}).sort((a,b)=>b.t-a.t);renderBell();if(current==="bank")rerender()});
    on(R("purchases/"+KEY),s=>{BUYS=Object.entries(s.val()||{}).map(([id,v])=>({id,...v})).sort((a,b)=>b.t-a.t);renderBell();if(current==="shop")rerender()});
  }else{
    on(R("purchases"),s=>{ALLBUYS=s.val()||{};renderBell();if(current==="teacher")rerender()});
  }
  on(R("board"),s=>{BRD=s.val()||{};renderBell();if(current==="board")rerender()});
  if(typeof roomsLive==="function")on(R("rooms"),s=>{ROOMS=s.val()||{};renderBell();if(current==="rooms")roomsLive()});
  on(R("market"),s=>applyMarket(s.val()));
  on(R("fund"),s=>{FUND=s.val()||{};if(current==="class"||current==="teacher")rerender()});
  if(typeof runRaceLive==="function"){on(R("race"),s=>{RACE=s.val()||{};runRaceLive()});on(db.ref(".info/serverTimeOffset"),s=>{RUN_OFF=+s.val()||0})}
  if(role==="teacher")on(R("tmeta/notiSeen"),s=>{TSEEN=+s.val()||0;renderBell()});
}
function boot(){
  const fc=window.FIREBASE_CONFIG;
  if(!window.firebase||!fc||!fc.apiKey){$("#view-login").hidden=false;$("#view-login").innerHTML=`<article class="card"><p class="kind">연결 오류</p><h2>서버에 연결하지 못했어요</h2><p class="t-help">인터넷 연결을 확인하고 새로 고쳐 주세요.</p></article>`;return}
  firebase.initializeApp(fc);db=firebase.database();auth=firebase.auth();SV=firebase.database.ServerValue;
  $("#view-login").hidden=false;$("#view-login").innerHTML=`<article class="card"><p class="kind">불러오는 중</p><h2>우리 반 기록을 가져오고 있어요…</h2></article>`;
  auth.onAuthStateChanged(user=>{
    offAll();BAN={};clearTimeout(banTimer);{const vb=$("#view-ban");if(vb){vb.hidden=true;vb.innerHTML=""}}ME=null;Q=null;STUDENTS={};FUND={};{const el=document.getElementById("popOverlay");if(el)el.remove();popOpen=0}bellOpen=false;TSEEN=0;LOGS=[];BUYS=[];TSHOP=null;if(typeof roomsLive==="function"){ROOMS={};openRoom=null;roomMake=false;RSEEN=null;roomLastSend=0}
    if(!user){role=null;KEY=null;renderMe();showLogin();return}
    if((user.email||"").toLowerCase()===TEACHER()){role="teacher";KEY=null;renderMe();setupData(user);showTab(location.hash.slice(1)||"teacher");return}
    const k=keyOfEmail(user.email);
    if(!k){auth.signOut();return}
    role="student";KEY=k;setupData(user);
  });
  loadMarket();setInterval(loadMarket,120000);
}
boot();
