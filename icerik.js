// Hediyeler ve notlar. Sadece bu dosyayı değiştirmen yeterli.
//
// SIRA: Hediyeler yukarıdan aşağıya bu sırayla çıkar. Hangi kutuyu seçerse seçsin
//       ilk açtığında 1. satır, ertesi gün 2. satır... Günde bir kutu açabilir, tarih sınırı yok.
//
// tur:    "hediye" | "kupon" | "foto" | "link"
// baslik: hediyenin adı
// metin:  hediyenin açıklaması
// not:    hediyenin yanındaki el yazısı not
// foto:   resmi bu klasöre koy, gorsel: "dosya-adi.jpg" yaz
// link:   adres: "https://..." ve dugme: "Düğmede yazacak metin"
// acilis: "2027-01-01" yazarsan o hediye bu tarihten önce açılmaz (isteğe bağlı)
//
// Köşeli parantezli [yerler] senin doldurman gerekenler.

const AYARLAR = {
  baslik: "Advent Calendar",
  altBaslik: "Her gün bir tane. Acele etmek yok, sallamak serbest.",
  ask: "Seni seviyorum",
};

const KUTULAR = [
  { tur: "kupon",  baslik: "Yarın Kahvaltı Benden", metin: "Sabah uyandığında sofra hazır olacak.",
    not: "Advent calendar istemiştin, ben de yazılımcı usulü yaptım. İlk hediyen yarın sabah seni bekliyor. Bu gece güzelce uyu, çayı ben demlerim." },
  { tur: "kupon",  baslik: "Trendyol Hediye Çeki", metin: "Almak istediğin elbise için.",
    not: "Hani elbise almak istiyordun ya, işte zamanı geldi. En çok hangisi içine siniyorsa onu seç. Giydiğinde ilk gören ben olayım, tek şartım bu." },
  { tur: "kupon",  baslik: "Film seçme hakkı", metin: "Bu akşam ne izleyeceğimize sen karar veriyorsun.",
    not: "İtiraz hakkım yok. Uyuyakalma hakkım saklı." },
  { tur: "hediye", baslik: "Senin Çiçeğin", metin: "Bugün masanda lilyumlar var.",
    not: "İş ne kadar yoğun olursa olsun, bugün masana her baktığında bir gülümse. Akşam görüşünce kokusunu bana anlatırsın." },
  { tur: "kupon",  baslik: "Kahve Molası", metin: "Bugün bir kahveye kaçıyoruz. Yeri sen seç, yanına tatlıyı unutma.",
    not: "Soğuk bir kış günü, iki sıcak kahve ve karşımda sen. Bundan güzel mola mı olur?" },
  { tur: "kupon",  baslik: "Rossmann Hediye Çeki", metin: "Ne istersen al.",
    not: "Bu çek sadece senin için. İhtiyaç listesi yapmak yok, canın ne çekiyorsa onu al. Kendini şımart, çok hak ettin." },
  { tur: "kupon",  baslik: "Bu Akşam Dışarıdayız", metin: "Güzel bir restoranda akşam yemeği. Masa ayrıldı, sen sadece hazırlan.",
    not: "En sevdiğin elbiseyi giy, acele etme, ben beklerim. Bu akşam sadece ikimiz, güzel bir masa ve bitmeyen sohbet." },
  { tur: "kupon",  baslik: "Buz Pateni", metin: "Bugün buz pistine gidiyoruz. Üşüyünce de sıcak çikolata içeriz.",
    not: "Düşersem gülmek serbest, ama sen düşersen tutmak benim işim. Elimi bırakma yeter." },
  { tur: "kupon",  baslik: "Masaj Çeki", metin: "Bali masajına gidiyoruz. Günü sen seç.",
    not: "Gitmek istediğini unutmadım. Bütün yıl koşturdun, şimdi biraz da sen dinlen. Masajı ben yapmıyorum, merak etme, işin ehline götürüyorum." },
  { tur: "kupon",  baslik: "Oyun Gecesi", metin: "Bu akşam yeni bir kutu oyunu açıyoruz. Atıştırmalıklar hazır, masa kuruldu.",
    not: "Kural basit: kaybeden bulaşıkları yıkar. Sana kıyak geçmeyeceğim ama kazanırsan da itiraz etmem." },
  { tur: "kupon",  baslik: "Şarap Gecesi", metin: "Şarap, peynir, mumlar, müzik. Bütün hazırlık benden.",
    not: "Bu gece hiçbir şeye elini sürmüyorsun. Sen sadece gel, kadehini al, yanıma otur. Şişe bitene kadar uzun uzun konuşalım." },
  { tur: "hediye", baslik: "Son Kutu", metin: "Bu seferki ekranda değil. Gözlerini kapat, elini uzat.", acilis: "2027-01-01",
    not: "12 kutu boyunca her seferinde yüzünü merak ettim. Bu takvim bitti ama biz yeni başlıyoruz. Yeni yılda da her günüm seninle olsun. Seni çok seviyorum. Mutlu yıllar." },
];
