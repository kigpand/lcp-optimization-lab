import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>LCP 테스트</h1>
      <Link href="/products">상품 페이지 이동</Link>
    </main>
  );
}
