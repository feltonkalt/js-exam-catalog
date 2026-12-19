
const Products = [
    {name: "Видеокамера", code: "V-233" , category: "Съемка" , have: 4, description:"Записывает видео на карту памяти"},
    {name: "Штатив", code: "V-2345", category:" Съемка", have:8 , description: "Служит опорой для видеокамеры" },
    {name:"Стол", code: "A-231" , category: "Разное" , have: 5 , description:"Обычный письменный рабочий стол"},
    {name: "Монитор", code: "P-123", category: "Компьютер" , have: 0 , description: "Монитор для пк",},
    {name: "Системный блок" , code: "P-435", category: "Компьютер" , have: 6, description: "Системный блок для пк"},
]

const selectCategory = document.getElementById('CategorySelect');
const checkOnlyHave = document.getElementById('CheckOnlyHave');

const cardsUl = document.getElementById('CardsUl');

const inputSearch = document.getElementById('InputSearch');
const inputSearchBtn = document.getElementById('InputSearchBtn');

const descrp = document.getElementById('Descrp');



