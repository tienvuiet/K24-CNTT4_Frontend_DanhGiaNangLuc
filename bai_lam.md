# BÀI LÀM – ĐÁNH GIÁ NĂNG LỰC FRONTEND (K24)

- **Mã đề:** 04
- **Họ tên:** Vũ Việt Tiến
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
| 1 | Giúp em đợi 450 ms sau khi ngừng gõ rồi mới tìm. Đồng bộ từ khoá, bộ lọc và trang với URL. | Đặt bộ hẹn giờ trong `useDebounce.js` và lưu bộ lọc vào URL trong `useProductFilters.js`. | Giữ | Em muốn giảm số lần gọi API và khôi phục đúng bộ lọc khi quay lại. | Em gõ nhanh `noi`, tab Network chỉ hiện một GET tìm kiếm. Bấm Back/Forward, từ khoá, bộ lọc và trang đều khớp URL. |
| 2 | Vì sao em đổi từ `noi` sang `dao` mà bảng lại hiện nồi? Giúp em sửa lỗi này. | Dùng `AbortController` để huỷ request cũ trong `useProductSearch.js`. | Sửa | Em thêm bước kiểm tra `signal.aborted` để request đã huỷ không cập nhật bảng. | Em chạy `npm run api:cham`, gõ `noi` rồi đổi sang `dao` khi request đầu còn chờ. Chrome báo request `noi` bị huỷ và bảng vẫn hiện kết quả `dao`. |

Hai prompt dưới đây được viết lại theo nội dung em đã trao đổi với AI ở Pha 2.

#### Lần 1 — Tìm kiếm, lọc và đồng bộ URL

**Prompt gửi AI**

> Em đã có trang danh sách sản phẩm gọi API. Bạn giúp em bổ sung tìm kiếm theo tên hoặc SKU và tự viết hook debounce để chỉ gửi request sau khi người dùng ngừng gõ 450 ms. Dùng `useSearchParams` để lưu `q`, `category`, `status` và `page` trên URL. Khi đổi từ khoá hoặc bộ lọc, đưa danh sách về trang 1. Khi mở URL trực tiếp hoặc dùng Back/Forward, ô tìm kiếm, bộ lọc và trang hiện tại phải khớp với URL.

- **Gợi ý của AI.** Dùng `src/hooks/useDebounce.js` để đặt hẹn giờ và xoá timer cũ khi người dùng gõ tiếp. Đọc và cập nhật tham số URL trong `src/hooks/useProductFilters.js`.
- **Quyết định — Giữ.** Em giữ cách này để giảm số lần gọi API khi gõ liên tục và khôi phục được bộ lọc khi quay lại.
- **Kiểm chứng.** Em gõ nhanh `n`, `no`, `noi`. Tab Network chỉ ghi một request tìm kiếm với `q=noi`. Em mở URL có sẵn từ khoá, bộ lọc và số trang rồi dùng Back/Forward. Các ô, số trang và danh sách đều khớp với URL.

#### Lần 2 — Sửa lỗi kết quả tìm kiếm bị ghi đè

**Prompt gửi AI**

> Khi chạy `npm run api:cham`, em gõ `noi`, chờ request bắt đầu rồi đổi sang `dao`. Bảng hiện kết quả dao trước, sau đó lại hiện nồi dù ô tìm kiếm vẫn là `dao`. Bạn giải thích vì sao hook gốc gặp lỗi và giúp em viết bản sửa trong `src/hooks/useProductSearch.js`. Giữ nguyên file hook gốc. Dùng `AbortController` để huỷ request cũ khi tham số đổi và giữ các trạng thái đang tải, lỗi và rỗng.

- **Gợi ý của AI.** Truyền `signal` vào Axios và gọi `abort()` khi dọn dẹp `useEffect`. Ở hook gốc, request `noi` trả về sau và ghi đè kết quả `dao`.
- **Quyết định — Sửa.** Em dùng bản có thêm kiểm tra `signal.aborted` trước khi cập nhật dữ liệu hoặc lỗi để request đã huỷ không đổi giao diện.
- **Kiểm chứng.** Em lặp lại thao tác `noi` rồi `dao` trên API chậm. Chrome báo `net::ERR_ABORTED` cho request `noi`. Sau 2,5 giây, bảng vẫn hiển thị kết quả `dao`.

## Ghi chú (không tính điểm)

- Từ khoá được bỏ khoảng trắng đầu và cuối. Chuỗi chỉ có khoảng trắng được xử lý như từ khoá rỗng.
- `page=-3` về trang 1. `page=999` về trang cuối thực tế dựa trên `total`. Khi xoá sản phẩm cuối của một trang, danh sách cũng tự lùi về trang còn dữ liệu.
