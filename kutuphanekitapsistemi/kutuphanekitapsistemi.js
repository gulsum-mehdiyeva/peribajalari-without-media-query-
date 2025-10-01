/*Senaryo: Bir kütüphane, kitapları basit bir programla takip ediyor.
Adımlar:
Kitaplar array içinde objelerle saklanır:
let library = [
  { title: "Sefiller", author: "Victor Hugo", isAvailable: true },
  { title: "Suç ve Ceza", author: "Dostoyevski", isAvailable: false }
];
Yeni kitap ekleme → push.
Bir kitabı ödünç alma → if (isAvailable === true) ise false yap.
Bir kitabı iade etme → isAvailable tekrar true olur.
Tüm kitapları for döngüsü ile listeleme.
includes veya indexOf kullanarak isme göre arama (örneğin "Sefiller" var mı?).
sort ile kitapları alfabetik sıraya koyma.
*/
// kitaplar array içinde objelerle saklanır
let library = [
  { title: "Sefiller", author: "Victor Hugo", isAvailable: true },
  { title: "Suç ve Ceza", author: "Dostoyevski", isAvailable: false }
];
function tripToTheLibrary() {//okuyucu kitap alma fonksiyonu olusturma
let bookName = prompt("Hangi kitabı arıyorsunuz?");
bookName = bookName.charAt(0).toUpperCase() + bookName.slice(1).toLowerCase();
let foundBook = false;

   for (let i = 0; i < library.length; i++) {
       if(library[i].title.indexOf(bookName) !==-1 &&library[i].isAvailable === true) {
        foundBook= true;
         let response = prompt(`${bookName} kitabı kütüphanede mevcut. Almak ister misiniz? (evet/hayır)`).toLowerCase();
      if (response === "evet") {
        library[i].isAvailable = false;//kitap alındı ve kitap yeri artık boş
      } 
    else {
        console.log(`${bookName} kitabı alınmadı.`);
   }
   } if (library[i].title.indexOf(bookName) !== -1 && library[i].isAvailable === false){ // Kitap suanda yok  iade seçeneği sun
  let response = prompt(`${bookName} kitabı şu anda ödünç alınmış. İade etmek ister misiniz? (evet/hayır)`).toLowerCase();
  if (response === "evet" && library[i].isAvailable === false) {
   library[i].isAvailable = true;
   console.log(`${bookName} kitabı iade edildi.`);
  } else {
  console.log(`${bookName} kitabı iade edilmedi.`);
  }
}
  }
     if (foundBook===false) { // Kitap kütüphanede yoksa ekleme yapalim
        let response = prompt(`${bookName} kitabı kütüphanede yok. Eklemek ister misiniz? (evet/hayır)`).toLowerCase();
        if (response === "evet") {
            let author = prompt("Yeni kitabın yazarını giriniz:");
            author = author.charAt(0).toUpperCase() + author.slice(1).toLowerCase();
            library.push(
              { title: bookName,
               author: author,
               isAvailable: true });
            console.log(`${bookName} kitabı kütüphaneye eklendi.`);
        } else {
            console.log(`${bookName} kitabı eklenmedi.`);
        }
    }

    return library; // güncel kütüphaneyi döndür
}
// Fonksiyonu çağıriyorum
tripToTheLibrary();
library.sort(function(a, b) {//siralama yapdim
    return a.title.localeCompare(b.title);
});
for (let i = 0; i < library.length; i++) {//listeledim
    console.log(`${library[i].title} - ${library[i].author} - ${library[i].isAvailable ? "Mevcut" : "Ödünç"}`);
}