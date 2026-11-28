import { notFound } from "next/navigation";

// Mọi đường dẫn sai trong một locale đều rơi vào đây để trả về not-found
// của [locale] (giữ header/footer và đúng mã 404).
export default function CatchAllPage() {
  notFound();
}
