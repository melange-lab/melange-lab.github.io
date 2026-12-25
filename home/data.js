// 스토어 숫자: rate = 앱스토어 별점과 평가 수, dl = 구글 플레이 다운로드 수(500이면 500+로 보임). 바뀌면 여기만 고칩니다. (2026-12-26 확인)
// 새 앱은 APPS에 한 묶음만 추가하면 카드, 앱 모음, 상세, 약관 링크에 같이 나옵니다.
const L=(k,e)=>`<span class="ko">${k}</span><span class="en" lang="en">${e}</span>`;
const S='https://melange-lab.github.io/';
const APPS=[
{id:'jogakbo',w:L('사진을 나누고 싶을 때','To split a photo'),n:L('조각보','Jogakbo'),t:L('선을 그으면<br>칸이 나뉩니다','Draw a line.<br>The cell splits.'),s:L('사진·영상 격자 편집','Photo and video grids'),bg:'#efe2c8',btn:'#294EF9',fg:'#17130d',ic:'i-j',shot:'s-j',toy:'cut',hint:L('앱에서는 손가락으로 선을 긋습니다','In the app, you draw the lines yourself'),
 d:[L('곡선도 비스듬한 선도 그대로 칸이 됩니다','Curves and diagonals become cells'),L('사진과 영상을 한 격자에','Photos and videos in one grid'),L('배경 지운 스티커, 글자, 워터마크','Cut-out stickers, text and watermarks')],p:L('무료. 영상 격자는 한 번 결제','Free. Video grids with a one-time purchase'),ios:'6845591837',rate:['5.0',9],site:'jogakbo/',pv:'jogakbo/privacy/'},
{id:'feedpan',w:L('피드를 미리 보고 싶을 때','To preview your feed'),n:L('피드판','Feedpan'),t:L('올리기 전에<br>미리 배치해 봅니다','See your feed<br>before you post.'),s:L('피드 미리보기와 업로드 계획','Feed preview and planning'),bg:'var(--card)',btn:'#294EF9',fg:'var(--ink)',ic:'i-f',shot:'s-f',toy:'tilt',hint:L('옆으로 밀어 기울여 보세요','Slide to tilt the phone'),
 d:[L('실제 피드와 같은 격자에 미리 배치','Lay photos out in a real feed grid'),L('캡션과 해시태그 저장, 복사','Save and copy captions and hashtags'),L('올릴 날 알림과 주간 일정','Posting-day reminders and a weekly plan')],p:L('무료 9칸. Pro는 한 번 결제','9 free slots. Pro is a one-time purchase'),ios:'6846089263',site:'feedpan/',pv:'feedpan/privacy/'},
{id:'nakgwan',w:L('사진에 도장을 찍고 싶을 때','To sign your photos'),n:L('낙관','Nakgwan'),t:L('한 번 찍으면<br>모든 사진에 찍힙니다','Stamp once.<br>Every photo is signed.'),s:L('도장·로고 워터마크','Seals and watermarks'),bg:'#a92d25',fg:'#fff6ea',ic:'i-n',shot:'s-n1',toy:'stamp',hint:L('아무 사진이나 눌러 보세요','Tap any photo'),
 d:[L('이름을 새겨 내 도장 만들기','Carve your name into a seal'),L('여러 장에 같은 자리로 한 번에','Same spot on many photos at once'),L('위치 정보를 빼고 원본 크기로 저장','Saved full size, without location data')],p:L('무료. 여러 장 제한은 한 번 결제로 해제','Free. Remove limits with a one-time purchase'),ios:'6846481656',site:'nakgwan/',pv:'nakgwan/privacy/'},
{id:'peakopia',w:L('잠깐 쉬고 싶을 때','To take a short break'),n:L('피코피아','Peakopia'),t:L('오를 때 타고<br>꺾이기 전에 내립니다','Ride it up.<br>Get off in time.'),s:L('한 손 타이밍 게임','One-tap timing game'),bg:'#0b1230',fg:'#fff',ic:'i-p',shot:'s-p',toy:'hold',hint:L('누르고 있다가, 꺾이기 전에 떼세요','Hold, then let go before it drops'),
 d:[L('한 판 10초 안팎','About 10 seconds a round'),L('같이 다니는 동물 파트너 12종','12 animal partners'),L('게임 속 돈은 모두 가상입니다','All in-game money is virtual')],p:L('무료, 광고 있음. 광고 제거는 한 번 결제','Free with ads. Ad-free is a one-time purchase'),ios:'6848728580',play:'io.github.melangelab.ddeoksang',dl:500,gn:L('떡상 계좌 키우기','Peakopia'),gs:L('피코피아의 안드로이드 이름','One-tap timing game'),playn:L('구글 플레이 이름은 ‘떡상 계좌 키우기’',''),site:'peakopia/',pv:'peakopia/privacy/'}];
// 아직 받을 수 없는 앱. 출시되면 여기서 빼고 APPS에 넣습니다.
const NEXT=[
{n:L('사주한점','Saju Hanjeom'),s:L('사주, 별자리, 자미두수를 한 앱에서','Korean saju, astrology and Zi Wei in one app'),st:L('앱스토어 심사 중','In App Store review'),ic:'i-s',bg:'#fdf1e1',fg:'#1d1712'},
{n:L('꼭대기냥','Tippy Top Cat'),s:L('차오르는 물을 피해 탑을 오르는 도트 게임','A pixel game: climb the tower, outrun the water'),st:L('개발 중','In development'),ic:'i-t',bg:'#1c2150',fg:'#fff'}];
const SB={"s-j": "#f3efe4", "s-f": "#ffffff", "s-n1": "#f8f7f2", "s-j2": "#f3efe4", "s-n": "#f8f7f2", "s-p": "#11192c", "s-j3": "#f3efe4"}; // 화면 이미지 맨 위 색(폰 상태 표시줄 자리)
const SHOTS=[['s-j','조각보','Jogakbo'],['s-f','피드판','Feedpan'],['s-n1','낙관','Nakgwan'],['s-p','피코피아','Peakopia'],['s-j2','조각보','Jogakbo'],['s-n','낙관','Nakgwan'],['s-j3','조각보','Jogakbo']];
const FAQ=[
[L('가입해야 하나요?','Do I need an account?'),L('아니요. 네 앱 모두 가입 없이 받아서 바로 씁니다.','No. All four apps work right away without signing up.')],
[L('내 사진이 서버로 올라가나요?','Are my photos uploaded?'),L('아니요. 조각보, 피드판, 낙관은 사진을 기기 안에서만 처리합니다.','No. Jogakbo, Feedpan and Nakgwan handle photos only on your device.')],
[L('매달 결제되나요?','Is there a subscription?'),L('아니요. 유료 기능은 모두 한 번만 결제하면 됩니다.','No. Every paid feature is a one-time purchase.')],
[L('광고가 있나요?','Are there ads?'),L('조각보, 피드판, 낙관의 아이폰 앱에는 광고가 없습니다. 피코피아에는 광고가 있고, 한 번 결제로 끌 수 있습니다.','The iPhone versions of Jogakbo, Feedpan and Nakgwan have no ads. Peakopia has ads that a one-time purchase removes.')],
[L('안드로이드에서도 쓸 수 있나요?','Is there an Android version?'),L('게임은 구글 플레이에 ‘떡상 계좌 키우기’라는 이름으로 있습니다. 사진 앱의 안드로이드판은 준비하고 있습니다.','The game is on Google Play. Android versions of the photo apps are on the way.')]];
