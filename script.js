/**
 * Dữ liệu mẫu các chương Đạo Đức Kinh.
 * Thêm nội dung vào trường "title" để hiển thị tiêu đề sau chữ "Chương ...".
 */
const chaptersData = [
    {
        num: 1,
        title: "Đạo khả đạo phi thường đạo",
        part: 'dao',
        partName: 'Đạo Kinh',
        original: "道可道，非常道。\n名可名，非常名。\n無名天地之始；有名萬物之母。\n故常無，欲以觀其妙；常有，欲以觀其徼。\n此兩者，同出而異名，同謂之玄。\n玄之又玄，眾妙之門。",
        dichNghia: "",
        dichVan: "",
        defaultNote: ""
    },
    {
        num: 2,
        title: "Giai tri mỹ chi vi mỹ, tư ác dĩ",
        part: 'dao',
        partName: 'Đạo Kinh',
        original: "天下皆知美之為美，斯惡已。\n皆知善之為善，斯不善已。\n故有無相生，難易相成，長短相形，高下相傾，音聲相和，前後相隨。",
        dichNghia: "",
        dichVan: "",
        defaultNote: ""
    },
    {
        num: 8,
        title: "Thượng thiện nhược thủy",
        part: 'dao',
        partName: 'Đạo Kinh',
        original: "上善若水。\n水善利萬物而不爭，處眾人之所惡，故幾於道。\n居善地，心善淵，與善仁，言善信，正善治，事善能，動善時。",
        dichNghia: "",
        dichVan: "",
        defaultNote: ""
    },
    {
        num: 16,
        title: "Trí hư cực, thủ tịnh đốc.",
        part: 'dao',
        partName: 'Đạo Kinh',
        original: "致虛極，守靜篤。\n萬物並作，吾以觀復。",
        dichNghia: "",
        dichVan: "",
        defaultNote: ""
    },
    {
        num: 38,
        title: "Thượng đức bất đức, thị dĩ hữu đức.",
        part: 'duc',
        partName: 'Đức Kinh',
        original: "上德不德，是以有德；下德不失德，是以無德。",
        dichNghia: "",
        dichVan: "",
        defaultNote: ""
    },
    {
        num: 81,
        title: "Tín ngôn bất mỹ, mỹ ngôn bất tín",
        part: 'duc',
        partName: 'Đức Kinh',
        original: "信言不美，美言不信。\n善者不辯，辯者不善。\n知者不博，博者不知。\n聖人不積，既以為人己愈有，既以與人己愈多。",
        dichNghia: "",
        dichVan: "",
        defaultNote: ""
    }
];

let currentFilter = 'all';
let currentChapterIndex = 0;

// Hàm tạo tiêu đề đầy đủ (ví dụ: "Chương 1: Thể Đạo" hoặc chỉ "Chương 1" nếu chưa có title)
function getFullTitle(ch) {
    return ch.title ? `Chương ${ch.num}: ${ch.title}` : `Chương ${ch.num}`;
}

// Khởi tạo giao diện danh sách các chương
function renderChapters() {
    const grid = document.getElementById('chapterGrid');
    const keyword = document.getElementById('searchInput').value.toLowerCase().trim();
    grid.innerHTML = '';

    const filtered = chaptersData.filter(ch => {
        const matchPart = currentFilter === 'all' || ch.part === currentFilter;
        const matchText = 
            `chương ${ch.num}`.includes(keyword) ||
            (ch.title && ch.title.toLowerCase().includes(keyword)) ||
            ch.original.toLowerCase().includes(keyword);
        return matchPart && matchText;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center; padding: 40px 0;">Không tìm thấy chương nào phù hợp.</p>`;
        return;
    }

    filtered.forEach(ch => {
        const card = document.createElement('div');
        card.className = 'chapter-card';
        card.onclick = () => openChapter(ch.num);

        const hasSavedContent = 
            localStorage.getItem(`ddk_nghia_${ch.num}`) ||
            localStorage.getItem(`ddk_van_${ch.num}`) ||
            localStorage.getItem(`ddk_note_${ch.num}`);

        card.innerHTML = `
            <div>
                <div class="card-header">
                    <span class="chapter-num">${getFullTitle(ch)}</span>
                    <span class="chapter-part">${ch.partName}</span>
                </div>
                <p class="chapter-excerpt">${ch.original}</p>
            </div>
            <div class="card-footer">
                <span>${hasSavedContent ? 'Đã có ghi chú' : 'Chưa có ghi chú'}</span>
                <span>Đọc & Luận giải →</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function setPartFilter(part, btn) {
    currentFilter = part;
    document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderChapters();
}

function filterChapters() {
    renderChapters();
}

// Mở trang chi tiết của một chương
function openChapter(num) {
    const index = chaptersData.findIndex(c => c.num === num);
    if (index === -1) return;

    currentChapterIndex = index;
    const ch = chaptersData[index];

    document.getElementById('d-title').textContent = getFullTitle(ch);
    document.getElementById('d-meta').textContent = `${ch.partName} · Nguyên tác chữ Hán phồn thể`;
    document.getElementById('d-original').textContent = ch.original;

    // Tải nội dung đã lưu (Dịch nghĩa, Dịch văn, Luận giải)
    const savedNghia = localStorage.getItem(`ddk_nghia_${ch.num}`);
    const savedVan = localStorage.getItem(`ddk_van_${ch.num}`);
    const savedNote = localStorage.getItem(`ddk_note_${ch.num}`);

    document.getElementById('d-dich-nghia').value = savedNghia !== null ? savedNghia : (ch.dichNghia || '');
    document.getElementById('d-dich-van').value = savedVan !== null ? savedVan : (ch.dichVan || '');
    document.getElementById('d-note').value = savedNote !== null ? savedNote : (ch.defaultNote || '');
    document.getElementById('saveStatus').style.opacity = '0';

    // Cập nhật nút chuyển chương
    document.getElementById('prevBtn').disabled = index === 0;
    document.getElementById('nextBtn').disabled = index === chaptersData.length - 1;

    document.getElementById('home-view').style.display = 'none';
    document.getElementById('detail-view').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
    document.getElementById('detail-view').style.display = 'none';
    document.getElementById('home-view').style.display = 'block';
    renderChapters();
}

function navigateChapter(direction) {
    const nextIndex = currentChapterIndex + direction;
    if (nextIndex >= 0 && nextIndex < chaptersData.length) {
        openChapter(chaptersData[nextIndex].num);
    }
}

function saveNote() {
    const ch = chaptersData[currentChapterIndex];
    const nghiaText = document.getElementById('d-dich-nghia').value;
    const vanText = document.getElementById('d-dich-van').value;
    const noteText = document.getElementById('d-note').value;
    try {
        localStorage.setItem(`ddk_nghia_${ch.num}`, nghiaText);
        localStorage.setItem(`ddk_van_${ch.num}`, vanText);
        localStorage.setItem(`ddk_note_${ch.num}`, noteText);
        const status = document.getElementById('saveStatus');
        status.style.opacity = '1';
        setTimeout(() => { status.style.opacity = '0'; }, 2500);
    } catch (e) {
        console.error("Không thể lưu ghi chú:", e);
    }
}

// Chạy lần đầu khi tải trang
renderChapters();
