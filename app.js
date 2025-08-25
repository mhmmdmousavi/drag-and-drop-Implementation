const sortablelist = document.getElementById('main-div1-div1')
const items = document.querySelectorAll('.main-div1-div1-div')


console.log(sortablelist);
console.log(items);
// console.log(sortableList_array);
for (let item of [...items]) {

    item.addEventListener('dragstart', (e) => {
  
        item.classList.add('dragging')

    });
    item.addEventListener('dragend',  (e) =>{ 
 
        item.classList.remove('dragging')

    });
}

sortablelist.addEventListener('dragover', (e) => {
  e.preventDefault(); 
  
});
sortablelist.addEventListener('drop', (e) => {
    e.preventDefault()

    let not_dragging_items = [sortablelist.querySelectorAll('.main-div1-div1-div:not(.dragging)')];

    let next_item = not_dragging_items.find(item => {
        return e.clientY <= item.offsetTop + item.offsetHeight / 2;
    });
    let dragging_Item = document.querySelector('.dragging');
    if (next_item) {
        sortablelist.insertBefore(dragging_Item, next_item);
    } else {
        sortablelist.appendChild(dragging_Item);
    }
});