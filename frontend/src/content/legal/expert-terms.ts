/** Terms and Conditions for counsellors (Melete Experts). Legal text: do not paraphrase. */

import { LEGAL_PATHS } from "./paths";
import { type LegalDocumentContent, p, section } from "./types";

export const EXPERT_TERMS: LegalDocumentContent = {
  title: "Terms and Conditions",
  eyebrow: "For Experts",
  description:
    "Terms and conditions for counsellors and therapists providing consultations through the Melete Experts platform: conduct, payouts, commission and verification.",
  path: LEGAL_PATHS.expertTerms,
  intro: [],
  sections: [
    section(
      "safety-disclaimer",
      "1. CRITICAL SAFETY DISCLAIMER",
      p("Melete Experts is a communication platform designed exclusively to facilitate secure video and audio consultations between independent, verified professionals and their clients for informational and consultative purposes only. The platform does not provide medical advice, diagnosis, treatment, or any form of health-related measurement. Users are strongly advised to consult a qualified and licensed medical professional for any medical concerns, decisions, or treatment requirements. Melete Experts and its representatives are not responsible for any consequences arising from reliance on information shared through the platform. Always seek the advice of a doctor or qualified healthcare provider in addition to using this app and before making any medical decisions.")
    ),
    section(
      "counselor-conduct",
      "2. COUNSELOR CONDUCT",
      p("2.1 Counselors are expected to maintain the highest standards of professionalism, integrity, and ethical behavior when engaging with users."),
      p("2.2 Any form of misconduct, including but not limited to unprofessional language, harassment, exploitation, or inappropriate interactions with users, will be subject to review and disciplinary action by the platform."),
      p("2.3 Melete Experts reserves the right to suspend or permanently terminate the account of any counselor found in violation of conduct standards.")
    ),
    section(
      "wallet-and-withdrawals",
      "3. WALLET AND WITHDRAWALS",
      p("3.1 Counselors may request a wallet withdrawal once per week."),
      p("3.2 All withdrawal requests will be processed in accordance with the platform’s payment schedule and applicable timelines."),
      p("3.3 Melete Experts shall not be held liable for any delays resulting from banking or third-party payment processor issues.")
    ),
    section(
      "platform-commission",
      "4. PLATFORM COMMISSION",
      p("4.1 A platform commission ranging from 5% to 30% shall be deducted from each session payment."),
      p("4.2 The applicable rate will depend on the counselor’s Experience or individual agreement with Melete Experts."),
      p("4.3 All commissions are non-refundable and automatically deducted prior to payout.")
    ),
    section(
      "transaction-charges",
      "5. TRANSACTION CHARGES",
      p("5.1 All weekly payout transfers will include applicable transaction or processing fees."),
      p("5.2 These charges will be automatically deducted at the time of payment transfer to the counselor’s registered account.")
    ),
    section(
      "document-verification",
      "6. VERIFICATION OF EDUCATIONAL AND PROFESSIONAL DOCUMENTS",
      p("6.1 Counselors are required to upload valid and verifiable educational and professional credentials for platform verification."),
      p("6.2 Submission of false, altered, or misleading documents will result in immediate suspension or permanent removal from the platform."),
      p("6.3 Any instance of document falsification will be recorded and reported as per applicable policies.")
    ),
    section(
      "reporting-misconduct",
      "7. REPORTING USER MISCONDUCT",
      p("7.1 Counselors experiencing inappropriate behavior, harassment, or violations from users may report such incidents directly to the Melete Experts Support Team."),
      p("7.2 Reports can be submitted using the official contact details provided within the platform’s support section."),
      p("7.3 Melete Experts will take appropriate action following an internal review and investigation of the complaint.")
    ),
    section(
      "acknowledgment",
      "8. ACKNOWLEDGMENT",
      p("By registering and operating as a counselor on Melete Experts, you acknowledge that you have read, understood, and agreed to comply with these Terms & Conditions and the platform’s associated policies. Non-compliance may lead to account suspension, financial withholding, or permanent removal from the platform.")
    ),
  ],
};
