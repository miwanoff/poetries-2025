const phrases = [
  [
    "Звучить непогано0",
    "Так, це безперечно треба зробити0",
    "Не думаю що це гарна ідея0",
    "Може, не сьогодні?0",
    "Комп'ютер каже: ні!0",
  ],
  ["sdffs1", "ghjghj1", "nm,nm1", "nm,nm1", "xcvc1"],
  ["fsadsad2", "lk;l;2", "popop2", "hghg2", "xcvc2"],
]; // масив відповідей

// while (true) {
//   let phrase = prompt('Задайте ворожці запитання або натисніть "!"');
//   if (phrase === "!") {
//     alert("До побачення");
//     break;
//   }

let random = Math.floor(Math.random() * phrases.length);
let random2 = Math.floor(Math.random() * phrases[random].length);
console.log(random + " " + random2);
console.log(phrases[random][random2]);

//alert(phrases[random]);
// }
