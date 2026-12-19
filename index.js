
const Products = [
    { name: "Видеокамера", code: "V-233", category: "Съемка", have: 4, description: "Записывает видео на карту памяти" },
    { name: "Штатив", code: "V-2345", category: "Съемка", have: 8, description: "Служит опорой для видеокамеры" },
    { name: "Стол", code: "A-231", category: "Разное", have: 5, description: "Обычный письменный рабочий стол" },
    { name: "Монитор", code: "P-123", category: "Компьютер", have: 0, description: "Монитор для пк", },
    { name: "Системный блок", code: "P-435", category: "Компьютер", have: 6, description: "Системный блок для пк" },
]

const selectCategory = document.getElementById('CategorySelect');
const checkOnlyHave = document.getElementById('CheckOnlyHave');

const cardsUl = document.getElementById('CardsUl');

const inputSearch = document.getElementById('InputSearch');
const inputSearchBtn = document.getElementById('InputSearchBtn');

const ShowNameBtn = document.getElementById('ShowName');
const ShowNAmesFiled = document.getElementById('ShowNAmesFiled');

const descrp = document.getElementById('Descrp');
const Descrpd = document.getElementById('Descrpd');

const InputSearch = document.getElementById('InputSearch');
const InputSearchBtn = document.getElementById('InputSearchBtn');

selectCategory.addEventListener('change', () => {
    renderItems();
});
checkOnlyHave.addEventListener('change', () => {
    renderItems();

});

InputSearchBtn.addEventListener('click', () => {
    renderSearch();
})


renderItems();


function renderSearch() {

    const found = Products.find((product) => {
        inputSearchV = inputSearch.value.trim();
        return product.code == inputSearchV;
    });
    if (found == undefined) {
        descrp.innerHTML = 'Товар не найден';
    }
    else{
        descrp.innerHTML = `${found.name}`;
        Descrpd.innerHTML = found.description;
    }
}
function renderItems() {
    const selectCategoryVal = +selectCategory.value;
    cardsUl.innerHTML = '';


    let ProductsFiltered = Products.filter((product) => {
        if (checkOnlyHave.checked) {
            if (product.have <= 0) {
                return false;
            }
            else {
                return product;
            }
        }
        else {
            return product;
        }
    });

    ProductsFiltered = ProductsFiltered.filter((product) => {
        if (selectCategoryVal !== '0') {
            if (selectCategoryVal == '1') {
                return product.category === "Съемка";
            }
            if (selectCategoryVal == '2') {
                return product.category === "Разное";
            }
            if (selectCategoryVal == '3') {
                return product.category === "Компьютер";
            }
            else {
                return product;
            }
        }
        else {
            return product;
        }

    });

    ProductsFiltered.forEach(product => {

        const Item = document.createElement('div');
        Item.className = 'Item';

        const NameProduct = document.createElement('h3');
        NameProduct.className = 'NameProduct';
        NameProduct.textContent = product.name;

        const CodeProduct = document.createElement('p');
        CodeProduct.className = 'CodeProduct';
        CodeProduct.textContent = product.code;

        const CategoryProducrt = document.createElement('p');
        CategoryProducrt.className = 'CategoryProducrt';
        CategoryProducrt.textContent = product.category;

        const InHave = document.createElement('p');
        InHave.className = 'InHave';
        InHave.textContent = 'В наличии';

        const NoHave = document.createElement('p')
        NoHave.textContent = 'Нет в наличии';
        InHave.className = 'InHave';

        if (product.have > 0) {
            Item.append(NameProduct, CodeProduct, CategoryProducrt, InHave);
        }
        else {
            Item.append(NameProduct, CodeProduct, CategoryProducrt, NoHave);
        }
        cardsUl.append(Item);
    });

    ShowNameBtn.addEventListener('click', () => {
        renderNames();
    });

    function renderNames() {
        ProductsFiltered.forEach(product => {
            const Item = document.createElement('div');

            const Name = document.createElement('p');
            Name.textContent = product.name;

            const Descrp = document.createElement('p');
            Descrp.textContent = product.description;

            Item.append(Name, Descrp);
            ShowNAmesFiled.append(Item);
        });
    }

}


