// Aileen's Kakanin product data.
// Edit name/details/prices/sizes/pictures (max 5, main first) and hide/show
// with admin.html, then publish the exported products.js.
// pictures entries are keys in images.js (window.IMG), relative file paths,
// or data URIs (pictures added with admin.html are stored as data URIs).
// variants are [size label, price CAD]; seasonal items use a price text.
// hidden:true hides a product from the site.
window.PRODUCTS = {
menu: [
{id:"biko",name:"Biko with Langka",pictures:["biko","menu1","cassavaGroup","cover"],desc:"Sweet sticky rice cake with jackfruit, topped with latik.",variants:[["Medium",35],["Large",55]]},
{id:"cassava",name:"Cassava Cake",pictures:["cassava","cassavaGroup","menu1"],desc:"Rich, chewy cassava cake with a golden top.",variants:[["Medium",40]]},
{id:"sapin",name:"Sapin-Sapin",pictures:["sapin","sapinGroup","menu1","cover"],desc:"Colourful layered rice cake — ube, coconut and langka layers.",variants:[["1 Whole",40]]},
{id:"palitaw",name:"Classic Palitaw",pictures:["palitaw","plate","menu1"],desc:"Soft rice discs coated in coconut, sugar and sesame.",variants:[["12 pcs",10],["50 pcs",40]]},
{id:"kutsinta",name:"Kutsinta with Yema",pictures:["kutsinta","sapinGroup","menu2","comboBilao"],desc:"Steamed rice cakes with yema dip.",variants:[["12 pcs",8],["50 pcs",35],["100 pcs",60]]},
{id:"puto-cheese",name:"Puto Cheese",pictures:["putoCheese","sapinGroup","menu2"],desc:"Fluffy steamed rice cakes topped with cheese.",variants:[["12 pcs",8],["50 pcs",35],["100 pcs",60]]},
{id:"puto-salted",name:"Puto with Salted Egg & Cheese",pictures:["putoSalted","comboBilao","menu2","party"],desc:"Fluffy puto topped with salted egg and cheese.",variants:[["6 pcs",9],["12 pcs",18],["30 pcs",45]]},
{id:"pichi",name:"Pichi-Pichi with Cheese",pictures:["pichi","sapinGroup","menu2"],desc:"Chewy cassava pichi-pichi rolled in grated cheese.",variants:[["12 pcs",12],["50 pcs",45]]}
],
combos: [
{id:"combo-a",name:"Combo A",pictures:["comboA","comboBoardAE","comboBilao","party"],desc:"Puto w/ Salted Egg (20 pcs) + Kutsinta (45 pcs)",variants:[["Bilao",65]]},
{id:"combo-b",name:"Combo B",pictures:["comboB","comboBoardAE","cover","party"],desc:"Biko w/ langka (30 slices) + Sapin-sapin (35 pcs)",variants:[["Bilao",65]]},
{id:"combo-c",name:"Combo C",pictures:["comboC","comboBoardAE","comboBilao","party"],desc:"Puto with salted egg (20 pcs) + Pichi-pichi w/ cheese (25 pcs)",variants:[["Bilao",60]]},
{id:"combo-d",name:"Combo D",pictures:["comboD","comboBoardAE","comboBilao"],desc:"Pichi-pichi w/ cheese (25 pcs) + Kutsinta (35 pcs)",variants:[["Bilao",50]]},
{id:"combo-e",name:"Combo E — Kutsinta & Puto Cheese",pictures:["comboE","comboBoardAE","comboBilao"],desc:"Kutsinta + Puto Cheese bilao.",variants:[["Medium (25 + 25 pcs)",35],["Large (50 + 50 pcs)",65]]},
{id:"combo-f",name:"Combo F",pictures:["comboF","comboBoardFI","party","cover"],desc:"Biko w/ langka (20 slices) + Puto w/ salted egg & cheese (20 pcs) + Kutsinta (25 pcs)",variants:[["Bilao",80]]},
{id:"combo-g",name:"Combo G",pictures:["comboG","comboBoardFI","party","cover"],desc:"Sapin-sapin (30 slices) + Biko (20 slices) + Pichi-pichi w/ cheese (25 pcs)",variants:[["Bilao",80]]},
{id:"combo-h",name:"Combo H",pictures:["comboH","comboBoardFI","party"],desc:"Sapin-sapin (30 slices) + Kutsinta (30 pcs) + Pichi-pichi w/ cheese (24 pcs)",variants:[["Bilao",80]]},
{id:"combo-i",name:"Combo I",pictures:["comboI","comboBoardFI","party"],desc:"Sapin-sapin (30 slices) + Pichi-pichi w/ cheese (24 pcs) + Palitaw (24 pcs)",variants:[["Bilao",80]]}
],
seasonal: [
{id:"suman-malagkit",name:"Suman Malagkit",pictures:["suman","cassavaGroup"],desc:"Banana-leaf wrapped sticky rice suman.",price:"$10 / 6 pcs"},
{id:"suman-kamoteng",name:"Suman Kamoteng Kahoy",pictures:["suman"],desc:"Cassava suman wrapped in banana leaf.",price:"$2 each"},
{id:"sweet-beans",name:"Sweet Beans",pictures:["sweetBeans"],desc:"Sweet beans in a tub — a classic partner for suman.",price:"$10 / tub"},
{id:"bibingka",name:"Bibingkang Malagkit",pictures:["bibingka"],desc:"Baked sticky rice cake with latik topping.",price:"$12 / tub · $45 bilao"}
],
gallery: [
{pictures:["comboBilao"],caption:"Combo bilao platters"},
{pictures:["party"],caption:"Party orders ready for pickup"},
{pictures:["menu1"],caption:"Aileen's menu — biko, cassava cake, sapin-sapin, palitaw"},
{pictures:["menu2"],caption:"Kutsinta, puto and pichi-pichi"},
{pictures:["plate"],caption:"Palitaw with yema"},
{pictures:["sapinGroup"],caption:"Fresh tubs ready for pickup"},
{pictures:["cassavaGroup"],caption:"Cassava cake and suman, fresh from the kitchen"},
{pictures:["cover"],caption:"Bilao platters from Aileen's kitchen"}
]
};
