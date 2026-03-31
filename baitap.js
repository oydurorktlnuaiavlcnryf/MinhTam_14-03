// ============================================================
// BÀI TẬP JAVASCRIPT - PRODUCT
// Họ tên: Trần Biện Minh Tâm
// MSSV: 2280614642
// ============================================================

// ==================== CÂU 1 ====================
// Khai báo constructor function Product để tạo đối tượng sản phẩm
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// ==================== CÂU 2 ====================
// Khởi tạo mảng products gồm ít nhất 6 sản phẩm, tối thiểu 2 danh mục khác nhau
let products = [
  new Product(1, "iPhone 15 Pro Max", 34990000, 10, "Electronics", true),
  new Product(2, "Samsung Galaxy S24 Ultra", 31990000, 8, "Electronics", true),
  new Product(3, "Tai nghe AirPods Pro 2", 6790000, 25, "Accessories", true),
  new Product(4, "Ốp lưng MagSafe", 1290000, 50, "Accessories", true),
  new Product(5, "MacBook Air M3", 27990000, 5, "Electronics", true),
  new Product(6, "Cáp sạc USB-C", 390000, 0, "Accessories", false),
  new Product(7, "iPad Pro M4", 28990000, 3, "Electronics", true),
  new Product(8, "Bao da iPad", 890000, 0, "Accessories", false)
];

// ==================== CÂU 3 ====================
// Tạo mảng mới chỉ chứa name, price của mỗi sản phẩm
let nameAndPrice = products.map(function(product) {
  return { name: product.name, price: product.price };
});

// ==================== CÂU 4 ====================
// Lọc ra các sản phẩm còn hàng trong kho (quantity > 0)
let inStockProducts = products.filter(function(product) {
  return product.quantity > 0;
});

// ==================== CÂU 5 ====================
// Kiểm tra xem có ít nhất một sản phẩm có giá trên 30.000.000 hay không
let hasExpensiveProduct = products.some(function(product) {
  return product.price > 30000000;
});

// ==================== CÂU 6 ====================
// Kiểm tra xem tất cả sản phẩm thuộc danh mục "Accessories" có đang được bán (isAvailable = true) hay không
let allAccessoriesAvailable = products
  .filter(function(product) {
    return product.category === "Accessories";
  })
  .every(function(product) {
    return product.isAvailable === true;
  });

// ==================== CÂU 7 ====================
// Tính tổng giá trị kho hàng. Giá trị kho = price × quantity
let totalInventoryValue = products.reduce(function(total, product) {
  return total + (product.price * product.quantity);
}, 0);

// ==================== CÂU 8 ====================
// Dùng for...of duyệt mảng products và in ra: Tên sản phẩm – Danh mục – Trạng thái
let cau8Results = [];
for (let product of products) {
  let trangThai = product.isAvailable ? "Đang bán" : "Ngừng bán";
  let line = product.name + " – " + product.category + " – " + trangThai;
  cau8Results.push(line);
  console.log(line);
}

// ==================== CÂU 9 ====================
// Dùng for...in để in ra tên thuộc tính và giá trị tương ứng
let cau9Results = [];
let firstProduct = products[0];
for (let key in firstProduct) {
  let line = "Thuộc tính: " + key + " – Giá trị: " + firstProduct[key];
  cau9Results.push(line);
  console.log(line);
}

// ==================== CÂU 10 ====================
// Lấy danh sách tên các sản phẩm đang bán và còn hàng
let availableProductNames = products
  .filter(function(product) {
    return product.isAvailable === true && product.quantity > 0;
  })
  .map(function(product) {
    return product.name;
  });
