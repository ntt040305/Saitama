# SAITAMA Fashion - E-commerce Website

Trang web bán hàng thời trang hiện đại được xây dựng bằng Angular 19, với 2 phiên bản: **Customer (Khách hàng)** và **Admin (Quản trị)**.

## 🎨 Đặc điểm thiết kế

- **Phong cách hiện đại, trẻ trung, năng động** - phù hợp với Gen Z và Millennials
- **Màu sắc tươi sáng, bắt mắt** - gradient đầy màu sắc
- **Hình ảnh lớn** - tạo ấn tượng mạnh mẽ
- **Banner khuyến mãi nổi bật** - Flash Sale, Limited Time
- **Responsive Design** - tối ưu cho mobile và desktop
- **Animations mượt mà** - hover effects, transitions

## ✨ Tính năng

### Phiên bản Khách hàng
- 🏠 **Trang chủ**: Hero slider, flash sale, sản phẩm trending, hàng mới về
- 📦 **Danh sách sản phẩm**: Lọc theo danh mục, giá, size; sắp xếp đa dạng
- 🔍 **Chi tiết sản phẩm**: Xem hình ảnh, chọn size/màu, thêm vào giỏ
- 🛒 **Giỏ hàng**: Quản lý sản phẩm, cập nhật số lượng, tính phí ship
- 💳 **Thanh toán**: Form đặt hàng, chọn phương thức thanh toán
- 🔥 **Flash Sale**: Đếm ngược thời gian, hiển thị số lượng còn lại

### Phiên bản Admin
- 📊 **Dashboard**: Thống kê doanh thu, đơn hàng, sản phẩm, khách hàng
- 📦 **Quản lý sản phẩm**: Thêm, sửa, xóa sản phẩm; cập nhật thông tin
- 🛒 **Quản lý đơn hàng**: Xem danh sách đơn, cập nhật trạng thái
- 📈 **Báo cáo**: Sản phẩm bán chạy, đơn hàng gần đây

## 🚀 Cài đặt và chạy

### Yêu cầu
- Node.js (v18 hoặc cao hơn)
- npm hoặc yarn
- Angular CLI 19

### Các bước cài đặt

1. **Di chuyển vào thư mục dự án**
```bash
cd saitama-fashion
```

2. **Cài đặt dependencies**
```bash
npm install
```

3. **Chạy ứng dụng**
```bash
npm start
# hoặc
ng serve
```

4. **Mở trình duyệt**
- Khách hàng: `http://localhost:4200`
- Admin: `http://localhost:4200/admin`

## 📱 Cấu trúc dự án

```
saitama-fashion/
├── src/
│   ├── app/
│   │   ├── customer/              # Phiên bản khách hàng
│   │   │   ├── home/              # Trang chủ
│   │   │   ├── product-list/      # Danh sách sản phẩm
│   │   │   ├── product-detail/    # Chi tiết sản phẩm
│   │   │   ├── cart/              # Giỏ hàng
│   │   │   ├── checkout/          # Thanh toán
│   │   │   └── header/            # Header component
│   │   ├── admin/                 # Phiên bản admin
│   │   │   ├── admin-layout/      # Layout admin
│   │   │   ├── dashboard/         # Trang dashboard
│   │   │   ├── product-management/ # Quản lý sản phẩm
│   │   │   └── order-management/  # Quản lý đơn hàng
│   │   ├── models/                # Data models
│   │   ├── services/              # Services
│   │   │   ├── product.service.ts
│   │   │   └── cart.service.ts
│   │   └── app.routes.ts          # Routing configuration
│   ├── styles.css                 # Global styles
│   └── index.html
└── README.md
```

## 🎨 Màu sắc chủ đạo

- **Primary Red**: `#FF6B6B` - Nhấn mạnh, CTA buttons
- **Primary Teal**: `#4ECDC4` - Links, accents
- **Yellow**: `#FFD93D` - Flash sale, highlights
- **Light Teal**: `#95E1D3` - Backgrounds, badges
- **Dark**: `#2d3436` - Admin sidebar, text

## 🔗 Routes (Đường dẫn)

### Customer Routes
- `/` - Trang chủ
- `/products` - Danh sách sản phẩm
- `/product/:id` - Chi tiết sản phẩm
- `/cart` - Giỏ hàng
- `/checkout` - Thanh toán

### Admin Routes
- `/admin` - Redirect to dashboard
- `/admin/dashboard` - Dashboard
- `/admin/products` - Quản lý sản phẩm
- `/admin/orders` - Quản lý đơn hàng

## 💡 Hướng dẫn sử dụng

### Khách hàng
1. Truy cập trang chủ
2. Duyệt sản phẩm qua danh mục hoặc Flash Sale
3. Click vào sản phẩm để xem chi tiết
4. Chọn size, màu sắc và thêm vào giỏ
5. Vào giỏ hàng để kiểm tra
6. Thanh toán và điền thông tin giao hàng

### Admin
1. Truy cập `/admin`
2. Xem thống kê tổng quan tại Dashboard
3. Quản lý sản phẩm: thêm/sửa/xóa
4. Quản lý đơn hàng: cập nhật trạng thái

## 🛠️ Technologies

- **Angular 19** - Framework
- **TypeScript** - Language
- **RxJS** - Reactive programming
- **CSS3** - Styling với animations
- **LocalStorage** - Lưu trữ giỏ hàng

## 📝 Notes

- Dữ liệu sản phẩm hiện tại là demo data (hardcoded)
- Giỏ hàng được lưu trong localStorage
- Không có backend thật, có thể tích hợp API sau
- Hình ảnh sử dụng từ Unsplash

## 🎯 Future Enhancements

- [ ] Tích hợp backend API (NestJS, Express)
- [ ] Authentication & Authorization
- [ ] Payment gateway integration
- [ ] Search functionality
- [ ] Product reviews & ratings
- [ ] Wishlist feature
- [ ] Order tracking
- [ ] Email notifications
- [ ] Analytics dashboard

## 👨‍💻 Author

Dự án được xây dựng với Angular 19, thiết kế theo phong cách SAITAMA/SHEIN - hiện đại, trẻ trung và năng động.

---

**Chúc bạn trải nghiệm vui vẻ! 🎉**
