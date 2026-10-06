import Layout from "@/components/layout/Layout";
import Contact1 from "@/components/sections/Contact1";
import Static1 from "@/components/sections/Static1";
import Link from "next/link";

const faqs = [
    {
        id: "collapseSevent",
        question: "What is the main focus of your portfolio?",
        answer: "This portfolio focuses on WordPress and Shopify development: building, customizing and managing websites for businesses, plus custom backend work with PHP and Laravel.",
    },
    {
        id: "collapseEight",
        question: "Will you include a blog or other written content?",
        answer: "Yes. I can set up and manage a blog on WordPress or Shopify, including the layout, categories and ongoing content updates. Writing the articles can be scoped separately.",
    },
    {
        id: "collapseNine",
        question: "How much do your services cost?",
        answer: "The plans above are a starting point. Pricing depends on the platform and the scope of the project, so for custom development or larger WordPress and Shopify builds, get in touch for a quote.",
    },
    {
        id: "collapseTen",
        question: "How long does it take to see results?",
        answer: "A typical WordPress or Shopify website takes a few weeks from kickoff to launch, depending on the number of pages, how ready your content is and how many revisions you need. I will give you a timeline after reviewing your requirements.",
    },
    {
        id: "collapseEleven",
        question: "Do you offer ongoing support?",
        answer: "Every plan includes one month of support after launch. I also work with clients on ongoing website management, updates and maintenance.",
    },
    {
        id: "collapseTwelve",
        question: "Do you work with businesses in my industry?",
        answer: "I have worked across several industries, including ecommerce, local services, real estate and marketing agencies. Get in touch and I can tell you whether your project is a good fit.",
    },
];

export default function Pricing() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={1}>
                <div>
                    <section className="section-pricing-1 pt-130 pb-150">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-8 mx-lg-auto mb-8">
                                    <div className="text-center">
                                        <Link href="#" className="btn btn-gradient d-inline-block text-uppercase">
                                            My Pricing
                                        </Link>
                                        <h3 className="ds-3 mt-3 mb-4 text-dark">
                                            Affordable <span className="text-300">Solutions for Every</span> Budget
                                        </h3>
                                        <p className="text-300 fs-5 mb-0">
                                            Flexible Plans Tailored to Meet Your Unique Needs, Ensuring High-Quality Services <br />
                                            Without Breaking the Bank
                                        </p>
                                    </div>
                                    <div className="row mt-8 d-flex">
                                        <div className="col-md-6">
                                            <div className="card-pricing-1 p-6 rounded-4 h-100 d-flex flex-column">
                                                <span className="text-uppercase fs-7">Basic</span> <br />
                                                <h3 className="ds-3 fw-medium text-primary-1 mb-5">
                                                    $99<span className="text-300 fs-4"> per website</span>
                                                </h3>
                                                <ul className="ps-3 border-top border-600 pt-5 mb-auto">
                                                    <li>
                                                        <p className="text-300">Require your wireframe</p>
                                                    </li>
                                                    <li>
                                                        <p className="text-300">Develop with WordPress, Shopify, PHP, Laravel or React JS</p>
                                                    </li>
                                                    <li>
                                                        <p className="text-300">Remote/Online collaboration</p>
                                                    </li>
                                                    <li>
                                                        <p className="text-300">Available on business days, no weekends</p>
                                                    </li>
                                                    <li>
                                                        <p className="text-300">1 month of support</p>
                                                    </li>
                                                </ul>
                                                <Link href="/#contact" className="btn btn-primary mt-5 w-100 justify-content-center">
                                                    Order Now
                                                    <i className="ri-arrow-right-up-line" />
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="card-pricing-1 p-6 rounded-4 h-100 d-flex flex-column mt-md-0 mt-6">
                                                <span className="text-uppercase fs-7">Business</span> <br />
                                                <h3 className="ds-3 fw-medium text-primary-1 mb-5">
                                                    $120<span className="text-300 fs-4"> per website</span>
                                                </h3>
                                                <ul className="ps-3 border-top border-600 pt-5 mb-auto">
                                                    <li>
                                                        <p className="text-300">No wireframe needed</p>
                                                    </li>
                                                    <li>
                                                        <p className="text-300">Develop with WordPress, Shopify, PHP, Laravel or React JS</p>
                                                    </li>
                                                    <li>
                                                        <p className="text-300">Remote/Online collaboration</p>
                                                    </li>
                                                    <li>
                                                        <p className="text-300">Available on business days, no weekends</p>
                                                    </li>
                                                    <li>
                                                        <p className="text-300">1 month of support</p>
                                                    </li>
                                                    <li>
                                                        <p className="text-300">Your project is always a priority</p>
                                                    </li>
                                                    <li>
                                                        <p className="text-300">Customer care gifts included</p>
                                                    </li>
                                                </ul>
                                                <Link href="/#contact" className="btn btn-primary mt-5 w-100 justify-content-center">
                                                    Order Now
                                                    <i className="ri-arrow-right-up-line" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row mt-8">
                                <div className="col-lg-6  mx-md-auto text-center">
                                    <h2 className="text-300 mb-8">Common Questions</h2>
                                    <div className="accordion">
                                        {faqs.map((faq) => (
                                            <div key={faq.id} className="mb-3 card border-2 rounded-4">
                                                <div className="card-header p-0 border-0">
                                                    <Link className="p-3 collapsed text-900 fw-bold d-flex align-items-center" data-bs-toggle="collapse" href={`/#${faq.id}`}>
                                                        <p className="fs-5 mb-0 text-dark">{faq.question}</p>
                                                        <span className="ms-auto arrow me-2 icon-shape">
                                                            <i className="ri-add-line" />
                                                        </span>
                                                    </Link>
                                                </div>
                                                <div id={faq.id} className="collapse" data-bs-parent=".accordion">
                                                    <p className="px-4 pt-0 text-start card-body">{faq.answer}</p>
                                                </div>
                                            </div>
                                        ))}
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
