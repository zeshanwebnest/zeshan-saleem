import Layout from "@/components/layout/Layout";
import Contact1 from "@/components/sections/Contact1";
import Static1 from "@/components/sections/Static1";
import { services } from "@/util/portfolio-data";

export default function Services() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={1}>
                <div>
                    <section className="section-service-list pt-120 pb-150">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-8 mx-lg-auto">
                                    <div className="text-center">
                                        <span className="btn btn-gradient d-inline-block text-uppercase">My Services</span>
                                        <h3 className="ds-3 mt-3 mb-4 text-dark">
                                            Building and managing <span className="text-300">WordPress and Shopify websites</span> for businesses
                                        </h3>
                                        <p className="text-300 fs-5">
                                            Website development, customization and ongoing management, plus custom backend work with Laravel, Express and React JS.
                                        </p>
                                    </div>
                                    <div className="card-scroll mt-8">
                                        <div className="cards">
                                            {services.map((service) => (
                                                <div key={service.title} className="card-custom">
                                                    <div className="card__inner bg-6 px-md-5 py-md-6 px-3 py-4">
                                                        <div className="card__title d-flex align-items-center mb-md-4 mb-3">
                                                            <div className="card_title_link">
                                                                <h3 className="fw-semibold mb-2">{service.title}</h3>
                                                            </div>
                                                        </div>
                                                        <div className="card__content pb-2">
                                                            <p className="card__description text-300 fs-6 mb-4">{service.description}</p>
                                                            <div className="d-flex flex-wrap gap-2">
                                                                {service.tags.map((tag) => (
                                                                    <span key={tag} className="badge rounded-pill bg-900 border text-300 fs-6 fw-medium px-3 py-2">
                                                                        {tag}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    <Static1 />
                    <Contact1 />
                </div>
            </Layout>
        </>
    );
}
