let movies = ["Inception", "Matrix", "Interstellar"];
let kullanici = prompt("Bir film adi yaziniz");
kullanici = kullanici.charAt(0).toUpperCase() + kullanici.slice(1).toLowerCase();
if(movies.includes(kullanici)) {
    let cevap = prompt(`Film adi ${kullanici}. Bu film listede var. Silmek istermisin? (evet/hayir)`);
    cevap = cevap.toLowerCase();
    if (cevap === "evet") {
        let index = movies.indexOf(kullanici);
        movies.splice(index, 1);
        console.log(`${kullanici} listeden silindi.`);
    } else {
        console.log("Film silinmedi.");
    }
} else {
    let cevap = prompt(`Film adi ${kullanici}. Bu film listede yok, eklemek istermisin? (evet/hayir)`);
    cevap = cevap.toLowerCase();
    if (cevap === "evet") {
        movies.push(kullanici);
        console.log(`Film eklendi. Film adi ${kullanici}`);
    } else {
        console.log("Film eklenmedi");
    }
}
let moviesSonuc = movies.join(" , ");