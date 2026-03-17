let products = [
    {stt: 1, id: "SP001", name: "Laptop Dell XPS 15", price: 25000000},
    {stt: 2, id: "SP002", name: "iPhone 15 Pro Max", price: 32900000},
    {stt: 3, id: "SP003", name: "Samsung Galaxy S24 Ultra", price: 28900000}
]

let productForm = document.querySelector("#product-form");
let tbody = document.querySelector("#product-tbody");

let renderList = () => {
    let temp ="";
    products.forEach(product =>{
        temp += `<tr>
                <td>${product.stt}</td>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.price}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-edit">Sửa</button>
                    <button class="btn-delete">Xóa</button>
                  </div>
                </td>
              </tr>`
    })
    tbody.innerHTML = temp;
}
renderList();