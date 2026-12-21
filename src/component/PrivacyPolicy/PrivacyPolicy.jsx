
import React, { useEffect, useState } from "react";
import "./PrivacyPolicy.css";

const sections = [
  {
    title: "Introduction",
    content: (
      <>
        <p>
          phiDESK (“phiDESK,” “we,” “us,” or “our”) is a sole
          proprietorship based in Jashore, Bangladesh. We respect
          your privacy and are committed to protecting it.
        </p>

        <p>
          This policy explains what information we collect when
          you visit phidesk.com (our “Website”) or use our services,
          including virtual assistant services, web design and
          development, and data analysis (together with the Website,
          our “Services”). It also explains how we use, share, and
          protect that information, and what choices you have.
        </p>

        <p>
          This policy applies to information we collect on the
          Services and in emails and other electronic messages
          between you and us. It does not apply to information
          collected offline, or by any third party, including
          through websites, apps, or advertising that link to
          or can be reached from our Services.
        </p>

        <p>
          Please read this policy carefully. If you do not agree
          with it, please do not use our Services. By using the
          Services, you agree to this policy. We may update it
          from time to time (see “Changes to This Policy”).
        </p>
      </>
    )
  },

  {
    title: "Information We Collect",
    content: (
      <>
        <p>
          We collect several types of information from and about
          users of our Services:
        </p>

        <p>
          <strong>Personal information.</strong> This is information
          that can identify you, such as your name, email address,
          phone number, business name, business contact details,
          billing details, and any other details you choose to
          give us.
        </p>

        <p>
          <strong>Non-identifying information.</strong> This is
          information about you that does not identify you on its
          own, such as general usage statistics.
        </p>

        <p>
          <strong>Technical information.</strong> This is information
          about your internet connection, device, browser, and how
          you use our Services.
        </p>

        <p>
          We collect this information in three ways: directly
          from you, automatically as you use the Website, and
          from third parties such as our service providers and
          business partners.
        </p>
      </>
    )
  },

  {
    title: "Information You Give Us",
    content: (
      <>
        <p>
          <strong>Contact form.</strong> When you fill in our
          contact form, we collect your name, email address,
          and the message you send.
        </p>

        <p>
          <strong>Newsletter signup.</strong> If you subscribe
          to our newsletter, we collect your email address and,
          if you provide it, your name.
        </p>

        <p>
          <strong>Accounts.</strong> If you create an account,
          we collect your login details (such as your email and
          password) and any profile information you add.
        </p>

        <p>
          <strong>Job applications.</strong> If you apply for a
          job posted on our Website, we collect the information
          in your application, such as your name, contact details,
          resume, work history, and any other documents you send us.
        </p>

        <p>
          <strong>Payments.</strong> When you pay for our Services
          online, your payment is handled by our payment processor,
          SSLCommerz. We receive confirmation and transaction
          details (such as the amount, date, and payment status).
          We do not store your full card number or banking login
          details on our own systems.
        </p>

        <p>
          <strong>Correspondence.</strong> We keep records of emails,
          live chat conversations, and other messages you send us,
          so we can respond and keep a record of our work together.
        </p>

        <p>
          <strong>Client materials.</strong> If you hire us, you
          may give us documents, files, contact lists, spreadsheets,
          account access, and other information related to the work.
          See “Client Data” below.
        </p>
      </>
    )
  },

  {
    title: "Information We Collect Automatically",
    content: (
      <>
        <p>
          When you use our Website, we may automatically collect:
        </p>

        <ul>
          <li>
            Details of your visit, such as pages viewed, time spent,
            links clicked, and the website that referred you.
          </li>

          <li>
            Your IP address, device type, operating system,
            and browser type.
          </li>

          <li>
            Your approximate location, based on your IP address.
          </li>
        </ul>

        <p>
          This helps us understand how people use the Website,
          improve it, and keep it secure. We may link this
          information with personal information we collect
          in other ways.
        </p>

        <p>
          We use these technologies:
        </p>

        <p>
          <strong>Cookies.</strong> A cookie is a small file stored
          on your device. Some cookies are needed for the Website
          to work (for example, to keep you logged in). Others help
          us measure use of the Website and show relevant advertising.
          You can refuse cookies in your browser settings, but parts
          of the Website may not work properly if you do.
        </p>

        <p>
          <strong>Web beacons and pixels.</strong> These are small
          files in pages or emails that let us count visits, see
          whether an email was opened, and measure the results
          of our ads.
        </p>

        <p>
          <strong>Analytics tools.</strong> We use Google Analytics
          to understand how visitors use the Website.
        </p>

        <p>
          <strong>Advertising tools.</strong> We use the Meta Pixel
          and other ad networks to measure our advertising and to
          show our ads to people who have visited our Website or
          who may be interested in our Services.
        </p>

        <p>
          <strong>Live chat.</strong> Our live chat tool records
          the conversations you have with us, along with basic
          technical details about your device.
        </p>

        <p>
          <strong>CRM and email tools.</strong> We use customer
          relationship management (CRM) and email marketing tools
          to manage our contacts and send emails.
        </p>
      </>
    )
  },

  {
    title: "Third-Party Cookies and Advertising",
    content: (
      <p>
        Some of the tools above are run by third parties such as
        Google and Meta. They may use cookies and similar
        technologies to collect information about your activity
        on our Website and on other websites and services over
        time, and they may use it to show you interest-based
        (behavioral) advertising. We do not control these third
        parties or how they use their technologies. Please see
        their privacy policies, and the opt-out options listed
        under “Your Choices.”
      </p>
    )
  },

  // Part 2 starts here


  {
    title: "How We Use Your Information",
    content: (
      <>
        <p>We use the information we collect to:</p>

        <ul>
          <li>Operate and present our Website and Services.</li>
          <li>
            Provide the services you request and carry out our
            contracts with you, including billing and collecting payment.
          </li>
          <li>Respond to your messages, questions, and support requests.</li>
          <li>Create and manage your account.</li>
          <li>Review and process job applications.</li>
          <li>
            Send you our newsletter and other marketing emails,
            where you have signed up or where the law allows.
          </li>
          <li>Send you notices about changes to our Services or policies.</li>
          <li>
            Measure and improve our Website and Services, and
            understand how people find and use them.
          </li>
          <li>Run and measure our advertising.</li>
          <li>Keep our Website secure and prevent fraud or misuse.</li>
          <li>
            Comply with legal obligations and enforce our rights
            and agreements.
          </li>
          <li>
            Fulfill any other purpose for which you give us the
            information, or for which you give us your consent.
          </li>
        </ul>
      </>
    )
  },

  {
    title: "How We Share Your Information",
    content: (
      <>
        <p>
          We do not sell your personal information for money.
          We may share it as described below.
        </p>

        <p>
          <strong>Service providers.</strong> We use companies
          that help us run our business, such as web hosting,
          payment processing (SSLCommerz), analytics (Google
          Analytics), live chat, CRM and email tools, and
          communication and file-sharing tools. They may only
          use your information to provide services to us.
        </p>

        <p>
          <strong>Subcontractors and freelancers.</strong> Sometimes
          we bring in contractors to help with client work. We share
          information with them only as needed to do that work,
          and they are required to keep it confidential and use
          it only for that purpose.
        </p>

        <p>
          <strong>Advertising partners.</strong> Through cookies
          and pixels such as the Meta Pixel, certain information
          about your use of our Website may be shared with
          advertising partners. Depending on where you live,
          this may be considered “sharing” for targeted advertising
          under privacy laws. See “Your Choices” for how to opt out.
        </p>

        <p>
          <strong>Business transfers.</strong> If we sell, merge,
          or transfer all or part of our business, your information
          may be transferred as part of that deal.
        </p>

        <p>
          <strong>Legal reasons.</strong> We may disclose information
          to comply with a law, court order, or legal process,
          to respond to a government request, to enforce our
          agreements, or to protect the rights, property, or
          safety of phiDESK, our clients, or others.
        </p>

        <p>
          <strong>With your consent.</strong> We may also share
          your information for any purpose we describe when
          you give us the information.
        </p>
      </>
    )
  },

  {
    title: "Client Data",
    content: (
      <>
        <p>
          When we provide services to clients, we may handle
          information that belongs to our clients or to our
          clients’ customers and contacts, such as lead lists,
          spreadsheets, email accounts, calendars, research
          data, and account logins.
        </p>

        <p>For that information:</p>

        <ul>
          <li>
            We use it only to provide the services our client
            has asked for, and according to our client’s
            instructions and our agreement with them.
          </li>

          <li>
            Our client remains responsible for having the
            right to give us that information.
          </li>

          <li>
            We keep it confidential and limit access to people
            who need it to do the work, including any
            subcontractors we use.
          </li>

          <li>
            We do not use client data for our own marketing,
            and we do not sell it.
          </li>

          <li>
            When the work ends, we will return or delete
            client data on request, unless the law requires
            us to keep it.
          </li>
        </ul>

        <p>
          If you are a person whose information was given to
          us by one of our clients, please contact that client
          about your information. You may also contact us,
          and we will help where we can.
        </p>
      </>
    )
  },

  {
    title: "Your Choices",
    content: (
      <>
        <p>
          <strong>Cookies.</strong> You can set your browser
          to refuse some or all cookies, or to alert you when
          cookies are being sent. Where required by law, we
          will ask for your consent before we use non-essential
          cookies.
        </p>

        <p>
          <strong>Google Analytics.</strong> You can opt out
          by installing the Google Analytics Opt-out Browser
          Add-on, available at{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Analytics Opt-out Browser Add-on
          </a>.
        </p>

        <p>
          <strong>Interest-based advertising.</strong> You can
          manage ad preferences on Meta’s platforms through
          your Meta ad settings. You can also opt out of
          targeted ads from many companies at the Network
          Advertising Initiative and the Digital Advertising
          Alliance.
        </p>

        <ul>
          <li>
            <a
              href="https://optout.networkadvertising.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              Network Advertising Initiative
            </a>
          </li>

          <li>
            <a
              href="https://optout.aboutads.info"
              target="_blank"
              rel="noopener noreferrer"
            >
              Digital Advertising Alliance
            </a>
          </li>
        </ul>

        <p>
          <strong>Marketing emails.</strong> You can unsubscribe
          at any time by clicking the “unsubscribe” link in any
          email we send, or by emailing{" "}
          <a href="mailto:contact@phidesk.com">
            contact@phidesk.com
          </a>. We may still send you messages about your
          account or services you have ordered.
        </p>

        <p>
          <strong>Global Privacy Control.</strong> Where required
          by law, we treat browser opt-out signals such as Global
          Privacy Control as a request to opt out of sharing for
          targeted advertising.
        </p>
      </>
    )
  },

  {
    title: "Accessing and Correcting Your Information",
    content: (
      <p>
        You can ask to see, correct, or delete the personal
        information you have given us by emailing{" "}
        <a href="mailto:contact@phidesk.com">
          contact@phidesk.com
        </a>. If you have an account, you may also be able to
        update some details yourself in your account settings.
        We may not be able to change or delete information if
        doing so would break a law, or if we need to keep it
        for legal reasons.
      </p>
    )
  },

  {
    title: "Your Privacy Rights",
    content: (
      <>
        <p>
          Depending on where you live, you may have some or
          all of these rights over your personal information:
        </p>

        <p>
          <strong>Access.</strong> To confirm whether we process
          your personal information and get a copy of it, in
          a portable format where required.
        </p>

        <p>
          <strong>Correction.</strong> To ask us to fix
          information that is wrong or incomplete.
        </p>

        <p>
          <strong>Deletion.</strong> To ask us to delete your
          personal information, subject to legal exceptions.
        </p>

        <p>
          <strong>Opt out of targeted advertising, profiling,
          and sales or sharing.</strong> To ask us not to use
          your information for these purposes.
        </p>

        <p>
          <strong>Limit sensitive information.</strong> If we
          use sensitive personal information, to ask us to
          limit its use to the purposes the law allows.
        </p>

        <p>
          <strong>Restrict or object.</strong> To ask us to
          limit how we process your information, or to object
          to certain processing, including direct marketing.
        </p>

        <p>
          <strong>Withdraw consent.</strong> Where we rely on
          your consent, to withdraw it at any time. Withdrawing
          consent does not affect processing we did before
          you withdrew it.
        </p>

        <p>
          <strong>Appeal.</strong> If we deny your request,
          you may appeal our decision by emailing us.
        </p>

        <p>
          The exact rights depend on the law where you live.
          To make a request, email{" "}
          <a href="mailto:contact@phidesk.com">
            contact@phidesk.com
          </a>. We may need to verify your identity before
          we act, and we may ask for proof if someone is
          making a request for you. Only you, or a person
          you have legally authorized, may make a request
          about your personal information. We will respond
          within the time required by law, which is generally
          30 to 45 days.
        </p>
      </>
    )
  },

  // Part 3 starts here

  
  {
    title: "Residents of the United States",
    content: (
      <p>
        If you live in a US state with a privacy law, such as
        California, you have the rights described above. In the
        past 12 months, we have collected the categories of
        personal information described in “Information We Collect.”
        We have shared identifiers and internet activity data
        with advertising and analytics partners through cookies
        and pixels, which may count as “sharing” or “targeted
        advertising” under some state laws. We do not knowingly
        sell or share the personal information of anyone under 16.
        You can opt out of this sharing as described in “Your
        Choices,” or by emailing us.
      </p>
    )
  },

  {
    title: "Residents of the European Economic Area and the United Kingdom",
    content: (
      <>
        <p>
          If you are in the EEA or the UK, phiDESK is the
          “controller” of your personal information for the
          purposes of the GDPR and the UK GDPR, except where
          we handle client data on a client’s behalf, in which
          case we act as that client’s “processor.”
        </p>

        <p>We process your information on these legal bases:</p>

        <p>
          <strong>Contract.</strong> To provide the services
          you ask for and to take steps before entering a
          contract with you.
        </p>

        <p>
          <strong>Legitimate interests.</strong> To run,
          secure, and improve our business, to communicate
          with you, and to market our Services, where these
          interests are not overridden by your rights.
        </p>

        <p>
          <strong>Consent.</strong> For non-essential cookies,
          advertising tracking, and marketing emails where
          the law requires consent.
        </p>

        <p>
          <strong>Legal obligation.</strong> To comply with
          laws that apply to us.
        </p>

        <p>
          Our Website is hosted on servers in the United States,
          and we operate from Bangladesh, so your information
          will be transferred to and processed in countries
          outside the EEA and the UK. These countries may not
          have the same data protection laws as your country.
          Where required, we use appropriate safeguards for
          these transfers, such as standard contractual clauses
          approved by the European Commission or the UK.
        </p>

        <p>
          You also have the right to lodge a complaint with
          your local data protection authority.
        </p>
      </>
    )
  },

  {
    title: "Residents of Bangladesh",
    content: (
      <p>
        We handle personal information of people in Bangladesh
        in line with the privacy and data protection laws that
        apply to us. You may use the rights and contact details
        in this policy to ask about your information.
      </p>
    )
  },

  {
    title: "Non-Discrimination",
    content: (
      <p>
        We will not treat you unfairly for exercising your
        privacy rights. Unless the law allows it, we will
        not deny you our Services, charge you different
        prices, or give you a different level of service
        because you used your rights.
      </p>
    )
  },

  {
    title: "Data Security",
    content: (
      <>
        <p>
          We take reasonable steps to protect your personal
          information, including using secure connections
          (HTTPS), limiting who can access information, and
          using trusted service providers. Payments are handled
          by SSLCommerz, which has its own security measures.
        </p>

        <p>
          No method of transmission over the internet or
          method of electronic storage is completely secure,
          so we cannot guarantee absolute security. The safety
          of your information also depends on you. If you have
          an account, please choose a strong password and
          keep it private. Any transmission of personal
          information to our Services is at your own risk.
        </p>

        <p>
          If a data breach affects your personal information,
          we will notify you and the relevant authorities
          as the law requires.
        </p>
      </>
    )
  },

  {
    title: "Data Retention",
    content: (
      <>
        <p>
          We keep personal information only as long as we
          need it for the purposes in this policy, or as
          the law requires. As a general guide:
        </p>

        <ul>
          <li>
            <strong>Account information:</strong> Kept while
            your account is active. If you delete your account,
            we will delete or de-identify your information,
            except what we must keep for legal or accounting
            reasons.
          </li>

          <li>
            <strong>Contact form messages and correspondence:</strong>
            Kept for as long as needed to respond to you and
            to keep a record of our relationship.
          </li>

          <li>
            <strong>Newsletter information:</strong> Kept
            until you unsubscribe.
          </li>

          <li>
            <strong>Job applications:</strong> Kept for a
            reasonable period after the hiring decision,
            so we can consider you for future roles, unless
            you ask us to delete them sooner.
          </li>

          <li>
            <strong>Payment and billing records:</strong>
            Kept as long as needed for tax, accounting,
            and legal purposes.
          </li>

          <li>
            <strong>Client data:</strong> Kept for the length
            of the project, then returned or deleted as
            described in “Client Data.”
          </li>
        </ul>

        <p>
          Backup copies may take some time to be fully removed.
          We may also keep information longer if needed to
          comply with the law, resolve disputes, or enforce
          our agreements.
        </p>
      </>
    )
  },

  // Part 4 starts here

  {
    title: "Where Your Information Is Stored",
    content: (
      <p>
        Our Website is hosted on servers in the United States.
        We operate from Bangladesh, and our service providers
        and subcontractors may be in other countries. This means
        your information may be stored, processed, and accessed
        in the United States, Bangladesh, and other countries.
        By using our Services, you understand your information
        may be transferred to places where data protection laws
        differ from those in your country. We take steps to
        protect it as described in this policy.
      </p>
    )
  },

  {
    title: "Children Under 13",
    content: (
      <p>
        Our Services are not meant for children under 13 years
        old, and we do not knowingly collect personal information
        from them. If you are under 13, please do not use our
        Services or send us any personal information. If we
        learn that we have collected information from a child
        under 13, we will delete it. If you think we might have
        information from or about a child under 13, please
        contact us at{" "}
        <a href="mailto:contact@phidesk.com">
          contact@phidesk.com
        </a>.
      </p>
    )
  },

  {
    title: "Links to Other Websites",
    content: (
      <p>
        Our Services may link to websites and services run
        by others. We are not responsible for their privacy
        practices, and this policy does not apply to them.
        We encourage you to read their privacy policies.
      </p>
    )
  },

  {
    title: "Changes to This Policy",
    content: (
      <p>
        We will post any changes to this policy on this page
        and update the “Last modified” date at the top. If we
        make material changes to how we treat your personal
        information, we will tell you by email or by a notice
        on the Website. Please check this page from time to time.
        Your continued use of the Services after we post changes
        means you accept them.
      </p>
    )
  },

  {
    title: "Contact Us",
    content: (
      <>
        <p>
          If you have questions or comments about this policy,
          or want to use your privacy rights, please contact us:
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

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      let current = 0;

      sections.forEach((_, index) => {
        const element = document.getElementById(
          `privacy-section-${index}`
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
    document
      .getElementById(`privacy-section-${index}`)
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
  };

  return (
    <div className="terms-page privacy-page">

      {/* Hero Section */}
      <header className="terms-hero">
        <div className="terms-container">

          

          <h1>Privacy Policy</h1>

          

          <div className="terms-date">
            <span>Last modified:</span>
            <strong>December 21, 2026</strong>
          </div>

        </div>
      </header>

      {/* Main Content */}
      <main className="terms-container terms-layout">

        {/* Sidebar */}
        <aside className="terms-sidebar">

          <div className="sidebar-heading">
            <span>ON THIS PAGE</span>
            <span>{sections.length} Sections</span>
          </div>

          <nav aria-label="Privacy policy navigation">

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

        {/* Privacy Policy Content */}
        <article className="terms-content">

        

          {/* All Privacy Sections */}
          {sections.map((section, index) => (
            <section
              id={`privacy-section-${index}`}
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

