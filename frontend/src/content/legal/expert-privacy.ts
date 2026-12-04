/** Privacy Policy for counsellors and therapists (Melete Experts). Legal text: do not paraphrase. */

import { LEGAL_PATHS } from "./paths";
import { type LegalDocumentContent, h3, lines, ol, p, section, ul } from "./types";

export const EXPERT_PRIVACY_POLICY: LegalDocumentContent = {
  title: "Privacy Policy",
  eyebrow: "For Experts",
  description:
    "How Melete Wellness collects, uses, stores and protects the personal and professional information of counsellors and therapists on the Melete Experts platform.",
  path: LEGAL_PATHS.expertPrivacy,
  intro: [
    p("Melete Experts is a communication platform designed exclusively to facilitate secure video and audio consultations between independent, verified professionals and their clients for informational and consultative purposes only. The platform does not provide medical advice, diagnosis, treatment, or any form of health-related measurement. Users are strongly advised to consult a qualified and licensed medical professional for any medical concerns, decisions, or treatment requirements. Melete Experts and its representatives are not responsible for any consequences arising from reliance on information shared through the platform. Always seek the advice of a doctor or qualified healthcare provider in addition to using this app and before making any medical decisions.", "CRITICAL SAFETY DISCLAIMER:"),
    p("This Privacy Policy (“Policy”) explains how MELETE WELLNESS SOLUTIONS PRIVATE LIMITED (“Company”, “We”, “Us”, or “Our”) collects, uses, stores, and protects personal and professional information of Counsellors and Therapists (“You”, “Your”, or “Professional”) who register and provide services through the MELETE mobile application (“Application” or “Platform”)."),
    p("By registering as a Counsellor or Therapists, You acknowledge and consent to the practices described in this Policy. If You do not agree, please refrain from using the Platform or associated services."),
  ],
  sections: [
    section(
      "purpose",
      "1. PURPOSE OF THIS POLICY",
      p("The purpose of this Policy is to inform You about:"),
      ul(
        "The types of data collected from Counsellors and Therapists.",
        "How and why such data is processed.",
        "With whom the data may be shared.",
        "The safeguards in place to protect the data.",
        "Your rights and obligations regarding personal and professional information."
      ),
      p("We value Your privacy and are committed to handling Your data in a transparent and secure manner.")
    ),
    section(
      "information-we-collect",
      "2. INFORMATION WE COLLECT",
      p("We collect personal, professional, and technical information necessary for Your registration, verification, and operation as a professional on the MELETE platform."),
      h3("2.1. Personal Identification Information"),
      ul(
        "Full name",
        "Date of birth / age",
        "Contact number and email address",
        "Profile photograph",
        "Identity proof (e.g., Aadhaar, PAN, Passport, etc.)"
      ),
      h3("2.2. Professional and Educational Information"),
      ul(
        "Educational certificates and qualifications",
        "Professional license, registration, or accreditation details",
        "Work experience and specialization information",
        "Languages spoken and service offerings",
        "Availability schedule and consultation preferences"
      ),
      h3("2.3. Financial and Transactional Information"),
      ul(
        "Bank account details (for payouts and withdrawals)",
        "PAN or GST information (if applicable)",
        "Wallet balance, commission details, and payment history"
      ),
      h3("2.4. Technical and Device Data"),
      ul(
        "IP address, device type, and operating system",
        "Login timestamps and usage logs",
        "Communication records with users via the platform",
        "Performance metrics, ratings, and feedback data"
      )
    ),
    section(
      "how-we-use",
      "3. HOW WE USE YOUR INFORMATION",
      p("We process Your information for legitimate business and operational purposes, including but not limited to:"),
      ol(
        "Verification & Onboarding – To verify Your identity, qualifications, and professional credentials.",
        "Service Facilitation – To match You with users, schedule sessions, and enable audio/video consultations.",
        "Payments & Accounting – To manage Your earnings, commission deductions, and withdrawals.",
        "Communication – To send important notifications, policy updates, and session reminders.",
        "Compliance & Security – To prevent fraud, unauthorized access, or misuse of the platform.",
        "Quality Control – To evaluate performance, handle feedback, and ensure professional conduct.",
        "Legal Obligations – To comply with applicable laws, tax regulations, and data retention rules."
      ),
      p("We do not sell or commercially rent Your personal data to any third party.")
    ),
    section(
      "sharing",
      "4. DATA SHARING AND DISCLOSURE",
      p("Your information may be shared only under the following circumstances:"),
      h3("4.1. With Users"),
      p("Limited details such as Your name, qualifications, specialization, and profile photo are displayed to users for booking purposes. Sensitive information like ID documents or bank details will never be disclosed."),
      h3("4.2. With Service Providers"),
      p("We may engage third-party service providers to assist with payment processing, identity verification, cloud storage, or analytics. All such providers are bound by strict confidentiality and data protection obligations."),
      h3("4.3. Legal and Regulatory Compliance"),
      p("We may disclose information if required by law, regulatory authority, or pursuant to a valid legal request, including for investigation or prevention of fraud, misconduct, or violation of law.")
    ),
    section(
      "storage-and-security",
      "5. DATA STORAGE AND SECURITY",
      p("We employ robust administrative, technical, and organizational measures to protect Your data, including:"),
      ul(
        "Encrypted transmission and storage of sensitive data.",
        "Role-based restricted access to information.",
        "Secure cloud infrastructure with regular vulnerability assessments.",
        "Continuous monitoring for unauthorized access or misuse."
      ),
      p("Despite best efforts, no system is fully immune to cyber risks. We encourage You to maintain confidentiality of login credentials and immediately report any suspected data breach.")
    ),
    section(
      "retention",
      "6. DATA RETENTION",
      p("Your data is retained for as long as necessary to:"),
      ul(
        "Fulfill contractual and legal obligations.",
        "Resolve disputes or audit requirements.",
        "Maintain accurate financial and performance records."
      ),
      p("After the retention period, data will be securely deleted or anonymized.")
    ),
    section(
      "your-rights",
      "7. YOUR RIGHTS",
      p("Under the Digital Personal Data Protection Act, 2023 (India) and applicable laws, You have the following rights:"),
      ul(
        "Right to Access: Obtain a copy of Your personal data held by Us.",
        "Right to Correction: Request correction or update of inaccurate data.",
        "Right to Erasure: Request deletion of data no longer required.",
        "Right to Withdraw Consent: Withdraw consent for data processing (may affect continued use of services).",
        "Right to Grievance Redressal: Lodge a complaint or concern regarding data handling."
      ),
      p("To exercise these rights, please contact our CHIEF TECHNOLOGY OFFICER (CTO) using the details in Section 12.")
    ),
    section(
      "communication-data",
      "8. USE OF COMMUNICATION DATA",
      p("All audio or video sessions conducted via the Platform are secure and confidential. MELETE does not record, monitor, or share session content except in cases of:"),
      ul("Explicit consent by both parties, or", "Legal or safety obligations under applicable law.")
    ),
    section(
      "third-party",
      "9. THIRD-PARTY LINKS AND SERVICES",
      p("The Platform may contain links to third-party resources, payment gateways, or external content. We are not responsible for their privacy practices, security standards, or data policies. Counselors are advised to review third-party privacy policies before use.")
    ),
    section(
      "cross-border",
      "10. CROSS-BORDER DATA TRANSFER",
      p("In cases where data is stored or processed outside India, adequate data protection safeguards and contractual measures will be implemented to ensure Your information receives equivalent protection as required by Indian law.")
    ),
    section(
      "updates",
      "11. UPDATES TO THIS POLICY",
      p("We may periodically update or revise this Privacy Policy to reflect changes in law, technology, or operational practices. All updates will be posted on the Platform with a revised “Last Updated” date. Your continued use of the Service after such updates constitutes acceptance of the revised Policy.")
    ),
    section(
      "contact",
      "12. CONTACT US",
      p("For any questions, requests, or complaints related to this Privacy Policy, please contact:"),
      lines(
        "MELETE WELLNESS SOLUTIONS PRIVATE LIMITED",
        "Email: meletewellnesssolutions@gmail.com",
        "Helpline: 8943175522",
        "Attention: CHIEF TECHNOLOGY OFFICER (CTO)"
      )
    ),
    section(
      "acknowledgment",
      "13. ACKNOWLEDGMENT",
      p("By registering and using the MELETE platform as a Counselor or Therapist, You confirm that:"),
      ul(
        "You have read and understood this Privacy Policy.",
        "You consent to the collection, processing, and use of Your data as outlined herein.",
        "You agree to comply with all applicable privacy and confidentiality obligations under law and platform policy."
      )
    ),
  ],
};
