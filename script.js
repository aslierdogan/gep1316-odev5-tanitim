// 1. Etkileşim (temaDegistir): Düğmeye tıklandığında karanlikMod değişkenini tersine çevirir, body etiketine karanlik-tema sınıfını ekleyip çıkararak tema geçişi sağlar.
const temaBtn = document.getElementById("tema-btn");
let karanlikMod = false;

temaBtn.addEventListener("click", function () {
  karanlikMod = !karanlikMod;
  if (karanlikMod) {
    document.body.classList.add("karanlik-tema");
    temaBtn.textContent = "Aydınlık Mod";
  } else {
    document.body.classList.remove("karanlik-tema");
    temaBtn.textContent = "Karanlık Mod";
  }
});

// 2. Etkileşim (formDogrula): Form gönderilmeden önce ad ve e-posta alanlarını kontrol eder; boş veya hatalı girişte uyarı verir, geçerliyse sonucu güvenli textContent ile yazdırır.
const form = document.getElementById("iletisim-form");
const formMesaj = document.getElementById("form-mesaj");

form.addEventListener("submit", function (olay) {
  olay.preventDefault();
  const ad = document.getElementById("ad-soyad").value.trim();
  const eposta = document.getElementById("eposta").value.trim();

  if (ad === "") {
    formMesaj.textContent = "Lütfen adınızı ve soyadınızı boş bırakmayınız.";
    formMesaj.style.color = "#b91c1c";
  } else if (!eposta.includes("@") || !eposta.includes(".")) {
    formMesaj.textContent = "Lütfen '@' ve '.' içeren geçerli bir e-posta adresi giriniz.";
    formMesaj.style.color = "#b91c1c";
  } else {
    formMesaj.textContent = "Teşekkürler " + ad + ", mesajınız güvenli şekilde doğrulandı.";
    formMesaj.style.color = "#15803d";
    form.reset();
  }
});

// 3. Etkileşim (ipucuGoster): Düğmeye her tıklandığında dizi içindeki çalışma ipuçlarını sırayla ekrana yazar ve sayaç değişkenini bir sonraki elemana ilerletir.
const ipucuBtn = document.getElementById("ipucu-btn");
const ipucuMetin = document.getElementById("ipucu-metin");
const ipuclar = [
  "Excel Power Query ile tekrarlayan veri temizleme adımlarını otomatikleştirebilirsiniz.",
  "Python sözlük (dictionary) yapısı anahtar-değer eşleşmelerinde hızlı erişim sağlar.",
  "Web formlarında kullanıcı girdilerini her zaman textContent ile yazdırarak XSS riskini önleyin."
];
let ipucuSayaci = 0;

ipucuBtn.addEventListener("click", function () {
  ipucuMetin.textContent = ipuclar[ipucuSayaci];
  ipucuSayaci = (ipucuSayaci + 1) % ipuclar.length;
});