import MapPageLoader from "@/components/map/MapPageLoader";
import { getEjs } from "@/lib/sheets";

export default async function Home() {
  const ejs = await getEjs();

  return <MapPageLoader ejs={ejs} />;
}
