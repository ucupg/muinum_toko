// Format: [nama, harga final, tersedia, harga PDF, foto]
// Admin mengatur stok dengan mengubah true/false, lalu commit ke GitHub.
const MENU = {
 'Milk': [
  ['Es Redvelvet',13000,true,10000],['Es Coklat Kala',13500,true,10000],
  ['Es Strawberry Milk',13000,true,10000],['Es Lemon Milk',13000,true,10000],
  ['Es Blueberry Milk',13000,true,10000],['Es Grape Milk',13000,true,10000],
  ['Es Green Tea',14500,false],['Es Oreo',15500,false],['Es Taro',13000,false],
  ['Es Capucino',16000,false],['Es Tiramisu',13000,false],['Es Vanilla',13000,false],
  ['Es Pink Lava',13000,false],['Es Avocado',13000,false]],
 'Boba': [
  ['Boba Redvelvet',17000,true,13000,'redvelvet'],['Boba Coklat',17000,true,13000,'coklat'],
  ['Boba Strawberry',17000,true,13000,'strawberry'],['Boba Lemon',17000,true,13000],
  ['Boba Grape',17000,true,13000,'grape'],
  ['Boba Blueberry',13000,true,13000], // belum ada harga final
  ['Boba Green Tea',17500,false,null,'greentea'],['Boba Thai Tea',16000,false],['Boba Taro',17000,false]],
 'Tea': [
  ['Es Thai Tea',12500,true,10000],['Es Strawberry Tea',10000,true,8000],
  ['Es Lemon Tea',10000,true,8000],['Es Blueberry Tea',10000,true,8000],
  ['Es Grape Tea',10000,true,8000],['Es Blacktea',10000,false],['Es Blacktea Milk',13000,false]],
 'Soda': [
  ['Es Strawberry Up',12000,true,10000],['Es Lemon Up',12000,true,10000],
  ['Es Grape Up',12000,true,10000],['Es Blueberry Up',12000,false]],
 'Paket': [
  ['Anti-Eneg Bestie',23500,false],['Trio Berry Pastel',36000,false],['Soda Seger Squad',33500,false],
  ['Mabar Full Team',48000,false],['Tea Squad',39000,false],['Couple Goals Creamy',24500,false],
  ['Duo Teh Boba Anti-Eneg',31000,false]],
 'Topping': [
  ['Boba',5000,true,4000],['Popping Boba',5000,false],['Crumb Rodeo',5500,false],['Jelly Cincau',5000,false]]
};
