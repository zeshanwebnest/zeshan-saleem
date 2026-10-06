import Link from "next/link";
import { services } from "@/util/portfolio-data";

export default function Service1() {
    return (
        <>
            <section className="section-service-1 pt-120 pb-120">
                <div className="container">
                    <div className="row align-items-end">
                        <div className="col-lg-7 me-auto">
                            <h3 className="ds-3 mt-3 mb-3 text-primary-1">What do I offer?</h3>
                            <span className="fs-5 fw-medium text-200">
                                Building and managing WordPress and Shopify websites,
                                <br />
                                plus custom development for businesses and brands
                            </span>
                        </div>
                        <div className="col-lg-auto">
                            <Link href="/#contact" className="btn btn-gradient mt-lg-0 mt-5 ms-lg-auto">
                                Get a Quote
                                <i className="ri-arrow-right-up-line" />
                            </Link>
                        </div>
                    </div>
                    <div className="row mt-6 justify-content-between">
                        {services.map((service, index) => (
                            <div key={service.title} className="col-12">
                                <div className={`single-service-card-1 w-100 border-top border-900 p-3 ${index === services.length - 1 ? "border-bottom" : ""}`}>
                                    <div className="service-card-details d-lg-flex align-items-center">
                                        <h3 className="service-card-title w-lg-50 w-100 mb-0">
                                            <Link href="/services">
                                                <span className="service-number">{String(index + 1).padStart(2, "0")}.</span>
                                                {service.title}
                                            </Link>
                                        </h3>
                                        <div className="d-md-flex d-block ps-lg-10 align-items-center justify-content-end w-100">
                                            <div className="my-3">
                                                <p className="service-card-text mb-2">{service.description}</p>
                                                <div className="d-flex flex-wrap gap-2">
                                                    {service.tags.map((tag) => (
                                                        <span key={tag} className="badge rounded-pill bg-900 border text-300 fs-6 fw-medium px-3 py-2">{tag}</span>
                                                    ))}
                                                </div>
                                            </div>
                                            <Link href="/services" className="service-card-icon icon-shape ms-auto icon-md rounded-circle border">
                                                <i className="ri-arrow-right-up-line" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
