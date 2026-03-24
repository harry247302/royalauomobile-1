import React from 'react';

/** WhatsApp: +91 86904 24594 (digits only for wa.me) */
const CONTACT_WHATSAPP_E164 = '918690424594';

const ContactMain: React.FC = () => {
    const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const form = e.currentTarget;

        const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim();
        const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
        const number = (form.elements.namedItem('number') as HTMLInputElement).value.trim();
        const company = (form.elements.namedItem('company') as HTMLInputElement).value.trim();
        const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim();

        if (!name || !email) {
            return;
        }

        const text = [
            '*New contact — Gorent website*',
            '',
            `*Name:* ${name}`,
            `*Email:* ${email}`,
            `*Mobile:* ${number || '—'}`,
            `*Company:* ${company || '—'}`,
            '',
            '*Message:*',
            message || '—',
        ].join('\n');

        const url = `https://wa.me/${CONTACT_WHATSAPP_E164}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank', 'noopener,noreferrer');

        form.reset();
    };
    return (
        <>
            <section className="contact-info">
                <div className="container">
                    <div className="row">
                        {/*Contact Two Single Start*/}
                        <div className="col-xl-4 col-lg-4">
                            <div className="contact-info__single">
                                <div className="contact-info__icon">
                                    <span className="icon-call"></span>
                                </div>
                                <p>Contact Us</p>
                                <h3><a href="tel:558270575405">+91 8690424594</a></h3>
                                <p>  



                                    <br /><br />
                                </p>
                            </div>
                        </div>
                        {/*Contact Two Single End*/}
                        {/*Contact Two Single Start*/}
                        <div className="col-xl-4 col-lg-4">
                            <div className="contact-info__single">
                                <div className="contact-info__icon">
                                    <span className="icon-email"></span>
                                </div>
                                <p>Mail Us</p>
                                
                                <h3><a href="mailto:sroyalautomobile8690@gmail.com">sroyalautomobile8690@gmail.com</a></h3>
                                <p>  



<br /><br />
</p>
                            </div>
                        </div>
                        {/*Contact Two Single End*/}
                        {/*Contact Two Single Start*/}
                        <div className="col-xl-4 col-lg-4">
                            <div className="contact-info__single">
                                <div className="contact-info__icon">
                                    <span className="icon-location"></span>
                                </div>
                                <p>Our Office Location</p>
                                <h3>Nangli Dairy Nangli Sakrawati Metro Pillar No 36 37 Najafgarh Road</h3>
                            </div>
                        </div>
                        {/*Contact Two Single End*/}
                    </div>
                </div>
            </section>
            {/*Contact Info End*/}

            {/*Contact Page Start*/}
            <section className="contact-page">
                <div className="container">
                    <div className="contact-page__inner">
                        <div className="row">
                            <div className="col-xl-6">
                                <div className="contact-page__left">
                                    <iframe
                                                                     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.3843023868917!2d77.01691857513143!3d28.618242084730177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d055afb9423c3%3A0x74cc5cb55d8f0261!2s36%2C%2037A%2C%20Najafgarh%20Rd%2C%20Vikes%20Enclave%2C%20Masudabad%2C%20Nawada%2C%20New%20Delhi%2C%20Delhi%2C%20110043!5e0!3m2!1sen!2sin!4v1774380081221!5m2!1sen!2sin" 

                                        className="google-map__one" ></iframe>
                                </div>
                            </div>
                            <div className="col-xl-6">
                                <div className="contact-page__right">
                                    <h3 className="contact-page__form-title">Get A Free Quote</h3>
                                    <form onSubmit={handleContactSubmit} id="contact-form" className="contact-form-validated contact-page__form" >
                                        <div className="row">
                                            <div className="col-xl-6 col-lg-6 col-md-6">
                                                <div className="contact-page__input-box">
                                                    <input type="text" name="name" placeholder="Your name" required />
                                                </div>
                                            </div>
                                            <div className="col-xl-6 col-lg-6 col-md-6">
                                                <div className="contact-page__input-box">
                                                    <input type="email" name="email" placeholder="Your Email" required />
                                                </div>
                                            </div>
                                            <div className="col-xl-6 col-lg-6 col-md-6">
                                                <div className="contact-page__input-box">
                                                    <input type="text" placeholder="Mobile" name="number" />
                                                </div>
                                            </div>
                                            <div className="col-xl-6 col-lg-6 col-md-6">
                                                <div className="contact-page__input-box">
                                                    <input type="text" placeholder="Company" name="company" />
                                                </div>
                                            </div>
                                            <div className="col-xl-12">
                                                <div className="contact-page__input-box text-message-box">
                                                    <textarea name="message" placeholder="Messege"></textarea>
                                                </div>
                                                <div className="contact-page__btn-box">
                                                    <button type="submit" className="thm-btn contact-page__btn"
                                                        data-loading-text="Please wait...">
                                                        <span className="thm-btn-text">Send A Message</span>
                                                        <span className="thm-btn-icon-box"><i
                                                            className="fas fa-arrow-right"></i></span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                    <p className="ajax-response mb-0"></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ContactMain;