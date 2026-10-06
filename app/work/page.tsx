"use client";
import Layout from "@/components/layout/Layout";
import dynamic from "next/dynamic";
import Contact1 from "@/components/sections/Contact1";
import { projects } from "@/util/portfolio-data";

const PortfolioFilter = dynamic(() => import("@/components/elements/PortfolioFilter"), {
    ssr: false,
});

export default function Work() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={1}>
                <div>
                    <section className="section-work pt-120 pb-150">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-8 mx-lg-auto">
                                    <div className="text-center">
                                        <span className="btn btn-gradient d-inline-block text-uppercase">Portfolio</span>
                                        <h3 className="ds-3 mt-3 mb-4 text-dark">
                                            <span className="text-300">Selected</span> Websites Built and Managed <span className="text-300">by Zeshan Saleem</span>
                                        </h3>
                                        <p className="text-300 fs-5">
                                            {projects.length} websites across WordPress, Shopify, local business and custom Laravel projects.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8">
                            <PortfolioFilter />
                        </div>
                    </section>
                    <Contact1 />
                </div>
            </Layout>
        </>
    );
}
