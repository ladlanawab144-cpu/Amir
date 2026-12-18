(function () {
  'use strict';
  var WA = '923307036629';
  var $ = function (id) { return document.getElementById(id); };
  var wa = function (text) {
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  };

  /* mobile menu */
  var burger = $('burger'), menu = $('menu');
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
  });

  /* scroll reveal */
  var items = document.querySelectorAll('.card,.box,.title');
  items.forEach(function (el) { el.classList.add('rv'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }

  /* plan buttons -> join form */
  document.querySelectorAll('.pick').forEach(function (b) {
    b.addEventListener('click', function () {
      $('jpl').value = b.getAttribute('data-plan');
      $('join').scrollIntoView({ behavior: 'smooth' });
      setTimeout(function () { $('jn').focus({ preventScroll: true }); }, 600);
    });
  });

  /* BMI */
  $('bmiForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var ft = parseFloat($('ht').value), kg = parseFloat($('wt').value);
    if (!ft || !kg) return;
    var m = ft * 0.3048, bmi = kg / (m * m);
    var cls, msg;
    if (bmi < 18.5) { cls = 'gain'; msg = 'Need To Gain Muscle'; }
    else if (bmi < 25) { cls = 'ok'; msg = 'Healthy'; }
    else { cls = 'lose'; msg = 'Need To Lose Weight'; }
    $('bmiOut').innerHTML = '<strong>' + bmi.toFixed(1) + '</strong><span class="' + cls + '">' + msg + '</span>';
    var link = $('bmiWa');
    link.hidden = false;
    link.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(
      'Assalam o Alaikum! Mujhe FREE Diet Plan chahiye.\nHeight: ' + ft + ' ft\nWeight: ' + kg + ' kg\nBMI: ' + bmi.toFixed(1) + ' (' + msg + ')');
  });

  /* join form */
  $('joinForm').addEventListener('submit', function (e) {
    e.preventDefault();
    wa('POWER HOUSE GYM - FREE Trial Booking\nName: ' + $('jn').value.trim() +
       '\nPhone: ' + $('jp').value.trim() + '\nGoal: ' + $('jg').value + '\nPlan: ' + $('jpl').value);
  });

  /* ---------- AI assistant (no API key, pure JS) ---------- */
  var chat = $('chat'), body = $('chatBody'), quick = $('quick'), input = $('chatInput');
  var state = 'idle', data = {};

  function say(text, who) {
    var d = document.createElement('div');
    d.className = 'msg ' + who; d.textContent = text;
    body.appendChild(d); body.scrollTop = body.scrollHeight;
  }
  function bot(text, delay) {
    setTimeout(function () { say(text, 'bot'); }, delay || 350);
  }
  function options(list) {
    quick.innerHTML = '';
    list.forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = o;
      b.addEventListener('click', function () { handle(o); });
      quick.appendChild(b);
    });
  }
  function start() {
    body.innerHTML = ''; data = {}; state = 'name';
    options([]);
    bot('Assalam o Alaikum! 💪 Main Power House Gym ka AI Assistant hoon.\nAap ka naam kya hai?', 100);
  }
  function suggest() {
    var w = data.weight, g = data.goal, plan, why;
    if (g === 'Weight Loss' && w >= 90) {
      plan = 'Yearly Plan - Rs. 25000';
      why = 'Aap ka weight zyada hai, isliye Personal Trainer + Diet Plan wala Yearly Plan best rahega. Full focus milega!';
    } else if (g === 'Fitness') {
      plan = 'Monthly Plan - Rs. 3000';
      why = 'Fitness ke liye Monthly Plan se shuru karein - Full Access, All Equipment aur Locker.';
    } else if (g === 'Weight Loss') {
      plan = '3 Months Plan - Rs. 7500';
      why = 'Weight loss ke liye 3 Months Plan best hai - result ke liye time chahiye, aur 1 Diet Plan FREE milta hai.';
    } else {
      plan = '3 Months Plan - Rs. 7500';
      why = 'Muscle gain ke liye 3 Months Plan best hai - consistency aur 1 FREE Diet Plan ke sath.';
    }
    data.plan = plan;
    bot('Shabash ' + data.name + '! 🔥 Aap ke liye best plan:\n👉 ' + plan + '\n' + why, 400);
    bot('Pehla din FREE trial hai! FREE Trial Book Karun?', 1100);
    state = 'confirm';
    setTimeout(function () { options(['Haan', 'Nahi']); }, 1150);
  }
  function handle(text) {
    text = String(text).trim();
    if (!text) return;
    say(text, 'me'); input.value = ''; options([]);
    var t = text.toLowerCase();

    if (state === 'name') {
      data.name = text.replace(/^(mera naam|my name is|i am|main)\s+/i, '').split(/\s+/).slice(0, 3).join(' ');
      state = 'goal';
      bot('Khush amdeed ' + data.name + ' bhai! 😎 Aap ka goal kya hai?', 350);
      setTimeout(function () { options(['Weight Loss', 'Muscle Gain', 'Fitness']); }, 400);
    } else if (state === 'goal') {
      if (/loss|lose|kam|patla|fat|motapa/.test(t)) data.goal = 'Weight Loss';
      else if (/gain|muscle|bulk|body|banana|mota/.test(t)) data.goal = 'Muscle Gain';
      else if (/fit/.test(t)) data.goal = 'Fitness';
      else { bot('Please Weight Loss, Muscle Gain ya Fitness mein se chunein 🙂', 300); options(['Weight Loss', 'Muscle Gain', 'Fitness']); return; }
      state = 'weight';
      bot('Zabardast! ' + data.goal + ' ke liye hum aap ko beast bana denge 🦁\nAap ka weight kitna hai (kg mein)?', 350);
    } else if (state === 'weight') {
      var n = parseFloat(t.replace(/[^0-9.]/g, ''));
      if (!n || n < 25 || n > 300) { bot('Sahi weight kg mein likhein, jaise 70.', 300); return; }
      data.weight = n; suggest();
    } else if (state === 'confirm') {
      if (/^(haan|han|haa|ha|yes|y|ji|jee|ok|okay|zaroor|book|kar do|kardo)/.test(t)) {
        state = 'done';
        bot('Mubarak ho ' + data.name + '! ✅ Aap ki FREE Trial booking WhatsApp par bheji ja rahi hai. Hum aap ka intezar karenge. Train like a beast! 💪🔥', 350);
        setTimeout(function () {
          wa('POWER HOUSE GYM - FREE Trial Booking (AI Assistant)\nName: ' + data.name + '\nGoal: ' + data.goal +
             '\nWeight: ' + data.weight + ' kg\nSuggested Plan: ' + data.plan);
        }, 900);
        setTimeout(function () { options(['Dobara shuru karein']); }, 1000);
      } else if (/^(nahi|nahin|no|na|nope)/.test(t)) {
        state = 'done';
        bot('Koi baat nahi ' + data.name + '! Jab ready hon, "Join Now" form ya WhatsApp 0330 7036629 par rabta karein. Hum yahin hain 💪', 350);
        setTimeout(function () { options(['Dobara shuru karein']); }, 400);
      } else { bot('Haan ya Nahi mein jawab dein: FREE Trial Book Karun?', 300); options(['Haan', 'Nahi']); }
    } else {
      start();
    }
  }

  $('aiFab').addEventListener('click', function () {
    chat.hidden = !chat.hidden;
    if (!chat.hidden) { if (state === 'idle') start(); input.focus(); }
  });
  $('chatClose').addEventListener('click', function () { chat.hidden = true; });
  $('chatForm').addEventListener('submit', function (e) { e.preventDefault(); handle(input.value); });
})();
