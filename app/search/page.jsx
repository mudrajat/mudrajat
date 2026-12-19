import { getSearchIndex } from "../../lib/content";
import { SearchContent } from "../../components/SearchContent";

export const metadata = {
  title: "البحث | Search",
};

export default async function SearchPage() {
  const items = await getSearchIndex();
  return <SearchContent items={items} />;
}
