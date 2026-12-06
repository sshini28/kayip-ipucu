
/* =====================================
   KAYIP İPUCU
   BLACKWOOD CİNAYETİ - OYUN SİSTEMİ
===================================== */

// Bütün kanıtların ayrıntıları
const kanitDetaylari = [
    {
        baslik: "Olay Yeri İncelemesi",
        detay: "Çalışma odasında masa çekmecesi açık. Vasiyetin bir bölümü yerde. Pencere kapalı ve içeride zorla girişe dair belirgin bir iz yok. Oda, olaydan önce düzenli görünüyordu."
    },
    {
        baslik: "Adli İnceleme Raporu",
        detay: "İlk değerlendirmeye göre olayın 21.50 ile 22.20 arasında gerçekleşmiş olması mümkün. Bu aralık kesin saat değildir; diğer bulgularla birlikte değerlendirilmelidir."
    },
    {
        baslik: "Kapı ve Kilit",
        detay: "Kapının kilidi dışarıdan anahtarla da çevrilebilen türdendir. Bu nedenle kapının kilitli bulunması, odada yalnızca tek kişinin olabileceğini kanıtlamaz."
    },
    {
        baslik: "Yırtılmış Vasiyet",
        detay: "Vasiyetin kalan bölümünde Victor'un aile hesaplarını yeniden inceleteceği yazıyor. Belgenin devamı eksik. Bu değişiklikten en çok etkilenecek kişi Elif Blackwood."
    },
    {
        baslik: "Finans Defteri",
        detay: "Defterde birkaç ödeme, resmi kayıtlarda karşılığı olmayan bir hesaba aktarılmış. Bu işlemlerin onayında avukatlık bürosuna ait bir kayıt bulunuyor."
    },
    {
        baslik: "Mürekkep ve Evrak",
        detay: "Victor'un masasında yarım kalmış bir mektup var. Mektuptaki hesap numarası, finans defterindeki şüpheli hesapla eşleşiyor. Bu, Victor'un araştırma yaptığını gösteriyor."
    },
    {
        baslik: "Güvenlik Kaydı",
        detay: "Kayıtta Selim'in aracı 22.26'da malikâneden çıkıyor. Selim ifadesinde 21.30'da ayrıldığını söylemişti. Kayıt, ifadesiyle uyuşmuyor."
    },
    {
        baslik: "Tanık İfadeleri",
        detay: "Murat, Selim'i akşam saatlerinde çalışma odasına giden koridorda gördüğünü söylüyor. Elif'in ifadesi ise yalnızca tartışmayı doğruluyor; cinayeti gördüğünü söylemiyor."
    }
];


// İncelenen kanıtları tutar
let incelenenKanitlar = new Set();


// =====================================
// KANIT KARTLARINI HAZIRLA
// =====================================

function kanitlariHazirla() {

    const kartlar = document.querySelectorAll(".clue-card");

    kartlar.forEach((kart, index) => {

        // Kanıt listesinde karşılığı yoksa işlem yapma
        if (!kanitDetaylari[index]) {
            return;
        }

        // Daha önce eklenmiş açıklamayı tekrar ekleme
        let ayrinti = kart.querySelector(".clue-detail");

        if (!ayrinti) {

            ayrinti = document.createElement("p");
            ayrinti.className = "clue-detail";
            ayrinti.hidden = true;

            ayrinti.textContent =
                kanitDetaylari[index].detay;

            kart.appendChild(ayrinti);
        }

        // Kartın tıklanabilir olduğunu belirt
        kart.style.cursor = "pointer";

        // Kart tıklanınca açıklamayı aç veya kapat
        kart.addEventListener("click", function () {

            ayrinti.hidden = !ayrinti.hidden;

            // Kanıtı incelenmiş olarak işaretle
            incelenenKanitlar.add(index);

            kart.classList.add("clue-inspected");

            puaniGuncelle();

        });

    });

}


// =====================================
// İNCELEME SAYACINI GÜNCELLE
// =====================================

function puaniGuncelle() {

    let alan = document.getElementById("detective-score");

    // Sayaç henüz oluşturulmadıysa oluştur
    if (!alan) {

        alan = document.createElement("p");
        alan.id = "detective-score";

        const kanitBolumu =
            document.getElementById("kanitlar");

        if (kanitBolumu) {
            kanitBolumu.appendChild(alan);
        }
    }

    if (alan) {

        alan.textContent =
            "İncelenen kanıt: " +
            incelenenKanitlar.size +
            " / " +
            kanitDetaylari.length;

    }

}


// =====================================
// KATİL VE MOTİVASYON KONTROLÜ
// =====================================

function tahminiKontrolEt() {

    const katil =
        document.getElementById("suspect-choice").value;

    const motivasyon =
        document.getElementById("motive-choice").value;

    const sonuc =
        document.getElementById("sonuc");


    // Seçimler yapılmadıysa
    if (!katil || !motivasyon) {

        sonuc.innerHTML = `
            <h3>Dosya Eksik</h3>
            <p>
                Önce bir şüpheli ve cinayetin nedenini seçmelisin.
            </p>
        `;

        sonuc.className = "result-box error";
        return;
    }


    // Bütün kanıtlar incelenmeli
    if (incelenenKanitlar.size < kanitDetaylari.length) {

        sonuc.innerHTML = `
            <h3>İnceleme Devam Ediyor</h3>
            <p>
                Dosyadaki bütün kanıtları henüz incelemedin.
            </p>
            <p>
                İncelenen kanıt:
                ${incelenenKanitlar.size} / ${kanitDetaylari.length}
            </p>
        `;

        sonuc.className = "result-box error";
        return;
    }


    // DOĞRU ÇÖZÜM
    if (katil === "selim" && motivasyon === "sir") {

        sonuc.innerHTML = `
            <h3>Dosya Çözüldü</h3>

            <p>
                <strong>Katil:</strong> Selim Aras
            </p>

            <p>
                <strong>Motivasyon:</strong>
                Gizli mali işlemlerinin ortaya çıkmasını engellemek.
            </p>

            <hr>

            <p>
                Victor Blackwood, malikânenin hesaplarında
                açıklanamayan para aktarımlarını fark etmişti.
                Ertesi sabah aile avukatını görevden almayı
                ve hesapları inceletmeyi planlıyordu.
            </p>

            <p>
                Selim, 21.30'da ayrıldığını söylemesine rağmen
                aracının 22.26'da çıkmasıyla şüpheli hâle geldi.
            </p>

            <p>
                Finans defteri, vasiyet ve Victor'un mektubu
                Selim'in sakladığı sırrı ortaya çıkardı.
            </p>

            <p>
                Kapının kilitli olması ise tek başına
                masumiyet kanıtı değildi.
            </p>

            <p>
                <strong>
                    Dedektiflik dosyası başarıyla kapatıldı.
                </strong>
            </p>
        `;

        sonuc.className = "result-box success";

    }


    // YANLIŞ ÇÖZÜM
    else {

        sonuc.innerHTML = `
            <h3>Çözüm Eksik</h3>

            <p>
                Seçimin kanıtların tamamını açıklamıyor.
            </p>

            <p>
                Şüphelilerin ifadelerini güvenlik kaydıyla
                karşılaştır.
            </p>

            <p>
                Vasiyetin ve finans defterinin
                kimin için tehlike oluşturduğunu düşün.
            </p>
        `;

        sonuc.className = "result-box error";

    }

}


// =====================================
// SAYFA YÜKLENDİĞİNDE BAŞLAT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    kanitlariHazirla();

});
