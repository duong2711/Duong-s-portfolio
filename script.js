const translations = {
    en: {
        vn_lang: "Vietnamese (native language)",
        en_lang: "English (B2-level)",
        nav_about: "About",
        nav_skills: "Skills",
        nav_exp: "Experience",
        nav_edu: "Education & Certificates",
        nav_cert: "Certificates",
        hero_badge: "Marketing Intern",
        greeting: "Hi, I am",
        hero_desc: "3rd-year Marketing student with a solid foundation in Data Analytics and Design. I combine creative multimedia skills with logical business intelligence to deliver effective solutions.",
        btn_contact: "Contact Me",
        btn_cv: "Download CV",
        title_skills: "Tools & Skills",
        skill_design: "Design & Multimedia",
        skill_design_desc: "UI/UX fundamentals, Web layout basics, Social media design.",
        skill_data: "Data Analytics",
        skill_data_desc: "Data collection, cleaning & visualization for business insights.",
        skill_lang: "Languages",
        skill_lang_desc: "Strong reading comprehension for global brand guidelines.",
        title_exp: "Experience & Activities",
        exp_1_role: "Marketing Intern",
        exp_1_desc1: "Data Handling: Assisted in standardizing & organizing raw data using Excel, visualizing raw data using Power BI.",
        exp_1_desc2: "Translation: Translated English contracts into Vietnamese, ensuring content accuracy.",
        exp_2_date: "10/2023 - Present",
        exp_2_role: "Media Member",
        exp_2_desc1: "Designing Facebook posts, videos for Fanpage.",
        exp_2_desc2: "Leading & supporting workshops held in the university.",
        title_edu: "Education & Certificates",
        sub_edu: "Education Path",
        edu_school: "International University - VNU HCMC",
        edu_major: "Bachelor of Business Administration - Major: Marketing",
        edu_gpa: "GPA: 3.19 | 2023 - 2027 (Expected)",
        sub_cert: "Certificates",
        cert_1_name: "Arena Multimedia Diploma",
        cert_1_desc: "Multimedia | Oct 2024 | Score: 74/100",
        cert_2_name: "Business Intelligence Analyst",
        cert_2_desc: "MindX Technology School | Feb 2025",
        cert_3_desc: "British Council | 2022 | Overall: 6.5",
        footer_address: "District 1, HCMC",
        skill_present: "Present - Discuss",
        skill_present_desc: "The ability to use software in group discussions, presentations, and events",
        exp_3_role: "Salesperson",
        exp_3_desc1: "Sell, give advice, import books and souvenirs",
        exp_3_desc2: "Cashier",
    },
    vi: {
        exp_3_role: "Nhân viên bán hàng",
        exp_3_desc1: "Bán, tư vấn, nhập sách và các mặt hàng lưu niệm.",
        exp_3_desc2: "Thu ngân",
        skill_present: "Thuyết trình - Thảo luận",
        skill_present_desc: "Khả năng sử dùng phần mềm cho các buổi thảo luận nhóm, trình bày ý tưởng và sự kiện",
        vn_lang: "Tiếng Việt (tiếng bản xứ)",
        en_lang: "Tiếng Anh (trình độ B2)",
        nav_about: "Về tôi",
        nav_skills: "Kỹ năng",
        nav_exp: "Kinh nghiệm",
        nav_edu: "Học vấn & chứng chỉ",
        nav_cert: "Chứng chỉ",
        hero_badge: "Thực tập sinh Marketing",
        greeting: "Xin chào, tôi là",
        hero_desc: "Sinh viên năm 3 chuyên ngành Marketing với tư duy dữ liệu và thiết kế. Tôi kết hợp sự sáng tạo của Multimedia với tư duy logic của Business Intelligence để tạo ra các giải pháp hiệu quả.",
        btn_contact: "Liên hệ ngay",
        btn_cv: "Tải CV",
        title_skills: "Bộ công cụ & Kỹ năng",
        skill_design: "Thiết kế & Multimedia",
        skill_design_desc: "Nền tảng UI/UX, Bố cục Web, Thiết kế ấn phẩm truyền thông.",
        skill_data: "Phân tích dữ liệu",
        skill_data_desc: "Thu thập, làm sạch và trực quan hóa dữ liệu kinh doanh.",
        skill_lang: "Ngôn ngữ",
        skill_lang_desc: "Khả năng đọc hiểu tài liệu chuyên ngành và giao tiếp tốt.",
        title_exp: "Kinh nghiệm & Hoạt động",
        exp_1_role: "Thực tập sinh Marketing",
        exp_1_desc1: "Xử lý dữ liệu: Hỗ trợ chuẩn hóa và sắp xếp dữ liệu thô bằng Excel, trực quan hóa dữ liệu bằng Power BI.",
        exp_1_desc2: "Dịch thuật hợp đồng: Dịch hợp đồng tiếng Anh sang tiếng Việt, đảm bảo tính chính xác nội dung.",
        exp_2_date: "10/2023 - Hiện tại",
        exp_2_role: "Thành viên Ban Truyền thông",
        exp_2_desc1: "Thiết kế bài đăng Facebook và dựng video cho Fanpage.",
        exp_2_desc2: "Dẫn dắt và hỗ trợ tổ chức các buổi hội thảo (workshop) tại trường đại học.",
        title_edu: "Học vấn & Chứng chỉ",
        sub_edu: "Lộ trình học vấn",
        edu_school: "Đại học Quốc tế - ĐHQG TPHCM",
        edu_major: "Cử nhân Quản trị Kinh doanh - Chuyên ngành Marketing",
        edu_gpa: "GPA: 3.19 | 2023 - 2027 (Dự kiến)",
        sub_cert: "Chứng chỉ chuyên môn",
        cert_1_name: "Chứng chỉ Arena Multimedia",
        cert_1_desc: "Mỹ thuật Đa phương tiện | 10/2024 | Điểm: 74/100",
        cert_2_name: "Phân tích Dữ liệu Kinh doanh",
        cert_2_desc: "MindX Technology School | 02/2025",
        cert_3_desc: "British Council | 2022 | Overall: 6.5",
        footer_address: "Quận 1, TPHCM"
    }
};

let currentLang = 'vi';

// Hàm đổi ngôn ngữ
function toggleLanguage() {
    currentLang = currentLang === 'vi' ? 'en' : 'vi';
    updateLanguage();
}

// Hàm BẬT/TẮT MENU MOBILE (Đây là phần bạn đang thiếu)
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

// Cập nhật giao diện
function updateLanguage() {
    const langBtn = document.getElementById('lang-btn');
    if (langBtn) {
        langBtn.innerText = currentLang === 'vi' ? 'VN' : 'EN';
    }
    
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.innerText = translations[currentLang][key];
        }
    });
}

// Hiệu ứng cuộn trang (Scroll Reveal)
window.addEventListener('scroll', reveal);

function reveal() {
    var reveals = document.querySelectorAll('.reveal');
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}

// Khởi tạo ban đầu
updateLanguage();
reveal();
/* --- LOGIC CHO SKILL POPUP TRÊN MOBILE --- */
function toggleSkillPopup(cardElement) {
    // Chỉ chạy logic click trên mobile (màn hình < 1024px)
    if (window.innerWidth >= 1024) return;

    // Nếu thẻ này đang mở thì đóng nó lại (toggle off)
    if (cardElement.classList.contains('active-popup')) {
        cardElement.classList.remove('active-popup');
    } else {
        // Đóng tất cả các popup khác đang mở
        document.querySelectorAll('.glass-card').forEach(el => el.classList.remove('active-popup'));
        
        // Mở popup của thẻ này
        cardElement.classList.add('active-popup');
    }
}

function closeSkillPopup(btnElement) {
    // Tìm thẻ cha glass-card gần nhất và xóa class active
    const card = btnElement.closest('.glass-card');
    if (card) {
        card.classList.remove('active-popup');
    }
}

// Đóng popup khi click ra ngoài vùng skills (cho trải nghiệm tốt hơn)
document.addEventListener('click', function(event) {
    const isClickInsideSkills = event.target.closest('#skills');
    if (!isClickInsideSkills && window.innerWidth < 1024) {
        document.querySelectorAll('.glass-card').forEach(el => el.classList.remove('active-popup'));
    }
});
/* --- LOGIC XEM CV --- */
function openCV() {
    const modal = document.getElementById('cv-modal');
    const content = document.getElementById('cv-content');
    
    // Bỏ class hidden để hiện khung
    modal.classList.remove('hidden');
    
    // Thêm delay nhỏ để hiệu ứng fade-in hoạt động mượt mà
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        content.classList.remove('scale-95');
        content.classList.add('scale-100');
    }, 10);
    
    // Khóa cuộn trang web bên dưới
    document.body.style.overflow = 'hidden';
}

function closeCV(event) {
    const modal = document.getElementById('cv-modal');
    const content = document.getElementById('cv-content');

    // Kiểm tra: Nếu click vào đúng vùng đen (modal) hoặc nút đóng thì mới tắt
    // (Để tránh click vào ảnh mà bị tắt)
    if (event.target === modal || event.target.closest('button')) {
        
        // Chạy hiệu ứng biến mất trước
        modal.classList.add('opacity-0');
        content.classList.remove('scale-100');
        content.classList.add('scale-95');

        // Đợi 300ms (bằng thời gian transition) rồi mới ẩn hẳn
        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto'; // Mở lại cuộn trang
        }, 300);
    }
}

