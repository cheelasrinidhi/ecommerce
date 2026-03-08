function filterProduct(category){

let products = document.querySelectorAll(".product");

products.forEach(function(product){

if(category === "all"){
product.classList.remove("hide");
}
else{

if(product.classList.contains(category)){
product.classList.remove("hide");
}
else{
product.classList.add("hide");
}

}

});

}