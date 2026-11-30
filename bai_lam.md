# BÀI LÀM – ĐÁNH GIÁ NĂNG LỰC FRONTEND (K24)

- **Mã đề:** 04
- **Họ tên:** Chưa cung cấp
- **Lớp:** K24-CNTT4
- **Link repository:** [K24-CNTT4_Frontend_DanhGiaNangLuc](https://github.com/tienvuiet/K24-CNTT4_Frontend_DanhGiaNangLuc)
- **Hệ điều hành (Windows/macOS):** Windows
- **Mã commit P2 đã nộp trước phút 90 (gõ `git log --oneline -1`):** `e45d4a1` (chưa nộp trên Portal)
- **Phiên bản Node.js (gõ `node -v`):** `v22.18.0`

## 4.1. Giao diện danh sách sản phẩm

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục homechef_admin. Đánh dấu `[x]` vào các mục đã làm để tự kiểm tra.

- [x] 4.1.1. Bố cục trang
- [x] 4.1.2. Bảng sản phẩm
- [x] 4.1.3. Định dạng dữ liệu
- [x] 4.1.4. Hiển thị trên điện thoại

## 4.2. Thêm, sửa, xoá sản phẩm qua API

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục homechef_admin.

- [x] 4.2.1. Tải danh sách
- [x] 4.2.2. Form thêm sản phẩm
- [x] 4.2.3. Gửi form
- [x] 4.2.4. Sửa sản phẩm
- [x] 4.2.5. Xoá sản phẩm

## 4.3. Tìm kiếm, lọc và phân trang

> Pha 2 – mức AI-2 (được dùng AI, ghi nhật ký ở Mục 4.3.5).

> Mục 4.3.1 đến 4.3.3 và ý c của Mục 4.3.4 chấm trực tiếp trên mã nguồn.

- [x] 4.3.1. Tìm kiếm và lọc
- [x] 4.3.2. Phân trang
- [x] 4.3.3. Đồng bộ URL

### 4.3.4. Phản biện mã do AI sinh

#### a) Thao tác làm danh sách hiển thị sai

Các bước thao tác:

```text
1. Tạm dùng hook gốc trong ProductsPage, chạy npm run api:cham và mở /products.
2. Gõ noi, chờ khoảng 450 ms đến khi Network thấy GET /api/products?q=noi.
3. Khi request đó còn chờ, đổi ô tìm kiếm thành dao rồi đợi cả hai request trả về.
```

Kết quả hiển thị:

```text
Lúc đầu bảng hiện Dao kéo đa năng Pro (DAO00117). Sau khi request noi trả về,
bảng bị đổi sang Bộ nồi 3 chiếc Pro (NOC00106), dù ô tìm kiếm và URL vẫn là dao.
```

Kết quả đúng:

```text
Bảng phải giữ kết quả của dao, với Dao kéo đa năng Pro (DAO00117) ở dòng đầu.
```

#### b) Vì sao hook hiển thị sai

Hai request chạy đồng thời. Request `dao` trả về trước, nhưng request `noi` cũ vẫn gọi `setData` và `setTotal` khi hoàn tất, ghi đè kết quả mới. Hook gốc thiếu bước huỷ request khi tham số đổi.

#### c) Hook đã sửa

> Chấm trực tiếp trên file src/hooks/useProductSearch.js và trang danh sách.

### 4.3.5. Nhật ký dùng AI (giữ – sửa – loại bỏ)

> Ghi ít nhất 2 lần dùng AI có ảnh hưởng đến mã nộp. Không dùng AI trong Pha 2 thì xoá bảng và ghi "Không sử dụng AI trong Pha 2".

| Lần | Câu lệnh chính gửi cho AI | Đoạn mã hoặc ý AI đưa ra (file) | Quyết định (giữ/sửa/loại bỏ) | Lý do | Bằng chứng kiểm chứng (chạy thử gì, kết quả) |
|---|---|---|---|---|---|
| 1 | Viết debounce 450 ms và đồng bộ từ khoá, bộ lọc, trang với URL. | Hẹn giờ và dọn timer trong `useDebounce.js`. Đọc và ghi bộ lọc bằng `useSearchParams` trong `useProductFilters.js`. | Giữ | Chỉ gửi từ khoá khi gõ xong. URL lưu đủ trạng thái để mở lại và dùng Back/Forward. | Gõ liên tiếp `n`, `no`, `noi`. Network chỉ ghi một GET tìm kiếm với `q=noi` sau lần gõ cuối. Mở URL có sẵn và dùng Back/Forward, các ô lọc và số trang khớp URL. |
| 2 | Rà soát hook tìm kiếm khi gõ `noi` rồi `dao` trên API chậm và sửa lỗi ghi đè. | Dùng `AbortController` trong `useProductSearch.js` và huỷ request cũ ở hàm dọn dẹp của `useEffect`. | Sửa | Em thêm kiểm tra `signal.aborted` trước khi cập nhật dữ liệu hoặc lỗi để request đã huỷ không đổi giao diện. | Chạy `npm run api:cham`, gõ `noi`, chờ GET bắt đầu rồi đổi sang `dao`. Chrome ghi `net::ERR_ABORTED` cho request `noi` và bảng vẫn hiện kết quả `dao` sau 2,5 giây. |

## Ghi chú (không tính điểm)

- Từ khoá được bỏ khoảng trắng đầu và cuối. Chuỗi chỉ có khoảng trắng được xử lý như từ khoá rỗng.
- `page=-3` về trang 1. `page=999` về trang cuối thực tế dựa trên `total`. Khi xoá sản phẩm cuối của một trang, danh sách cũng tự lùi về trang còn dữ liệu.
