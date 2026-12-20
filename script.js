/**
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

// Cấu hình tài khoản chủ trang (bạn nên đổi trước khi xuất bản)
const OWNER_AUTH = {
    username: 'admin',
    // Mã băm SHA-256 của mật khẩu mặc định "DaoDucKinh@2026" — hãy đổi bằng hàm sha256 của mật khẩu riêng bạn
    passwordHash: 'e6b58f2b74046f0e4a52b709c65c40e34452b74b0d92c9e8d3b3275852b633c0',
    sessionKey: 'ddk_owner_session_v1'
};

function isOwnerLoggedIn() {
    try {
        return sessionStorage.getItem(OWNER_AUTH.sessionKey) === 'authenticated';
    } catch (e) {
        return false;
    }
}

async function hashPassword(plainText) {
    const encoder = new TextEncoder();
    const data = encoder.encode(plainText);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}

function applyEditPermissions() {
    const canEdit = isOwnerLoggedIn();
    const statusEl = document.getElementById('authStatus');
    const toggleBtn = document.getElementById('authToggleBtn');
    const saveBtn = document.getElementById('saveBtn');
    const fields = ['d-dich-nghia', 'd-dich-van', 'd-note'];

    if (statusEl) {
        statusEl.textContent = canEdit ? 'Đang đăng nhập (Được sửa)' : 'Chế độ xem (Chỉ đọc)';
        statusEl.classList.toggle('is-owner', canEdit);
    }

    if (toggleBtn) {
        toggleBtn.textContent = canEdit ? 'Đăng xuất' : 'Đăng nhập chỉnh sửa';
        toggleBtn.onclick = canEdit ? logoutOwner : openAuthModal;
    }

    fields.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.readOnly = !canEdit;
    });

    if (saveBtn) {
        saveBtn.disabled = !canEdit;
        saveBtn.title = canEdit ? '' : 'Đăng nhập để lưu thay đổi';
    }
}

function openAuthModal() {
    const modal = document.getElementById('authModal');
    const errEl = document.getElementById('authError');
    if (errEl) errEl.textContent = '';
    document.getElementById('authUser').value = '';
    document.getElementById('authPass').value = '';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.getElementById('authUser').focus();
}

function closeAuthModal() {
    const modal = document.getElementById('authModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}

async function submitLogin(event) {
    event.preventDefault();
    const userInput = document.getElementById('authUser').value.trim();
    const passInput = document.getElementById('authPass').value;
    const errEl = document.getElementById('authError');

    try {
        const inputHash = await hashPassword(passInput);
        if (userInput === OWNER_AUTH.username && inputHash === OWNER_AUTH.passwordHash) {
            sessionStorage.setItem(OWNER_AUTH.sessionKey, 'authenticated');
            closeAuthModal();
            applyEditPermissions();
        } else {
            errEl.textContent = 'Sai tên đăng nhập hoặc mật khẩu.';
        }
    } catch (e) {
        errEl.textContent = 'Trình duyệt không hỗ trợ xác thực cục bộ.';
    }
}

function logoutOwner() {
    try {
        sessionStorage.removeItem(OWNER_AUTH.sessionKey);
    } catch (e) {
        console.error('Không thể đăng xuất:', e);
    }
    applyEditPermissions();
}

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
    applyEditPermissions();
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
    if (!isOwnerLoggedIn()) {
        openAuthModal();
        return;
    }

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
applyEditPermissions();
renderChapters();
