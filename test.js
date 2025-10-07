// Pada tahun 1949, seorang matematikawan asal India yaitu D.R Kaprekar menemukan kelompok bilangan yang disebut dengan self-numbers.

// Jika didefinisikan suatu fungsi d(n) dimana n bernilai positif lebih dari nol, maka nilai kembalian (return value) dari fungsi tersebut adalah hasil penjumlahan dari n dengan setiap digit bilangannya. Sebagai contoh d(75) = 75 + 7 + 5 = 87, maka dapat dikatakan bahwa 75 adalah generator dari bilangan 87.

// Sebagian bilangan dapat memiliki lebih dari satu generator. Contohnya:
// Bilangan 101 memiliki dua generator yaitu bilangan 91 dan 100. Buktinya:
// d(91) = 91 + 9 + 1 = 101
// d(100) = 100 + 1 + 0 + 0 = 101
// Bilangan 818 juga memiliki dua generator yaitu bilangan 796 dan 805. Buktinya:
// d(796) = 796 + 7 + 9 + 6 = 818
// d(805) = 805 + 8 + 0 + 5 = 818

// Kelompok bilangan yang memiliki generator (baik satu maupun lebih seperti 101 dan 818) disebut dengan junction-numbers. Sedangkan bagi kelompok bilangan yang tidak memiliki generator sama sekali, maka inilah yang disebut dengan self-numbers.

// Sebagai contoh, ada 13 bilangan dari rentang 1-100 yang termasuk kedalam kelompok self-numbers yaitu 1, 3, 5, 7, 9, 20, 31, 42, 53, 64, 75, 86, dan 97.

// Sekarang tugas Anda adalah:

// Buatlah sebuah kode program yang akan memberikan output berupa hasil penjumlahan kelompok self-numbers dari rentang bilangan 1 sampai dengan 5000

const a = (x: number) => {
  const arr = [];
  const tes = [];
  for (let i = 1; i <= x; i++) {
    let output = i;
    let temp2: any = i;

    temp2 = temp2.toString().split('');
    for (let j = 0; j < temp2.length; j++) {
      output += Number(temp2[j]);
    }

    arr.push({ i, output });
  }
  return arr.sort((a, b) => {
    return a.output - b.output;
  });
};

// const b = a(200)
const b = [1, 2, 3, 3, 4, 5];
const t = [];
for (let i = 0; i < b.length; i++) {
  if (b[i] != b[i + 1]) {
    t.push(b[i]);
  }
}
// hasilnya harus [1,2,4,5]
console.log(t);
// console.log(b)

// console.log(arr, arr.length)
// const tes = []
// const a = new Set([...arr])
// console.log(a, a.length)
// for(let i = 0; i<arr.length;i ++){
//     let temp
//     for(let j = 0; j< arr.length; j++){
//         if(arr[i] == arr[j]){
//             temp = {index: i, number: arr[i]}
//         }
//     }
//     tes.push(temp)
// }
// console.log(tes, tes.length,'<==== ini length')
