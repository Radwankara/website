/**
 * دالة التنقل بين الأقسام
 * @param {string} pageId - معرف القسم المراد إظهاره
 */
function showPage(pageId) {
    // إخفاء جميع الأقسام التي تحمل كلاس tab-content
    const sections = document.querySelectorAll('.tab-content');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // إظهار القسم المحدد بإضافة كلاس active
    const targetSection = document.getElementById(pageId);
    if (targetSection) {
        targetSection.classList.add('active');
        window.scrollTo(0, 0); // العودة لأعلى الصفحة عند الانتقال
    }
}

// التعامل مع إرسال نموذج الحجز
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    // إخفاء الفورم وإظهار رسالة النجاح
    this.classList.add('hidden');
    document.getElementById('formSuccess').classList.remove('hidden');
});

// التعامل مع قائمة الجوال (Toggle Mobile Menu)
document.getElementById('menuBtn').addEventListener('click', function() {
    const menu = document.querySelector('nav div.hidden');
    if (menu) {
        menu.classList.toggle('hidden');
        menu.classList.toggle('flex');
        menu.classList.toggle('flex-col');
        menu.classList.toggle('absolute');
        menu.classList.toggle('top-full');
        menu.classList.toggle('left-0');
        menu.classList.toggle('w-full');
        menu.classList.toggle('bg-white');
        menu.classList.toggle('p-6');
    }
});

















