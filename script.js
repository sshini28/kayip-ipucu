const blackwoodClues = [
"Çekmece açık, vasiyetin bir bölümü yerde. Pencere kapalı ve belirgin zorla giriş izi yok. Oda olaydan önce düzenliymiş.",
"İlk adli değerlendirme olayın 21.50–22.20 arasında gerçekleşmiş olabileceğini söylüyor. Bu aralık kesin saat değil.",
"Kapı kilidi dışarıdan anahtarla da çevrilebiliyor. Kilitli oda tek başına failin kim olduğunu göstermez.",
"Yırtılmış vasiyet, Victor'un aile hesaplarını yeniden inceleteceğini gösteriyor. Değişiklikten en çok Elif etkilenecek; bu onu şüpheli gösteren bir yanıltıcı iz.",
"Finans defterinde karşılığı bulunmayan hesaba transferler var. Onay kayıtlarında Selim'in hukuk bürosuna ait işaret görülüyor.",
"Victor'un yarım mektubundaki hesap numarası, finans defterindeki şüpheli hesapla eşleşiyor.",
"Güvenlik kaydında Selim'in aracı 22.26'da çıkıyor; ifadesinde 21.30'da ayrıldığını söylemişti.",
"Murat, Selim'i çalışma odasına giden koridorda gördüğünü söylüyor. Elif yalnızca tartışmayı doğruluyor; cinayeti gördüğünü iddia etmiyor."
];
const morClues = [
"Üzüm'ün evinde zorla giriş izi yok. Masasında araştırma notları ve düzenlenmiş gazete kupürleri bulunuyor. Olay yeri fotoğrafı tek başına fail belirlemez.",
"Adli zaman aralığı 21.45–22.15. Bu aralıkta şüphelilerin söyledikleriyle giriş kayıtlarını karşılaştır.",
"Emir'in boşanma dosyasında sert mesajlar ve mal paylaşımı tartışması var. Ancak görüşme kayıtları olay saatinin bir bölümünde başka yerde olduğunu destekliyor; öfke tek başına kanıt değil.",
"Cevdet'in imzasız mektupları ve hediyeleri takıntılı hayranlığını gösteriyor. Fakat binaya girdiğini gösteren doğrulanmış bir kayıt yok.",
"Veysel, Üzüm'ün araştırmasını durdurmak için gazete yönetimine baskı yapmış. Matbaa kayıtları onun 21.00'den önce gazeteden ayrıldığını gösteriyor.",
"Park yeri tutanağı, Ali Rıza ile Üzüm arasında üç gün önce tartışma yaşandığını doğruluyor. Ali Rıza bunu küçük bir mesele olarak anlatıyor.",
"Apartman giriş kaydında 21.56'da tanımsız bir ziyaretçi kartı kullanılmış. Kart, Ali Rıza'nın dairesine teslim edilmişti; kendisi o gece dışarı çıkmadığını söyledi.",
"Ali Rıza'nın not defterinde mahalleye dair yargılayıcı, “namus” vurgulu cümleler var. Bu düşünceler bir suçun gerekçesi değil, tehlikeli bir takıntının işareti.",
"Ali Rıza, polis ilk açıklamayı yapmadan önce Üzüm ile Cevdet arasında olduğu iddia edilen özel ilişkiyi ayrıntısıyla anlatıyor. Bu bilgiyi nereden bildiği konusunda çelişkili cevap veriyor.",
"İfadeler, giriş kaydı ve not defteri birlikte değerlendirildiğinde, Ali Rıza'nın kendi çarpık ahlak anlayışıyla Üzüm'ün hayatına hükmetmeye kalktığı ortaya çıkıyor. Üzüm'ün gerçekten iki ilişki yaşadığına dair kesin kanıt yok; bu, katilin varsayımı ve mahalle dedikodusuydu."
];
const blackwoodExamined = new Set();
const morExamined = new Set();
const level1Key = "ki_blackwood_solved_v1";
const level2Key = "ki_uzum_solved_v1";

function setupClues(containerId, clues, examined, scoreId) {
  const cards = document.querySelectorAll(`#${containerId} .clue-card`);
  cards.forEach((card, index) => {
    const detail = document.createElement("p");
    detail.className = "clue-detail";
    detail.hidden = true;
    detail.textContent = clues[index];
    card.appendChild(detail);
    card.addEventListener("click", () => {
      detail.hidden = !detail.hidden;
      examined.add(index);
      card.classList.add("clue-inspected");
      document.getElementById(scoreId).textContent = `İncelenen kanıt: ${examined.size} / ${clues.length}`;
    });
  });
}
setupClues("clues1", blackwoodClues, blackwoodExamined, "score1");

function showResult(id, type, html) {
  const box = document.getElementById(id);
  box.innerHTML = html;
  box.className = `result-box ${type}`;
}
function updateLevels() {
  const solved1 = localStorage.getItem(level1Key) === "true";
  const solved2 = localStorage.getItem(level2Key) === "true";
  const card2 = document.getElementById("level-card-2");
  const btn = document.getElementById("level2-open");
  const content = document.getElementById("level2-content");
  const banner = document.getElementById("lock-banner");
  document.getElementById("status1").textContent = solved1 ? "✓ Çözüldü" : "Açık dosya";
  document.getElementById("status2").textContent = solved2 ? "✓ Çözüldü" : solved1 ? "Açıldı" : "🔒 Blackwood çözülmeli";
  const innerLevel2 = document.getElementById("level2-content");
  if (innerLevel2) innerLevel2.hidden = !solved1;
  if (solved1) {
    card2.classList.remove("locked");
    btn.disabled = false;
    btn.textContent = solved2 ? "İkinci Seviyeyi Tekrar Aç" : "İkinci Seviyeyi Aç";
    banner.textContent = solved2 ? "Blackwood dosyası çözüldü. İkinci soruşturma açık." : "Blackwood dosyası çözüldü. İkinci soruşturma açılabilir.";
  } else {
    btn.disabled = true;
    content.hidden = true;
    banner.textContent = "🔒 Bu dosya Blackwood Cinayeti çözülmeden açılmaz.";
  }
}
document.getElementById("level2-open").addEventListener("click", () => {
  if (localStorage.getItem(level1Key) === "true") {
    const inner = document.getElementById("level2-content");
    if (inner) inner.hidden = false;
    showScreen("level2");
  }
});
let morSetup = false;
function setupMorIfNeeded() {
  if (morSetup) return;
  setupClues("clues2", morClues, morExamined, "score2");
  morSetup = true;
}
function checkLevel1() {
  const suspect = document.getElementById("suspect-choice").value;
  const motive = document.getElementById("motive-choice").value;
  if (!suspect || !motive) return showResult("result1","error","<h3>Dosya Eksik</h3><p>Bir şüpheli ve bir motivasyon seç.</p>");
  if (blackwoodExamined.size < blackwoodClues.length) return showResult("result1","error",`<h3>İnceleme Devam Ediyor</h3><p>Önce bütün kanıtları incele: ${blackwoodExamined.size}/${blackwoodClues.length}</p>`);
  if (suspect === "selim" && motive === "sir") {
    localStorage.setItem(level1Key,"true");
    showResult("result1","success",`<h3>Seviye 1 Çözüldü!</h3><p><strong>Katil:</strong> Selim Aras</p><p><strong>Motivasyon:</strong> Gizli mali işlemlerinin ortaya çıkmasını engellemek.</p><p>Victor, aile hesaplarındaki açıklanamayan aktarımları fark etmişti. Ertesi sabah hesapları inceletmeyi planlıyordu. Selim'in 21.30'da ayrıldığını söylemesi, aracının 22.26'da çıkmasıyla çelişti. Vasiyet Elif'i şüpheli gösterse de finans kayıtları, mektup ve güvenlik kaydı Selim'in gerçek sırrını ortaya çıkardı.</p><p><strong>Birinci dosya kapatıldı. Seviye 2 artık açılabilir.</strong></p>`);
    updateLevels();
  } else showResult("result1","error","<h3>Çözüm Eksik</h3><p>Bu seçim tüm kanıtları açıklamıyor. Vasiyetin Elif'i neden şüpheli gösterdiğini, finans defterini ve araç kaydını birlikte değerlendir.</p>");
}
function checkLevel2() {
  const suspect = document.getElementById("suspect2").value;
  const motive = document.getElementById("motive2").value;
  if (!suspect || !motive) return showResult("result2","error","<h3>Dosya Eksik</h3><p>Şüpheliyi ve motivasyonu seç.</p>");
  if (morExamined.size < morClues.length) return showResult("result2","error",`<h3>İnceleme Devam Ediyor</h3><p>Kanıtların hepsini incele: ${morExamined.size}/${morClues.length}</p>`);
  if (suspect === "ali" && motive === "namus") {
    localStorage.setItem(level2Key,"true");
    showResult("result2","success",`<h3>Seviye 2 Çözüldü!</h3><p><strong>Katil:</strong> Ali Rıza Tekin</p><p><strong>Motivasyon:</strong> Kendi çarpık “namus” anlayışıyla başkasının hayatına hükmetme takıntısı.</p><p>Emir'in boşanma kavgası, Cevdet'in takıntılı mektupları ve Veysel'in haberi susturma girişimi güçlü şüphelerdi. Ancak Ali Rıza'nın ziyaretçi kartı, evden çıkmadığı iddiasıyla çelişen kayıt, not defterindeki yargılayıcı düşünceler ve polisten önce bildiği ayrıntılar birbirini tamamladı.</p><p>Ali Rıza, Üzüm'ün hem evli olduğu hâlde Cevdet'le ilişki yaşadığına dair mahalle dedikodusunu gerçek sanmıştı. Bu iddia doğrulanmış değildi. Kendi kendini “mahalle namusunu temizleyen” biri olarak görmesi, cinayeti haklı kılmaz; bu, suçunu örtmeye çalıştığı çarpık ve tehlikeli bir düşünceydi.</p><p><strong>İkinci dosya kapatıldı.</strong></p>`);
    updateLevels();
  } else showResult("result2","error","<h3>Çözüm Eksik</h3><p>Görünür çatışmaların ötesine bak. Apartman kaydı, Ali Rıza'nın notları ve ifadesindeki bilgi çelişkisini birlikte incele.</p>");
}
updateLevels();


/* Screen navigation: each case is a separate view, not a long page below the previous case. */
function showScreen(name) {
  const map = {
    home: "home-screen",
    levels: "levels-screen",
    level1: "level1-screen",
    level2: "level2-screen"
  };
  if (name === "level2" && localStorage.getItem(level1Key) !== "true") {
    showScreen("levels");
    const result = document.getElementById("result1");
    if (result) {
      result.innerHTML = "<h3>Dosya henüz açılmadı</h3><p>Önce Blackwood Cinayeti'ni doğru çözmelisin. Ardından Seviye 2 kartındaki buton aktif olacak.</p>";
      result.className = "result-box error";
    }
    return;
  }
  Object.values(map).forEach(id => {
    const screen = document.getElementById(id);
    if (screen) screen.hidden = true;
  });
  const target = document.getElementById(map[name] || map.home);
  if (target) target.hidden = false;
  window.scrollTo({top:0,behavior:"smooth"});
  if (name === "level2") setupMorIfNeeded();
  if (name === "levels") updateLevels();
}
document.querySelectorAll("[data-screen]").forEach(control => {
  control.addEventListener("click", event => {
    event.preventDefault();
    const screenName = control.dataset.screen;
    if (screenName === "level2" && localStorage.getItem(level1Key) !== "true") {
      showScreen("levels");
      return;
    }
    showScreen(screenName);
  });
});
