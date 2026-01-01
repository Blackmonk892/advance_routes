import Link from "next/link";

export default function DashboardMainLayout({ tab1, tab2 }) {
  return (
    <div>
      <nav>
        <Link href={"/dashbord/tab1"}>Tab 1</Link> |{" "}
        <Link href={"/dashbord/tab2"}>Tab 2</Link>
      </nav>

      <div>
        {tab1}
        {tab2}
      </div>
    </div>
  );
}
