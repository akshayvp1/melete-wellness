/** Terms and Conditions and Refund Policy for clients. Legal text: do not paraphrase. */

import { LEGAL_PATHS } from "./paths";
import { type LegalDocumentContent, h3, p, section, ul } from "./types";

export const TERMS_AND_CONDITIONS: LegalDocumentContent = {
  title: "Terms and Conditions",
  eyebrow: "Legal",
  description:
    "The terms for using the MELETE app and Melete Wellness mental health services, including accounts, sessions, payments and our refund policy.",
  path: LEGAL_PATHS.terms,
  intro: [
    p("This application is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of a qualified healthcare provider with any questions you may have regarding a medical condition or before making any medical decisions.", "CRITICAL SAFETY DISCLAIMER:"),
    p("Please read these Terms and Conditions carefully before using the MELETE mobile application (“Application”, “Service”) operated by MELETE WELLNESS SOLUTIONS PRIVATE LIMITED (“Company”, “We”, “Us”, or “Our”). By downloading or using the Application, you agree to abide by these Terms and Conditions. If you do not agree to these Terms, please refrain from using the Service."),
  ],
  sections: [
    section(
      "definitions",
      "1. Interpretation and Definitions",
      p("Definitions"),
      p("For these Terms:"),
      ul(
        "Application refers to MELETE, the mental health mobile application.",
        "Account means an individual user account created to access the Application’s services.",
        "Company refers to MELETE WELLNESS SOLUTIONS PRIVATE LIMITED, registered in India.",
        "Service refers to the Application and all services made available through it.",
        "Content means any text, audio, video, graphics, or other material posted or made available through the Application.",
        "You refers to the individual accessing the Application or using the Service, or any legal entity on whose behalf the Service is used."
      )
    ),
    section(
      "acknowledgment",
      "2. Acknowledgment",
      p("These Terms constitute an agreement between You and the Company regarding your use of the Service. You affirm that you are at least 18 years of age or using the app under parental supervision. Your access to and use of the Service is also conditioned on your acceptance of and compliance with our Privacy Policy. Please review our Privacy Policy for details on data handling and your rights.")
    ),
    section(
      "user-accounts",
      "3. User Accounts",
      p("To access certain features, you must register an account by providing accurate and complete information. You are responsible for safeguarding your password and for all activities under your account. You agree not to:"),
      ul(
        "Impersonate any person or entity.",
        "Share your credentials.",
        "Use offensive, obscene, or misleading usernames."
      ),
      p("Notify Us immediately of any unauthorized account use.")
    ),
    section(
      "services",
      "4. Services Provided",
      ul(
        "Access online counselling, yoga, mindfulness resources, guided meditation, and wellness programs.",
        "Book sessions with certified mental health professionals and yoga trainers.",
        "Receive mental wellness content and notifications.",
        "Participate in custom wellness programs."
      ),
      p("Note: This Application is not intended for emergency medical services. In case of a crisis, contact your local emergency number.")
    ),
    section(
      "content-restrictions",
      "5. Content and Usage Restrictions",
      ul(
        "Post unlawful, abusive, defamatory, or discriminatory content.",
        "Upload content containing viruses or malware.",
        "Violate intellectual property rights.",
        "Use the Service for unauthorized commercial purposes.",
        "Misrepresent or impersonate others."
      ),
      p("We reserve the right to remove any content deemed inappropriate.")
    ),
    section(
      "privacy",
      "6. Privacy and Data Handling",
      p("By using the Application, you consent to the collection and use of personal and sensitive data as per our Privacy Policy. This may include:"),
      ul(
        "Name, age, contact details, and booking history.",
        "Device, usage, and location data (when permitted)."
      ),
      p("For full details, please refer to our [Privacy Policy].")
    ),
    section(
      "intellectual-property",
      "7. Intellectual Property",
      p("The Service, content, and all intellectual property rights remain the property of the Company. No part of the Service may be copied, reproduced, or redistributed without our prior written consent.")
    ),
    section(
      "third-party",
      "8. Third-Party Services",
      p("The Application may contain links to third-party websites or services. We have no control over their content, privacy policies, or practices and assume no responsibility for them.")
    ),
    section(
      "liability",
      "9. Limitation of Liability",
      ul(
        "The Application is provided \"as is\" without warranties.",
        "The Company will not be liable for indirect, incidental, or consequential damages.",
        "Our liability is limited to ₹1,00,000 or the amount you paid for the Service, whichever is lower."
      )
    ),
    section(
      "termination",
      "10. Termination",
      p("We reserve the right to suspend or terminate your account without notice if you breach these Terms. Upon termination, your right to use the Service ceases immediately.")
    ),
    section(
      "changes",
      "11. Changes to These Terms",
      p("We may amend these Terms periodically. Continued use of the Application after changes implies acceptance of the updated Terms.")
    ),
    section(
      "governing-law",
      "12. Governing Law",
      p("These Terms are governed by the laws of INDIA, without regard to its conflict of law principles.")
    ),
    section(
      "disputes",
      "13. Dispute Resolution",
      p("For any concerns or disputes, you agree to first contact us for informal resolution. Failing which, the dispute shall be subject to the jurisdiction of Calicut.")
    ),
    section(
      "contact",
      "14. Contact Us",
      p("For any questions or concerns about these Terms: Email: meletewellnesssolutions@gmail.com Helpline: 8943175522")
    ),
    section(
      "refund-policy",
      "Refund Policy",
      p("In the event that a customer is unable to attend a scheduled counselling session due to an error or technical issue caused by our platform, we offer a full refund of the session fee."),
      h3("Eligibility for Refund:"),
      ul(
        "The refund is applicable only when the customer is unable to meet the counsellor due to a fault or technical issue from our side (e.g., app malfunction, scheduling error, or system failure).",
        "Refund requests must be submitted within 48 hours of the scheduled session."
      ),
      h3("Refund Process:"),
      ul(
        "Once the issue is verified and the refund request is approved, the refund amount will be processed to the original payment source.",
        "Refunds will be completed within 7 business days from the date of approval."
      ),
      h3("How to Request a Refund:"),
      p("Please contact our support team at meletewellnesssolutions@gmail.com with the following details:"),
      ul("Name and contact number", "Appointment details (date and time)", "Description of the issue"),
      p("Refunds will not be granted for missed appointments due to user error or non-attendance without prior cancellation.")
    ),
  ],
};
