import type { MetaFunction, LoaderFunctionArgs } from "@remix-run/cloudflare";
import { useState, useEffect } from "react";
import { useScrollToAnchor } from "./components/useScrollToAnchor";
import Header from "./components/Header";
import Footer from "./components/Footer";
import KeyVisual from "./components/top/KeyVisual";
import TopSearch from "./components/top/TopSearch";
import TopPickUp from "./components/top/TopPickUp";
import Logos from "./components/top/Logos";
import SearchByBiz from "./components/top/SearchByBiz";
import SearchByPosition from "./components/top/SearchByPosition";
import SearchByArea from "./components/top/SearchByArea";
import Contact1 from "./components/top/Contact1";
import AboutUs from "./components/top/AboutUs";
import Recommend from "./components/top/Recommend";
import Flow from "./components/top/Flow";
import Contact2 from "./components/top/Contact2";
import Loading from "./components/Loading";
import { CSSTransition } from "react-transition-group";

import { useLoaderData } from "@remix-run/react";

export const meta: MetaFunction = () => {
  return [
    { title: "エフジョブ求人" },
    {
      name: "description",
      content: "理想の転職を飲食業界のプロと一緒に実現するエフジョブ求人",
    },
    {
      property: "og:title",
      content: "エフジョブ求人",
    },
    {
      property: "og:description",
      content: "理想の転職を飲食業界のプロと一緒に実現するエフジョブ求人",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:image",
      content: "/ogimage.png",
    },
    {
      property: "og:url",
      content: "https://jobsearch.fs-job.net",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
  ];
};

export const loader = async ({ context }: LoaderFunctionArgs) => {
  try {
    const searchAreaCategories = await context.db.search_area_categories.findMany();
    const searchAreas = await context.db.search_areas.findMany();
    const serviceTypeCategories = await context.db.service_type_categories.findMany();
    const serviceTypes = await context.db.service_types.findMany();
    const occupationTypeCategories = await context.db.occupation_type_categories.findMany();
    const occupationTypes = await context.db.occupation_types.findMany();
    return {
      searchAreaCategories,
      searchAreas,
      serviceTypeCategories,
      serviceTypes,
      occupationTypeCategories,
      occupationTypes,
    };
  } catch (error) {
    console.error("Failed to load search_areas:", error);
    throw new Response("Internal Server Error", { status: 500 });
  }
}

interface SearchAreaCategory {
  id: string;
  key: string;
  name: string;
}

interface SearchArea {
  id: string;
  name: string;
  search_area_category_id: string;
}

interface ServiceTypeCategory {
  id: string;
  key: string;
  name: string;
}

interface ServiceType {
  id: string;
  name: string;
  service_type_category_id: string;
}

interface OccupationTypeCategory {
  id: string;
  key: string;
  name: string;
}

interface OccupationType {
  id: string;
  name: string;
  occupation_type_category_id: string;
}

interface Masters {
  searchAreaCategory: SearchAreaCategory[];
  searchAreas: SearchArea[];
  serviceTypeCategory: ServiceTypeCategory[];
  serviceTypes: ServiceType[];
  occupationTypeCategory: OccupationTypeCategory[];
  occupationTypes: OccupationType[];
}

export default function Index() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(false);
  }, []);

  const { scrollToAnchor } = useScrollToAnchor({ smooth: true });
  useEffect(() => {
    scrollToAnchor();
  }, [scrollToAnchor]);

  const masters = useLoaderData<Masters>();

  console.log(masters);

  return (
    <div>
      <Header page="top"></Header>
      <main>
        <KeyVisual></KeyVisual>
        <TopSearch></TopSearch>
        <TopPickUp></TopPickUp>
        <Logos></Logos>
        <SearchByBiz></SearchByBiz>
        <SearchByPosition></SearchByPosition>
        <SearchByArea></SearchByArea>
        <Contact1></Contact1>
        <AboutUs></AboutUs>
        <Recommend></Recommend>
        <Flow></Flow>
        <Contact2></Contact2>
      </main>
      <Footer></Footer>
      <CSSTransition in={loading} timeout={500} unmountOnExit>
        <Loading></Loading>
      </CSSTransition>
    </div>
  );
}
