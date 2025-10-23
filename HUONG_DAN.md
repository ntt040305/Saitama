# 📖 HƯỚNG DẪN SỬ DỤNG SAITAMA FASHION

## 🎯 Giới thiệu

SAITAMA Fashion là trang web thời trang được thiết kế với 2 phiên bản:
1. **Phiên bản Khách hàng** - Dành cho người mua sắm
2. **Phiên bản Admin** - Dành cho quản lý website

## 🚀 Khởi động ứng dụng

### Bước 1: Cài đặt
```bash
cd saitama-fashion
npm install
```

### Bước 2: Chạy ứng dụng
```bash
npm start
```

### Bước 3: Truy cập
- **Trang khách hàng**: http://localhost:4200
- **Trang admin**: http://localhost:4200/admin

---

## 👥 PHIÊN BẢN KHÁCH HÀNG

### 🏠 Trang chủ (/)

**Các tính năng:**
- **Hero Slider**: Banner chuyển động tự động giới thiệu các chương trình khuyến mãi
- **Flash Sale**: Sản phẩm giảm giá có đồng hồ đếm ngược
- **Sản phẩm Hot**: Các mặt hàng đang trending
- **Hàng mới về**: Sản phẩm mới nhất
- **Danh mục nhanh**: Click để xem theo từng loại (Áo, Quần, Váy)

**Cách sử dụng:**
1. Cuộn xuống để xem các sản phẩm
2. Click vào sản phẩm để xem chi tiết
3. Click "Xem tất cả" để vào trang danh sách đầy đủ

### 📦 Danh sách sản phẩm (/products)

**Tính năng lọc:**
- **Danh mục**: Tất cả, Áo, Quần, Váy
- **Khoảng giá**: Kéo thanh trượt để chọn giá
- **Size**: S, M, L, XL

**Tính năng sắp xếp:**
- Mặc định
- Giá: Thấp đến Cao
- Giá: Cao đến Thấp
- Đánh giá cao nhất
- Mới nhất

**Cách sử dụng:**
1. Chọn danh mục bên trái
2. Điều chỉnh khoảng giá
3. Chọn cách sắp xếp
4. Click vào sản phẩm để xem chi tiết

### 🔍 Chi tiết sản phẩm (/product/:id)

**Thông tin hiển thị:**
- Hình ảnh sản phẩm (nhiều góc)
- Tên, giá, giảm giá
- Đánh giá và số reviews
- Mô tả chi tiết
- Tùy chọn màu sắc và size

**Cách mua hàng:**
1. Chọn màu sắc mong muốn
2. Chọn size phù hợp
3. Điều chỉnh số lượng
4. Click "Thêm vào giỏ hàng" hoặc "Mua ngay"

**Lưu ý:**
- Freeship cho đơn từ 299k
- Đổi trả trong 7 ngày
- Hàng chính hãng 100%

### 🛒 Giỏ hàng (/cart)

**Tính năng:**
- Xem tất cả sản phẩm đã thêm
- Điều chỉnh số lượng (+/-)
- Xóa sản phẩm khỏi giỏ
- Tính tự động phí ship
- Thanh tiến trình freeship

**Phí vận chuyển:**
- Đơn < 299k: Phí ship 30k
- Đơn ≥ 299k: FREESHIP

**Cách sử dụng:**
1. Kiểm tra sản phẩm trong giỏ
2. Điều chỉnh số lượng nếu cần
3. Click "Thanh toán ngay" để đặt hàng

### 💳 Thanh toán (/checkout)

**Thông tin cần điền:**
- Họ và tên (*)
- Email (*)
- Số điện thoại (*)
- Địa chỉ giao hàng (*)
- Tỉnh/Thành phố (*)
- Quận/Huyện (*)
- Ghi chú (tùy chọn)

**Phương thức thanh toán:**
- 💵 COD (Thanh toán khi nhận hàng)
- 🏦 Chuyển khoản ngân hàng
- 📱 Ví điện tử MoMo

**Cách đặt hàng:**
1. Điền đầy đủ thông tin giao hàng
2. Chọn phương thức thanh toán
3. Kiểm tra lại đơn hàng
4. Click "Đặt hàng"

---

## 👨‍💼 PHIÊN BẢN ADMIN

**Truy cập**: http://localhost:4200/admin

### 📊 Dashboard (/admin/dashboard)

**Thống kê hiển thị:**
- 💰 Tổng doanh thu
- 🛒 Số đơn hàng
- 📦 Số sản phẩm
- 👥 Số khách hàng

**Bảng thông tin:**
- Đơn hàng gần đây
- Sản phẩm bán chạy nhất

**Thao tác nhanh:**
- Thêm sản phẩm mới
- Xem đơn hàng
- Báo cáo thống kê
- Cài đặt

### 📦 Quản lý sản phẩm (/admin/products)

**Tính năng:**
- Xem danh sách tất cả sản phẩm
- Thêm sản phẩm mới
- Chỉnh sửa thông tin sản phẩm
- Xóa sản phẩm

**Thêm sản phẩm mới:**
1. Click nút "➕ Thêm sản phẩm mới"
2. Điền thông tin:
   - Tên sản phẩm (*)
   - Mô tả (*)
   - Giá bán (*)
   - Giá gốc
   - Giảm giá (%)
   - Danh mục (*)
   - Số lượng (*)
3. Chọn trạng thái:
   - ☑️ Sản phẩm mới
   - ☑️ Trending
   - ☑️ Flash Sale
4. Click "Thêm mới"

**Chỉnh sửa sản phẩm:**
1. Click nút ✏️ ở sản phẩm cần sửa
2. Cập nhật thông tin
3. Click "Cập nhật"

**Xóa sản phẩm:**
1. Click nút 🗑️ ở sản phẩm cần xóa
2. Xác nhận xóa

### 🛒 Quản lý đơn hàng (/admin/orders)

**Bộ lọc trạng thái:**
- Tất cả
- Chờ xử lý
- Đang xử lý
- Đã gửi
- Đã giao

**Thông tin đơn hàng:**
- Mã đơn hàng
- Thông tin khách hàng
- Địa chỉ giao hàng
- Tổng tiền
- Ngày đặt
- Trạng thái

**Cập nhật trạng thái:**
1. Tìm đơn hàng cần cập nhật
2. Click vào dropdown trạng thái
3. Chọn trạng thái mới:
   - Chờ xử lý
   - Đang xử lý
   - Đã gửi
   - Đã giao
4. Trạng thái tự động cập nhật

**Xem chi tiết:**
- Click nút "👁️ Chi tiết" để xem thông tin đầy đủ

---

## 🎨 Đặc điểm thiết kế

### Màu sắc
- **Đỏ (#FF6B6B)**: Nút CTA, giá giảm, flash sale
- **Xanh lá (#4ECDC4)**: Links, accents, trạng thái thành công
- **Vàng (#FFD93D)**: Đánh giá, flash sale, highlights
- **Xanh nhạt (#95E1D3)**: Badges, backgrounds

### Hiệu ứng
- ✨ Hover effects trên tất cả buttons và cards
- 🎭 Animations mượt mà khi chuyển trang
- 📱 Responsive design cho mobile
- 🔄 Loading states và transitions

### Typography
- Font chủ: **Inter** (hiện đại, dễ đọc)
- Heading: Font weight 900 (rất đậm)
- Body text: Font weight 400-600

---

## 💡 Tips & Tricks

### Cho khách hàng:
1. **Săn Flash Sale**: Kiểm tra thường xuyên để không bỏ lỡ
2. **Freeship**: Mua đủ 299k để được miễn phí ship
3. **Wishlist**: Lưu sản phẩm yêu thích để mua sau
4. **Reviews**: Đọc đánh giá trước khi mua

### Cho Admin:
1. **Dashboard**: Kiểm tra hàng ngày để nắm tình hình
2. **Flash Sale**: Cập nhật sản phẩm flash sale thường xuyên
3. **Đơn hàng**: Xử lý đơn nhanh chóng để khách hài lòng
4. **Kho hàng**: Theo dõi số lượng tồn kho

---

## 🔧 Xử lý sự cố

### Trang không load?
1. Kiểm tra server đang chạy (npm start)
2. Kiểm tra port 4200 có bị chiếm không
3. Xóa cache trình duyệt (Ctrl + Shift + Delete)
4. Chạy lại: `npm install` rồi `npm start`

### Giỏ hàng bị mất?
- Giỏ hàng lưu trong localStorage
- Xóa cache sẽ mất giỏ hàng
- Không đóng tab khi đang mua hàng

### Hình ảnh không hiển thị?
- Kiểm tra kết nối internet
- Hình ảnh từ Unsplash có thể bị chặn bởi firewall

---

## 📞 Hỗ trợ

Nếu gặp vấn đề, vui lòng:
1. Đọc kỹ hướng dẫn này
2. Kiểm tra console log (F12)
3. Liên hệ developer

---

**Chúc bạn sử dụng vui vẻ! 🎉**

*SAITAMA Fashion - Thời trang cho thế hệ GenZ*

