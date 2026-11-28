const board = document.getElementById("board");
const q = document.getElementById("q");
const sortSelect = document.getElementById("sort");
const typeFilter = document.getElementById("typeFilter");
const dialog = document.getElementById("detail");
const detailBody = document.getElementById("detailBody");
const closeButton = document.getElementById("closeDetail");

// 입력: 포스터 주소와 크기 ⇒ 출력: 이미지 주소
function posterUrl(poster, size = "w342") {
    if (!poster) return "";

    if (poster.startsWith("http")) {
        return poster.replace(/\/t\/p\/w\d+\//, `/t/p/${size}/`);
    }

    return `https://image.tmdb.org/t/p/${size}${poster}`;
}

// 입력: 영화 배열 ⇒ 출력: 영화 카드 목록
function renderCards(list) {
    board.innerHTML = "";

    list.forEach(function(m) {
        const card = document.createElement("article");

        card.className = "card";

        if (m.rating >= 8) {
            card.classList.add("hot");
        }

        if (!m.poster) {
            card.classList.add("no-poster");
        }

        card.setAttribute("data-type", m.type);
        card.setAttribute("data-title", m.title);

        const posterHTML = m.poster
            ? `<img class="poster" src="${posterUrl(m.poster)}" alt="${m.title} 포스터">`
            : `<div class="poster-fallback">${m.title[0]}</div>`;

        const rankHTML = m.type === "boxoffice"
            ? `<span class="rank">${m.rank}</span>`
            : "";

        const likeClass = liked.includes(m.title)
            ? "like liked"
            : "like";

        const audienceText = m.audience > 0
            ? m.audience.toLocaleString("ko-KR") + "명"
            : "관객 정보 없음";

        card.innerHTML = `
            <div class="poster-wrap">
                ${posterHTML}
                ${rankHTML}
                <span class="badge">${m.rating.toFixed(1)}</span>
            </div>

            <div class="info">
                <h3>${m.title}</h3>
                <p>${m.year}년 개봉</p>
                <p>관객 ${audienceText}</p>
                <button type="button" class="${likeClass}" aria-label="찜하기">♥</button>
            </div>
        `;

        board.appendChild(card);
    });

    document.getElementById("count").textContent = `${list.length}편`;

    document.getElementById("likeCount").textContent = liked.length;

    if (list.length === 0) {
        board.classList.add("is-empty");
    } else {
        board.classList.remove("is-empty");
    }
}

// 입력: 영화 배열, 정렬 기준, 내림차순 여부 ⇒ 출력: 정렬된 영화 배열
function sortBy(list, key, desc = false) {
    return [...list].sort(function(a, b) {
        let result;

        if (key === "title") {
            result = a.title.localeCompare(b.title, "ko");
        } else {
            result = a[key] - b[key];
        }

        return desc ? -result : result;
    });
}

// 입력: 영화 배열과 검색어 ⇒ 출력: 검색어가 포함된 영화 배열
function search(list, keyword) {
    const word = keyword.trim().toLowerCase();

    if (!word) {
        return [...list];
    }

    return list.filter(function(m) {
        return m.title.toLowerCase().includes(word);
    });
}

// 입력: 검색어, 보기 필터, 정렬 기준 ⇒ 출력: 조건에 맞는 영화 배열
function getView() {
    let list = search(movies, q.value);

    const type = document.querySelector('input[name="type"]:checked').value;

    if (type !== "all") {
        list = list.filter(function(m) {
            return m.type === type;
        });
    }

    list = sortBy(list, sortSelect.value, sortSelect.value !== "title");

    return list;
}

// 입력: 현재 영화 데이터와 화면 조건 ⇒ 출력: 보드 갱신
function refresh() {
    renderCards(getView());
}

// 입력: 영화 제목 ⇒ 출력: 영화 상세 대화상자 표시
function openDetail(title) {
    const movie = movies.find(function(m) {
        return m.title === title;
    });

    if (!movie) {
        return;
    }

    const posterHTML = movie.poster
        ? `<img class="detail-poster" src="${posterUrl(movie.poster, "w500")}" alt="${movie.title} 포스터">`
        : `<div class="detail-fallback">${movie.title[0]}</div>`;

    detailBody.innerHTML = `
        <div class="detail-content">
            ${posterHTML}
            <h2>${movie.title}</h2>
            <p>개봉일: ${movie.date}</p>
            <p>평점: ${movie.rating}</p>
            <p>${movie.overview}</p>
        </div>
    `;

    dialog.showModal();
}

// 찜한 제목 배열을 브라우저에 저장하고 불러오기(교재에 없는 문법: localStorage, JSON)
const liked = JSON.parse(localStorage.getItem("liked") || "[]");

// 입력: liked 배열 ⇒ 출력: 브라우저 저장소에 찜 목록 저장
function saveLiked() {
    localStorage.setItem("liked", JSON.stringify(liked));
}

// 입력: 닫기 버튼 클릭 ⇒ 출력: 상세 대화상자 닫기
function closeDetail() {
    dialog.close();
}

q.addEventListener("input", refresh);

sortSelect.addEventListener("change", refresh);

typeFilter.addEventListener("change", refresh);

// 입력: 보드 클릭 이벤트 ⇒ 출력: 찜 목록 변경 또는 상세 정보 표시
board.addEventListener("click", function(e) {
    const card = e.target.closest(".card");

    if (!card) {
        return;
    }

    const title = card.getAttribute("data-title");

    if (e.target.closest(".like")) {
        const i = liked.indexOf(title);

        if (i === -1) {
            liked.push(title);
        } else {
            liked.splice(i, 1);
        }

        saveLiked();
        refresh();

        return;
    }

    openDetail(title);
});

closeButton.addEventListener("click", closeDetail);

refresh();