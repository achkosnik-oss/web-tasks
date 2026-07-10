const menu = ['Главная', 'Каталог', 'О нас', 'Контакты'];

let menuBlock = document.getElementById('menu');

function createMenu(menuItems) {
    let list = document.createElement('ul');

    for (let i = 0; i < menuItems.length; i++) {
        let item = document.createElement('li');
        let link = document.createElement('a');

        link.href = '#';
        link.textContent = menuItems[i];

        item.appendChild(link);
        list.appendChild(item);
    }

    return list;
}

let readyMenu = createMenu(menu);
menuBlock.appendChild(readyMenu);
