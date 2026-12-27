(function () {
  var form = document.getElementById('iletisim-formu');
  var ozet = document.getElementById('hata-ozeti');
  var basari = document.getElementById('basari');
  var mesajAlani = document.getElementById('mesaj');
  var sayac = document.getElementById('mesaj-sayac');

  var kurallar = {
    ad: function (v) {
      return v.trim().length >= 2 ? '' : 'Ad soyad en az 2 karakter olmalı.';
    },
    eposta: function (v) {
      var e = v.trim();
      if (!e) return 'E-posta boş olamaz.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? '' : 'Geçerli bir e-posta gir (örn. ad@ornek.com).';
    },
    mesaj: function (v) {
      var n = v.trim().length;
      if (n < 10) return 'Mesaj en az 10 karakter olmalı.';
      if (n > 500) return 'Mesaj en fazla 500 karakter olabilir.';
      return '';
    }
  };

  function alanGoster(id, hata) {
    var girdi = document.getElementById(id);
    var p = document.getElementById(id + '-hata');
    if (hata) {
      girdi.setAttribute('aria-invalid', 'true');
      p.textContent = hata;
      p.hidden = false;
    } else {
      girdi.removeAttribute('aria-invalid');
      p.textContent = '';
      p.hidden = true;
    }
  }

  function sayaciGuncelle() {
    sayac.textContent = mesajAlani.value.length + ' / 500';
  }

  Object.keys(kurallar).forEach(function (id) {
    var girdi = document.getElementById(id);
    girdi.addEventListener('blur', function () {
      alanGoster(id, kurallar[id](girdi.value));
    });
  });
  mesajAlani.addEventListener('input', sayaciGuncelle);

  form.addEventListener('submit', function (olay) {
    olay.preventDefault();
    basari.hidden = true;

    var hatalar = [];
    Object.keys(kurallar).forEach(function (id) {
      var hata = kurallar[id](document.getElementById(id).value);
      alanGoster(id, hata);
      if (hata) hatalar.push({ id: id, hata: hata });
    });

    if (hatalar.length) {
      ozet.textContent = '';
      var baslik = document.createElement('p');
      baslik.textContent = '⚠ Mesaj gönderilemedi. Şu alanları düzelt:';
      var liste = document.createElement('ul');
      hatalar.forEach(function (h) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.hata;
        li.appendChild(a);
        liste.appendChild(li);
      });
      ozet.appendChild(baslik);
      ozet.appendChild(liste);
      ozet.hidden = false;
      document.getElementById(hatalar[0].id).focus();
      return;
    }

    ozet.hidden = true;
    form.reset();
    sayaciGuncelle();
    basari.hidden = false;
  });
})();
