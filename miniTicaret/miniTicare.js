/*Amaç:
Bir mağazadaki ürünleri analiz etmek, filtrelemek ve özet istatistikleri göstermek.

Adımlar:
Başlangıç verisi:


filter:
 1000 TL üzerindeki ürünleri "premium" kategorisine al.
reduce:
 Toplam stok değerini hesapla (örnek: tüm fiyatların toplamı).
map:
 Her ürünün adının başına kategori bilgisini ekle:

Electronics - Laptop
Education - Book
forEach:
 Tüm ürünleri konsola sıralı şekilde yazdır.
callback:
 Yeni ürün eklerken callback kullan:


Callback içinde son eklenen ürünün adını yazdır.
*/
const products = [
  { name: "Laptop", category: "Electronics", price: 2500 },
  { name: "Mouse", category: "Electronics", price: 200 },
  { name: "Book", category: "Education", price: 80 },
  { name: "Pen", category: "Education", price: 10 },
  { name: "Shoes", category: "Clothing", price: 500 }
];

const premium=products.filter(product=>product.price>=1000)
const toplamDeger=products.reduce((sum,product)=>sum+product.price, 0)
const add= products.map(product => ({
    ...product, name: `${product.category} - ${product.name}` 
}));

products.sort((a,b)=>b.price-a.price);
products.forEach(product=>{ console.log(`${product.name} - Fiyat: ${product.price}`)});

function addProduct(newProduct, callback) {
  products.push(newProduct);
  callback(products);
}
addProduct(
  { name: "Tablet", category: "Electronics", price: 1200 },
  (allProducts) => {
    const added = allProducts[allProducts.length - 1];  // dizinin son elemanı = yeni eklenen ürün
    console.log(`Yeni ürün eklendi: ${added.name}`);
  }
);