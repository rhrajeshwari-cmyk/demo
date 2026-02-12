interface Product {
    getProductDetails(productId: number): string;
    displayProductName: (productName: string) => string;
}
class Gadget implements Product {
    getProductDetails(productId: number): string {
        return "The product id is" + " " + productId;
    }
    displayProductName(productName: string): string {
        return "The product name is" + " " + productName;
    }
}
var myproduct: Product = new Gadget();
console.log(myproduct.getProductDetails(9861));
console.log(myproduct.displayProductName("Samsung galaxy s23"))
;  
