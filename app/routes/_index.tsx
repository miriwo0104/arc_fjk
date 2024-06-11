import type { MetaFunction } from "@remix-run/cloudflare";
import Header from "./components/Header";
import Footer from "./components/Footer";
import KeyVisual from "./components/top/KeyVisual";
import TopSearch from "./components/top/TopSearch";
import TopPickUp from "./components/top/TopPickUp";
import Logos from "./components/top/Logos";
import SearchByBiz from "./components/top/SearchByBiz";
import SearchByPosition from "./components/top/SearchByPosition";
import SearchByArea from "./components/top/SearchByArea";
import Contact from "./components/top/Contact";
import AboutUs from "./components/top/AboutUs";
import Recommend from "./components/top/Recommend";
import Flow from "./components/top/Flow";
import Genre from "./components/top/Genre";

export const meta: MetaFunction = () => {
  return [
    { title: "エフジョブ求人" },
    {
      name: "description",
      content: "理想の転職を飲食業界のプロと一緒に実現するエフジョブ求人",
    },
  ];
};

export default function Index() {
  return (
    <div>
      <div className="peer marker-top"></div>
      <Header></Header>
      <main>
        <KeyVisual></KeyVisual>
        <TopSearch></TopSearch>
        <TopPickUp></TopPickUp>
        <Logos></Logos>
        <SearchByBiz></SearchByBiz>
        <SearchByPosition></SearchByPosition>
        <SearchByArea></SearchByArea>
        <Contact></Contact>
        <AboutUs></AboutUs>
        <Recommend></Recommend>
        <Flow></Flow>
        <Genre></Genre>
        <Contact></Contact>
      </main>
      <Footer></Footer>
    </div>
  );
}
