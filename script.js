// ==============================================
// نادي المحاسبة — التفاعلات
// ==============================================

document.addEventListener('DOMContentLoaded', () => {

  /* ----- زر القائمة للجوال ----- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('is-open');
  });
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mainNav.classList.remove('is-open'));
  });

  /* ----- تحريك الظهور عند التمرير ----- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ----- عدّاد الإحصائيات ----- */
  const statNums = document.querySelectorAll('.stat-num');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => countObserver.observe(el));

  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ----- بيانات أعضاء وهمية (تجريبية) ----- */
  const MEMBERS = {
    "1001": {
      name: "عبدالله الحربي",
      major: "بكالوريوس محاسبة — المستوى السادس",
      committee: "لجنة الحلول التقنية",
      level: "المستوى السادس",
      join: "1446/02/10هـ",
      status: "active"
    },
    "1002": {
      name: "نورة العيسى",
      major: "بكالوريوس محاسبة — المستوى الثامن",
      committee: "رئاسة لجنة الحلول التقنية",
      level: "المستوى الثامن",
      join: "1445/07/03هـ",
      status: "active"
    },
    "1003": {
      name: "سارة القحطاني",
      major: "بكالوريوس محاسبة — المستوى الرابع",
      committee: "إدارة الإعلام",
      level: "المستوى الرابع",
      join: "1446/05/22هـ",
      status: "inactive"
    }
  };

  /* ----- نموذج استعلام العضوية ----- */
  const form = document.getElementById('membershipForm');
  const input = document.getElementById('memberId');
  const msg = document.getElementById('formMsg');
  const card = document.getElementById('idCard');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = input.value.trim();

    if (!id) {
      showMsg('الرجاء إدخال رقم العضوية.', true);
      card.hidden = true;
      return;
    }

    const member = MEMBERS[id];

    if (!member) {
      showMsg('لا يوجد عضو بهذا الرقم. تأكد من الرقم وحاول مرة أخرى.', true);
      card.hidden = true;
      return;
    }

    showMsg('تم العثور على العضو بنجاح.', false);
    fillCard(id, member);
  });

  function showMsg(text, isError) {
    msg.textContent = text;
    msg.classList.toggle('error', isError);
  }

  function fillCard(id, member) {
    document.getElementById('cardAvatar').textContent = member.name.trim().charAt(0);
    document.getElementById('cardName').textContent = member.name;
    document.getElementById('cardMajor').textContent = member.major;
    document.getElementById('cardId').textContent = id;
    document.getElementById('cardCommittee').textContent = member.committee;
    document.getElementById('cardLevel').textContent = member.level;
    document.getElementById('cardJoin').textContent = member.join;

    const statusEl = document.getElementById('cardStatus');
    if (member.status === 'active') {
      statusEl.textContent = 'عضوية نشطة';
      statusEl.classList.remove('inactive');
    } else {
      statusEl.textContent = 'عضوية غير نشطة';
      statusEl.classList.add('inactive');
    }

    card.hidden = false;
    // إعادة تشغيل الحركة
    card.style.animation = 'none';
    void card.offsetWidth;
    card.style.animation = '';
  }

});
