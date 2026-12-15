import {getSettings,getCollection} from "../lib/content";
import HomeContent from "../components/HomeContent";

export const revalidate = 60;
export default async function Home() {
  const [settings,programs,resources]=await Promise.all([getSettings(),getCollection("programs"),getCollection("resources")]);
  return <HomeContent settings={settings} programs={programs} resources={resources}/>;
}
