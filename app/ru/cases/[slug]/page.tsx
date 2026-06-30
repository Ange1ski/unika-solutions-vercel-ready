import { redirect } from "next/navigation";
import { getAllCaseSlugs } from "@/data/case-studies";

export async function generateStaticParams() {
  return getAllCaseSlugs().map((slug) => ({ slug }));
}

export default async function RuCaseRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  redirect(`/cases/${slug}`);
}
