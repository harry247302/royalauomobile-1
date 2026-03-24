import React, { useState } from 'react';
import Banner from '../../sections/common/Banner';
import { motion } from "framer-motion";
import { faqTwo } from '../../all-content/faq/faqData';

type FaqPageItem = (typeof faqTwo)[number];

/** First, third, fifth… FAQ on the left */
const faqsLeft = faqTwo.filter((_, i) => i % 2 === 0);
/** Second, fourth, sixth… FAQ on the right */
const faqsRight = faqTwo.filter((_, i) => i % 2 === 1);

const FaqColumn: React.FC<{
    items: FaqPageItem[];
    activeId: number | null;
    setActiveId: React.Dispatch<React.SetStateAction<number | null>>;
}> = ({ items, activeId, setActiveId }) => (
    <div className="accrodion-grp faq-one-accrodion">
        {items.map((item) => (
            <motion.div
                key={item.id}
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{
                    duration: 0.08 * item.id,
                    ease: "easeOut",
                }}
                viewport={{ amount: 0.05, once: true }}
                className={`accrodion ${activeId === item.id ? "active" : ""}`}
            >
                <div className="accrodion-title" onClick={() => setActiveId(item.id)}>
                    <h4>{item.question}</h4>
                </div>
                <motion.div
                    initial={{ y: -40, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{
                        duration: 0.5,
                        ease: "easeOut",
                    }}
                    viewport={{ amount: 0.05 }}
                    className="accrodion-content"
                    style={{ display: activeId === item.id ? "block" : "none" }}
                >
                    <div className="inner">
                        <p>{item.description}</p>
                    </div>
                </motion.div>
            </motion.div>
        ))}
    </div>
);

const Faq: React.FC = () => {
    const [activeLeft, setActiveLeft] = useState<number | null>(null);
    const [activeRight, setActiveRight] = useState<number | null>(2);

    return (
        <>
            <Banner breadcrumb='Faq' />
            <div className="faq-one faq-page">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-6 col-lg-6">
                            <div className="faq-page__left">
                                <FaqColumn
                                    items={faqsLeft}
                                    activeId={activeLeft}
                                    setActiveId={setActiveLeft}
                                />
                            </div>
                        </div>
                        <div className="col-xl-6 col-lg-6">
                            <div className="faq-page__right">
                                <FaqColumn
                                    items={faqsRight}
                                    activeId={activeRight}
                                    setActiveId={setActiveRight}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Faq;
