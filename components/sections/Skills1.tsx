"use client";
import { languages, otherSkills, skills } from "@/util/portfolio-data";

export default function Skills1() {
    return (
        <>
            <section className="section-skills-1 position-relative pt-120 pb-100 bg-900">
                <div className="container">
                    <div className="row">
                        <div className="text-center mb-7">
                            <h3 className="ds-3 mt-3 mb-3 text-primary-1">My Skills</h3>
                            <span className="fs-5 fw-medium text-200">
                                Tools and technologies I use to build, customize and manage
                                <br className="d-md-block d-none" />
                                WordPress, Shopify and custom websites.
                            </span>
                        </div>
                        <div className="d-flex flex-wrap justify-content-center gap-3 mb-7 px-md-6">
                            {skills.map((skill) => (
                                <div key={skill.name} className="skills">
                                    <div className="skills-icon mb-5">
                                        <i className={`${skill.icon} text-primary-1`} style={{ fontSize: 48 }} />
                                    </div>
                                    <div className="skills-ratio text-center">
                                        <h3 className="fw-semibold my-0 fs-3">{skill.level}</h3>
                                        <p className="text-400 fw-medium text-uppercase mb-0">{skill.name}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="text-center mb-7">
                            <p className="fs-5 text-200 mb-3">Also experienced in</p>
                            <div className="d-flex flex-wrap justify-content-center gap-2">
                                {otherSkills.map((skill) => (
                                    <span key={skill} className="badge rounded-pill bg-900 border text-300 fs-6 fw-medium px-3 py-2">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="text-center mb-2">
                            <h4 className="fw-semibold mb-5">Languages</h4>
                        </div>
                        <div className="row justify-content-center g-4">
                            {languages.map((language) => (
                                <div key={language.name} className="col-md-5 col-lg-4">
                                    <div className="resume-card p-4 h-100 d-flex align-items-center gap-4">
                                        <div className="icon-shape icon-md rounded-circle border flex-shrink-0">
                                            <i className={`${language.icon} text-primary-1 fs-4`} />
                                        </div>
                                        <div>
                                            <h5 className="fw-semibold mb-1">{language.name}</h5>
                                            <p className="text-400 mb-0">{language.level}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
