# Şömineli oda: kısa tasarım

## Amaç
Kız arkadaşı sayfayı açtığında emek verilmiş, yılbaşı havasında, dolu dolu bir oda görsün.

Kullanıcının istedikleri: 12 hediye kutusu, animasyonlu açılış, daha yaratıcı bir arka plan, şömine, yılbaşı konsepti, çam ağacı. Geri kalan her şey Claude'un önerisi.

## Sahne
Gece, sıcak bir oda: ortada şömine ve üstünde saat, solda pencere, sağda süslü çam ağacı. 12 kutu ağacın dibinde yığılı durur.

Sayfa her açılışta karanlıktır; duvardaki düğme odayı aydınlatır ve şömineyi yakar. Düğme kapalıyken kutulara basılamaz.

Oda ilk günden tamamen süslüdür; kutu açmak arka planı değiştirmez (17 Aralık'ta kullanıcı kararı, önceki kademeli süsleme kaldırıldı). Duvar saati gerçek saati gösterir. Havai fişekler yalnızca 31 Aralık'ta görünür.

## Kurallar
- Kutularda numara yok. Her gün istediği bir kutuyu açar; içinden `icerik.js` sırasındaki bir sonraki hediye ve notu çıkar. Kaçırılan günler birikir.
- Açılan kutular aynı telefonda açık kalır.
- Tarih kilidi, kutu açılış animasyonu ve `icerik.js` aynı kalır.
- `?onizleme` ile bütün akış baştan sona denenebilir, kayıt tutulmaz.

## Yapım
- Oda SVG ile çizilir, ateş WebGL shader ile üretilir. Kütüphane ve derleme adımı yok.
- WebGL yoksa çizim alev gösterilir. Hareket azaltma açıksa sahne durağan kalır.
- Ateş düşük çözünürlükte çalışır; kutu açılırken ve sekme arka plandayken durur.

## Olmayacaklar
- Ses yok.
- Sahne kutulara basmayı zorlaştırmayacak. 375 px genişlikte her kutu en az 44 px olacak, yana kaydırma olmayacak.

## Değerlendirilen yollar
- **A. Kutular odanın içinde (seçilen):** sayfa tek resim gibi görünür; telefonda kutular küçülür. Claude önerdi, kullanıcı seçti.
- **B. Oda üstte, kutular raflarda:** yapması kolay, kutular büyük; telefonda kaydırınca oda gözden kaybolur.

## Bitti sayılması için
Telefon ve masaüstü boyutunda 0 ve 12 açık kutuyla görüntü kontrol edilir. Akış baştan sona denenir; WebGL'siz ve azaltılmış hareketli hâllere de bakılır.
