 /*Kullanıcı istediği kadar not girebilsin (ör. 3 tane veya 8 tane).
Notlar bir diziye kaydedilsin.
Fonksiyonlar şunları hesaplasın:
/Ortalama not
En yüksek not
En düşük not
Ortalama 50’nin üstündeyse “Geçti”, değilse “Kaldı” mesajı verilsin.
Bonus: Öğrenci ismini de alsın ve sonucu "Ahmet, ortalaman 62, geçtin." gibi yazsın.*/
  
 let ogrenciIsmi = prompt("Kullanıcı Adınızı Giriniz:");
 let ogrenciNotlari = [];
 let not = Number(prompt("Notunuzu Giriniz:"));
 ogrenciNotlari.push(not);
 let devam = prompt("Başka not girmek istiyor musunuz? (Evet/Hayır)").toLowerCase();
  while(devam!== "evet" && devam!=="hayır") {
    devam = prompt("Lütfen sadece Evet veya Hayır olarak cevaplayınız. Başka not girmek istiyor musunuz? (Evet/Hayır)").toLowerCase();
  }
   while(devam === "evet") {
        not = Number(prompt("Notunuzu Giriniz:"));
        ogrenciNotlari.push(not);
        devam = prompt("Başka not girmek istiyor musunuz? (Evet/Hayır)").toLowerCase();
        if(devam === "hayır") {
            console.log("Not ortalamaniz hesaplanıyor...");
            break;
        }
    }
     let ogrenciNotlariToplami = 0;
for(let i=0; i<ogrenciNotlari.length; i++) {
     ogrenciNotlariToplami =ogrenciNotlariToplami+ ogrenciNotlari[i];
 }
       let notOrta = ogrenciNotlariToplami/ogrenciNotlari.length;
  function sinavSonucu() {
        if(notOrta>=50) {
        console.log(ogrenciIsmi + ", Tebrikler, Geçtiniz! Not Ortalamanız: " + notOrta);
       } else {
        console.log(ogrenciIsmi + " Maalesef, Kaldınız! Not Ortalamanız: " + notOrta);
    }
}
sinavSonucu();
    let enYuksekSayi = ogrenciNotlari[0]; 
    let enDusukSayi = ogrenciNotlari[0];
for(let i=0; i<ogrenciNotlari.length; i++) {
    if(ogrenciNotlari[i]>enYuksekSayi) 
        enYuksekSayi = ogrenciNotlari[i];
    
    if(ogrenciNotlari[i]<enDusukSayi) {
        enDusukSayi = ogrenciNotlari[i];
    }
}
        console.log("en yüksek not: " + enYuksekSayi);
        console.log("en düşük not: " + enDusukSayi);
        console.log("not ortalaması: " + notOrta);
    
 
 