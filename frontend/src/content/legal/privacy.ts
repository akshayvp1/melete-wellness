/** Privacy Policy for clients using the MELETE app. Legal text: do not paraphrase. */

import { LEGAL_PATHS } from "./paths";
import { type LegalDocumentContent, h3, lines, p, section, ul } from "./types";

export const PRIVACY_POLICY: LegalDocumentContent = {
  title: "Privacy Policy",
  eyebrow: "Legal",
  description:
    "How Melete Wellness collects, uses, stores and protects your personal information when you use the MELETE app and our mental health services.",
  path: LEGAL_PATHS.privacy,
  intro: [
    p(
      "This application is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of a qualified healthcare provider with any questions you may have regarding a medical condition or before making any medical decisions.",
      "CRITICAL SAFETY DISCLAIMER:"
    ),
    p("This Privacy Policy (“Policy”) describes how MELETE WELLNESS SOLUTIONS PRIVATE LIMITED (“Company”, “We”, “Us”, or “Our”) collects, uses, discloses, and protects your personal information when you use the MELETE mobile application (“Application”, “App”, or “Service”). By downloading, accessing, or using the Application, You (“User”, “You”, or “Your”) consent to the collection and use of your information in accordance with this Policy. If You do not agree with this Policy, please discontinue use of the Service."),
  ],
  sections: [
    section(
      "purpose",
      "1. PURPOSE OF THIS POLICY",
      p("This Policy aims to inform You about:"),
      ul(
        "What data We collect.",
        "How We use, store, and protect that data.",
        "With whom We may share it.",
        "Your rights and choices regarding Your data."
      ),
      p("We are committed to protecting Your privacy and ensuring that Your personal information is handled responsibly and lawfully.")
    ),
    section(
      "information-we-collect",
      "2. INFORMATION WE COLLECT",
      p("We collect information to enable the proper functioning of the Application and to improve user experience. The data collected may include:"),
      h3("2.1. Personal Information"),
      ul(
        "Full name",
        "Date of birth / age",
        "Gender (optional)",
        "Email address and phone number",
        "Profile picture (optional)",
        "Account login credentials"
      ),
      h3("2.2. Professional and Booking Details"),
      ul(
        "Session booking history and preferences",
        "Communication records between You and counselors/trainers",
        "Payment and transaction details (through secure payment gateways)"
      ),
      h3("2.3. Device and Technical Data"),
      ul(
        "IP address",
        "Device type and model",
        "Operating system and app version",
        "Browser type (if applicable)",
        "Usage logs, crash reports, and analytics data"
      ),
      h3("2.4. Location Information"),
      p("If You permit, We may collect approximate location data to improve service availability and personalization."),
      h3("2.5. Sensitive Personal Data (if applicable)"),
      p("During counseling sessions or wellness assessments, You may voluntarily share information about your mental or emotional health, which is treated as confidential and is not shared without your explicit consent.")
    ),
    section(
      "how-we-use",
      "3. HOW WE USE YOUR INFORMATION",
      p("Your information is used for the following legitimate purposes:"),
      ul(
        "To create and manage your MELETE account.",
        "To connect You with verified counselors and wellness professionals.",
        "To facilitate video/audio consultations and in-app communication.",
        "To process bookings and payments.",
        "To personalize content and recommendations.",
        "To send service notifications, updates, and reminders.",
        "To improve app functionality and user experience.",
        "To ensure legal compliance and platform security."
      ),
      p("We do not sell or rent your personal data to any third party.")
    ),
    section(
      "disclosure",
      "4. DISCLOSURE OF INFORMATION",
      p("We may share information only in the following limited circumstances:"),
      h3("4.1. With Counsellors or Therapists"),
      p("Information shared during a booked session (e.g., name, session history, or communication records) may be accessible to the assigned counselor/Therapist for professional purposes only."),
      h3("4.2. With Service Providers"),
      p("We may share limited information with trusted third-party vendors providing:"),
      ul(
        "Payment gateway and transaction processing,",
        "Cloud hosting and IT support,",
        "Analytics and performance monitoring."
      ),
      p("All such third parties are bound by confidentiality and data protection obligations."),
      h3("4.3. For Legal Compliance"),
      p("We may disclose information if required by law, regulation, or valid governmental request, or to protect our rights, users, or the public.")
    ),
    section(
      "storage-and-security",
      "5. DATA STORAGE AND SECURITY",
      p("We employ industry-standard security measures to safeguard your personal information against unauthorized access, disclosure, alteration, or destruction, including:"),
      ul(
        "Encrypted data transmission (SSL/TLS),",
        "Secure cloud storage,",
        "Restricted internal access to sensitive data, and",
        "Regular system audits and backups."
      ),
      p("However, no digital platform is completely immune to security risks, and We cannot guarantee absolute security.")
    ),
    section(
      "retention",
      "6. DATA RETENTION",
      p("We retain personal data only for as long as necessary to fulfill the purposes outlined in this Policy or as required by law. Once data is no longer needed, it will be securely deleted or anonymized.")
    ),
    section(
      "your-rights",
      "7. YOUR RIGHTS AND CHOICES",
      p("Under applicable data protection laws, you have the right to:"),
      ul(
        "Access, review, and update your personal data.",
        "Withdraw consent at any time (subject to service limitations).",
        "Request correction or deletion of inaccurate or unnecessary data.",
        "Request information about data processing and sharing."
      ),
      p("To exercise these rights, please contact our CHIEF TECHNOLOGY OFFICER (CTO) via email at meletewellnesssolutions@gmail.com.")
    ),
    section(
      "cookies",
      "8. COOKIES AND TRACKING TECHNOLOGIES",
      p("Our Application may use cookies, analytics tools, and tracking technologies to:"),
      ul("Improve app functionality,", "Analyze usage patterns,", "Enhance service performance."),
      p("You can modify your device settings to disable cookies or limit tracking; however, this may affect certain app features.")
    ),
    section(
      "childrens-privacy",
      "9. CHILDREN’S PRIVACY",
      p("Our Service is not intended for individuals under 18 years of age without parental or guardian supervision. If we learn that we have collected personal information from a minor without consent, we will promptly delete it.")
    ),
    section(
      "third-party-links",
      "10. THIRD-PARTY LINKS",
      p("The Application may include links to external websites or services not operated by Us. We are not responsible for the privacy practices or content of such third-party sites. Users are encouraged to review their respective privacy policies.")
    ),
    section(
      "international-transfer",
      "11. INTERNATIONAL DATA TRANSFER",
      p("If your information is transferred or stored outside India, appropriate technical and contractual safeguards will be applied to ensure compliance with applicable data protection laws.")
    ),
    section(
      "updates",
      "12. UPDATES TO THIS POLICY",
      p("We may update or revise this Privacy Policy from time to time to reflect changes in legal, technical, or operational requirements. The updated Policy will be posted on the Application, and the “Last Updated” date will be modified accordingly. Your continued use of the Application after such updates constitutes your acceptance of the revised Policy.")
    ),
    section(
      "contact",
      "13. CONTACT US",
      p("If you have any questions, concerns, or complaints regarding this Privacy Policy or data handling practices, please contact:"),
      lines(
        "MELETE WELLNESS SOLUTIONS PRIVATE LIMITED",
        "Email: meletewellnesssolutions@gmail.com",
        "Helpline: 8943175522",
        "Registered Address: RoomNo35/2142A, Second Floor, VK Tower, Mankavu, Kozhikode, Kerala, India, 673007",
        "Attention: CHIEF TECHNOLOGY OFFICER (CTO)"
      )
    ),
    section(
      "acknowledgment",
      "ACKNOWLEDGMENT",
      p("By using the MELETE mobile application, You acknowledge that You have read, understood, and agreed to this Privacy Policy and consent to the collection and use of your data as described herein.")
    ),
  ],
};
