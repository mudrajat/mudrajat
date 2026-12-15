import {getCollection} from "../../lib/content";
import SearchContent from "../../components/SearchContent";

export const revalidate = 60;
export default async function SearchPage() {
  const [pages,programs,projects,articles,resources]=await Promise.all([
    getCollection("pages"),getCollection("programs"),getCollection("projects"),getCollection("articles"),getCollection("resources"),
  ]);
  const records=[
    ...pages.filter(item=>item.slug!=="home").map(item=>({item,type:"page",href:"/"+item.slug+"/"})),
    ...programs.map(item=>({item,type:"program",href:"/programs/#"+encodeURIComponent(item.slug)})),
    ...projects.map(item=>({item,type:"project",href:"/project/"+encodeURIComponent(item.slug)+"/"})),
    ...articles.map(item=>({item,type:"article",href:"/article/"+encodeURIComponent(item.slug)+"/"})),
    ...resources.map(item=>({item,type:"resource",href:item.file || (item.category==="reports"?"/reports/":"/knowledge/")})),
  ];
  return <SearchContent records={records}/>;
}