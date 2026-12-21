
import React, { useEffect, useState } from "react";
import "./TermsAndConditions.css";

const sections = [
  {
    title: "Introduction and Acceptance",
    content: (
      <>
        <p>
          These Terms and Conditions (the “Terms”) apply to your use of
          <a href="https://phidesk.com"> phidesk.com</a> (the “Website”)
          and the services we offer through it, including virtual assistant
          services, web design and development, and data analysis
          (together, the “Services”).
        </p>

        <p>
          The Website and Services are run by phiDESK (“phiDESK,” “we,”
          “us,” or “our”), a sole proprietorship based in Jashore,
          Bangladesh.
        </p>

        <p>
          By using the Website or Services, you (“you” or the “User”)
          agree to these Terms. If you do not agree, please stop using
          the Website. If you use the Services for a business, you
          confirm that you have the authority to accept these Terms
          for that business.
        </p>

        <p>
          Our Privacy Policy explains how we collect and use your
          information. By accepting these Terms, you also agree to
          the Privacy Policy.
        </p>
      </>
    )
  },

  {
    title: "Changes to These Terms",
    content: (
      <p>
        We may update these Terms from time to time. When we do, we
        will post the new version on this page and change the effective
        date above. Changes apply from the moment they are posted.
        If you keep using the Website after that, you accept the changes.
        For material changes, we may also tell you by email or with a
        notice on the Website. Changes do not affect a project agreement
        you have already made with us unless both sides agree.
      </p>
    )
  },

  {
    title: "Who May Use the Website",
    content: (
      <p>
        You must be at least 13 years old to use the Website. To buy
        our Services or make a binding agreement with us, you must be
        at least 18 years old, or the age of legal capacity where you
        live. If you are under 13, please do not use the Website or
        send us any information.
      </p>
    )
  },

  {
    title: "Our Services",
    content: (
      <>
        <p>
          We offer virtual assistant services, web design and development,
          and data analysis. Our Services may be delivered by the business
          owner or by authorized team members or subcontractors working
          for phiDESK. We remain responsible for the work they do for you.
        </p>

        <p>
          A description of a service on the Website is a general overview.
          The details of each project, such as scope, deliverables, price,
          and timeline, are set in a proposal, quote, or written agreement
          between you and us (a “Project Agreement”). If a Project
          Agreement conflicts with these Terms, the Project Agreement
          controls for that project.
        </p>
      </>
    )
  },

  {
    title: "Pricing and Payment",
    content: (
      <>
        <p>
          <strong>Agreed in advance.</strong> We agree on all pricing
          and payment terms with you before work begins.
        </p>

        <p>
          <strong>Payment models.</strong> Payments may be hourly,
          fixed-price, or milestone-based, as stated in your Project
          Agreement.
        </p>

        <p>
          <strong>Upfront payment.</strong> Depending on the project,
          we may ask for an upfront payment or deposit before we start.
        </p>

        <p>
          <strong>How to pay.</strong> Online payments are handled by
          our payment processor, SSLCommerz. We do not store your full
          card details. Other payment methods may be agreed in writing.
        </p>

        <p>
          <strong>Taxes and fees.</strong> Unless we say otherwise,
          prices do not include taxes, bank charges, or currency
          conversion fees. You are responsible for those.
        </p>

        <p>
          <strong>Late payment.</strong> If a payment is late, we may
          pause work until it is paid. We will tell you before we do.
        </p>
      </>
    )
  },

  {
    title: "Changes to Project Scope",
    content: (
      <p>
        We do the work described in your Project Agreement. If you ask
        for work outside that scope, we may charge extra for it. We will
        tell you the additional cost before we go ahead, and we will
        only start the extra work after you agree.
      </p>
    )
  },

  {
    title: "Deadlines",
    content: (
      <p>
        We aim to meet all agreed deadlines. However, delays can happen
        when project requirements change, or when you are late in giving
        us the information, files, access, or feedback we need. In those
        cases, the deadline may move, and we will tell you as soon as
        we can.
      </p>
    )
  },

  {
    title: "Cancellation and Refunds",
    content: (
      <>
        <p>
          <strong>Cancellation.</strong> You may ask to cancel a
          project at any time by emailing
          <a href="mailto:contact@phidesk.com">
            {" "}contact@phidesk.com
          </a>.
        </p>

        <p>
          <strong>Refunds.</strong> Whether you get a refund, and
          how much, depends on how much work has been done and on the
          terms agreed in your Project Agreement before the project began.
        </p>

        <p>
          <strong>Completed work.</strong> Payments for work that has
          already been completed are non-refundable.
        </p>

        <p>
          <strong>Unused upfront payments.</strong> If you paid in
          advance for work we have not yet done, we will refund that
          part, as set out in your Project Agreement.
        </p>

        <p>
          If we cannot complete a project because of something on
          our side, we will work with you to fix it or give you a
          fair refund for the work not done.
        </p>
      </>
    )
  },

  // Part 2 starts here

  {
    title: "Your Responsibilities as a Client",
    content: (
      <>
        <p>
          To help us deliver good work, you agree to:
        </p>

        <ul>
          <li>
            Give us accurate and complete information, files, and access on time.
          </li>
          <li>
            Make sure you have the right to give us any materials, data,
            accounts, or contact lists you share.
          </li>
          <li>
            Give us feedback and approvals in a reasonable time.
          </li>
          <li>
            Not ask us to do anything illegal, deceptive, or harmful,
            such as sending spam or collecting data in a way that breaks the law.
          </li>
        </ul>

        <p>
          You are responsible for making sure that your own use of the
          work we deliver follows the laws that apply to you, including
          marketing, email, and data protection laws.
        </p>
      </>
    )
  },

  {
    title: "Client Materials and Confidentiality",
    content: (
      <p>
        You keep ownership of the materials, data, and content you give
        us (“Client Materials”). You allow us, and the team members and
        subcontractors working with us, to use Client Materials only as
        needed to deliver your Services. We keep Client Materials
        confidential and do not use them for our own marketing. More
        details are in our Privacy Policy.
      </p>
    )
  },

  {
    title: "Ownership of Our Work",
    content: (
      <>
        <p>
          Unless your Project Agreement says otherwise:
        </p>

        <ul>
          <li>
            When you have paid in full, you own the final deliverables
            we create specifically for you.
          </li>

          <li>
            We keep ownership of our tools, templates, methods, code
            libraries, and know-how that we used or created before or
            during the project. You may use them as part of the deliverables.
          </li>

          <li>
            Third-party items in a deliverable, such as stock images,
            fonts, plugins, and software, stay under their own licenses.
          </li>

          <li>
            We may mention that you were a client and show non-confidential
            work in our portfolio, unless you ask us in writing not to.
          </li>
        </ul>
      </>
    )
  },

  {
    title: "Accounts",
    content: (
      <p>
        If you create an account, you must give accurate information
        and keep it up to date. You are responsible for keeping your
        password private and for all activity under your account.
        Tell us right away at{" "}
        <a href="mailto:contact@phidesk.com">
          contact@phidesk.com
        </a>{" "}
        if you think someone has used your account without permission.
        We may suspend or close an account if you break these Terms
        or if we believe the account is being misused.
      </p>
    )
  },

  {
    title: "Comments, Reviews, and Other User Content",
    content: (
      <>
        <p>
          The Website may let you post comments, reviews, and other
          content (“User Content”).
        </p>

        <p>
          <strong>You own it.</strong> You keep ownership of your
          User Content.
        </p>

        <p>
          <strong>You give us a license.</strong> By posting, you give
          phiDESK a free, worldwide, non-exclusive right to display,
          store, reproduce, and share your User Content on the Website
          and in our marketing, including in reviews and testimonials.
          We may edit it for length or formatting.
        </p>

        <p>
          <strong>You promise it is yours to post.</strong> You confirm
          that you wrote it or have the right to share it, that it is
          true to the best of your knowledge, and that it does not
          break any law or anyone’s rights.
        </p>

        <p>
          <strong>Reviews must be honest.</strong> Reviews must be based
          on your own genuine experience. Do not post fake reviews, or
          reviews in return for payment or other rewards unless this
          is clearly stated.
        </p>

        <p>
          <strong>Our right to remove.</strong> We may review, edit,
          hide, or remove any User Content at any time, for any reason,
          without notice. We are not required to monitor User Content
          and are not responsible for what users post.
        </p>

        <p>
          Views in User Content belong to the people who posted them,
          not to phiDESK.
        </p>
      </>
    )
  },

  {
    title: "Acceptable Use",
    content: (
      <>
        <p>
          When using the Website and Services, you agree not to:
        </p>

        <ul>
          <li>
            Break any law or regulation, or encourage others to do so.
          </li>

          <li>
            Post content that is unlawful, hateful, threatening,
            harassing, defamatory, obscene, or that infringes someone
            else’s rights.
          </li>

          <li>
            Send spam, viruses, or other harmful code.
          </li>

          <li>
            Try to gain unauthorized access to the Website, other
            accounts, or our systems, or interfere with how the
            Website works.
          </li>

          <li>
            Use bots, scrapers, or other automatic tools to copy or
            collect content from the Website without our written permission.
          </li>

          <li>
            Pretend to be another person or business.
          </li>

          <li>
            Use the Website to harm or take advantage of minors.
          </li>
        </ul>
      </>
    )
  },

  {
    title: "Our Content and Intellectual Property",
    content: (
      <>
        <p>
          The Website and its content, including the site design, logo,
          text, graphics, icons, and blog posts, belong to phiDESK or its
          licensors and are protected by copyright, trademark, and other
          laws. All rights are reserved.
        </p>

        <p>
          <strong>Blog posts and articles.</strong> We publish blog
          posts to share useful information. You may:
        </p>

        <ul>
          <li>
            Read them and share links to them.
          </li>

          <li>
            Quote a short excerpt, as long as you clearly credit
            phiDESK and link back to the original post.
          </li>

          <li>
            Print or save a copy for your own personal, non-commercial use.
          </li>
        </ul>

        <p>
          You may not, without our written permission:
        </p>

        <ul>
          <li>
            Copy, republish, or repost a full article or large parts
            of it, on a website, social media, newsletter, or anywhere else.
          </li>

          <li>
            Sell, license, or use our content for commercial purposes.
          </li>

          <li>
            Translate, rewrite, or use our content to train AI or
            machine learning systems.
          </li>

          <li>
            Remove our name, copyright notices, or links from our content.
          </li>
        </ul>

        <p>
          “phiDESK” and our logo are our trademarks. You may not use
          them in a way that could confuse people or suggest that we
          sponsor or endorse you, without our written permission.
          Other trademarks on the Website belong to their owners.
        </p>
      </>
    )
  },

  {
    title: "Copyright Complaints",
    content: (
      <>
        <p>
          If you believe that content on the Website infringes your
          copyright, please email us at{" "}
          <a href="mailto:contact@phidesk.com">
            contact@phidesk.com
          </a>{" "}
          with:
        </p>

        <ul>
          <li>
            A description of the work you say was copied, and where to find it.
          </li>

          <li>
            The web address (URL) of the material on our Website
            that you believe infringes it.
          </li>

          <li>
            Your name, email address, and phone number or mailing address.
          </li>

          <li>
            A statement that you believe in good faith that the use
            is not authorized by the copyright owner, its agent, or the law.
          </li>

          <li>
            A statement that the information in your notice is accurate,
            and that you are the copyright owner or are authorized to
            act for the owner.
          </li>

          <li>
            Your signature (an electronic signature is fine).
          </li>
        </ul>

        <p>
          We will review complaints and may remove the material and
          contact the person who posted it. We may end the accounts
          of repeat infringers.
        </p>
      </>
    )
  },

  // 
  
  
  {
    title: "Third-Party Links and Services",
    content: (
      <p>
        The Website may contain links to websites, tools, and services
        run by others, such as our payment processor, analytics tools,
        and social media. We do not control them and are not responsible
        for their content, availability, or privacy practices. Your use
        of them is covered by their own terms and policies, and we
        encourage you to read them.
      </p>
    )
  },

  {
    title: "Job Applications",
    content: (
      <p>
        If you apply for a job or contract role through the Website,
        you confirm that the information you give us is true and complete.
        Posting a job opening does not create a promise of employment
        or work. We handle your application information as described
        in our Privacy Policy.
      </p>
    )
  },

  {
    title: "No Guarantee of Results",
    content: (
      <p>
        We work carefully and professionally, but we cannot promise
        specific business results. For example, we cannot guarantee a
        certain number of leads, sales, website visitors, or search
        engine rankings. Results depend on many things outside our
        control. Information on the Website, including blog posts,
        is for general information only and is not legal, financial,
        tax, or other professional advice.
      </p>
    )
  },

  {
    title: "Disclaimer of Warranties",
    content: (
      <p>
        The Website is provided “as is” and “as available.” To the
        fullest extent allowed by law, we make no promises, express
        or implied, that the Website will be accurate, reliable,
        complete, secure, or free from errors or interruptions.
        We disclaim all implied warranties, including those of
        merchantability, fitness for a particular purpose, and
        non-infringement. Nothing in these Terms removes any rights
        you have under consumer protection laws that cannot be waived.
      </p>
    )
  },

  {
    title: "Limitation of Liability",
    content: (
      <>
        <p>
          To the fullest extent allowed by law:
        </p>

        <ul>
          <li>
            phiDESK will not be liable for any indirect, incidental,
            special, or consequential damages, or for lost profits,
            revenue, data, or business opportunities, arising from
            your use of the Website or Services, even if we were
            told they might happen.
          </li>

          <li>
            Our total liability to you for any claim related to the
            Services will not be more than the amount you paid us
            for the specific Services that the claim is about, in
            the three (3) months before the claim arose.
          </li>

          <li>
            Our total liability for any claim related only to the
            free use of the Website will not be more than BDT 5,000
            (or its equivalent).
          </li>
        </ul>

        <p>
          Some places do not allow these limits, so some of them may
          not apply to you. Nothing in these Terms limits liability
          that cannot be limited by law, such as liability for fraud
          or for death or personal injury caused by negligence.
        </p>
      </>
    )
  },

  {
    title: "Indemnification",
    content: (
      <p>
        You agree to defend and hold harmless phiDESK, its owner,
        team members, and subcontractors from claims, losses, and
        costs (including reasonable legal fees) made by a third
        party because of: (a) your User Content; (b) Client Materials
        you gave us; (c) your breach of these Terms or any Project
        Agreement; or (d) your breach of any law or the rights of
        another person.
      </p>
    )
  },

  {
    title: "Suspension, Termination, and Changes to the Website",
    content: (
      <>
        <p>
          We may change, pause, or stop the Website or any part of the
          Services at any time. We may suspend or end your access to
          the Website or your account if you break these Terms, or if
          we need to for legal or security reasons. We will try to give
          notice where it is reasonable, but it is not always possible.
          We do not guarantee that the Website will always be available,
          uninterrupted, or free of errors, as many factors outside our
          control can affect it.
        </p>

        <p>
          If we end a paid project without cause, we will refund any
          payment for work not yet done. Sections that by their nature
          should continue after termination, such as ownership, payment,
          limits of liability, and indemnification, will continue.
        </p>
      </>
    )
  },

  {
    title: "Events Outside Our Control",
    content: (
      <p>
        We are not responsible for delays or failures caused by events
        outside our reasonable control, such as natural disasters,
        power or internet outages, strikes, government actions, war,
        cyberattacks, or failures of third-party services. We will
        tell you about such events and work with you to find a fair
        solution.
      </p>
    )
  },

  // Part 4 starts here

  {
    title: "Governing Law and Courts",
    content: (
      <p>
        These Terms, and any dispute connected to the Website or
        Services, are governed by the laws of Bangladesh. Subject
        to Section 26, the courts in Jashore or Dhaka, Bangladesh,
        will have jurisdiction over any dispute. By using the Website
        or Services, you agree to those courts. This does not take
        away rights you may have under mandatory consumer protection
        laws where you live.
      </p>
    )
  },

  {
    title: "Resolving Disputes",
    content: (
      <>
        <p>
          We want to fix problems quickly and fairly. If you have
          a complaint or a dispute with us:
        </p>

        <p>
          <strong>Talk to us first.</strong> Email{" "}
          <a href="mailto:contact@phidesk.com">
            contact@phidesk.com
          </a>{" "}
          with a clear description of the problem and what you would
          like us to do. We will reply within 7 business days and work
          with you in good faith to solve it.
        </p>

        <p>
          <strong>Try to settle informally.</strong> If it is not
          solved within 30 days of your email, either of us may suggest
          a mediation or a call with a neutral person both sides accept,
          to try to reach an agreement. Each side pays its own costs.
        </p>

        <p>
          <strong>Go to court if needed.</strong> If the dispute is
          still not solved, either party may take it to the courts
          described in Section 25.
        </p>

        <p>
          Either party may go to court at any time to protect
          intellectual property or confidential information, or
          to stop urgent harm.
        </p>
      </>
    )
  },

  {
    title: "General Terms",
    content: (
      <>
        <p>
          <strong>Entire agreement.</strong> These Terms, the Privacy
          Policy, and any Project Agreement make up the whole agreement
          between you and us about the Services, and replace earlier
          discussions about the same subject.
        </p>

        <p>
          <strong>Severability.</strong> If any part of these Terms
          is found to be unlawful or unenforceable, the rest stays
          in effect.
        </p>

        <p>
          <strong>No waiver.</strong> If we do not enforce a right
          right away, that does not mean we have given it up.
        </p>

        <p>
          <strong>Assignment.</strong> You may not transfer your rights
          under these Terms without our written consent. We may
          transfer ours, for example if we sell or restructure
          our business.
        </p>

        <p>
          <strong>Independent parties.</strong> Nothing in these
          Terms makes you and us partners, employees, or agents
          of each other.
        </p>

        <p>
          <strong>Language.</strong> These Terms are written in English.
          If they are translated, the English version controls.
        </p>

        <p>
          <strong>Notices.</strong> We may send notices to the email
          address you gave us or post them on the Website. You can
          send notices to{" "}
          <a href="mailto:contact@phidesk.com">
            contact@phidesk.com
          </a>.
        </p>
      </>
    )
  },

  {
    title: "Contact Us",
    content: (
      <>
        <p>
          If you have any questions about these Terms, please
          contact us:
        </p>

        <div className="contact-details">
          <strong>phiDESK</strong>

          

          <span>
            Email:{" "}
            <a href="mailto:contact@phidesk.com">
              contact@phidesk.com
            </a>
          </span>

          <span>
            Website:{" "}
            <a href="https://phidesk.com">
              phidesk.com
            </a>
          </span>
        </div>
      </>
    )
  }
];

// Sections array complete

export default function TermsAndConditions() {
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      let current = 0;

      sections.forEach((_, index) => {
        const element = document.getElementById(
          `section-${index}`
        );

        if (
          element &&
          element.getBoundingClientRect().top <= 160
        ) {
          current = index;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (index) => {
    document.getElementById(`section-${index}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  return (
    <div className="terms-page privacy-page">

      {/* Hero Section */}
      <header className="terms-hero">
        <div className="terms-container">


          <h1>Terms and Conditions</h1>

          

          <div className="terms-date">
            <span>Effective date:</span>
            <strong>December 21, 2026</strong>
          </div>

        </div>
      </header>

      {/* Main Content */}
      <main className="terms-container terms-layout">

        {/* Sidebar Navigation */}
        <aside className="terms-sidebar">

          <div className="sidebar-heading">
            <span>ON THIS PAGE</span>
            <span>{sections.length} Sections</span>
          </div>

          <nav aria-label="Terms and conditions navigation">

            {sections.map((section, index) => (
              <button
                key={index}
                className={
                  activeSection === index
                    ? "sidebar-link active"
                    : "sidebar-link"
                }
                onClick={() => scrollToSection(index)}
              >
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                {section.title}
              </button>
            ))}

          </nav>

        </aside>

        {/* Terms Content */}
        <article className="terms-content">

          

          {/* All 28 Sections */}
          {sections.map((section, index) => (
            <section
              id={`section-${index}`}
              className="terms-section"
              key={index}
            >

              <div className="section-heading">

                <span className="section-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h2>{section.title}</h2>

              </div>

              <div className="section-body">
                {section.content}
              </div>

            </section>
          ))}

         
          

        </article>

      </main>

     
     

    </div>
  );
}

