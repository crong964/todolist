# Todo List

Một ứng dụng quản lý công việc (Todo List) được xây dựng bằng **Next.js**, **Prisma** và **SQLite**.

## Công nghệ sử dụng

- Next.js 16
- React
- TypeScript
- Prisma ORM
- SQLite
- Tailwind CSS

## Chức năng

- Hiển thị danh sách công việc
- Thêm công việc mới
- Chỉnh sửa công việc
- Xóa công việc
- Đánh dấu hoàn thành / chưa hoàn thành
- Tìm kiếm theo tiêu đề
- Lọc theo trạng thái
- Sắp xếp theo:
  - ID
  - Ngày tạo
  - Hạn hoàn thành
- Hiển thị trạng thái hạn công việc (Quá hạn, Hết hạn hôm nay, Còn X ngày)

## Cấu trúc dự án

```
.
├── app/
├── components/
├── lib/
├── prisma/
│   ├── schema.prisma
│   └── dev.db
├── public/
├── types/
└── README.md
```

## Yêu cầu

- Node.js >= 18
- npm hoặc yarn

## Cài đặt

Clone project

```bash
git clone <repository-url>
```

Di chuyển vào thư mục

```bash
cd todo-list
```

Cài đặt dependencies

```bash
npm install
```

## Khởi tạo Database

Sinh Prisma Client

```bash
npx prisma generate
```

Khởi tạo SQLite Database

```bash
npx prisma migrate dev --name init
```

Nếu database đã tồn tại, chỉ cần chạy

```bash
npx prisma generate
```

## Chạy dự án

```bash
npm run dev
```

Mở trình duyệt

```
http://localhost:3000
```

## Build Production

```bash
npm run build
```

Chạy production

```bash
npm start
```

## Prisma Studio (Tùy chọn)

Để xem dữ liệu trực tiếp

```bash
npx prisma studio
```

## Biến môi trường

Tạo file `.env`

```env
DATABASE_URL="file:./dev.db"
```

## Demo

### Danh sách công việc

![Home](./doc/home.png)

### Thêm công việc

![Add Task](./doc/add.png)

### Lọc công việc

![Fillter Task](./doc/fillter.png)

### demo bằng video

![Demo](./doc/demo.gif)

## Tác giả

**Nguyễn Huy**
