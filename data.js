const movies = [

    {
        title: "설",
        year: 2012,
        date: "2012-05-31",
        rating: 0.0,
        audience: 0,
        poster: "https://image.tmdb.org/t/p/w500/3XSxm6luj7H6woYahlD1zfWPHdL.jpg",
        type: "mine",
        rank: null,
        overview: "어느 가족의 아직 익숙하지 않은 '설' 이야기."
    },

    {
        title: "혀 끝으로 만나는 중국: 설",
        year: 2016,
        date: "2016-01-07",
        rating: 7.2,
        audience: 0,
        poster: "https://image.tmdb.org/t/p/w500/oTHABiqDV333aC50slk79oD9lGp.jpg",
        type: "mine",
        rank: null,
        overview: "중국 대지 곳곳의 특별한 설맞이 음식과 새해 풍습을 소개하는 다큐멘터리 영화다. 다양한 지역의 음식과 사람들의 이야기를 통해 중국의 전통문화와 생활상을 보여주며, 잊혀가는 새해의 맛과 풍습을 다시 찾아가는 여정을 담았다."
    },

    {
        title: "설국열차",
        year: 2013,
        date: "2013-08-01",
        rating: 6.9,
        audience: 0,
        poster: "https://image.tmdb.org/t/p/w500/jw66dQvYyXkZNA0bJ7nKvua9jDr.jpg",
        type: "mine",
        rank: null,
        overview: "기상 이변으로 모든 것이 꽁꽁 얼어붙은 지구, 살아남은 사람들을 태운 기차 한 대가 끝없이 달리고 있다. 열차 뒤쪽에는 춥고 배고픈 사람들이 모여 사는 꼬리칸이 있고, 앞쪽에는 선택받은 사람들이 호화로운 생활을 누리는 객실이 있다. 열차가 달리기 시작한 지 17년째, 꼬리칸의 젊은 지도자 커티스는 불평등한 세상을 바꾸기 위해 폭동을 일으킨다. 그는 동료들과 함께 열차의 심장인 엔진 칸을 장악하고 절대권력자 윌포드에게 맞서려 한다."
    },

    {
        title: "설계자",
        year: 2024,
        date: "2024-05-29",
        rating: 5.4,
        audience: 0,
        poster: "https://image.tmdb.org/t/p/w500/qcnrlYPXMh7gLAGzloMS7tNfHi2.jpg",
        type: "mine",
        rank: null,
        overview: "청부 살인을 사고사로 조작하는 설계자 영일. 그의 치밀한 계획으로 이루어진 죽음들은 모두 우연한 사고처럼 보이고, 누구도 그것이 살인이라는 사실을 알아차리지 못한다. 어느 날 영일은 세상의 이목이 집중된 유력 인사를 새로운 목표로 의뢰받는다. 정체가 드러날 위험을 감수하면서도 영일은 팀원들과 함께 임무를 맡지만, 완벽하게 준비한 계획에 예상치 못한 변수가 발생한다."
    },

    {
        title: "안데스 설원의 생존자들",
        year: 2023,
        date: "2023-12-15",
        rating: 8.0,
        audience: 0,
        poster: "https://image.tmdb.org/t/p/w500/m0t0X7PaAwnBO02R0XJcXNTuS1t.jpg",
        type: "mine",
        rank: null,
        overview: "1972년 10월 13일, 럭비팀을 태우고 칠레로 향하던 우루과이 공군 571편 여객기가 안데스산맥의 빙하에 추락한다. 눈 덮인 산속에 고립된 생존자들은 극심한 추위와 굶주림에 맞서며 살아남아야 한다. 구조를 기다릴 수 없는 절망적인 상황에서 이들은 귀환할 방법을 찾기 위해 힘을 모으고, 서로에게 유일한 희망이 되어 준다."
    },

    {
        title: "폭설",
        year: 2026,
        date: "2026-11-18",
        rating: 9.6,
        audience: 58038,
        poster: "https://i.namu.wiki/i/Aqqn4nej6tMe_zLy20tILbBr7KMzvYBb85Bv8qr97CYu-2JywKanrlb8gFArU3XQuSFt07k0AEc6NKNolgEsew.webp",
        type: "boxoffice",
        rank: 1,
        overview: "퇴직을 하루 앞둔 역장 갑수는 마지막 열차를 보내고 평생을 지켜온 설오역을 떠날 준비를 한다. 하지만 갑작스럽게 폭설이 쏟아지면서 후임자의 도착이 늦어지고, 역은 눈 속에 고립된다. 다음 날 마침내 도착한 후임 이현택은 어딘가 수상하다. 두 사람이 인수인계를 이어가던 중 역에서 의문의 시신이 발견되고, 설오역에는 점점 기묘한 긴장감이 감돌기 시작한다."
    },

    {
        title: "임영웅ㅣ아임 히어로 더 스타디움 2",
        year: 2026,
        date: "2026-11-18",
        rating: 10.0,
        audience: 21257,
        poster: "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001783/30001783_320.jpg",
        type: "boxoffice",
        rank: 2,
        overview: "임영웅과 영웅시대가 함께 걸어온 10년을 기념하는 특별한 공연 실황 영화다. 콘서트 누적 관객 100만 명 돌파라는 기록과 데뷔 10주년을 기념하며, 스타디움 전체를 가득 채운 임영웅의 노래와 관객들의 뜨거운 환호를 대형 스크린과 풍성한 사운드로 생생하게 담아냈다. 무대와 객석이 하나 되어 만들어 낸 잊지 못할 순간들을 다시 만날 수 있다."
    },

    {
        title: "헝거게임 50번째 추첨의 날",
        year: 2026,
        date: "2026-11-18",
        rating: 9.4,
        audience: 20071,
        poster: "https://i.namu.wiki/i/pt9XGRyS0-Jpeh0IdK8xZw44ZUssJD0nkk5yyBDwe-guDdNDDpNJpSPHEpM-dgtYTSr8o39EN16vxLsT8Q7dkg.webp",
        type: "boxoffice",
        rank: 3,
        overview: "캐피톨로부터 역대 최하점을 받은 소년 헤이미치. 모두가 그가 가장 먼저 죽을 것이라고 예상하지만, 그의 머릿속에는 이미 게임의 규칙을 무너뜨릴 계획이 자리 잡고 있다. 맹독의 숲에 던져진 48명의 참가자와 힘을 앞세우는 경쟁자들 사이에서 헤이미치가 맞서려는 진짜 적은 다른 참가자가 아닌 헝거게임이라는 시스템 그 자체다."
    },

    {
        title: "폴2: 데드포인트",
        year: 2026,
        date: "2026-11-11",
        rating: 8.3,
        audience: 12106,
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf3hLR7rC0gVUsKE5o6SEEdBB39KpehHjm_j7obrPUhGh8ef2QeWeEbcmT&s=10",
        type: "boxoffice",
        rank: 4,
        overview: "언니 샤일로의 죽음으로 슬픔에 빠져 있던 잭스는 샤일로의 친구 루스와 만나게 된다. 두 사람은 태국에 있는 위험한 산 콴에 도전하기로 결심한다. 그러나 산을 오르던 중 발생한 산사태로 인해 수천 피트 높이의 좁은 나무 다리 위에 고립되고 만다. 구조를 기대하기 어려운 극한의 상황에서 잭스는 자신의 두려움과 맞서며 살아남기 위한 싸움을 시작한다."
    },

    {
        title: "극장판 치이카와: 인어섬의 비밀",
        year: 2026,
        date: "2026-09-30",
        rating: 8.3,
        audience: 8328,
        poster: "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001367/30001367_320.jpg",
        type: "boxoffice",
        rank: 5,
        overview: "어느 날 광장에서 쉬고 있던 치이카와와 가르마 앞에 전단지를 붙인 토끼가 나타난다. 전단지에는 특별한 섬에 초대한다는 내용과 함께 섬에서 간단한 토벌만 해도 보수가 100배라는 매력적인 제안이 적혀 있다. 한정 음식과 디저트까지 제공된다는 말에 치이카와와 친구들은 행사에 참가하기로 한다. 하지만 초대장의 내용이 수상하다고 느낀 해달은 걱정하기 시작한다. 기대를 안고 섬에 도착한 친구들 앞에는 과연 어떤 비밀이 기다리고 있을까?"
    }

];