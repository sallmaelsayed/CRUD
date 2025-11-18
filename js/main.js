var productNameInput = document.getElementById('proudctName');
var productPriceInput = document.getElementById('proudctPrice');
var productCategoryInput = document.getElementById('proudctCategory');
var productDescInput = document.getElementById('proudctDescription');
var productImageInput = document.getElementById('proudctImage');
var searchInput = document.getElementById('searchInput');
var addBtn = document.getElementById('addBtn');
var updateBtn = document.getElementById('updateBtn');
var productContainer=[] ;
var updatedIndex;
if (localStorage.getItem("products") == null){
        productContainer=[];
    }
    else {
        productContainer = JSON.parse (localStorage.getItem('products'));
        displayProduct();
    }
function addProduct(){
    var product = {
        code: productNameInput.value,
        price: productPriceInput.value,
        category:productCategoryInput.value,
        desc : productDescInput.value,
        image : `Images/Products/${productImageInput.files[0]?.name}`
    }
    productContainer.push(product);
    displayProduct();  
    localStorage.setItem('products',JSON.stringify(productContainer));
    console.log(productContainer);
    clearForm();  
}
function clearForm(){
    productNameInput.value=null,
    productPriceInput.value=null,
    productCategoryInput.value=null,
    productDescInput.value=null,
    productImageInput.value=null
}
function displayProduct(){
    var cartona = ``;    
    for (var i=0; i < productContainer.length; i++) 
        {
        cartona +=`
            <div class="col-md-2 col-sm-6">
                <div class="product">
                    <img class="w-100" src=${productContainer[i].image} alt="">
                    <h2 class="h6 mt-3">${productContainer[i].code}</h2>
                    <p class="text-secondary mb-2">${productContainer[i].desc}</p>
                    <h3 class="h6"><span class="fw-bolder">Price :</span>${productContainer[i].price}</h3>
                    <h3 class="h6"><span class="fw-bolder">Category :</span>${productContainer[i].category}</h3>
                    <button onclick="deleteProduct(${i})" class="btn btn-outline-danger btn-sm w-100 my-2">Delete <i class="fa-solid fa-trash-alt"></i></button>
                    <button onclick="setFormForUpdate(${i})" class="btn btn-outline-warning btn-sm w-100 my-2">Update <i class="fa-solid fa-pen-alt"></i></button>
                    </div>
            </div>`;
        }
    document.getElementById('rowData').innerHTML=cartona;
}
function deleteProduct(deletedIndex){
    productContainer.splice(deletedIndex,1);
    displayProduct();
    localStorage.setItem('products',JSON.stringify(productContainer));
}
function searchProudct(){
    var term = searchInput.value;
    var cartona ;
    for (var i = 0; i < productContainer.length; i++) 
    {
        if(productContainer[i].code.toLowerCase().includes(term.toLowerCase()) == true )
        {
            cartona +=` <div class="col-md-2 col-sm-6">
                <div class="product">
                    <img class="w-100" src=${productContainer[i].image} alt="">
                    <h2 class="h6 mt-3">${productContainer[i].code}</h2>
                    <p class="text-secondary mb-2">${productContainer[i].desc}</p>
                    <h3 class="h6"><span class="fw-bolder">Price :</span>${productContainer[i].price}</h3>
                    <h3 class="h6"><span class="fw-bolder">Category :</span>${productContainer[i].category}</h3>
                    <button onclick="deleteProduct(${i})" class="btn btn-outline-danger btn-sm w-100 my-2">Delete <i class="fa-solid fa-trash-alt"></i></button>
                    <button onclick="setFormForUpdate(${i})"  class="btn btn-outline-warning btn-sm w-100 my-2">Update <i class="fa-solid fa-pen-alt"></i></button>
                    </div>
            </div>`
        }
    }
document.getElementById('rowData').innerHTML = cartona;
}
function setFormForUpdate(i)
{
    updatedIndex=i;
    addBtn.classList.add('d-none');
    updateBtn.classList.remove('d-none');
    productNameInput.value = productContainer[i].code;
    productPriceInput.value = productContainer[i].price;
    productCategoryInput.value = productContainer[i].category;
    productDescInput.value = productContainer[i].desc;
}
function updateProduct(){
    addBtn.classList.remove('d-none');
    updateBtn.classList.add('d-none');
    productContainer[updatedIndex].code = productNameInput.value;
    productContainer[updatedIndex].price = productPriceInput.value;
    productContainer[updatedIndex].category = productCategoryInput.value;
    productContainer[updatedIndex].desc = productDescInput.value;
    displayProduct();
    localStorage.setItem('products',JSON.stringify(productContainer));
    clearForm();
}
