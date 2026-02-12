# CV Maker

Basit ve form tabanlı bir CV (özgeçmiş) oluşturucudur. Tek sayfalık ara yüzte kişisel bilgiler, eğitim, deneyim, projeler ve sertifikalar tanımlanarak anında profesyonel görünümlü bir önizleme elde edilir. Türkçe ve İngilizce etiket desteğiyle, bölümlerin sırası ve görünürlüğü kontrol edilebilir.

## Temel Özellikler
- Bölüm sırasını ve görünürlüğünü sürükle-bırak desteği olmadan butonlarla yönetme.
- Eğitim, deneyim, projeler, beceriler, diller ve sertifikalar için çok satırlı giriş alanları.
- Seviyeye göre paragraflar yerine maddelerle düzenlenen önizleme.
- HTML5 + vanilla JavaScript ile çalışır; ekstra paket veya derleme adımı yok.
  
## Teknoloji
- Saf HTML, CSS ve JavaScript (tarayıcı tarafında çalışır).
- Yerel dosya indirme, JSON import ve `localStorage` bazlı otomatik saklama.
- Modern tarayıcılar için responsive CSS ve dinamik DOM güncellemeleri.

## Kurulum ve Çalıştırma
1. Depoyu klonla: `git clone https://github.com/Oussssn/CvMaker.git`
2. Proje dizinine gir: `cd CvMaker`
3. Herhangi bir derleme yok; `index.html` dosyasını doğrudan bir tarayıcıda aç veya `npx http-server` gibi basit bir sunucu kullan.

## Kullanım
- Form alanlarına başlık, konum, iletişim bilgileri, özet ve diller gibi temel bilgileri gir.
- `Beceriler`, `Deneyim`, `Projeler`, `Eğitim` ve `Sertifikalar` bölümlerinde `+` butonlarıyla yeni kayıt ekle.
- Bölümleri `Yukarı/Aşağı` butonlarıyla yeniden sırala ve `Görünürlük` ayarlarıyla görüntülenmesini kontrol et.
- `Önizleme` alanı kaydettiğin tüm girdileri gerçek zamanlı olarak yansıtır; istediğin zaman yazdırabilir veya `Verileri Kaydet` butonuyla JSON indirip yedekleyebilirsin.

## Veri Saklama
- `Verileri Kaydet` ile JSON olarak indirme ve aynı anda `localStorage`a yedekleme.
- `Veri Yükle`/`İçe Aktar` düğmeleri ile daha önce saklanmış JSON dosyalarından formu tekrar doldurma.

## Katkı Sağlama
- İyileştirme önerileri için bu projeyi fork’la, geliştirme yap ve `main` üzerine PR gönder.
- Yeni bileşen eklerken mevcut `app.js` içindeki render döngülerini göz önünde bulundur; kullanıcı verilerini kaybetmemek için girişleri `renderCv` fonksiyonuyla senkronize et.

## Lisans
Lisans bilgisi belirtilmemiş; istediğin lisansı ekleyip bu bölümü güncelleyebilirsin.

## İletişim
Projede takıldığın bir yer olursa [https://github.com/Oussssn](https://github.com/Oussssn) üzerinden iletişime geçebilirsin.
