"use client";
import Header from "@/_components/Header";
import Main from "@/_components/Main";
import Destination from "@/_components/Destination";
import Categories from "@/_components/Categories";
import Gateways from "@/_components/Gateways";
import Domestic from "@/_components/Domestic";
import Trip from "@/_components/Trip";
import International from "@/_components/International";  
import Deals from "@/_components/Deals";
import Planning from "@/_components/Planning";
import Recognition from "@/_components/Recognition";
import Fuelwanderlust from "@/_components/Fuelwanderlust";
import Happyfaces from "@/_components/Happyfaces";
import Whychoose from "@/_components/Whychoose";
import Topblog from "@/_components/Topblog";
import AboutGo from "@/_components/AboutGo";
import Faq from "@/_components/Faq";
import Footer from "./Footer/page";

export default function Home() {
  
  return (
    <>
    <Header/>
    <Main/>
    <Destination/>
    <Categories/>
    <Gateways/>
    <Domestic/>
    <Trip/>
    <International/>
    <Deals/>
    <Planning/>
    <Recognition/>
    <Fuelwanderlust/>
    <Happyfaces/>
    <Whychoose/>
    <Topblog/>
    <AboutGo/>
    <Faq/>
    <Footer/>
    </>
  );
}
